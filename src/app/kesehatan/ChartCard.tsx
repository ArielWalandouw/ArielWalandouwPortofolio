"use client";

import { useEffect, useRef } from "react";
import Chart from "chart.js/auto";
import type { ChartConfiguration } from "chart.js/auto";

export function ChartCard({
  title,
  subtitle,
  icon,
  type,
  data,
  options,
  height = 280,
}: {
  title: string;
  subtitle?: string;
  icon?: string;
  type: ChartConfiguration["type"];
  data: ChartConfiguration["data"];
  options?: ChartConfiguration["options"];
  height?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const key = JSON.stringify({ data, options });

  useEffect(() => {
    if (!ref.current) return;
    const chart = new Chart(ref.current, {
      type,
      data,
      options,
    } as ChartConfiguration);
    return () => chart.destroy();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return (
    <div className="ksh-card">
      <div className="ksh-card-head">
        <h3>
          {icon && <i className={`fas ${icon}`} />} {title}
        </h3>
        {subtitle && <p>{subtitle}</p>}
      </div>
      <div className="ksh-chart-wrap" style={{ height }}>
        <canvas ref={ref} />
      </div>
    </div>
  );
}
