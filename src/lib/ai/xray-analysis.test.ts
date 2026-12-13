import { afterEach, describe, expect, it, vi } from "vitest";
import { analyzeXrayWithAi, geminiError, resNetContext } from "./xray-analysis.server";
const context = {
  tbModelProbability: 0.89,
  prediction: "TB Positive",
  modelVersion: "resnet18-tb-v1",
};
const image = "data:image/jpeg;base64,aGVsbG8=";
const result = {
  is_chest_xray: true,
  image_quality: "good",
  normal: 0.1,
  pneumonia: 0.2,
  tuberculosis: 0.8,
  label: "Tuberculosis",
  findings: [],
  impression: "Upper zone opacity. Research reading only.",
};
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});
describe("direct Gemini second opinion", () => {
  it("uses actual prediction, class confidence and model version", () => {
    expect(resNetContext(context)).toMatchObject({
      prediction: "TB Positive",
      predicted_class_confidence: 0.89,
      model_version: "resnet18-tb-v1",
    });
    expect(
      resNetContext({ ...context, prediction: "TB Negative", tbModelProbability: 0.1 })
        .predicted_class_confidence,
    ).toBe(0.9);
  });
  it("rejects inconsistent primary predictions instead of fabricating context", () => {
    expect(() => resNetContext({ ...context, prediction: "TB Negative" })).toThrow("invalid");
  });
  it("handles missing keys without a request", async () => {
    vi.stubEnv("GEMINI_API_KEY", "");
    const fetcher = vi.fn();
    vi.stubGlobal("fetch", fetcher);
    await expect(analyzeXrayWithAi(image, context)).rejects.toMatchObject({ status: 503 });
    expect(fetcher).not.toHaveBeenCalled();
  });
  it("sends the same image and actual context directly to Google and validates output", async () => {
    vi.stubEnv("GEMINI_API_KEY", "test-only");
    const fetcher = vi
      .fn()
      .mockResolvedValue(
        Response.json({
          candidates: [
            { finishReason: "STOP", content: { parts: [{ text: JSON.stringify(result) }] } },
          ],
        }),
      );
    vi.stubGlobal("fetch", fetcher);
    const output = await analyzeXrayWithAi(image, context);
    expect(output.label).toBe("Tuberculosis");
    expect(output.impression).toContain("Gemini");
    const [url, options] = fetcher.mock.calls[0]!;
    expect(url).toContain("generativelanguage.googleapis.com");
    const body = JSON.parse(options.body);
    expect(body.contents[0].parts[1].inlineData.data).toBe("aGVsbG8=");
    expect(body.contents[0].parts[0].text).toContain('"predicted_class_confidence":0.89');
  });
  it("rejects invalid scores rather than clamping fabricated results", async () => {
    vi.stubEnv("GEMINI_API_KEY", "test-only");
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValue(
          Response.json({
            candidates: [
              {
                finishReason: "STOP",
                content: { parts: [{ text: JSON.stringify({ ...result, normal: 9 }) }] },
              },
            ],
          }),
        ),
    );
    await expect(analyzeXrayWithAi(image, context)).rejects.toMatchObject({ status: 422 });
  });
  it("rejects blocked or incomplete responses", async () => {
    vi.stubEnv("GEMINI_API_KEY", "test-only");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(Response.json({ candidates: [{ finishReason: "SAFETY" }] })),
    );
    await expect(analyzeXrayWithAi(image, context)).rejects.toMatchObject({ status: 422 });
  });
  it("handles Google quota and permission errors", () => {
    expect(geminiError(429).message).toContain("quota");
    expect(geminiError(403).message).toContain("API key");
  });
});
