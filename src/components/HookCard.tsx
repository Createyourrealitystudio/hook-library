"use client";

import { useState } from "react";
import type { HookFormula } from "@/lib/hooks-data";

export default function HookCard({ hook }: { hook: HookFormula }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div
      className="rounded-xl overflow-hidden transition-all"
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
      }}
    >
      {/* Header — always visible */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full text-left p-5 flex items-start justify-between gap-4 hover:bg-[var(--surface-hover)] transition-colors"
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            <span
              className="px-2 py-0.5 rounded text-xs font-bold"
              style={{ background: "var(--accent-dim)", color: "white" }}
            >
              {hook.code}
            </span>
            {hook.isNew && (
              <span
                className="px-1.5 py-0.5 rounded text-[10px] font-medium uppercase tracking-wide"
                style={{ background: "#1a2e1a", color: "#4ade80", border: "1px solid #166534" }}
              >
                New
              </span>
            )}
          </div>
          <h3 className="text-base font-semibold text-white">{hook.name}</h3>
          <p className="text-sm mt-1.5" style={{ color: "var(--muted)" }}>
            {hook.mechanism.length > 140 ? hook.mechanism.slice(0, 140) + "..." : hook.mechanism}
          </p>
        </div>
        <svg
          className={`w-5 h-5 shrink-0 mt-1 transition-transform ${isExpanded ? "rotate-180" : ""}`}
          style={{ color: "var(--muted)" }}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Expanded content */}
      {isExpanded && (
        <div className="px-5 pb-5 space-y-5" style={{ borderTop: "1px solid var(--border)" }}>
          {/* Formula */}
          <Section title="THE FORMULA">
            <p className="text-sm font-medium text-white italic leading-relaxed">&ldquo;{hook.formula}&rdquo;</p>
          </Section>

          {/* Mechanism */}
          <Section title="THE MECHANISM">
            <p className="text-sm leading-relaxed">{hook.mechanism}</p>
          </Section>

          {/* Open Loop */}
          <Section title="THE OPEN LOOP">
            <p className="text-sm italic" style={{ color: "var(--accent)" }}>&ldquo;{hook.openLoop}&rdquo;</p>
          </Section>

          {/* Three Channels */}
          <div className="grid md:grid-cols-3 gap-3">
            <ChannelBox icon="🎙" title="Audio Hook" content={hook.audioHook} />
            <ChannelBox icon="📝" title="Text Hook" content={hook.textHook} />
            <ChannelBox icon="👁" title="Visual Hook" content={hook.visualHook} />
          </div>

          {/* Examples */}
          <Section title="LIVE EXAMPLES">
            <div className="space-y-2">
              {hook.examples.map((ex, i) => (
                <div
                  key={i}
                  className="text-sm p-3 rounded-lg"
                  style={{ background: "var(--background)", border: "1px solid var(--border)" }}
                >
                  <span className="font-bold mr-2" style={{ color: "var(--accent)" }}>{i + 1}.</span>
                  &ldquo;{ex}&rdquo;
                </div>
              ))}
            </div>
          </Section>

          {/* Meta Grid */}
          <div className="grid sm:grid-cols-2 gap-3">
            <MetaBox label="Awareness Level" value={hook.awarenessLevel} />
            <MetaBox label="Cold vs. Warm" value={hook.coldWarm} />
            <MetaBox label="Fatigue Rate" value={hook.fatigueRate} />
            <MetaBox label="Hybrid Potential" value={hook.hybridPotential} />
          </div>

          {/* Mistakes */}
          <Section title="COMMON MISTAKES">
            <div className="space-y-1.5">
              {hook.mistakes.map((m, i) => (
                <div key={i} className="flex items-start gap-2 text-sm">
                  <span className="text-red-400 shrink-0 mt-0.5">✕</span>
                  <span>{m}</span>
                </div>
              ))}
            </div>
          </Section>
        </div>
      )}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="pt-4">
      <h4 className="text-[10px] font-bold uppercase tracking-widest mb-2" style={{ color: "var(--muted)" }}>
        {title}
      </h4>
      {children}
    </div>
  );
}

function ChannelBox({ icon, title, content }: { icon: string; title: string; content: string }) {
  return (
    <div className="p-3 rounded-lg" style={{ background: "var(--background)", border: "1px solid var(--border)" }}>
      <div className="text-xs font-semibold mb-1.5 flex items-center gap-1.5">
        <span>{icon}</span>
        <span style={{ color: "var(--accent)" }}>{title}</span>
      </div>
      <p className="text-xs leading-relaxed whitespace-pre-line" style={{ color: "var(--muted)" }}>
        {content}
      </p>
    </div>
  );
}

function MetaBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-3 rounded-lg" style={{ background: "var(--background)", border: "1px solid var(--border)" }}>
      <p className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: "var(--muted)" }}>
        {label}
      </p>
      <p className="text-xs leading-relaxed">{value}</p>
    </div>
  );
}
