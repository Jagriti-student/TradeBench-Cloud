import { useMemo } from 'react';

interface DataPoint {
  [key: string]: number | string;
}

interface LineChartProps {
  data: DataPoint[];
  lines: { key: string; color: string }[];
  height?: number;
  hideXAxis?: boolean;
}

export function LineChart({ data, lines, height = 180 }: LineChartProps) {
  const w = 500;
  const padL = 40;
  const padR = 10;
  const padT = 10;
  const padB = 24;
  const chartW = w - padL - padR;
  const chartH = height - padT - padB;

  const { yMin, yMax } = useMemo(() => {
    let min = Infinity, max = -Infinity;
    data.forEach((d) => {
      lines.forEach((l) => {
        const v = Number(d[l.key]);
        if (v < min) min = v;
        if (v > max) max = v;
      });
    });
    const range = max - min || 1;
    return { yMin: min - range * 0.05, yMax: max + range * 0.05 };
  }, [data, lines]);

  const xScale = (i: number) => padL + (i / Math.max(data.length - 1, 1)) * chartW;
  const yScale = (v: number) => padT + chartH - ((v - yMin) / (yMax - yMin)) * chartH;

  const paths = lines.map((line) => {
    const points = data.map((d, i) => `${xScale(i)},${yScale(Number(d[line.key]))}`).join(' ');
    return { ...line, points };
  });

  const yTicks = 5;
  const yStep = (yMax - yMin) / yTicks;

  return (
    <svg viewBox={`0 0 ${w} ${height}`} className="w-full" style={{ height }} preserveAspectRatio="none">
      {Array.from({ length: yTicks + 1 }, (_, i) => {
        const val = yMin + yStep * i;
        const y = yScale(val);
        return (
          <g key={i}>
            <line x1={padL} y1={y} x2={w - padR} y2={y} stroke="rgba(72,101,129,0.2)" strokeWidth="1" />
            <text x={padL - 6} y={y + 3} textAnchor="end" fill="#486581" fontSize="9" fontFamily="JetBrains Mono, monospace">
              {Math.round(val)}
            </text>
          </g>
        );
      })}
      {paths.map((p) => (
        <polyline key={p.key} points={p.points} fill="none" stroke={p.color} strokeWidth="2" strokeLinejoin="round" />
      ))}
    </svg>
  );
}

interface AreaChartProps {
  data: DataPoint[];
  areaKey: string;
  color: string;
  height?: number;
}

export function AreaChart({ data, areaKey, color, height = 180 }: AreaChartProps) {
  const w = 500;
  const padL = 40;
  const padR = 10;
  const padT = 10;
  const padB = 24;
  const chartW = w - padL - padR;
  const chartH = height - padT - padB;

  const { yMin, yMax } = useMemo(() => {
    const vals = data.map((d) => Number(d[areaKey]));
    const min = Math.min(...vals);
    const max = Math.max(...vals);
    const range = max - min || 1;
    return { yMin: min - range * 0.05, yMax: max + range * 0.05 };
  }, [data, areaKey]);

  const xScale = (i: number) => padL + (i / Math.max(data.length - 1, 1)) * chartW;
  const yScale = (v: number) => padT + chartH - ((v - yMin) / (yMax - yMin)) * chartH;

  const linePoints = data.map((d, i) => `${xScale(i)},${yScale(Number(d[areaKey]))}`).join(' ');
  const areaPoints = `${xScale(0)},${padT + chartH} ${linePoints} ${xScale(data.length - 1)},${padT + chartH}`;

  const yTicks = 4;
  const yStep = (yMax - yMin) / yTicks;

  return (
    <svg viewBox={`0 0 ${w} ${height}`} className="w-full" style={{ height }} preserveAspectRatio="none">
      {Array.from({ length: yTicks + 1 }, (_, i) => {
        const val = yMin + yStep * i;
        const y = yScale(val);
        return (
          <g key={i}>
            <line x1={padL} y1={y} x2={w - padR} y2={y} stroke="rgba(72,101,129,0.2)" strokeWidth="1" />
            <text x={padL - 6} y={y + 3} textAnchor="end" fill="#486581" fontSize="9" fontFamily="JetBrains Mono, monospace">
              {Math.round(val)}
            </text>
          </g>
        );
      })}
      <polygon points={areaPoints} fill={color} fillOpacity="0.15" />
      <polyline points={linePoints} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

interface BarChartProps {
  data: DataPoint[];
  bars: { key: string; color: string }[];
  height?: number;
}

export function BarChart({ data, bars, height = 180 }: BarChartProps) {
  const w = 500;
  const padL = 40;
  const padR = 10;
  const padT = 10;
  const padB = 24;
  const chartW = w - padL - padR;
  const chartH = height - padT - padB;

  const yMax = useMemo(() => {
    let max = -Infinity;
    data.forEach((d) => {
      bars.forEach((b) => {
        const v = Number(d[b.key]);
        if (v > max) max = v;
      });
    });
    return max * 1.1 || 1;
  }, [data, bars]);

  const yScale = (v: number) => padT + chartH - (v / yMax) * chartH;

  const groupW = chartW / data.length;
  const barW = groupW / (bars.length + 1);

  const yTicks = 4;
  const yStep = yMax / yTicks;

  return (
    <svg viewBox={`0 0 ${w} ${height}`} className="w-full" style={{ height }} preserveAspectRatio="none">
      {Array.from({ length: yTicks + 1 }, (_, i) => {
        const val = yStep * i;
        const y = yScale(val);
        return (
          <g key={i}>
            <line x1={padL} y1={y} x2={w - padR} y2={y} stroke="rgba(72,101,129,0.2)" strokeWidth="1" />
            <text x={padL - 6} y={y + 3} textAnchor="end" fill="#486581" fontSize="9" fontFamily="JetBrains Mono, monospace">
              {Math.round(val)}
            </text>
          </g>
        );
      })}
      {data.map((d, i) => {
        const groupX = padL + i * groupW;
        return bars.map((bar, j) => {
          const val = Number(d[bar.key]);
          const bx = groupX + (j + 0.5) * barW;
          const by = yScale(val);
          const bh = padT + chartH - by;
          return (
            <rect key={`${i}-${bar.key}`} x={bx} y={by} width={barW * 0.8} height={bh} fill={bar.color} rx="2" />
          );
        });
      })}
    </svg>
  );
}
