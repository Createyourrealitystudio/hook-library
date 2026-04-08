"use client";

import { useState } from "react";
import { categories } from "@/lib/hooks-data";

export default function Sidebar({
  activeCategory,
  onSelectCategory,
  onSelectSection,
}: {
  activeCategory: string;
  onSelectCategory: (letter: string) => void;
  onSelectSection: (section: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const sections = [
    { id: "taxonomy", label: "Taxonomy Map" },
    { id: "categories", label: "Hook Formulas" },
    { id: "matrix", label: "Three-Channel Matrix" },
    { id: "selection", label: "Selection Framework" },
    { id: "evaluation", label: "Evaluation Protocol" },
    { id: "diagnostics", label: "Diagnostics Guide" },
    { id: "rotation", label: "Rotation System" },
    { id: "index", label: "Master Index" },
  ];

  const existingCats = categories.filter((c) => !c.isNew);
  const newCats = categories.filter((c) => c.isNew);

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg"
        style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
        aria-label="Toggle navigation"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          {isOpen ? (
            <path d="M6 6l12 12M6 18L18 6" />
          ) : (
            <path d="M3 12h18M3 6h18M3 18h18" />
          )}
        </svg>
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/60 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full z-40 w-72 overflow-y-auto transition-transform duration-200 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{
          background: "var(--surface)",
          borderRight: "1px solid var(--border)",
        }}
      >
        <div className="p-5 pt-6">
          <h1 className="text-lg font-bold tracking-tight" style={{ color: "var(--accent)" }}>
            Hook Library
          </h1>
          <p className="text-xs mt-1" style={{ color: "var(--muted)" }}>
            112 formulas &middot; 28 categories
          </p>
        </div>

        {/* Sections */}
        <nav className="px-3 pb-2">
          <p className="px-2 py-1.5 text-[10px] font-semibold uppercase tracking-widest" style={{ color: "var(--muted)" }}>
            Sections
          </p>
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => {
                onSelectSection(s.id);
                setIsOpen(false);
              }}
              className="w-full text-left px-3 py-1.5 rounded-md text-sm transition-colors hover:text-white"
              style={{ color: "var(--muted)" }}
            >
              {s.label}
            </button>
          ))}
        </nav>

        {/* Expanded Categories */}
        <nav className="px-3 pb-2">
          <p className="px-2 py-1.5 mt-3 text-[10px] font-semibold uppercase tracking-widest" style={{ color: "var(--muted)" }}>
            Expanded (A–I)
          </p>
          {existingCats.map((cat) => (
            <button
              key={cat.letter}
              onClick={() => {
                onSelectCategory(cat.letter);
                setIsOpen(false);
              }}
              className={`w-full text-left px-3 py-1.5 rounded-md text-sm flex items-center gap-2 transition-colors ${
                activeCategory === cat.letter ? "text-white" : ""
              }`}
              style={{
                background: activeCategory === cat.letter ? "var(--surface-hover)" : "transparent",
                color: activeCategory === cat.letter ? "var(--accent)" : "var(--muted)",
              }}
            >
              <span
                className="w-6 h-6 rounded flex items-center justify-center text-xs font-bold shrink-0"
                style={{
                  background: activeCategory === cat.letter ? "var(--accent-dim)" : "var(--border)",
                  color: activeCategory === cat.letter ? "white" : "var(--muted)",
                }}
              >
                {cat.letter}
              </span>
              <span className="truncate">{cat.name}</span>
            </button>
          ))}
        </nav>

        <nav className="px-3 pb-6">
          <p className="px-2 py-1.5 mt-3 text-[10px] font-semibold uppercase tracking-widest" style={{ color: "var(--muted)" }}>
            New Categories (J–AB)
          </p>
          {newCats.map((cat) => (
            <button
              key={cat.letter}
              onClick={() => {
                onSelectCategory(cat.letter);
                setIsOpen(false);
              }}
              className={`w-full text-left px-3 py-1.5 rounded-md text-sm flex items-center gap-2 transition-colors ${
                activeCategory === cat.letter ? "text-white" : ""
              }`}
              style={{
                background: activeCategory === cat.letter ? "var(--surface-hover)" : "transparent",
                color: activeCategory === cat.letter ? "var(--accent)" : "var(--muted)",
              }}
            >
              <span
                className="w-6 h-6 rounded flex items-center justify-center text-[10px] font-bold shrink-0"
                style={{
                  background: activeCategory === cat.letter ? "var(--accent-dim)" : "var(--border)",
                  color: activeCategory === cat.letter ? "white" : "var(--muted)",
                }}
              >
                {cat.letter}
              </span>
              <span className="truncate">{cat.name}</span>
            </button>
          ))}
        </nav>
      </aside>
    </>
  );
}
