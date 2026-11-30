"use client";

import { useEffect, useState, type ChangeEvent } from "react";
import { createWorker, PSM } from "tesseract.js";
import { useRouter } from "next/navigation";
import { medicines } from "../data/medicines";

type Match = {
  medicine: (typeof medicines)[number];
  score: number;
};

// Normalize text for more flexible matching.
function normalizeText(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]/g, "");
}

// Calculate the difference between two strings.
function levenshteinDistance(a: string, b: string): number {
  const matrix: number[][] = [];

  for (let i = 0; i <= b.length; i++) {
    matrix[i] = [i];
  }

  for (let j = 0; j <= a.length; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }

  return matrix[b.length][a.length];
}

function similarity(a: string, b: string): number {
  if (!a || !b) return 0;

  const distance = levenshteinDistance(a, b);

  return 1 - distance / Math.max(a.length, b.length);
}

// Create three enhanced image versions.
function prepareImageVariants(file: File): Promise<HTMLCanvasElement[]> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    const objectUrl = URL.createObjectURL(file);

    image.onload = () => {
      URL.revokeObjectURL(objectUrl);

      const maxDimension = Math.max(image.width, image.height);
      const scale = Math.min(3, 2200 / maxDimension);

      const width = Math.max(1, Math.round(image.width * scale));
      const height = Math.max(1, Math.round(image.height * scale));

      // VERSION 1: Enhanced color image.
      const colorCanvas = document.createElement("canvas");
      colorCanvas.width = width;
      colorCanvas.height = height;

      const colorContext = colorCanvas.getContext("2d");

      if (!colorContext) {
        reject(new Error("Could not process color image."));
        return;
      }

      colorContext.imageSmoothingEnabled = true;
      colorContext.imageSmoothingQuality = "high";
      colorContext.filter =
        "contrast(1.45) brightness(1.08) saturate(0.8)";

      colorContext.drawImage(image, 0, 0, width, height);
      colorContext.filter = "none";

      // VERSION 2: Grayscale and sharpened image.
      const grayCanvas = document.createElement("canvas");
      grayCanvas.width = width;
      grayCanvas.height = height;

      const grayContext = grayCanvas.getContext("2d");

      if (!grayContext) {
        reject(new Error("Could not process grayscale image."));
        return;
      }

      grayContext.drawImage(colorCanvas, 0, 0);

      const imageData = grayContext.getImageData(
        0,
        0,
        width,
        height
      );

      const pixels = imageData.data;

      const grayscale = new Uint8Array(width * height);

      // Convert to grayscale.
      for (let i = 0; i < width * height; i++) {
        const index = i * 4;

        const gray =
          0.299 * pixels[index] +
          0.587 * pixels[index + 1] +
          0.114 * pixels[index + 2];

        grayscale[i] = gray;
      }

      // Sharpen edges while preserving grayscale.
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const i = y * width + x;

          let value = grayscale[i];

          if (
            x > 0 &&
            x < width - 1 &&
            y > 0 &&
            y < height - 1
          ) {
            const center = grayscale[i];
            const top = grayscale[i - width];
            const bottom = grayscale[i + width];
            const left = grayscale[i - 1];
            const right = grayscale[i + 1];

            value =
              center * 1.8 -
              (top + bottom + left + right) * 0.2;
          }

          const finalValue = Math.max(
            0,
            Math.min(255, Math.round(value))
          );

          const index = i * 4;

          pixels[index] = finalValue;
          pixels[index + 1] = finalValue;
          pixels[index + 2] = finalValue;
          pixels[index + 3] = 255;
        }
      }

      grayContext.putImageData(imageData, 0, 0);

      // VERSION 3: Adaptive black-and-white image.
      const binaryCanvas = document.createElement("canvas");
      binaryCanvas.width = width;
      binaryCanvas.height = height;

      const binaryContext = binaryCanvas.getContext("2d");

      if (!binaryContext) {
        reject(new Error("Could not create binary image."));
        return;
      }

      const sourceData = grayContext.getImageData(
        0,
        0,
        width,
        height
      ).data;

      const binaryData = binaryContext.createImageData(
        width,
        height
      );

      const output = binaryData.data;

      // Integral image for local brightness calculations.
      const integralWidth = width + 1;

      const integral = new Float64Array(
        integralWidth * (height + 1)
      );

      for (let y = 1; y <= height; y++) {
        let rowSum = 0;

        for (let x = 1; x <= width; x++) {
          const pixel =
            sourceData[((y - 1) * width + (x - 1)) * 4];

          rowSum += pixel;

          integral[y * integralWidth + x] =
            integral[(y - 1) * integralWidth + x] + rowSum;
        }
      }

      const radius = Math.max(
        8,
        Math.round(Math.min(width, height) * 0.012)
      );

      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const x1 = Math.max(0, x - radius);
          const y1 = Math.max(0, y - radius);
          const x2 = Math.min(width, x + radius + 1);
          const y2 = Math.min(height, y + radius + 1);

          const area = (x2 - x1) * (y2 - y1);

          const sum =
            integral[y2 * integralWidth + x2] -
            integral[y1 * integralWidth + x2] -
            integral[y2 * integralWidth + x1] +
            integral[y1 * integralWidth + x1];

          const localMean = sum / area;

          const pixel =
            sourceData[(y * width + x) * 4];

          const threshold = localMean - 8;

          const value = pixel > threshold ? 255 : 0;

          const index = (y * width + x) * 4;

          output[index] = value;
          output[index + 1] = value;
          output[index + 2] = value;
          output[index + 3] = 255;
        }
      }

      binaryContext.putImageData(binaryData, 0, 0);

      resolve([
        colorCanvas,
        grayCanvas,
        binaryCanvas,
      ]);
    };

    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Could not load this image."));
    };

    image.src = objectUrl;
  });
}

