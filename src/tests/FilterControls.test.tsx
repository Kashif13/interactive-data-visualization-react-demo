import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import FilterControls from '../components/controls/FilterControls';
import { VisualizationProvider } from '../context/VisualizationContext';

/**
 * Helper function to render FilterControls with the provider.
 */
function renderWithProvider() {
  render(
    <VisualizationProvider>
      <FilterControls />
    </VisualizationProvider>
  );
}

describe('FilterControls', () => {
  it('updates the displayed year when slider changes', () => {
    renderWithProvider();
    // Initially the latest year should be displayed (2020 in our dataset)
    expect(screen.getByText('2020')).toBeInTheDocument();
    // Move the slider to the first index (year 2000)
    const slider = screen.getByRole('slider');
    fireEvent.change(slider, { target: { value: '0' } });
    // The label should now reflect the first year in the dataset (2000)
    expect(screen.getByText('2000')).toBeInTheDocument();
  });
});