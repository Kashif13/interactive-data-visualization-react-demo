import React, { createContext, useContext, useState, useMemo } from 'react';
import { dataset, DataEntry } from '../data/dataset';

/**
 * The available metrics that can be plotted in the line chart. The bubble
 * chart always displays GDP per capita on the x‑axis and life expectancy on
 * the y‑axis with population encoded as bubble size.
 */
export type Metric = 'lifeExpectancy' | 'gdpPerCapita' | 'population';

interface VisualizationState {
  /** Currently selected year for the bubble chart. */
  selectedYear: number;
  /** A list of continents that are currently visible in the charts. */
  selectedContinents: string[];
  /** The metric shown on the line chart. */
  selectedMetric: Metric;
  /** All available years extracted from the dataset. */
  years: number[];
  /** All available continents extracted from the dataset. */
  continents: string[];
  /** Set a new year for the bubble chart. */
  setYear: (year: number) => void;
  /** Toggle the visibility of a continent. */
  toggleContinent: (continent: string) => void;
  /** Set the metric used in the line chart. */
  setMetric: (metric: Metric) => void;
}

const VisualizationContext = createContext<VisualizationState | undefined>(undefined);

export const VisualizationProvider: React.FC<React.PropsWithChildren<{}>> = ({ children }) => {
  // Derive a sorted array of unique years from the dataset.
  const years = useMemo(() => {
    const set = new Set<number>();
    dataset.forEach((d) => set.add(d.year));
    return Array.from(set).sort((a, b) => a - b);
  }, []);

  // Derive a sorted array of unique continents from the dataset.
  const continents = useMemo(() => {
    const set = new Set<string>();
    dataset.forEach((d) => set.add(d.continent));
    return Array.from(set).sort();
  }, []);

  // State for selected year; default to the last year (most recent).
  const [selectedYear, setSelectedYear] = useState<number>(years[years.length - 1]);
  // State for selected continents; default to all continents.
  const [selectedContinents, setSelectedContinents] = useState<string[]>(continents);
  // State for selected metric; default to life expectancy.
  const [selectedMetric, setSelectedMetric] = useState<Metric>('lifeExpectancy');

  /** Update the selected year. */
  const setYear = (year: number) => {
    setSelectedYear(year);
  };

  /** Toggle a continent on or off in the selection. */
  const toggleContinent = (continent: string) => {
    setSelectedContinents((current) => {
      return current.includes(continent)
        ? current.filter((c) => c !== continent)
        : [...current, continent];
    });
  };

  /** Set the metric used in the line chart. */
  const setMetric = (metric: Metric) => {
    setSelectedMetric(metric);
  };

  const value = useMemo<VisualizationState>(
    () => ({
      selectedYear,
      selectedContinents,
      selectedMetric,
      years,
      continents,
      setYear,
      toggleContinent,
      setMetric,
    }),
    [selectedYear, selectedContinents, selectedMetric, years, continents]
  );

  return (
    <VisualizationContext.Provider value={value}>{children}</VisualizationContext.Provider>
  );
};

/** Hook to access the visualization context. Throws if used outside provider. */
export const useVisualization = (): VisualizationState => {
  const ctx = useContext(VisualizationContext);
  if (!ctx) {
    throw new Error('useVisualization must be used within a VisualizationProvider');
  }
  return ctx;
};