// Search the medicine database using OCR text.
function findMatches(text: string): Match[] {
  const normalizedText = normalizeText(text);

  const words = text
    .toLowerCase()
    .match(/[a-z0-9]+/g) || [];

  const results: Match[] = [];

  for (const medicine of medicines) {
    const possibleNames = [
      medicine.name,
      medicine.genericName,
      ...(medicine.aliases || []),
    ].filter(Boolean);

    let bestScore = 0;

    for (const name of possibleNames) {
      const normalizedName = normalizeText(name);

      if (!normalizedName) continue;

      // Exact phrase match.
      if (normalizedText.includes(normalizedName)) {
        bestScore = Math.max(bestScore, 100);
        continue;
      }

      // Match individual words in medicine names.
      const nameWords = name
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter((word) => word.length >= 4)
        .map(normalizeText);

      for (const nameWord of nameWords) {
        for (const textWord of words) {
          if (textWord.length < 4) continue;

          if (nameWord === textWord) {
            bestScore = Math.max(bestScore, 95);
            continue;
          }

          if (Math.abs(nameWord.length - textWord.length) > 2) {
            continue;
          }

          const score = similarity(nameWord, textWord) * 100;

          if (score >= 82) {
            bestScore = Math.max(bestScore, score);
          }
        }
      }
    }

    if (bestScore >= 82) {
      results.push({
        medicine,
        score: Math.round(bestScore),
      });
    }
  }

  return results.sort((a, b) => b.score - a.score);
}

