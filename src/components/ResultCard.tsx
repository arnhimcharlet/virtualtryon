"use client";

interface ResultCardProps {
  resultUrl: string;
  loading: boolean;
  error: string;
  onRetry: () => void;
}

export default function ResultCard({
  resultUrl,
  loading,
  error,
  onRetry,
}: ResultCardProps) {
  if (loading) {
    return (
      <div className="w-full max-w-lg mx-auto mt-10">
        <p className="text-sm font-medium mb-3 text-gray-600 uppercase tracking-wide text-center">
          Result
        </p>
        <div className="rounded-[24px] border border-gray-200 bg-[#F5F5F5] overflow-hidden">
          <div className="aspect-[4/5] flex flex-col items-center justify-center gap-4 animate-pulse">
            <div className="w-10 h-10 border-2 border-gray-300 border-t-black rounded-full animate-spin" />
            <p className="text-sm text-gray-500">Generating result...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full max-w-lg mx-auto mt-10">
        <p className="text-sm font-medium mb-3 text-gray-600 uppercase tracking-wide text-center">
          Result
        </p>
        <div className="rounded-[24px] border border-red-200 bg-red-50 p-8 text-center">
          <p className="text-sm text-red-600 mb-4">{error}</p>
          <button
            type="button"
            onClick={onRetry}
            className="rounded-full bg-black text-white text-sm px-6 py-2.5 hover:opacity-80 transition-opacity"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!resultUrl) {
    return (
      <div className="w-full max-w-lg mx-auto mt-10">
        <p className="text-sm font-medium mb-3 text-gray-600 uppercase tracking-wide text-center">
          Result
        </p>
        <div className="rounded-[24px] border border-dashed border-gray-300 bg-[#F5F5F5] aspect-[4/5] flex items-center justify-center">
          <p className="text-sm text-gray-400">Your result will appear here</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-lg mx-auto mt-10">
      <p className="text-sm font-medium mb-3 text-gray-600 uppercase tracking-wide text-center">
        Result
      </p>
      <div className="rounded-[24px] border border-gray-200 bg-[#F5F5F5] overflow-hidden">
        <div className="aspect-[4/5] relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={resultUrl}
            alt="Generated result"
            className="absolute inset-0 w-full h-full object-contain"
          />
        </div>
        <div className="p-4 flex justify-center border-t border-gray-200">
          <a
            href={resultUrl}
            download="generated-result.png"
            className="rounded-full bg-black text-white text-sm px-8 py-2.5 hover:opacity-80 transition-opacity inline-flex items-center gap-2"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download
          </a>
        </div>
      </div>
    </div>
  );
}
