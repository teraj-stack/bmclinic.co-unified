"""Moduł 3 — Generator masterplanu (CDSS Output).

Baza wiedzy `PROTOCOLS` zawiera placeholdery parametrów fizycznych —
muszą zostać zastąpione precyzyjnymi wartościami z dostarczonych SOP
i kart urządzeń (Pico EL950, Plasma Fusion, Tulowy Er:YAG-glass,
Renaissance, CL300 LED itd.). Nie halucynować fluencji / pulsów.
"""
from __future__ import annotations

from typing import Dict, List, Optional, Set
from pydantic import BaseModel, Field


# =====================================================================
# Schematy odpowiedzi (Pydantic)
# =====================================================================

class DeviceParameters(BaseModel):
    fluence_j_cm2: Optional[float] = Field(None, description="Fluencja [J/cm²]")
    pulse_ms: Optional[float] = Field(None, description="Czas impulsu [ms]")
    wavelength_nm: Optional[int] = Field(None, description="Długość fali [nm]")
    cartridge_depth_mm: Optional[float] = Field(None, description="Głębokość kartridża [mm]")
    spot_mm: Optional[float] = Field(None, description="Średnica plamki [mm]")
    passes: Optional[int] = Field(None, description="Liczba przejść")
    extra: Dict[str, str] = Field(default_factory=dict)


class MachineProtocol(BaseModel):
    machine_id: str               # np. "pico-el950"
    machine_label: str            # np. "Pico EL950"
    indication_code: str          # np. "VAS-III"
    parameters: DeviceParameters
    notes: Optional[str] = None


class TimelinePhase(BaseModel):
    month: int = Field(..., ge=1, le=6)
    title: str
    machines: List[MachineProtocol]


class PostCareRules(BaseModel):
    occlusion_lipid: bool = True
    acids_forbidden: bool = True
    physical_spf_only: bool = True
    custom_rules: List[str] = Field(default_factory=list)


class Masterplan(BaseModel):
    msc_code: str
    family: str
    stage: int
    confidence: float
    rationale: List[str]
    timeline: List[TimelinePhase]
    post_care: PostCareRules
    machine_matrix: Dict[str, str] = Field(
        default_factory=dict,
        description="Mapowanie machine_id → status (used | substitute | missing)",
    )
    substitutions: List[str] = Field(default_factory=list)


# =====================================================================
# Baza protokołów (szkielet — parametry do uzupełnienia z SOP)
# =====================================================================

# Mapa alternatyw: jeżeli gabinet nie ma X, użyj Y (bezpieczny ekwiwalent).
SUBSTITUTIONS: Dict[str, str] = {
    "pico-el950": "renaissance",       # PIH → fallback frakcyjny
    "plasma-fusion": "cl300-led",      # rumień/regeneracja → LED biostymulacja
    "tulowy-eryag": "cl300-led",       # xerosis → LED + post-care
}


def _phase(month: int, title: str, machines: List[MachineProtocol]) -> TimelinePhase:
    return TimelinePhase(month=month, title=title, machines=machines)


def _build_vascular(code: str, stage: int) -> List[TimelinePhase]:
    return [
        _phase(1, "Wyciszenie naczyniowe + bariera", [
            MachineProtocol(
                machine_id="plasma-fusion", machine_label="Plasma Fusion",
                indication_code=code,
                parameters=DeviceParameters(passes=2, extra={"mode": "plazmoporacja low"}),
                notes="Tryb low-energy, bez ablacji.",
            ),
            MachineProtocol(
                machine_id="cl300-led", machine_label="CL300 LED",
                indication_code=code,
                parameters=DeviceParameters(wavelength_nm=590, extra={"time_min": "15"}),
                notes="Żółty 590 nm — kojenie rumienia.",
            ),
        ]),
        _phase(3, "Redukcja teleangiektazji", [
            MachineProtocol(
                machine_id="pico-el950", machine_label="Pico EL950",
                indication_code=code,
                parameters=DeviceParameters(
                    wavelength_nm=532, fluence_j_cm2=0.6, spot_mm=3.0, passes=1,
                    extra={"mode": "vascular"},
                ),
                notes="Tryb naczyniowy 532 nm — parametry do potwierdzenia z SOP Pico.",
            ),
        ]),
        _phase(6, "Stabilizacja i kontrola", [
            MachineProtocol(
                machine_id="cl300-led", machine_label="CL300 LED",
                indication_code=code,
                parameters=DeviceParameters(wavelength_nm=830, extra={"time_min": "20"}),
                notes="NIR 830 nm — biostymulacja mikrokrążenia.",
            ),
        ]),
    ]


