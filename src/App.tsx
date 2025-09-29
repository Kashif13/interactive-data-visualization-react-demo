import React from 'react';
import { useVisualization } from './context/VisualizationContext';
import FilterControls from './components/controls/FilterControls';
import BubbleChart from './components/charts/BubbleChart';
import LineChart from './components/charts/LineChart';
import ThemeToggle from './components/ThemeToggle';

/**
 * The main application component. It composes the overall layout of the
 * dashboard by placing a header, filter controls and two charts on the
 * page. The charts react to changes in the selected year, continents and
 * metric via the visualization context.
 */
export default function App() {
  const { selectedYear } = useVisualization();
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700">
        <h1 className="text-2xl font-bold">Demographic Trends Dashboard</h1>
        <ThemeToggle />
      </header>
      {/* Main content */}
      <main className="flex-1 p-4 space-y-6">
        {/* Filter controls */}
        <section className="bg-gray-50 dark:bg-gray-800 rounded-md p-4 shadow">
          <h2 className="text-lg font-semibold mb-2">Controls</h2>
          <FilterControls />
        </section>
        {/* Charts */}
        <section className="grid gap-6 md:grid-cols-2">
          {/* Bubble chart showing current year overview */}
          <div className="bg-gray-50 dark:bg-gray-800 rounded-md p-4 shadow">
            <BubbleChart />
          </div>
          {/* Line chart showing metric trend over time */}
          <div className="bg-gray-50 dark:bg-gray-800 rounded-md p-4 shadow">
            <LineChart />
          </div>
        </section>
      </main>
      {/* Footer */}
      <footer className="px-4 py-4 text-center text-xs text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700">
        Data is illustrative only. Selected year: {selectedYear}.
      </footer>
    </div>
  );
}