"use client";

import { useRef, useCallback } from "react";

const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];

interface UploadZoneProps {
  label: string;
  subtitle: string;
  file: File | null;
  previewUrl: string;
  onFileSelect: (file: File) => void;
  onRemove: () => void;
}

export default function UploadZone({
  label,
  subtitle,
  file,
  previewUrl,
  onFileSelect,
  onRemove,
}: UploadZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClick = useCallback(() => {
    inputRef.current?.click();
  }, []);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const f = e.target.files?.[0];
      if (!f) return;
      if (!ACCEPTED_TYPES.includes(f.type)) {
        alert("Unsupported format. Please upload JPG, PNG, or WebP.");
        return;
      }
      onFileSelect(f);
      e.target.value = "";
    },
    [onFileSelect]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      const f = e.dataTransfer.files?.[0];
      if (!f) return;
      if (!ACCEPTED_TYPES.includes(f.type)) {
        alert("Unsupported format. Please upload JPG, PNG, or WebP.");
        return;
      }
      onFileSelect(f);
    },
    [onFileSelect]
  );

  return (
    <div className="flex-1">
      <p className="text-sm font-medium mb-2 text-gray-600 uppercase tracking-wide">
        {label}
      </p>
      <p className="text-xs text-gray-400 mb-3">{subtitle}</p>

      {file ? (
        <div className="relative">
          <div className="overflow-hidden rounded-[24px] border border-gray-200 bg-[#F5F5F5]">
            <div className="aspect-[4/5] relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewUrl}
                alt={file.name}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
            <div className="p-3 flex items-center justify-between border-t border-gray-200">
              <span className="text-xs text-gray-500 truncate max-w-[70%]">
                {file.name}
              </span>
              <button
                type="button"
                onClick={onRemove}
                className="text-xs text-gray-500 hover:text-black transition-colors"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div
          onClick={handleClick}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          className="rounded-[24px] border-2 border-dashed border-gray-300 bg-[#F5F5F5] aspect-[4/5] flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-gray-400 transition-colors"
        >
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-gray-400"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="17 8 12 3 7 8" />
            <line x1="12" y1="3" x2="12" y2="15" />
          </svg>
          <span className="text-sm text-gray-500">Click or drag to upload</span>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp"
        className="hidden"
        onChange={handleChange}
      />
    </div>
  );
}
