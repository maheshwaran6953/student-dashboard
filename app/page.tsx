// app/page.tsx
'use client';

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-indigo-700 mb-6">
          Student Dashboard
        </h1>
        <p className="text-xl text-gray-600">
          Day 4 complete — Supabase connected successfully!
        </p>
        <p className="mt-4 text-sm text-gray-500">
          Next: Creating students table in Supabase
        </p>
      </div>
    </div>
  );
}