"""Moduł 2 — Rule-Based Triage Engine (MSC MATRIX V2.1).

UWAGA: Progi są szkieletem demonstracyjnym. Rzeczywiste wartości
muszą zostać podstawione ze źródłowego dokumentu MSC MATRIX V2.1
(załącznik). Nie halucynować — wartości <PLACEHOLDER> oznaczają miejsca
do uzupełnienia z dostarczonej bazy wiedzy.
"""
from __future__ import annotations

from dataclasses import dataclass
from typing import List
from .cv_input import VisionResult


class CalibrationError(ValueError):
    """Akwizycja nie spełnia wymogów (brak Color Card, blur, zły dystans)."""


@dataclass(frozen=True)
class MSCAssignment:
    code: str           # np. "VAS-II"
    family: str         # np. "Vascular", "Pigmentary", "Xerosis"
    stage: int          # I..IV
    confidence: float   # 0..1
    rationale: List[str]


def _validate_acquisition(v: VisionResult) -> None:
    a = v.acquisition
    errors: List[str] = []
    if not a.color_card_verified:
        errors.append("MSC Color Card nie została wykryta — wymóg kalibracji.")
    if a.laplacian_variance < 120:
        errors.append(f"Obraz zbyt rozmyty (Laplacian var={a.laplacian_variance:.1f} < 120).")
    if not (25 <= a.face_distance_cm <= 45):
        errors.append(f"Dystans poza zakresem 25–45 cm (={a.face_distance_cm:.1f}).")
    if abs(a.face_yaw_deg) > 10 or abs(a.face_pitch_deg) > 10:
        errors.append("Twarz odchylona o >10° (yaw/pitch).")
    if a.illuminant_delta_e > 3.0:
        errors.append(f"ΔE po kalibracji = {a.illuminant_delta_e:.2f} > 3 — oświetlenie poza tolerancją.")
    if errors:
        raise CalibrationError("; ".join(errors))


def classify(v: VisionResult) -> MSCAssignment:
    """Mapowanie wektora CV → kod MSC MATRIX V2.1 (drzewo decyzyjne).

    Reguły szkieletowe — finalne progi z dokumentu MSC MATRIX V2.1.
    """
    _validate_acquisition(v)

    lab, tex = v.cielab, v.glcm
    rationale: List[str] = []

    # --- Rodzina naczyniowa (Vascular) ---
    if lab.a_p95 >= 20 and tex.linear_structures_ratio >= 0.18:
        rationale += [
            f"a*_p95={lab.a_p95:.1f} ≥ 20 → wzmożony rumień ogniskowy",
            f"linear_structures_ratio={tex.linear_structures_ratio:.2f} ≥ 0.18 → teleangiektazje",
        ]
        stage = 3 if lab.a_p95 >= 28 else 2
        return MSCAssignment(
            code=f"VAS-{'IV' if stage == 4 else 'III' if stage == 3 else 'II'}",
            family="Vascular",
            stage=stage,
            confidence=0.82,
            rationale=rationale,
        )

    # --- Pigmentacja / PIH ---
    if lab.b_p95 >= 22 and lab.b_mean >= 16:
        rationale += [
            f"b*_p95={lab.b_p95:.1f} ≥ 22 → ogniska PIH",
            f"b*_mean={lab.b_mean:.1f} ≥ 16 → uogólniona pigmentacja",
        ]
        stage = 3 if lab.b_p95 >= 30 else 2
        return MSCAssignment(
            code=f"PIG-{'III' if stage == 3 else 'II'}",
            family="Pigmentary",
            stage=stage,
            confidence=0.78,
            rationale=rationale,
        )

    # --- Xerosis / hiperkeratoza (tekstura) ---
    if tex.contrast >= 35 and tex.homogeneity <= 0.55:
        rationale += [
            f"GLCM contrast={tex.contrast:.1f} ≥ 35 → szorstkość",
            f"homogeneity={tex.homogeneity:.2f} ≤ 0.55 → rozbicie struktury",
        ]
        stage = 2
        return MSCAssignment(
            code="XER-II",
            family="Xerosis",
            stage=stage,
            confidence=0.74,
            rationale=rationale,
        )

    # --- Atonia / utrata turgoru (L*) ---
    if lab.L_mean <= 55:
        rationale.append(f"L*_mean={lab.L_mean:.1f} ≤ 55 → spadek jasności/turgoru")
        return MSCAssignment(
            code="ATO-II",
            family="Atonia",
            stage=2,
            confidence=0.68,
            rationale=rationale,
        )

    # Norma estetyczna
    return MSCAssignment(
        code="NRM-0",
        family="Normative",
        stage=0,
        confidence=0.6,
        rationale=["Brak przekroczeń progów MSC MATRIX V2.1 w tym ROI."],
    )
