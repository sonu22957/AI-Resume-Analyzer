import { describe, it } from "node:test";
import assert from "node:assert";
import { extractTextFromPdf } from "../services/pdf.service.ts";

describe("PDF Service Text Extraction", () => {
  it("should extract text from sample PDF buffer", async () => {
    const samplePdfString =
      "%PDF-1.4\n1 0 obj<<>>endobj\nBT /F1 12 Tf (Jane Doe Software Engineer React TypeScript) Tj ET\n%%EOF";
    const buffer = Buffer.from(samplePdfString, "latin1");

    const text = await extractTextFromPdf(buffer);
    assert.ok(text.includes("Software Engineer"));
    assert.ok(text.includes("React"));
  });
});
