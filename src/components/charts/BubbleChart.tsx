import React, { useMemo } from 'react';
import { Bubble } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  Title,
} from 'chart.js';
import { useVisualization } from '../../context/VisualizationContext';
import { dataset } from '../../data/dataset';

// Register the Chart.js components required for a bubble chart.
ChartJS.register(LinearScale, PointElement, Tooltip, Legend, Title);

// Define a fixed colour palette for each continent.
const CONTINENT_COLOURS: Record<string, string> = {
  'Asia': 'rgb(255, 99, 132)',
  'Europe': 'rgb(54, 162, 235)',
  'North America': 'rgb(75, 192, 192)',
  'South America': 'rgb(255, 205, 86)',
  'Africa': 'rgb(153, 102, 255)',
  'Oceania': 'rgb(255, 159, 64)',
};

/**
 * BubbleChart renders a Chart.js bubble chart showing GDP per capita on the x‑axis,
 * life expectancy on the y‑axis and population encoded as bubble size. Each
 * continent is represented as a separate dataset. The chart updates when the
 * selected year or continents change. Bubble sizes are scaled relative to
 * the maximum population in the entire dataset to ensure they remain within
 * the chart area. Datasets are sorted so that larger bubbles are drawn
 * first (behind) and smaller bubbles are drawn last (in front), preventing
 * smaller bubbles from being hidden beneath larger ones.
 */
export default function BubbleChart() {
  const { selectedYear, selectedContinents } = useVisualization();

  // Precompute the maximum population across the entire dataset once. Using
  // useMemo here ensures this expensive computation is only performed once
  // when the component is first rendered.
  const maxPopulation = useMemo(() => {
    return Math.max(...dataset.map((d) => d.population));
  }, []);

  // Transform the raw dataset into Chart.js datasets. Memoise to avoid
  // unnecessary recalculations when unrelated state changes.
  const chartData = useMemo(() => {
    // Filter entries for the selected year and selected continents.
    const entries = dataset.filter(
      (d) => d.year === selectedYear && selectedContinents.includes(d.continent)
    );
    // Group by continent. Each group will become its own dataset.
    const groups: Record<string, typeof entries> = {};
    for (const entry of entries) {
      if (!groups[entry.continent]) groups[entry.continent] = [];
      groups[entry.continent].push(entry);
    }
    // Compute a scale factor so the largest bubble has a radius of ~30px.
    const scaleFactor = 30 / Math.sqrt(maxPopulation);
    // Map each group to a Chart.js dataset definition and sort by population so
    // bigger bubbles are drawn first (behind smaller ones). Each group has one
    // data point per continent for the selected year.
    const datasets = Object.keys(groups).map((continent) => {
      const data = groups[continent].map((d) => {
        // Compute a radius based on population (square root scaling). Population
        // is given in millions; scaling factor ensures bubbles stay within
        // reasonable bounds relative to the chart size.
        const radius = Math.sqrt(d.population) * scaleFactor;
        return { x: d.gdpPerCapita, y: d.lifeExpectancy, r: radius };
      });
      // For sorting and tooltip conversion, store the population value.
      const population = groups[continent][0].population;
      return {
        label: continent,
        data,
        population,
        backgroundColor: CONTINENT_COLOURS[continent] || 'rgba(0,0,0,0.5)',
      };
    });
    // Sort datasets descending by population so that larger bubbles are drawn
    // first (behind smaller ones). Chart.js draws datasets in array order.
    datasets.sort((a, b) => b.population - a.population);
    // Remove the temporary population property from each dataset before
    // returning (Chart.js ignores unknown properties, but we can clean up).
    return {
      datasets: datasets.map(({ population, ...rest }) => rest),
    };
  }, [selectedYear, selectedContinents, maxPopulation]);

  // Build the chart options. Title references the current year. Tooltip
  // callback converts the radius back to an approximate population using the
  // same scale factor as above.
  const options = useMemo(() => {
    // Scale factor must match the one used when building the dataset.
    const scaleFactor = 30 / Math.sqrt(maxPopulation);
    return {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom' as const,
        },
        title: {
          display: true,
          text: `GDP vs Life Expectancy — ${selectedYear}`,
          font: {
            size: 18,
          },
        },
        tooltip: {
          callbacks: {
            label(context: any) {
              const { dataset: ds, raw } = context;
              // Extract continent name and values from raw bubble.
              const continent = ds.label;
              const x = raw.x;
              const y = raw.y;
              const r = raw.r;
              // Convert radius back to population (approximate). Reverse of
              // sqrt scaling using the same scale factor. Round to nearest
              // million for display.
              const pop = Math.round((r / scaleFactor) ** 2);
              return `${continent}: GDP $${x.toLocaleString()} — LifeExp ${y} — Pop ${pop}M`;
            },
          },
        },
      },
      scales: {
        x: {
          type: 'linear' as const,
          title: {
            display: true,
            text: 'GDP per capita (USD)',
          },
          ticks: {
            callback(value: number | string) {
              if (typeof value === 'number') {
                return `$${(value / 1000).toFixed(0)}k`;
              }
              return value;
            },
          },
        },
        y: {
          type: 'linear' as const,
          title: {
            display: true,
            text: 'Life expectancy (years)',
          },
        },
      },
    };
  }, [selectedYear, maxPopulation]);

  return (
    <div className="w-full h-80 md:h-96 lg:h-[500px]">
      <Bubble data={chartData} options={options} />
    </div>
  );
}