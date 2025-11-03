import React from 'react';

export type ChartData = { 
  label: string; 
  value?: number; // For single bar
  values?: { value: number; color: string; }[]; // For grouped bars
};

interface BarChartProps {
  data: ChartData[];
  yAxisLabel?: string;
}

const BarChart: React.FC<BarChartProps> = ({ data, yAxisLabel }) => {
  const chartHeight = 250;
  const chartWidth = 500; // ViewBox width, will scale
  const barMargin = 5;
  const labelHeight = 20;
  const yAxisWidth = 40;
  const plotAreaHeight = chartHeight - labelHeight;
  const plotAreaWidth = chartWidth - yAxisWidth;

  const maxValue = Math.max(
    ...data.flatMap(d => d.value ? [d.value] : (d.values || []).map(v => v.value)), 10
  );

  const yAxisTicks = 5;
  const tickValue = Math.ceil(maxValue / yAxisTicks);
  
  const renderBars = () => {
    const totalBars = data.length;
    const barWidth = (plotAreaWidth / totalBars) - barMargin;

    return data.map((d, i) => {
      const x = yAxisWidth + i * (barWidth + barMargin);
      if (d.values) { // Grouped bars
        const groupBarWidth = barWidth / d.values.length;
        return d.values.map((val, j) => {
          const barHeight = (val.value / maxValue) * plotAreaHeight;
          const groupX = x + j * groupBarWidth;
          return (
            <rect
              key={`${i}-${j}`}
              x={groupX}
              y={plotAreaHeight - barHeight}
              width={groupBarWidth}
              height={barHeight}
              fill={val.color}
              className="transition-all duration-300"
            />
          );
        });
      } else { // Single bar
        const barHeight = ((d.value || 0) / maxValue) * plotAreaHeight;
        return (
          <rect
            key={i}
            x={x}
            y={plotAreaHeight - barHeight}
            width={barWidth}
            height={barHeight}
            fill="#3b82f6"
            className="transition-all duration-300"
          />
        );
      }
    });
  };

  const renderXAxisLabels = () => {
    const totalBars = data.length;
    const barWidth = (plotAreaWidth / totalBars) - barMargin;
    return data.map((d, i) => (
      <text
        key={i}
        x={yAxisWidth + i * (barWidth + barMargin) + barWidth / 2}
        y={chartHeight - 5}
        textAnchor="middle"
        fontSize="10"
        className="fill-current text-gray-500"
      >
        {d.label}
      </text>
    ));
  };
  
  const renderYAxis = () => {
    return Array.from({ length: yAxisTicks + 1 }).map((_, i) => {
        const y = plotAreaHeight - (i * (plotAreaHeight / yAxisTicks));
        const value = i * tickValue;
        return (
            <g key={i}>
                <text x={yAxisWidth - 8} y={y + 3} textAnchor="end" fontSize="10" className="fill-current text-gray-500">
                    {value}
                </text>
                <line x1={yAxisWidth} y1={y} x2={chartWidth} y2={y} strokeDasharray="2,2" className="stroke-current text-gray-200" />
            </g>
        );
    });
  };


  return (
    <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-auto">
        {renderYAxis()}
        {renderBars()}
        {renderXAxisLabels()}
        {yAxisLabel && 
            <text 
                transform="rotate(-90)"
                x={-plotAreaHeight/2} 
                y="10"
                textAnchor="middle" 
                fontSize="10" 
                className="fill-current text-gray-600 font-medium">
                {yAxisLabel}
            </text>
        }
    </svg>
  );
};

export default BarChart;