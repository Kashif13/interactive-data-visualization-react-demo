import React, { useMemo } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { useVisualization } from '../../context/VisualizationContext';
import { dataset } from '../../data/dataset';

// Register the Chart.js components required for a line chart.
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

// Colours reused from the bubble chart for consistency.
const CONTINENT_COLOURS: Record<string, string> = {
  'Asia': 'rgb(255, 99, 132)',
  'Europe': 'rgb(54, 162, 235)',
  'North America': 'rgb(75, 192, 192)',
  'South America': 'rgb(255, 205, 86)',
  'Africa': 'rgb(153, 102, 255)',
  'Oceania': 'rgb(255, 159, 64)',
};

/**
 * LineChart renders a Chart.js line chart plotting the selected metric over
 * time for each chosen continent. The x‑axis shows years and the y‑axis
 * displays the chosen metric.
 */
export default function LineChart() {
  const { selectedMetric, selectedContinents, years, continents } = useVisualization();

  // Create Chart.js datasets for the selected continents.
  const chartData = useMemo(() => {
    // Filter dataset by selected continents and map to {continent -> array of entries}
    const groups: Record<string, typeof dataset> = {};
    for (const entry of dataset) {
      if (!selectedContinents.includes(entry.continent)) continue;
      if (!groups[entry.continent]) groups[entry.continent] = [];
      groups[entry.continent].push(entry);
    }
    // Sort each group's entries by year to ensure correct line order.
    Object.keys(groups).forEach((continent) => {
      groups[continent].sort((a, b) => a.year - b.year);
    });
    return {
      labels: years,
      datasets: Object.keys(groups).map((continent) => {
        const entries = groups[continent];
        // Map each year to the selected metric. If an entry is missing for a year,
        // find the nearest previous value or undefined.
        const dataPoints = years.map((year) => {
          const match = entries.find((e) => e.year === year);
          if (match) {
            return match[selectedMetric];
          }
          // If no data for that year, return null to break the line.
          return null;
        });
        return {
          label: continent,
          data: dataPoints,
          borderColor: CONTINENT_COLOURS[continent] || 'rgba(0,0,0,0.5)',
          backgroundColor: `${CONTINENT_COLOURS[continent] || 'rgba(0,0,0,0.5)'}80`,
          tension: 0.3,
          fill: true,
        };
      }),
    };
  }, [selectedMetric, selectedContinents, years]);

  const metricLabel = useMemo(() => {
    switch (selectedMetric) {
      case 'lifeExpectancy':
        return 'Life Expectancy (years)';
      case 'gdpPerCapita':
        return 'GDP per capita (USD)';
      case 'population':
        return 'Population (millions)';
      default:
        return selectedMetric;
    }
  }, [selectedMetric]);

  const options = useMemo(() => {
    return {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom' as const,
        },
        title: {
          display: true,
          text: `${metricLabel} over Time`,
          font: {
            size: 18,
          },
        },
      },
      scales: {
        x: {
          title: {
            display: true,
            text: 'Year',
          },
        },
        y: {
          title: {
            display: true,
            text: metricLabel,
          },
          ticks: {
            callback(value: number | string) {
              if (typeof value === 'number') {
                if (selectedMetric === 'gdpPerCapita') {
                  return `$${(value / 1000).toFixed(0)}k`;
                }
                return value;
              }
              return value;
            },
          },
        },
      },
    };
  }, [metricLabel, selectedMetric]);

  return (
    <div className="w-full h-80 md:h-96 lg:h-[500px]">
      <Line data={chartData} options={options} />
    </div>
  );
}