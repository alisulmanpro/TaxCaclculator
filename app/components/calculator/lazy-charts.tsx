"use client";

/**
 * The charts need Recharts (about 120 KB gzip). They only appear after a result is shown, so the library is
 * fetched when the first chart is drawn, not with the page. Each placeholder keeps the chart's height so
 * nothing moves when it arrives. The numbers are always also shown in a table or legend next to the chart.
 */
import dynamic from "next/dynamic";
import type { ComponentType } from "react";

function Placeholder({ height }: { height: number }) {
  return <div className="chart-frame" style={{ height }} aria-hidden="true" />;
}

const load = <P extends object>(pick: (m: typeof import("./charts")) => ComponentType<P>, height: number) =>
  dynamic<P>(() => import("./charts").then((m) => pick(m)), {
    ssr: false,
    loading: () => <Placeholder height={height} />,
  });

export const SplitBarChart = load((m) => m.SplitBarChart, 52);
export const ComparePairChart = load((m) => m.ComparePairChart, 120);
export const YearsColumnChart = load((m) => m.YearsColumnChart, 280);
export const BandTaxChart = load((m) => m.BandTaxChart, 240);
export const FyStackChart = load((m) => m.FyStackChart, 320);

export type { BandBar, YearBar, FyStack } from "./charts";