def _build_pigment(code: str, stage: int) -> List[TimelinePhase]:
    return [
        _phase(1, "Stabilizacja melanocytu", [
            MachineProtocol(
                machine_id="cl300-led", machine_label="CL300 LED",
                indication_code=code,
                parameters=DeviceParameters(wavelength_nm=590, extra={"time_min": "15"}),
            ),
        ]),
        _phase(2, "Rozbicie chromoforu", [
            MachineProtocol(
                machine_id="pico-el950", machine_label="Pico EL950",
                indication_code=code,
                parameters=DeviceParameters(
                    wavelength_nm=1064, fluence_j_cm2=0.4, spot_mm=4.0, passes=1,
                    extra={"mode": "toning"},
                ),
                notes="Toning 1064 nm — parametry do potwierdzenia z SOP Pico.",
            ),
        ]),
        _phase(5, "Remodeling i wyrównanie tonu", [
            MachineProtocol(
                machine_id="renaissance", machine_label="Renaissance",
                indication_code=code,
                parameters=DeviceParameters(cartridge_depth_mm=0.5, passes=2),
            ),
        ]),
    ]


def _build_xerosis(code: str, stage: int) -> List[TimelinePhase]:
    return [
        _phase(1, "Odbudowa bariery i nawodnienie", [
            MachineProtocol(
                machine_id="tulowy-eryag", machine_label="Tulowy Er:YAG-glass",
                indication_code=code,
                parameters=DeviceParameters(
                    wavelength_nm=1540, fluence_j_cm2=8.0, pulse_ms=10, passes=2,
                ),
                notes="Tryb non-ablacyjny — parametry do potwierdzenia z SOP Tulowy.",
            ),
        ]),
        _phase(3, "Hiperkeratoza — peeling kontrolowany", [
            MachineProtocol(
                machine_id="plasma-fusion", machine_label="Plasma Fusion",
                indication_code=code,
                parameters=DeviceParameters(passes=2, extra={"mode": "hollywood-peel"}),
            ),
        ]),
    ]


def _build_atonia(code: str, stage: int) -> List[TimelinePhase]:
    return [
        _phase(2, "Stymulacja kolagenu", [
            MachineProtocol(
                machine_id="renaissance", machine_label="Renaissance",
                indication_code=code,
                parameters=DeviceParameters(cartridge_depth_mm=1.5, passes=3),
            ),
        ]),
        _phase(5, "Wzmocnienie biostymulacji", [
            MachineProtocol(
                machine_id="cl300-led", machine_label="CL300 LED",
                indication_code=code,
                parameters=DeviceParameters(wavelength_nm=660, extra={"time_min": "20"}),
            ),
        ]),
    ]


def _build_normative(code: str) -> List[TimelinePhase]:
    return [
        _phase(1, "Profilaktyka i utrzymanie", [
            MachineProtocol(
                machine_id="cl300-led", machine_label="CL300 LED",
                indication_code=code,
                parameters=DeviceParameters(wavelength_nm=660, extra={"time_min": "15"}),
            ),
        ]),
    ]


def _post_care(family: str) -> PostCareRules:
    rules = PostCareRules()
    if family == "Vascular":
        rules.custom_rules += ["Unikać sauny i wysiłku 72 h", "Kompres chłodzący 10 min × 3/dz."]
    if family == "Pigmentary":
        rules.custom_rules += ["Bezwzględny SPF 50+ mineralny przez 6 mies."]
    if family == "Xerosis":
        rules.custom_rules += ["Okluzja lipidowa 2×/dz., emolient ceramidowy"]
    return rules


def build_masterplan(
    msc_code: str, family: str, stage: int, confidence: float,
    rationale: List[str], available_machines: Set[str],
) -> Masterplan:
    if family == "Vascular":
        phases = _build_vascular(msc_code, stage)
    elif family == "Pigmentary":
        phases = _build_pigment(msc_code, stage)
    elif family == "Xerosis":
        phases = _build_xerosis(msc_code, stage)
    elif family == "Atonia":
        phases = _build_atonia(msc_code, stage)
    else:
        phases = _build_normative(msc_code)

    # Machine Matrix — podmień brakujące maszyny na bezpieczne alternatywy.
    matrix: Dict[str, str] = {}
    subs: List[str] = []
    for phase in phases:
        for mp in phase.machines:
            if mp.machine_id in available_machines:
                matrix[mp.machine_id] = "used"
                continue
            alt = SUBSTITUTIONS.get(mp.machine_id)
            if alt and alt in available_machines:
                matrix[mp.machine_id] = "substitute"
                matrix[alt] = "used"
                subs.append(f"{mp.machine_label} → zastąpiono przez {alt} (brak w gabinecie).")
                mp.notes = (mp.notes or "") + f" [SUBSTYTUCJA: {alt}]"
            else:
                matrix[mp.machine_id] = "missing"
                subs.append(f"{mp.machine_label}: brak — i brak bezpiecznej alternatywy w gabinecie.")

    return Masterplan(
        msc_code=msc_code,
        family=family,
        stage=stage,
        confidence=confidence,
        rationale=rationale,
        timeline=phases,
        post_care=_post_care(family),
        machine_matrix=matrix,
        substitutions=subs,
    )
