import React from 'react';

export type LineChartDataPoint = { x: number; y: number };

interface LineChartProps {
  data: LineChartDataPoint[];
  xAxisLabel?: string;
  yAxisLabel?: string;
  width?: number;
  height?: number;
}

const LineChart: React.FC<LineChartProps> = ({ data, xAxisLabel, yAxisLabel, width = 500, height = 250 }) => {
  if (data.length < 2) {
    return (
      <div style={{ height: `${height}px` }} className="flex items-center justify-center text-gray-500">
        Not enough data to draw a chart.
      </div>
    );
  }

  const padding = { top: 20, right: 20, bottom: 40, left: 50 };
  const plotAreaWidth = width - padding.left - padding.right;
  const plotAreaHeight = height - padding.top - padding.bottom;

  const maxX = Math.max(...data.map(d => d.x), 0);
  const maxY = Math.max(...data.map(d => d.y), 0);

  const xScale = (x: number) => (x / maxX) * plotAreaWidth;
  const yScale = (y: number) => plotAreaHeight - (y / maxY) * plotAreaHeight;

  const pathData = data
    .map((p, i) => {
      const x = padding.left + xScale(p.x);
      const y = padding.top + yScale(p.y);
      return `${i === 0 ? 'M' : 'L'}${x},${y}`;
    })
    .join(' ');
  
  const yAxisTicks = 5;
  const yTickValue = Math.ceil(maxY / yAxisTicks);
  const xAxisTicks = Math.min(10, data.length);
  const xTickInterval = Math.ceil(maxX / xAxisTicks);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
      {/* Y Axis */}
      <g className="text-gray-400 dark:text-gray-500 text-xs">
        {Array.from({ length: yAxisTicks + 1 }).map((_, i) => {
          const tickY = padding.top + plotAreaHeight - i * (plotAreaHeight / yAxisTicks);
          const value = i * yTickValue;
          return (
            <g key={i}>
              <text x={padding.left - 8} y={tickY + 4} textAnchor="end">{value}</text>
              <line x1={padding.left} y1={tickY} x2={width - padding.right} y2={tickY} strokeDasharray="2,2" className="stroke-current text-gray-200 dark:text-gray-700" />
            </g>
          );
        })}
        {yAxisLabel && 
            <text 
                transform={`rotate(-90) translate(${-height / 2}, 15)`}
                textAnchor="middle" 
                className="fill-current text-gray-600 dark:text-gray-300 font-medium">
                {yAxisLabel}
            </text>
        }
      </g>
      
      {/* X Axis */}
      <g className="text-gray-400 dark:text-gray-500 text-xs">
         {Array.from({ length: xAxisTicks + 1 }).map((_, i) => {
            const value = i * xTickInterval;
            if (value > maxX) return null;
            const tickX = padding.left + xScale(value);
            return (
                <g key={i}>
                    <text x={tickX} y={height - padding.bottom + 15} textAnchor="middle">{value}</text>
                </g>
            );
        })}
        {xAxisLabel && 
            <text 
                x={width / 2} 
                y={height - 5}
                textAnchor="middle" 
                className="fill-current text-gray-600 dark:text-gray-300 font-medium">
                {xAxisLabel}
            </text>
        }
      </g>
      
      {/* Line and Points */}
      <path d={pathData} fill="none" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="2" />
      {data.map((p, i) => {
         const x = padding.left + xScale(p.x);
         const y = padding.top + yScale(p.y);
         return (
            <circle
                key={i}
                cx={x}
                cy={y}
                r="3"
                className="fill-blue-600 dark:fill-blue-400"
            />
         );
      })}
    </svg>
  );
};

export default LineChart;