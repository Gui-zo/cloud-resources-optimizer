const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

/** Whole US dollars, for display of sample figures only. */
export function formatUsd(dollars: number): string {
  return usd.format(dollars);
}
