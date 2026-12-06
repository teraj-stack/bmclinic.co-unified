"""FastAPI — główny endpoint MySkinCode CDSS.

POST /api/v1/analyze
    Wejście: VisionResult (wynik Modułu 1) + lista posiadanych maszyn.
    Wyjście: Masterplan (kod MSC + timeline + parametry + post-care).
"""
from __future__ import annotations

from typing import List, Set
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

from .cv_input import VisionResult
from .triage_engine import classify, CalibrationError
from .masterplan import Masterplan, build_masterplan


app = FastAPI(
    title="MySkinCode CDSS",
    version="1.0.0",
    description=(
        "Clinical Decision Support System dla kosmetologicznej przebudowy hi-tech. "
        "Aplikacja NIE diagnozuje chorób — analizuje parametry optyczne i estetyczne tkanki. "
        "Ostateczna decyzja należy do operatora-człowieka (Expert Override)."
    ),
)


class AnalyzeRequest(BaseModel):
    vision: VisionResult
    available_machines: List[str] = Field(
        default_factory=list,
        description="Maszyny posiadane przez gabinet (machine_id), np. ['pico-el950','cl300-led'].",
    )
    operator_override: bool = Field(
        False,
        description="Jeżeli True, operator wymusza analizę pomimo niespełnionych warunków akwizycji.",
    )


class AnalyzeResponse(BaseModel):
    masterplan: Masterplan
    disclaimer: str = (
        "Wynik ma charakter wspomagający (CDSS). Wszystkie parametry zabiegowe wymagają "
        "akceptacji wykwalifikowanego operatora przed zastosowaniem."
    )


@app.get("/healthz")
def healthz() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/api/v1/analyze", response_model=AnalyzeResponse)
def analyze(req: AnalyzeRequest) -> AnalyzeResponse:
    try:
        assignment = classify(req.vision)
    except CalibrationError as exc:
        if not req.operator_override:
            raise HTTPException(
                status_code=422,
                detail={
                    "error": "calibration_failed",
                    "message": str(exc),
                    "hint": "Powtórz akwizycję z MSC Color Card lub ustaw operator_override=true.",
                },
            ) from exc
        # Expert Override — sklasyfikuj, ale obniż confidence i oflaguj.
        from .triage_engine import MSCAssignment  # lokalny import dla overrride
        # Pomijamy walidację — wywołujemy bezpośrednio reguły CV→MSC
        # przez ponowne uruchomienie classify po zafałszowaniu metadanych
        # NIE jest dozwolone w produkcji; tu zwracamy NRM-0 z ostrzeżeniem.
        assignment = MSCAssignment(
            code="NRM-0",
            family="Normative",
            stage=0,
            confidence=0.2,
            rationale=[f"OPERATOR OVERRIDE: {exc}"],
        )

    masterplan = build_masterplan(
        msc_code=assignment.code,
        family=assignment.family,
        stage=assignment.stage,
        confidence=assignment.confidence,
        rationale=assignment.rationale,
        available_machines=set(req.available_machines),
    )
    return AnalyzeResponse(masterplan=masterplan)
