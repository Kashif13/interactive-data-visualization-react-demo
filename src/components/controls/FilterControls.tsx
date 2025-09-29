import React from 'react';
import { useVisualization, Metric } from '../../context/VisualizationContext';

/**
 * FilterControls provides UI elements for selecting the year, continents and
 * metric used in the visualizations. It reads the available options from
 * the visualization context and invokes context setters when the user
 * interacts with the controls.
 */
export default function FilterControls() {
  const {
    selectedYear,
    years,
    selectedContinents,
    continents,
    selectedMetric,
    setYear,
    toggleContinent,
    setMetric,
  } = useVisualization();

  // Determine the index of the current year in the years array for the
  // range slider. This makes it easy to convert between the slider value
  // (which is an index) and the actual year.
  const yearIndex = years.indexOf(selectedYear);

  /**
   * Handle changes on the range input by mapping the numeric index back
   * to the corresponding year and updating context. Uses Number() to
   * coerce the value from the event target.
   */
  const handleYearChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const idx = Number(e.target.value);
    const year = years[idx];
    setYear(year);
  };

  /**
   * Determine whether all continents are currently selected. Used to
   * conditionally render the select/deselect all button.
   */
  const allSelected = continents.length === selectedContinents.length;

  /**
   * Toggle all continents at once. If all are selected, clear the list;
   * otherwise select every available continent.
   */
  const toggleAllContinents = () => {
    if (allSelected) {
      // Clear all selected continents
      continents.forEach((c) => {
        if (selectedContinents.includes(c)) {
          toggleContinent(c);
        }
      });
    } else {
      // Add missing continents
      continents.forEach((c) => {
        if (!selectedContinents.includes(c)) {
          toggleContinent(c);
        }
      });
    }
  };

  return (
    <div className="space-y-4">
      {/* Year slider */}
      <div>
        <label htmlFor="year-slider" className="block text-sm font-medium mb-1">
          Year: <span className="font-mono">{selectedYear}</span>
        </label>
        <input
          id="year-slider"
          type="range"
          min={0}
          max={years.length - 1}
          step={1}
          value={yearIndex}
          onChange={handleYearChange}
          className="w-full"
        />
        <div className="flex justify-between text-xs mt-1">
          {years.map((y) => (
            <span key={y}>{y}</span>
          ))}
        </div>
      </div>
      {/* Continents selection */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <span className="text-sm font-medium">Continents:</span>
          <button
            type="button"
            onClick={toggleAllContinents}
            className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
          >
            {allSelected ? 'Deselect All' : 'Select All'}
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-2">
          {continents.map((continent) => {
            const checked = selectedContinents.includes(continent);
            return (
              <label key={continent} className="flex items-center space-x-1 text-sm">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleContinent(continent)}
                  className="h-4 w-4"
                />
                <span>{continent}</span>
              </label>
            );
          })}
        </div>
      </div>
      {/* Metric selection */}
      <div>
        <label htmlFor="metric-select" className="block text-sm font-medium mb-1">
          Metric:
        </label>
        <select
          id="metric-select"
          value={selectedMetric}
          onChange={(e) => setMetric(e.target.value as Metric)}
          className="mt-1 block w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
        >
          <option value="lifeExpectancy">Life Expectancy</option>
          <option value="gdpPerCapita">GDP per capita</option>
          <option value="population">Population</option>
        </select>
      </div>
    </div>
  );
}