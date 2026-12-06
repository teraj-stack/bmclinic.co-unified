import { describe, expect, it } from "vitest";
import {
  buildAuditInsertValues,
  decodeAngleDeciDegrees,
  decodeConfidenceMilli,
  photoQualityAuditClientSnapshotSchema,
} from "../photoQualityAudit";

describe("buildAuditInsertValues", () => {
  it("normalises a complete snapshot into the Supabase INSERT payload shape", () => {
    const values = buildAuditInsertValues({
      requestId: "req_abc123",
      decision: "accepted",
      source: "camera",
      provider: "vertex",
      tier: "default",
      model: "gemini-2.5-flash",
      photoQualityScore: 87,
      photoQualityStatus: "ready",
      photoQualityIssues: [{ key: "brightness", level: "warning" }],
      clientSnapshot: {
        liveGuidanceScore: 92,
        distanceCm: 32,
        poseYawDegrees: 8.4,
        posePitchDegrees: -3.2,
        poseRollDegrees: 1.1,
        cosmeticsConfidence: 0.42,
        cosmeticsDetectedKinds: ["foundation"],
        colorTemperatureKelvin: 5800,
        colorCardDetected: true,
      },
      preLlmLatencyMs: 120,
      llmLatencyMs: 1400,
      totalLatencyMs: 1530,
      clientIdentifier: "ip:1.2.3.4",
      userAgent: "chrome",
      forwardedFor: "1.2.3.4",
      path: "/api/skin-analysis",
    });

    expect(values.request_id).toBe("req_abc123");
    expect(values.decision).toBe("accepted");
    expect(values.provider).toBe("vertex");
    expect(values.tier).toBe("default");

    // Pose angles scaled by 10.
    expect(values.pose_yaw_degrees).toBe(84);
    expect(values.pose_pitch_degrees).toBe(-32);
    expect(values.pose_roll_degrees).toBe(11);

    // Cosmetics confidence scaled by 1000.
    expect(values.cosmetics_confidence).toBe(420);

    // Boolean stored natively in Postgres (jsonb/bool) — no 0/1 encoding.
    expect(values.color_card_detected).toBe(true);

    // Issues + kinds persisted as native arrays (jsonb), not stringified.
    expect(values.photo_quality_issues).toEqual([
      { key: "brightness", level: "warning" },
    ]);
    expect(values.cosmetics_detected_kinds).toEqual(["foundation"]);
  });

  it("leaves optional snapshot fields as null when the client didn't send a snapshot", () => {
    const values = buildAuditInsertValues({
      requestId: "req_no_snapshot",
      decision: "rejected_photo_quality",
      source: "upload",
      errorMessage: "brightness too low",
    });

    expect(values.pose_yaw_degrees).toBeNull();
    expect(values.pose_roll_degrees).toBeNull();
    expect(values.cosmetics_confidence).toBeNull();
    expect(values.cosmetics_detected_kinds).toBeNull();
    expect(values.color_card_detected).toBeNull();
    expect(values.live_guidance_score).toBeNull();
    expect(values.provider).toBeNull();
    expect(values.tier).toBeNull();
    expect(values.error_message).toBe("brightness too low");
  });

  it("stores colorCardDetected: false as false (not null)", () => {
    const values = buildAuditInsertValues({
      requestId: "req_false_flag",
      decision: "accepted",
      source: "camera",
      clientSnapshot: { colorCardDetected: false },
    });
    expect(values.color_card_detected).toBe(false);
  });

  it("handles non-finite pose angles by storing null (doesn't crash)", () => {
    const values = buildAuditInsertValues({
      requestId: "req_nan",
      decision: "accepted",
      source: "camera",
      clientSnapshot: {
        poseYawDegrees: Number.NaN,
        posePitchDegrees: Number.POSITIVE_INFINITY,
      },
    });
    expect(values.pose_yaw_degrees).toBeNull();
    expect(values.pose_pitch_degrees).toBeNull();
  });
});

describe("encode/decode round-trip for pose angles", () => {
  it.each([0, 1, 7.5, -22.3, 10.01, -0.05])(
    "survives round-trip for %p degrees",
    (degrees: number) => {
      const encoded = Math.round(degrees * 10);
      expect(decodeAngleDeciDegrees(encoded)).toBeCloseTo(Math.round(degrees * 10) / 10, 5);
    },
  );

  it("returns null for null/undefined", () => {
    expect(decodeAngleDeciDegrees(null)).toBeNull();
    expect(decodeAngleDeciDegrees(undefined)).toBeNull();
  });
});

describe("encode/decode round-trip for cosmetics confidence", () => {
  it.each([0, 0.1, 0.5, 0.734, 1])(
    "survives round-trip for %p confidence",
    (confidence: number) => {
      const encoded = Math.round(confidence * 1000);
      expect(decodeConfidenceMilli(encoded)).toBeCloseTo(confidence, 3);
    },
  );

  it("returns null for null/undefined", () => {
    expect(decodeConfidenceMilli(null)).toBeNull();
    expect(decodeConfidenceMilli(undefined)).toBeNull();
  });
});

describe("photoQualityAuditClientSnapshotSchema", () => {
  it("accepts an empty snapshot (all fields optional)", () => {
    const parsed = photoQualityAuditClientSnapshotSchema.parse({});
    expect(parsed).toEqual({});
  });

  it("accepts a fully populated snapshot", () => {
    const parsed = photoQualityAuditClientSnapshotSchema.parse({
      liveGuidanceScore: 88,
      distanceCm: 30,
      poseYawDegrees: 5.2,
      posePitchDegrees: -1,
      poseRollDegrees: 0.3,
      cosmeticsConfidence: 0.12,
      cosmeticsDetectedKinds: ["foundation", "eye_makeup"],
      colorTemperatureKelvin: 5500,
      colorCardDetected: true,
    });
    expect(parsed?.cosmeticsConfidence).toBe(0.12);
    expect(parsed?.cosmeticsDetectedKinds).toEqual(["foundation", "eye_makeup"]);
  });

  it("rejects out-of-range pose angles", () => {
    expect(() =>
      photoQualityAuditClientSnapshotSchema.parse({ poseYawDegrees: 500 }),
    ).toThrow();
  });

  it("rejects absurd CCT values", () => {
    expect(() =>
      photoQualityAuditClientSnapshotSchema.parse({ colorTemperatureKelvin: 500 }),
    ).toThrow();
    expect(() =>
      photoQualityAuditClientSnapshotSchema.parse({ colorTemperatureKelvin: 50000 }),
    ).toThrow();
  });

  it("caps cosmetics kinds list at 16 entries", () => {
    expect(() =>
      photoQualityAuditClientSnapshotSchema.parse({
        cosmeticsDetectedKinds: Array.from({ length: 20 }, (_, i) => `kind_${i}`),
      }),
    ).toThrow();
  });
});
