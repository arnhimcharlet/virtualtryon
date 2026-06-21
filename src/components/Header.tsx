"use client";

export default function Header() {
  return (
    <header className="w-full">
      <div className="bg-black text-white text-center text-xs tracking-[0.2em] uppercase py-2.5">
        Fashion AI — Virtual Try-On
      </div>
      <div className="max-w-6xl mx-auto px-6 py-6">
        <h1 className="text-3xl font-bold tracking-tight">Style Transfer</h1>
        <p className="text-gray-500 mt-1 text-sm">
          Upload a person photo and a clothing item to generate a realistic preview
        </p>
      </div>
    </header>
  );
}
