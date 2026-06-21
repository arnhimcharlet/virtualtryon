"use client";

import { useState, useEffect, useCallback } from "react";
import Header from "@/components/Header";
import UploadZone from "@/components/UploadZone";
import ResultCard from "@/components/ResultCard";

const WEBHOOK_URL =
  "https://arnhimcharlet.app.n8n.cloud/webhook/8983f3a1-f8e3-4254-bb78-98d661ca5002";
const TIMEOUT_MS = 90000;

export default function Home() {
  const [image1, setImage1] = useState<File | null>(null);
  const [image2, setImage2] = useState<File | null>(null);
  const [preview1, setPreview1] = useState("");
  const [preview2, setPreview2] = useState("");
  const [resultUrl, setResultUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    return () => {
      if (preview1) URL.revokeObjectURL(preview1);
      if (preview2) URL.revokeObjectURL(preview2);
      if (resultUrl) URL.revokeObjectURL(resultUrl);
    };
  }, [preview1, preview2, resultUrl]);

  const handleFileSelect1 = useCallback((file: File) => {
    setImage1(file);
    setPreview1((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return URL.createObjectURL(file);
    });
  }, []);

  const handleFileSelect2 = useCallback((file: File) => {
    setImage2(file);
    setPreview2((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return URL.createObjectURL(file);
    });
  }, []);

  const handleRemove1 = useCallback(() => {
    setImage1(null);
    setPreview1((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return "";
    });
  }, []);

  const handleRemove2 = useCallback(() => {
    setImage2(null);
    setPreview2((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return "";
    });
  }, []);

  const handleSubmit = useCallback(async () => {
    if (!image1 || !image2) return;

    setLoading(true);
    setError("");
    setResultUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return "";
    });

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);

    try {
      const formData = new FormData();
      formData.append("image1", image1);
      formData.append("image2", image2);

      const response = await fetch(WEBHOOK_URL, {
        method: "POST",
        body: formData,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`Server responded with status ${response.status}`);
      }

      const contentType = response.headers.get("content-type") || "";

      const isImage = contentType.startsWith("image/");

      if (!isImage) {
        const text = await response.text();
        let msg: string;
        try {
          const json = JSON.parse(text);
          msg = json.message || json.error || JSON.stringify(json);
        } catch {
          msg = text || `Server returned ${response.status} with Content-Type "${contentType}" but the body was empty. This usually means the n8n webhook is not configured to return a binary image. Check the "Respond to Webhook" node in the n8n workflow.`;
        }
        throw new Error(msg);
      }

      const blob = await response.blob();

      if (blob.size < 10) {
        throw new Error("Server returned an empty result. The image generation may have failed.");
      }

      const url = URL.createObjectURL(blob);
      setResultUrl(url);
    } catch (err: unknown) {
      clearTimeout(timeoutId);
      if (err instanceof Error && err.name === "AbortError") {
        setError("Request timed out. The server took too long to respond.");
      } else if (err instanceof TypeError) {
        setError(
          "Could not reach the server. You appear to be offline or the service is unavailable."
        );
      } else {
        setError(
          err instanceof Error ? err.message : "An unexpected error occurred"
        );
      }
    } finally {
      setLoading(false);
    }
  }, [image1, image2]);

  const canGenerate = image1 !== null && image2 !== null;

  return (
    <>
      <Header />
      <main className="flex-1 max-w-6xl mx-auto w-full px-6 pb-16">
        <div className="flex flex-col md:flex-row gap-8 mt-6">
          <UploadZone
            label="Person"
            subtitle="Upload a full-body or half-body photo"
            file={image1}
            previewUrl={preview1}
            onFileSelect={handleFileSelect1}
            onRemove={handleRemove1}
          />
          <UploadZone
            label="Clothing"
            subtitle="Upload the clothing item to try on"
            file={image2}
            previewUrl={preview2}
            onFileSelect={handleFileSelect2}
            onRemove={handleRemove2}
          />
        </div>

        <div className="flex justify-center mt-8">
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!canGenerate || loading}
            className="rounded-full bg-black text-white text-sm font-medium px-10 py-3 transition-all disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-80"
          >
            {loading ? "Generating..." : "Generate"}
          </button>
        </div>

        <ResultCard
          resultUrl={resultUrl}
          loading={loading}
          error={error}
          onRetry={handleSubmit}
        />
      </main>
    </>
  );
}
