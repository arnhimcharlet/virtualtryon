"use client";

import type { User } from "@supabase/supabase-js";

interface HeaderProps {
  user: User | null;
  onLogout: () => void;
}

export default function Header({ user, onLogout }: HeaderProps) {
  return (
    <header className="w-full">
      <div className="bg-black text-white text-center text-xs tracking-[0.2em] uppercase py-2.5 flex items-center justify-center gap-4">
        <span>Fashion AI — Virtual Try-On</span>
        {user && (
          <button
            type="button"
            onClick={onLogout}
            className="underline underline-offset-2 hover:no-underline text-[11px]"
          >
            Sign out
          </button>
        )}
      </div>
      <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Style Transfer</h1>
          <p className="text-gray-500 mt-1 text-sm">
            Upload a person photo and a clothing item to generate a realistic preview
          </p>
        </div>
        {user && (
          <div className="text-right text-sm text-gray-500">
            <span className="font-medium text-black">{user.user_metadata.full_name || user.email}</span>
          </div>
        )}
      </div>
    </header>
  );
}
