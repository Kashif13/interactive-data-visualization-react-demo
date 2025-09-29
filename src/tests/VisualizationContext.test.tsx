import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { VisualizationProvider, useVisualization } from '../context/VisualizationContext';

/**
 * Helper wrapper to provide the context for hooks during tests.
 */
const wrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <VisualizationProvider>{children}</VisualizationProvider>
);

describe('VisualizationContext', () => {
  it('provides default state values', () => {
    const { result } = renderHook(() => useVisualization(), { wrapper });
    const ctx = result.current;
    // Ensure the selected year defaults to the last entry in the years array.
    const expectedDefaultYear = ctx.years[ctx.years.length - 1];
    expect(ctx.selectedYear).toBe(expectedDefaultYear);
    // All continents should be selected by default.
    expect(ctx.selectedContinents).toEqual(ctx.continents);
    // Metric should default to life expectancy.
    expect(ctx.selectedMetric).toBe('lifeExpectancy');
  });

  it('updates year when setYear is called', () => {
    const { result } = renderHook(() => useVisualization(), { wrapper });
    act(() => {
      result.current.setYear(result.current.years[0]);
    });
    expect(result.current.selectedYear).toBe(result.current.years[0]);
  });

  it('toggles continents correctly', () => {
    const { result } = renderHook(() => useVisualization(), { wrapper });
    const asia = 'Asia';
    // Ensure Asia is initially selected
    expect(result.current.selectedContinents).toContain(asia);
    act(() => {
      result.current.toggleContinent(asia);
    });
    // Asia should now be deselected
    expect(result.current.selectedContinents).not.toContain(asia);
    act(() => {
      result.current.toggleContinent(asia);
    });
    // Toggling again should reselect Asia
    expect(result.current.selectedContinents).toContain(asia);
  });

  it('changes metric when setMetric is called', () => {
    const { result } = renderHook(() => useVisualization(), { wrapper });
    act(() => {
      result.current.setMetric('population');
    });
    expect(result.current.selectedMetric).toBe('population');
  });
});