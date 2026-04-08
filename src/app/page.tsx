"use client";

import { useState, useMemo, useRef } from "react";
import { categories, masterIndex } from "../lib/hooks-data";
import Sidebar from "../components/Sidebar";
import HookCard from "../components/HookCard";
import SearchBar from "../components/SearchBar";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("A");
  const [activeSection, setActiveSection] = useState("categories");
  const [search, setSearch] = useState("");
  const mainRef = useRef<HTMLDivElement>(null);

  const handleSelectCategory = (letter: string) => {
    setActiveCategory(letter);
    setActiveSection("categories");
    setSearch("");
    mainRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectSection = (section: string) => {
    setActiveSection(section);
    setSearch("");
    mainRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentCategory = categories.find((c) => c.letter === activeCategory);

  const searchResults = useMemo(() => {
    if (!search.trim()) return null;
    const q = search.toLowerCase();
    return categories.flatMap((cat) =>
      cat.formulas
        .filter(
          (f) =>
            f.name.toLowerCase().includes(q) ||
            f.code.toLowerCase().includes(q) ||
            f.formula.toLowerCase().includes(q) ||
            f.mechanism.toLowerCase().includes(q) ||
            f.examples.some((e) => e.toLowerCase().includes(q))
        )
        .map((f) => ({ ...f, categoryName: cat.name, categoryLetter: cat.letter }))
    );
  }, [search]);

  return (
    <div className="flex h-screen">
      <Sidebar
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        onSelectSection={handleSelectSection}
      />

      <main ref={mainRef} className="flex-1 lg:ml-72 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-20">
          <div className="mb-8 pl-10 lg:pl-0">
            <SearchBar value={search} onChange={setSearch} />
          </div>

          {searchResults !== null ? (
            <div>
              <p className="text-sm mb-4" style={{ color: "var(--muted)" }}>
                {searchResults.length} result{searchResults.length !== 1 ? "s" : ""} for &ldquo;{search}&rdquo;
              </p>
              <div className="space-y-3">
                {searchResults.map((hook) => (
                  <div key={hook.code}>
                    <p className="text-[10px] uppercase tracking-widest mb-1.5 font-semibold" style={{ color: "var(--muted)" }}>
                      {hook.categoryLetter} &mdash; {hook.categoryName}
                    </p>
                    <HookCard hook={hook} />
                  </div>
                ))}
                {searchResults.length === 0 && (
                  <p className="text-center py-12" style={{ color: "var(--muted)" }}>No hooks match your search.</p>
                )}
              </div>
            </div>
          ) : activeSection === "categories" && currentCategory ? (
            <div>
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-10 h-10 rounded-lg flex items-center justify-center text-lg font-black" style={{ background: "var(--accent-dim)", color: "white" }}>
                    {currentCategory.letter}
                  </span>
                  <div>
                    <h2 className="text-xl font-bold text-white">{currentCategory.name}</h2>
                    {currentCategory.isNew && (
                      <span className="text-[10px] uppercase tracking-wide font-semibold" style={{ color: "#4ade80" }}>New Category</span>
                    )}
                  </div>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{currentCategory.description}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="px-3 py-1.5 rounded-full text-xs" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
                    <span style={{ color: "var(--muted)" }}>Mechanism:</span> <span className="text-white">{currentCategory.primaryMechanism.split(' — ')[0]}</span>
                  </span>
                </div>
              </div>
              <div className="space-y-3">
                {currentCategory.formulas.map((hook) => (
                  <HookCard key={hook.code} hook={hook} />
                ))}
              </div>
            </div>
          ) : activeSection === "taxonomy" ? (
            <TaxonomyView />
          ) : activeSection === "matrix" ? (
            <MatrixView />
          ) : activeSection === "selection" ? (
            <SelectionView />
          ) : activeSection === "evaluation" ? (
            <EvaluationView />
          ) : activeSection === "diagnostics" ? (
            <DiagnosticsView />
          ) : activeSection === "rotation" ? (
            <RotationView />
          ) : activeSection === "index" ? (
            <IndexView />
          ) : null}
        </div>
      </main>
    </div>
  );
}

function TaxonomyView() {
  const existing = categories.filter(c => !c.isNew);
  const fresh = categories.filter(c => c.isNew);
  return (
    <div>
      <h2 className="text-xl font-bold text-white mb-2">Expanded Hook Taxonomy Map</h2>
      <p className="text-sm mb-6" style={{ color: "var(--muted)" }}>Complete architecture: every category, its mechanism, and formula count.</p>

      <h3 className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "var(--accent)" }}>Existing Categories — Expanded</h3>
      <div className="overflow-x-auto mb-8">
        <table className="w-full text-xs" style={{ borderCollapse: "collapse" }}>
          <thead><tr style={{ borderBottom: "1px solid var(--border)" }}><th className="p-2 text-left" style={{ color: "var(--muted)" }}>Cat</th><th className="p-2 text-left" style={{ color: "var(--muted)" }}>Name</th><th className="p-2 text-left" style={{ color: "var(--muted)" }}>Added</th><th className="p-2 text-left" style={{ color: "var(--muted)" }}>Mechanism</th></tr></thead>
          <tbody>{existing.map(c => <tr key={c.letter} style={{ borderBottom: "1px solid var(--border)" }}><td className="p-2 font-bold" style={{ color: "var(--accent)" }}>{c.letter}</td><td className="p-2 text-white">{c.name}</td><td className="p-2">{c.formulas.length}</td><td className="p-2" style={{ color: "var(--muted)" }}>{c.primaryMechanism.split(' — ')[0]}</td></tr>)}</tbody>
        </table>
      </div>

      <h3 className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "#4ade80" }}>New Categories</h3>
      <div className="overflow-x-auto mb-8">
        <table className="w-full text-xs" style={{ borderCollapse: "collapse" }}>
          <thead><tr style={{ borderBottom: "1px solid var(--border)" }}><th className="p-2 text-left" style={{ color: "var(--muted)" }}>Cat</th><th className="p-2 text-left" style={{ color: "var(--muted)" }}>Name</th><th className="p-2 text-left" style={{ color: "var(--muted)" }}>Formulas</th><th className="p-2 text-left" style={{ color: "var(--muted)" }}>Mechanism</th></tr></thead>
          <tbody>{fresh.map(c => <tr key={c.letter} style={{ borderBottom: "1px solid var(--border)" }}><td className="p-2 font-bold" style={{ color: "#4ade80" }}>{c.letter}</td><td className="p-2 text-white">{c.name}</td><td className="p-2">{c.formulas.length}</td><td className="p-2" style={{ color: "var(--muted)" }}>{c.primaryMechanism.split(' — ')[0]}</td></tr>)}</tbody>
        </table>
      </div>

      <div className="p-4 rounded-lg" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
        <h4 className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "var(--accent)" }}>Key Distinctions</h4>
        <ul className="space-y-2 text-xs" style={{ color: "var(--muted)" }}>
          {[
            ["Specificity (A) vs Data (P)", "Personal results vs external findings"],
            ["Contrarian (E) vs Reframe (L)", "\"You're wrong\" vs \"look from this angle\""],
            ["Contrarian (E) vs Challenge (M)", "World beliefs vs self beliefs"],
            ["Social Proof (F) vs Authority (J)", "Others' results vs creator's position"],
            ["Aspiration (G) vs Future Pacing (U)", "Shows outcome vs places viewer inside it"],
            ["Relatable (H) vs Permission (N)", "Creates recognition vs creates relief"],
            ["Warning (C) vs Stakes (Q)", "\"You're making a mistake\" vs \"here's what you lose\""],
          ].map(([title, desc], i) => (
            <li key={i}><strong className="text-white">{title}:</strong> {desc}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function MatrixView() {
  const data = [
    { cat: "A", name: "Specificity", strongest: "Text", weakest: "Visual", muted: "Large number on screen", audio: "Say number first, slowly", frame: "Number dominates" },
    { cat: "B", name: "Identity", strongest: "Audio", weakest: "Visual", muted: "Identity label bold", audio: "Name identity first", frame: "\"For [X]\" text" },
    { cat: "C", name: "Mistake", strongest: "Audio", weakest: "Visual", muted: "Warning colors + text", audio: "Urgent vocal tone", frame: "Warning + text" },
    { cat: "D", name: "Curiosity", strongest: "Audio+Text", weakest: "Visual", muted: "Teaser text \"...\"", audio: "Conspiratorial tone", frame: "Blurred elements" },
    { cat: "E", name: "Contrarian", strongest: "Audio", weakest: "Visual", muted: "Bold statement", audio: "Confident, declarative", frame: "Crossed-out text" },
    { cat: "F", name: "Social Proof", strongest: "Visual", weakest: "Audio", muted: "Screenshot/proof", audio: "Quote verbally", frame: "Result metric" },
    { cat: "G", name: "Aspiration", strongest: "Visual", weakest: "Text", muted: "Image + one line", audio: "Sensory description", frame: "Lifestyle image" },
    { cat: "H", name: "Relatable", strongest: "Audio", weakest: "Visual", muted: "Monologue text", audio: "Casual, confessional", frame: "Thought bubble" },
    { cat: "I", name: "Visual-First", strongest: "Visual", weakest: "Audio", muted: "Already optimized", audio: "Add sound effect", frame: "Already optimized" },
    { cat: "J", name: "Authority", strongest: "Audio", weakest: "Visual", muted: "Credential text", audio: "State experience first", frame: "Number + years" },
    { cat: "K", name: "Urgency", strongest: "Text", weakest: "Visual", muted: "Deadline text", audio: "Urgent pacing", frame: "Countdown" },
    { cat: "L", name: "Reframe", strongest: "Audio+Text", weakest: "Visual", muted: "Old → New", audio: "Vocal shift at pivot", frame: "old ≠ new" },
    { cat: "M", name: "Challenge", strongest: "Audio", weakest: "Visual", muted: "Question bold", audio: "Direct tone", frame: "Question fills frame" },
    { cat: "N", name: "Permission", strongest: "Audio", weakest: "Visual", muted: "Validation text", audio: "Warm delivery", frame: "\"It's okay...\"" },
    { cat: "O", name: "Comparison", strongest: "Visual", weakest: "Audio", muted: "Side-by-side", audio: "Vocal contrast", frame: "Split / vs." },
    { cat: "P", name: "Data", strongest: "Text", weakest: "Audio", muted: "Large number", audio: "State, pause, repeat", frame: "Stat dominates" },
    { cat: "Q", name: "Stakes", strongest: "Audio", weakest: "Visual", muted: "Consequence text", audio: "Gravity, slower", frame: "\"At stake:\"" },
    { cat: "R", name: "Process", strongest: "Text", weakest: "Visual", muted: "\"Step 1:\"", audio: "Promise step count", frame: "Numbered list" },
    { cat: "T", name: "Confession", strongest: "Audio", weakest: "Visual", muted: "\"I was wrong...\"", audio: "Vulnerable tone", frame: "Admission text" },
    { cat: "V", name: "Micro-Story", strongest: "Audio", weakest: "Visual", muted: "Story 2-3 lines", audio: "Vocal dynamics", frame: "Key fact" },
    { cat: "W", name: "Definition", strongest: "Text", weakest: "Audio", muted: "Old → New def", audio: "\"X ≠ Y, X = Z\"", frame: "Dictionary style" },
    { cat: "X", name: "Numbers", strongest: "Text", weakest: "Audio", muted: "Calculation shown", audio: "Walk through math", frame: "Shocking number" },
  ];
  return (
    <div>
      <h2 className="text-xl font-bold text-white mb-2">Three-Channel Hook Matrix</h2>
      <p className="text-sm mb-6" style={{ color: "var(--muted)" }}>How each category performs across visual, audio, and text — with adjustments for muted, audio-only, and first-frame-only viewing.</p>
      <div className="overflow-x-auto">
        <table className="w-full text-[11px]" style={{ borderCollapse: "collapse" }}>
          <thead><tr style={{ borderBottom: "2px solid var(--border)" }}>
            {["Cat", "Strongest", "Weakest", "Muted Fix", "Audio Fix", "Frame Fix"].map(h => <th key={h} className="p-2 text-left font-semibold" style={{ color: "var(--muted)" }}>{h}</th>)}
          </tr></thead>
          <tbody>{data.map(d => <tr key={d.cat} style={{ borderBottom: "1px solid var(--border)" }}>
            <td className="p-2"><span className="font-bold" style={{ color: "var(--accent)" }}>{d.cat}</span> <span className="text-white">{d.name}</span></td>
            <td className="p-2 text-white">{d.strongest}</td>
            <td className="p-2" style={{ color: "var(--muted)" }}>{d.weakest}</td>
            <td className="p-2" style={{ color: "var(--muted)" }}>{d.muted}</td>
            <td className="p-2" style={{ color: "var(--muted)" }}>{d.audio}</td>
            <td className="p-2" style={{ color: "var(--muted)" }}>{d.frame}</td>
          </tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}

function SelectionView() {
  const qs = [
    { q: "What is the target viewer's awareness level?", opts: [{ a: "Unaware", c: "B, H, N, C7, L, V" }, { a: "Problem-Aware", c: "C, D, M, T, H, Q" }, { a: "Solution-Aware", c: "A, J, P, R, O, E" }, { a: "Most Aware", c: "F, K, G, U" }] },
    { q: "Cold, warm, or both?", opts: [{ a: "Cold", c: "I, E, P, V, H, AB, B" }, { a: "Warm", c: "F, T, K, G, N, J" }, { a: "Both", c: "A, D, L, R, O, C, M" }] },
    { q: "What emotional response?", opts: [{ a: "Curiosity", c: "D, R, P, X" }, { a: "Fear/Urgency", c: "C, K, Q" }, { a: "Recognition", c: "H, N, B" }, { a: "Aspiration", c: "G, U, S" }, { a: "Trust", c: "F, J, T" }, { a: "Disruption", c: "E, L, W, M" }] },
    { q: "Which channel is the viewer using?", opts: [{ a: "All three", c: "Any" }, { a: "Muted", c: "A, P, X, W, O, AB" }, { a: "Audio-only", c: "AA, B, H, T, V" }, { a: "First-frame", c: "I, F, G" }] },
    { q: "What open loop to create?", opts: [{ a: "\"What is it?\"", c: "D, R, J4" }, { a: "\"Am I doing this?\"", c: "C, M, H" }, { a: "\"Is this true?\"", c: "E, P, W" }, { a: "\"How do I?\"", c: "R, A, S" }, { a: "\"Could this be me?\"", c: "G, U, F" }, { a: "\"Am I okay?\"", c: "N, H, B" }] },
  ];
  return (
    <div>
      <h2 className="text-xl font-bold text-white mb-2">Hook Selection Decision Framework</h2>
      <p className="text-sm mb-6" style={{ color: "var(--muted)" }}>Five questions to select the right formula for any content.</p>
      <div className="space-y-4">
        {qs.map((item, i) => (
          <div key={i} className="rounded-xl p-4" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
            <h3 className="text-sm font-bold text-white mb-3"><span style={{ color: "var(--accent)" }}>Q{i+1}:</span> {item.q}</h3>
            <div className="space-y-1.5">{item.opts.map((o, j) => (
              <div key={j} className="flex gap-3 text-xs p-2 rounded" style={{ background: "var(--background)" }}>
                <span className="text-white font-medium min-w-[120px]">{o.a}</span>
                <span style={{ color: "var(--accent)" }}>→</span>
                <span style={{ color: "var(--muted)" }}>{o.c}</span>
              </div>
            ))}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function EvaluationView() {
  return (
    <div>
      <h2 className="text-xl font-bold text-white mb-6">Hook Evaluation Protocol</h2>
      <div className="space-y-4">
        <div className="rounded-xl p-5" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <h3 className="text-sm font-bold text-white mb-2">The Binary Question</h3>
          <p className="text-xl font-bold my-3" style={{ color: "var(--accent)" }}>&ldquo;Would I stop scrolling for this?&rdquo;</p>
          <p className="text-xs" style={{ color: "var(--muted)" }}>If not an immediate yes — rewrite.</p>
        </div>
        <div className="rounded-xl p-5" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <h3 className="text-sm font-bold text-white mb-3">Five-Variant Minimum</h3>
          <ol className="space-y-1.5 text-xs">{["Direct — clearest form", "Emotional — lead with feeling", "Contrarian — challenge a belief", "Story — micro-narrative", "Data — anchor in a number"].map((v, i) => (
            <li key={i} className="p-2 rounded" style={{ background: "var(--background)" }}><span className="font-bold" style={{ color: "var(--accent)" }}>{i+1}.</span> {v}</li>
          ))}</ol>
        </div>
        <div className="rounded-xl p-5" style={{ background: "var(--surface)", border: "1px solid var(--accent-dim)" }}>
          <h3 className="text-sm font-bold text-white mb-2">Strength Signal</h3>
          <p className="text-sm italic" style={{ color: "var(--accent)" }}>&ldquo;This hook creates [open loop] for [audience] by activating [mechanism] — and the viewer cannot resolve it without watching.&rdquo;</p>
          <p className="text-xs mt-2" style={{ color: "var(--muted)" }}>Fill all three brackets or the hook needs work.</p>
        </div>
      </div>
    </div>
  );
}

function DiagnosticsView() {
  const patterns = [
    { p: "Low impressions, low everything", d: "Never distributed", f: "Fix visual hook / thumbnail" },
    { p: "High impressions, low watch time", d: "Saw it, left immediately", f: "Rewrite spoken/text hook" },
    { p: "Good watch time, low completion", d: "Dropped before end", f: "Body problem — check if hook overpromised" },
    { p: "High completion, low engagement", d: "Watched but didn't act", f: "Shift to H, N, M, T hooks" },
    { p: "High engagement, low follows", d: "Wrong audience attracted", f: "Narrow with B identity hooks" },
    { p: "High saves, low comments", d: "Valuable not conversational", f: "Add challenge (M) or question" },
    { p: "High shares, low saves", d: "\"This is so them\"", f: "Balance with R/A reference hooks" },
    { p: "Views spike then crash", d: "One hook worked, rest failed", f: "Use more variants of the working category" },
    { p: "Consistent low performance", d: "Systematic failure", f: "Audit — severe category over-concentration" },
  ];
  return (
    <div>
      <h2 className="text-xl font-bold text-white mb-2">Hook Diagnostics Guide</h2>
      <p className="text-sm mb-6" style={{ color: "var(--muted)" }}>Identify which hook element is failing from analytics patterns.</p>
      <div className="overflow-x-auto mb-6">
        <table className="w-full text-xs" style={{ borderCollapse: "collapse" }}>
          <thead><tr style={{ borderBottom: "2px solid var(--border)" }}>
            {["Pattern", "Diagnosis", "Fix"].map(h => <th key={h} className="p-2 text-left" style={{ color: "var(--muted)" }}>{h}</th>)}
          </tr></thead>
          <tbody>{patterns.map((r, i) => <tr key={i} style={{ borderBottom: "1px solid var(--border)" }}>
            <td className="p-2 text-white font-medium">{r.p}</td>
            <td className="p-2" style={{ color: "var(--muted)" }}>{r.d}</td>
            <td className="p-2" style={{ color: "var(--accent)" }}>{r.f}</td>
          </tr>)}</tbody>
        </table>
      </div>
      <div className="p-4 rounded-lg" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
        <h3 className="text-sm font-bold text-white mb-3">Deep Diagnostic</h3>
        <ol className="space-y-1.5 text-xs">{[
          "Check first frame sound off — would you stop?",
          "Read text at arm's length — readable in <1 second?",
          "Listen to first 2s eyes closed — reason to look?",
          "Check audience match — right awareness level?",
          "State the open loop question aloud — if you can't, there's no loop.",
        ].map((s, i) => <li key={i} className="p-2 rounded" style={{ background: "var(--background)" }}><strong className="text-white">{i+1}.</strong> {s}</li>)}</ol>
      </div>
    </div>
  );
}

function RotationView() {
  return (
    <div>
      <h2 className="text-xl font-bold text-white mb-2">Hook Rotation System</h2>
      <p className="text-sm mb-6" style={{ color: "var(--muted)" }}>Prevent fatigue while maintaining variety.</p>
      <div className="space-y-4">
        <div className="rounded-xl p-4" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <h3 className="text-sm font-bold text-white mb-3">Weekly Rotation (3 posts/week)</h3>
          <div className="space-y-1.5 text-xs">{[
            ["Week 1", "Curiosity (D,R,P) + Emotion (H,N,T) + Authority (J,F,A)"],
            ["Week 2", "Disruption (E,L,W,M) + Aspiration (G,U,S) + Visual (I,Z,AB)"],
            ["Week 3", "Warning (C,Q,K) + Identity (B,O) + Story (V, hybrid Y)"],
            ["Week 4", "Top 3 performers + one unused category"],
          ].map(([w, f], i) => <div key={i} className="flex gap-3 p-2 rounded" style={{ background: "var(--background)" }}>
            <span className="text-white font-bold min-w-[60px]">{w}</span>
            <span style={{ color: "var(--muted)" }}>{f}</span>
          </div>)}</div>
          <p className="text-xs mt-3" style={{ color: "var(--muted)" }}>Any category &gt;25% of posts = over-concentrated.</p>
        </div>
        <div className="rounded-xl p-4" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <h3 className="text-sm font-bold text-white mb-2">Fatigue Signals</h3>
          <ul className="space-y-1 text-xs" style={{ color: "var(--muted)" }}>
            <li>• Engagement drops 20%+ on two consecutive posts of that category</li>
            <li>• Comments shift to &ldquo;I&rsquo;ve seen this before&rdquo;</li>
            <li>• Save rate drops while views stay stable</li>
          </ul>
        </div>
        <div className="rounded-xl p-4" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <h3 className="text-sm font-bold text-white mb-2">Monthly Audit (last 20 posts)</h3>
          <ol className="space-y-1 text-xs" style={{ color: "var(--muted)" }}>
            <li>1. Distinct categories used? <strong className="text-white">Target: 8+</strong></li>
            <li>2. Best performers? <strong className="text-white">Double down on top 3</strong></li>
            <li>3. Never used? <strong className="text-white">Test 2+ next month</strong></li>
            <li>4. Hybrid hooks used? <strong className="text-white">Target: 2+ of 20</strong></li>
            <li>5. Uncomfortable hooks tested? <strong className="text-white">These often perform best</strong></li>
          </ol>
        </div>
      </div>
    </div>
  );
}

function IndexView() {
  return (
    <div>
      <h2 className="text-xl font-bold text-white mb-2">Complete Master Hook Index</h2>
      <p className="text-sm mb-6" style={{ color: "var(--muted)" }}>{masterIndex.length} formulas across {categories.length} categories</p>
      <div className="overflow-x-auto">
        <table className="w-full text-xs" style={{ borderCollapse: "collapse" }}>
          <thead><tr style={{ borderBottom: "2px solid var(--border)" }}>
            <th className="p-2 text-left" style={{ color: "var(--muted)" }}>Code</th>
            <th className="p-2 text-left" style={{ color: "var(--muted)" }}>Formula</th>
            <th className="p-2 text-left" style={{ color: "var(--muted)" }}>Mechanism</th>
          </tr></thead>
          <tbody>
            {categories.map(cat => (
              <>{/* Fragment key handled by React */}
                <tr key={`h-${cat.letter}`} style={{ background: "var(--surface)" }}>
                  <td colSpan={3} className="p-2 font-bold text-white">
                    <span style={{ color: "var(--accent)" }}>{cat.letter}</span> — {cat.name}
                    {cat.isNew && <span className="ml-2 text-[10px]" style={{ color: "#4ade80" }}>NEW</span>}
                  </td>
                </tr>
                {cat.formulas.map(f => (
                  <tr key={f.code} style={{ borderBottom: "1px solid var(--border)" }}>
                    <td className="p-2 font-bold" style={{ color: "var(--accent)" }}>{f.code}</td>
                    <td className="p-2 text-white">{f.name}</td>
                    <td className="p-2" style={{ color: "var(--muted)" }}>{f.mechanism.split(' — ')[0].replace('Activates ', '').replace('Stacks ', '')}</td>
                  </tr>
                ))}
              </>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
