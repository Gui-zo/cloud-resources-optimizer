"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { formatUsd } from "@/lib/money";
import { sampleBill, sampleTotals, type SampleLine } from "@/lib/sample-bill";
import { BillDrop } from "./bill-drop";

/**
 * A line is corrected once its top passes this fraction of the viewport height. Narrow screens
 * correct earlier, because the note appears under the line instead of beside it.
 */
const triggerFor = (width: number) => (width < 1152 ? 0.8 : 0.6);

/** The running total pins to the viewport once the lines reach this far from its bottom. */
const PIN_OFFSET = 160;

export function Ledger() {
  const [corrected, setCorrected] = useState<ReadonlySet<string>>(new Set());
  const [live, setLive] = useState(false);
  const [motion, setMotion] = useState(false);
  const [pinned, setPinned] = useState(false);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("js") || !list.current) {
      setCorrected(new Set(sampleBill.lines.map((line) => line.id)));
      setLive(true);
      return;
    }
    setMotion(true);
    const rows = [...list.current.querySelectorAll<HTMLElement>("[data-line]")];
    const update = () => {
      setPinned(list.current!.getBoundingClientRect().top < window.innerHeight - PIN_OFFSET);
      const limit = window.innerHeight * triggerFor(window.innerWidth);
      const next = new Set<string>();
      for (const row of rows) {
        if (row.getBoundingClientRect().top < limit) next.add(row.dataset.line!);
      }
      setCorrected((current) =>
        current.size === next.size && [...next].every((id) => current.has(id)) ? current : next,
      );
    };
    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    setLive(true);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const target = useMemo(
    () =>
      sampleBill.lines.reduce(
        (sum, line) => sum + (corrected.has(line.id) ? line.after : line.before),
        0,
      ),
    [corrected],
  );
  const shown = useRolling(target, motion);
  const saved = sampleTotals.before - target;

  return (
    <>
      <article
        className="sheet"
        aria-labelledby="sheet-heading"
        data-pinned={pinned ? "" : undefined}
      >
        <header className="sheet-head">
          <div>
            <p className="sheet-kind">Invoice</p>
            <h2 id="sheet-heading">{sampleBill.provider}</h2>
            <p className="sheet-meta">Sample account · {sampleBill.period} · USD, before tax</p>
          </div>
          <p className="stamp">Sample</p>
        </header>

        <div className="columns" aria-hidden="true">
          <span>Service</span>
          <span>Usage</span>
          <span>Amount</span>
        </div>

        <ol className="lines" ref={list}>
          {sampleBill.lines.map((line, index) => (
            <Line key={line.id} line={line} index={index} on={corrected.has(line.id)} />
          ))}
          <li className="line line-yours" id="your-bill">
            <BillDrop />
          </li>
        </ol>

        <footer className="totalbar">
          <p className="total-label">
            Monthly total <span className="tag">sample</span>
          </p>
          {live ? (
            <p className="total-figures" aria-live="off">
              {saved > 0 && <del>{formatUsd(sampleTotals.before)}</del>}
              <strong>{formatUsd(shown)}</strong>
              <span className={saved > 0 ? "total-saved" : "total-saved is-empty"}>
                {formatUsd(sampleTotals.before - shown)} a month less
              </span>
            </p>
          ) : (
            <>
              <p className="total-figures total-static">
                <del>{formatUsd(sampleTotals.before)}</del>
                <strong>{formatUsd(sampleTotals.after)}</strong>
                <span className="total-saved">
                  {formatUsd(sampleTotals.before - sampleTotals.after)} a month less
                </span>
              </p>
              <p className="total-figures total-initial" aria-hidden="true">
                <strong>{formatUsd(sampleTotals.before)}</strong>
              </p>
            </>
          )}
        </footer>
      </article>
      <p className="variance">
        One invented account. Real bills vary widely, and some have little to fix. Your estimate
        shows a range, and what each figure rests on.
      </p>
    </>
  );
}

function Line({ line, index, on }: { line: SampleLine; index: number; on: boolean }) {
  const changed = line.after !== line.before;
  return (
    <li
      className={changed ? "line" : "line line-kept"}
      data-line={line.id}
      data-on={on ? "" : undefined}
    >
      <p className="desc">
        <span className="service">{line.service}</span>
        <span className="detail">{line.detail}</span>
        <span className="usage-inline">{line.usage}</span>
      </p>
      <p className="usage">{line.usage}</p>
      <p className="amount">
        {changed ? (
          <>
            <del>
              {formatUsd(line.before)}
              <svg
                className="strike"
                viewBox="0 0 100 10"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d={wobble(index)} pathLength={1} />
              </svg>
            </del>
            <ins>{formatUsd(line.after)}</ins>
          </>
        ) : (
          <>
            <span>{formatUsd(line.before)}</span>
            <svg className="check" viewBox="0 0 14 12" aria-hidden="true">
              <path d="M1.5 6.5 L5 10 L12.5 1.5" pathLength={1} />
            </svg>
          </>
        )}
      </p>
      <div className="note">
        <p>{line.note}</p>
        <p className="note-meta">
          {changed && <>{formatUsd(line.before - line.after)} a month · </>}
          {line.evidence}
        </p>
      </div>
    </li>
  );
}

/** A slightly uneven hand-drawn stroke, stable for a given line. */
function wobble(seed: number): string {
  const jitter = (n: number) => ((Math.sin(seed * 12.9898 + n * 78.233) * 43758.5453) % 1) * 1.6;
  return `M-2 ${5.6 + jitter(1)} C 28 ${4.4 + jitter(2)}, 64 ${6.2 + jitter(3)}, 102 ${4.8 + jitter(4)}`;
}

/** Eases the displayed total toward its target. */
function useRolling(target: number, animate: boolean): number {
  const [value, setValue] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    if (!animate) {
      from.current = target;
      setValue(target);
      return;
    }
    const start = performance.now();
    const origin = from.current;
    let frame = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / 700);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.round(origin + (target - origin) * eased);
      from.current = next;
      setValue(next);
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, animate]);
  return value;
}
