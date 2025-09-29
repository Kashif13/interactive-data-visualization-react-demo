import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/index.css';
import { VisualizationProvider } from './context/VisualizationContext';

// Create the application root and render the App wrapped in the context provider.
const rootElement = document.getElementById('root') as HTMLElement;
const root = ReactDOM.createRoot(rootElement);

root.render(
  <React.StrictMode>
    <VisualizationProvider>
      <App />
    </VisualizationProvider>
  </React.StrictMode>
);