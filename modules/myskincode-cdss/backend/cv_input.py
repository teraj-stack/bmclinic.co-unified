"""Pydantic schematy wejścia z Modułu 1 (Computer Vision)."""
from __future__ import annotations

from typing import Literal, Optional
from pydantic import BaseModel, Field, ConfigDict


class AcquisitionMeta(BaseModel):
    """Metadane akwizycji klatki — wymagane przed analizą."""
    model_config = ConfigDict(extra="forbid")

    laplacian_variance: float = Field(..., ge=0, description="Wariancja Laplasjanu (ostrość). Próg akceptacji ≥ 120.")
    face_distance_cm: float = Field(..., gt=0, description="Dystans twarz–obiektyw w cm (FaceMesh).")
    face_yaw_deg: float = Field(..., description="Odchylenie poziome twarzy (°).")
    face_pitch_deg: float = Field(..., description="Odchylenie pionowe twarzy (°).")
    color_card_verified: bool = Field(..., description="Wymóg: MSC Color Card + znaczniki ArUco wykryte i kalibracja zastosowana.")
    illuminant_delta_e: float = Field(..., ge=0, description="ΔE po kalibracji względem D65 (im niższe, tym lepiej).")


class CIELABFeatures(BaseModel):
    """Dominanty CIELAB po kalibracji Color Card."""
    model_config = ConfigDict(extra="forbid")

    L_mean: float = Field(..., ge=0, le=100, description="Jasność / turgor.")
    a_mean: float = Field(..., ge=-128, le=127, description="Oś rumienia (czerwień–zieleń).")
    b_mean: float = Field(..., ge=-128, le=127, description="Oś pigmentacji (żółć–błękit).")
    a_p95: float = Field(..., description="95 percentyl a* — lokalne skoki naczyniowe.")
    b_p95: float = Field(..., description="95 percentyl b* — ogniska PIH.")


class GLCMFeatures(BaseModel):
    """Tekstura — macierz GLCM."""
    model_config = ConfigDict(extra="forbid")

    contrast: float = Field(..., ge=0)
    homogeneity: float = Field(..., ge=0, le=1)
    energy: float = Field(..., ge=0, le=1)
    correlation: float = Field(..., ge=-1, le=1)
    linear_structures_ratio: float = Field(
        ..., ge=0, le=1,
        description="Udział liniowych struktur (np. teleangiektazje) w ROI.",
    )


class VisionResult(BaseModel):
    """Pełny wynik Modułu 1 przekazywany do Modułu 2."""
    model_config = ConfigDict(extra="forbid")

    scan_id: str
    roi: Literal["face_full", "cheek_left", "cheek_right", "forehead", "perioral"]
    acquisition: AcquisitionMeta
    cielab: CIELABFeatures
    glcm: GLCMFeatures
    notes: Optional[str] = None