export default function IdentifyMedicine() {
  const router = useRouter();

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState("");
  const [extractedText, setExtractedText] = useState("");
  const [matches, setMatches] = useState<Match[]>([]);
  const [error, setError] = useState("");

  // Manage image preview.
  useEffect(() => {
    if (!file) {
      setPreview("");
      return;
    }

    const url = URL.createObjectURL(file);

    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [file]);

  // Handle image upload.
  function handleFileChange(
    event: ChangeEvent<HTMLInputElement>
  ) {
    const selectedFile = event.target.files?.[0];

    setError("");
    setExtractedText("");
    setMatches([]);
    setProgress("");

    if (!selectedFile) {
      setFile(null);
      return;
    }

    if (!selectedFile.type.startsWith("image/")) {
      setError("Please upload an image file.");
      setFile(null);
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setError("Image size must be less than 10 MB.");
      setFile(null);
      return;
    }

    setFile(selectedFile);
  }

  // Main medicine identification function.
  async function identifyMedicine() {
    if (!file) {
      setError("Please upload a medicine package photo first.");
      return;
    }

    let worker: Awaited<ReturnType<typeof createWorker>> | null = null;

    setLoading(true);
    setError("");
    setMatches([]);
    setExtractedText("");

    try {
      setProgress("Enhancing image in three different ways...");

      const enhancedImages = await prepareImageVariants(file);

      setProgress("Starting text recognition...");

      worker = await createWorker("eng");

      const allText: string[] = [];

      const recognitionModes = [
        PSM.SPARSE_TEXT,
        PSM.AUTO,
        PSM.SINGLE_BLOCK,
      ];

      // Run OCR on all three enhanced images.
      for (let i = 0; i < enhancedImages.length; i++) {
        setProgress(
          `Reading enhanced image ${i + 1} of ${enhancedImages.length}...`
        );

        await worker.setParameters({
          tessedit_pageseg_mode: recognitionModes[i],
        });

        const result = await worker.recognize(enhancedImages[i]);

        allText.push(result.data.text);
      }

      // Combine text from all OCR passes.
      const combinedText = allText.join("\n");

      setExtractedText(combinedText);

      setProgress("Matching medicine names...");

      const foundMatches = findMatches(combinedText);

      setMatches(foundMatches);

      if (foundMatches.length === 0) {
        setProgress(
          "No close match found. Try a clearer, closer photo of the medicine name."
        );
      } else {
        setProgress("Text recognition completed.");
      }
    } catch (err) {
      console.error("Medicine identification error:", err);

      setError(
        "Something went wrong while reading the image. Please try another photo."
      );

      setProgress("");
    } finally {
      if (worker) {
        await worker.terminate();
      }

      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10">
      <div className="mx-auto max-w-3xl">
        <a
          href="/"
          className="text-sm font-medium text-teal-700 hover:underline"
        >
          ← Back to Home
        </a>

        <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm sm:p-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Identify Medicine
          </h1>

          <p className="mt-3 text-slate-600">
            Upload a photo of a medicine package. MediGuide will
            enhance the image, read visible text, and search its
            medicine database for possible matches.
          </p>

          <div className="mt-7 rounded-xl border-2 border-dashed border-teal-200 bg-teal-50 p-6">
            <label
              htmlFor="medicine-image"
              className="block cursor-pointer text-center"
            >
              <span className="text-lg font-semibold text-slate-800">
                Upload medicine photo
              </span>

              <span className="mt-2 block text-sm text-slate-600">
                JPG, PNG or WEBP · Maximum 10 MB
              </span>

              <span className="mt-4 inline-block rounded-lg bg-teal-700 px-5 py-3 font-semibold text-white">
                Choose Image
              </span>
            </label>

            <input
              id="medicine-image"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>

          {preview && (
            <div className="mt-6">
              <h2 className="mb-3 font-semibold text-slate-800">
                Image preview
              </h2>

              <img
                src={preview}
                alt="Uploaded medicine package"
                className="max-h-80 w-full rounded-xl border border-slate-200 object-contain"
              />
            </div>
          )}

          {error && (
            <p className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            onClick={identifyMedicine}
            disabled={!file || loading}
            className="mt-6 w-full rounded-xl bg-teal-700 px-5 py-3 font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Identifying..." : "Identify Medicine"}
          </button>

          {progress && (
            <p className="mt-4 text-center text-sm text-teal-800">
              {progress}
            </p>
          )}

          {matches.length > 0 && (
            <div className="mt-8">
              <h2 className="text-xl font-bold text-slate-900">
                Possible Matches
              </h2>

              <p className="mt-2 text-sm text-slate-600">
                These are text-based matches from the MediGuide
                database. Check the package carefully to confirm.
              </p>

              <div className="mt-4 space-y-3">
                {matches.map(({ medicine, score }) => (
                  <div
                    key={medicine.id}
                    className="rounded-xl border border-slate-200 p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-bold text-slate-900">
                          {medicine.name}
                        </h3>

                        <p className="mt-1 text-sm text-slate-600">
                          {medicine.genericName}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          {medicine.category}
                        </p>
                      </div>

                      <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">
                        Text match: {score}%
                      </span>
                    </div>

                    <button
                      onClick={() =>
                        router.push(`/medicines/${medicine.id}`)
                      }
                      className="mt-4 rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800"
                    >
                      View Medicine Details
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {extractedText && (
            <details className="mt-7 rounded-xl border border-slate-200 p-4">
              <summary className="cursor-pointer font-semibold text-slate-800">
                View extracted text
              </summary>

              <pre className="mt-3 whitespace-pre-wrap break-words text-sm text-slate-600">
                {extractedText}
              </pre>
            </details>
          )}

          <div className="mt-8 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
            <strong>Important safety note:</strong> This feature is
            experimental and may identify a medicine incorrectly.
            Text similarity is not proof of medicine identity.
            Always verify the medicine name and packaging with a
            pharmacist or healthcare professional. Never take
            medicine based only on this result.
          </div>
        </div>
      </div>
    </main>
  );
}