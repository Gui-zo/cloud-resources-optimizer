"use client";

import { useId, useState } from "react";

const ACCEPT = ".pdf,.csv,.parquet,.gz,.zip,.json";

/** Prototype: shows what was chosen. It does not open, parse or send the file. */
export function BillDrop() {
  const id = useId();
  const [file, setFile] = useState<{ name: string; size: number } | null>(null);
  const [over, setOver] = useState(false);

  const choose = (chosen: File | undefined) => {
    if (chosen) setFile({ name: chosen.name, size: chosen.size });
  };

  return (
    <div className="drop-wrap">
      <p className="desc">
        <span className="service">Your bill</span>
        <span className="detail">AWS, Azure or Google Cloud</span>
      </p>
      <label
        htmlFor={id}
        className={over ? "drop is-over" : "drop"}
        onDragOver={(event) => {
          event.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(event) => {
          event.preventDefault();
          setOver(false);
          choose(event.dataTransfer.files[0]);
        }}
      >
        <span className="drop-title">Choose or drop a PDF invoice, cost CSV or billing export</span>
        <span className="drop-hint">
          Files are read here, in your browser. This prototype does not open or send them yet.
        </span>
        <input
          id={id}
          className="visually-hidden"
          type="file"
          accept={ACCEPT}
          onChange={(event) => choose(event.target.files?.[0])}
        />
      </label>
      <p className="amount amount-yours" aria-hidden="true">
        ?
      </p>
      <p className="drop-status" role="status">
        {file &&
          `${file.name}, ${formatSize(file.size)}. The reader is not built yet, so this file was not opened and nothing was sent.`}
      </p>
    </div>
  );
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} bytes`;
  if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / 1024 ** 2).toFixed(1)} MB`;
}
