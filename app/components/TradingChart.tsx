"use client";

import { useEffect, useRef } from "react";
import { createChart, ColorType, CandlestickSeries, type UTCTimestamp } from "lightweight-charts";

// Generate sample OHLC data (candlestick)
function generateCandleData(): { time: UTCTimestamp; open: number; high: number; low: number; close: number }[] {
  const data: { time: UTCTimestamp; open: number; high: number; low: number; close: number }[] = [];
  let time = Math.floor(Date.UTC(2024, 0, 1) / 1000) as UTCTimestamp;
  let open = 42000;
  for (let i = 0; i < 60; i++) {
    const change = (Math.random() - 0.48) * 800;
    const close = open + change;
    const high = Math.max(open, close) + Math.random() * 200;
    const low = Math.min(open, close) - Math.random() * 200;
    data.push({
      time,
      open: Math.round(open * 100) / 100,
      high: Math.round(high * 100) / 100,
      low: Math.round(low * 100) / 100,
      close: Math.round(close * 100) / 100,
    });
    open = close;
    time = (time + 3600) as UTCTimestamp;
  }
  return data;
}

type TradingChartProps = {
  height?: number;
  className?: string;
};

export default function TradingChart({ height = 280, className = "" }: TradingChartProps) {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<ReturnType<typeof createChart> | null>(null);

  useEffect(() => {
    const container = chartContainerRef.current;
    if (!container) return;

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      const width = entry.contentRect.width;
      const observedHeight = entry.contentRect.height;
      const effectiveHeight = observedHeight > 0 ? observedHeight : height;

      if (width <= 0 || effectiveHeight <= 0) {
        return;
      }

      if (!chartRef.current) {
        const chart = createChart(container, {
          width,
          height: effectiveHeight,
          layout: {
            background: { type: ColorType.Solid, color: "#0F1E28" },
            textColor: "rgba(255,255,255,0.7)",
            fontFamily: "var(--font-figtree), system-ui, sans-serif",
          },
          grid: {
            vertLines: { color: "rgba(255,255,255,0.06)" },
            horzLines: { color: "rgba(255,255,255,0.06)" },
          },
          rightPriceScale: {
            borderColor: "rgba(255,255,255,0.1)",
            scaleMargins: { top: 0.1, bottom: 0.2 },
          },
          timeScale: {
            borderColor: "rgba(255,255,255,0.1)",
            timeVisible: true,
            secondsVisible: false,
          },
          crosshair: {
            vertLine: { labelBackgroundColor: "#16A34A" },
            horzLine: { labelBackgroundColor: "#16A34A" },
          },
        });

        chartRef.current = chart;

        const candleSeries = chart.addSeries(CandlestickSeries, {
          upColor: "#16A34A",
          downColor: "#E53935",
          borderDownColor: "#E53935",
          borderUpColor: "#16A34A",
          wickDownColor: "#E53935",
          wickUpColor: "#16A34A",
        });

        candleSeries.setData(generateCandleData());
        chart.timeScale().fitContent();
      } else {
        chartRef.current.applyOptions({ width, height: effectiveHeight });
        chartRef.current.resize(width, effectiveHeight);
        chartRef.current.timeScale().fitContent();
      }
    });

    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      if (chartRef.current) {
        chartRef.current.remove();
        chartRef.current = null;
      }
    };
  }, [height]);

  return (
    <div
      ref={chartContainerRef}
      className={`overflow-hidden rounded w-full ${className}`}
      style={{ height: `${height}px`, minHeight: `${height}px` }}
    />
  );
}
