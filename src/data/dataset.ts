/**
 * This module defines a simple demographic dataset for the dashboard. Each
 * record contains a continent name, year, life expectancy (in years), GDP
 * per capita (in US dollars) and population (in millions). The figures are
 * illustrative and meant solely for demonstrating the interactive charts.
 */

export interface DataEntry {
  continent: string;
  year: number;
  lifeExpectancy: number;
  gdpPerCapita: number;
  population: number;
}

export const dataset: DataEntry[] = [
  // Asia
  { continent: 'Asia', year: 2000, lifeExpectancy: 70.0, gdpPerCapita: 3000, population: 3700 },
  { continent: 'Asia', year: 2005, lifeExpectancy: 71.5, gdpPerCapita: 4000, population: 3920 },
  { continent: 'Asia', year: 2010, lifeExpectancy: 72.7, gdpPerCapita: 5200, population: 4100 },
  { continent: 'Asia', year: 2015, lifeExpectancy: 73.5, gdpPerCapita: 6500, population: 4320 },
  { continent: 'Asia', year: 2020, lifeExpectancy: 74.3, gdpPerCapita: 7800, population: 4560 },
  // Europe
  { continent: 'Europe', year: 2000, lifeExpectancy: 75.0, gdpPerCapita: 18000, population: 730 },
  { continent: 'Europe', year: 2005, lifeExpectancy: 76.2, gdpPerCapita: 22000, population: 732 },
  { continent: 'Europe', year: 2010, lifeExpectancy: 77.0, gdpPerCapita: 26000, population: 740 },
  { continent: 'Europe', year: 2015, lifeExpectancy: 78.1, gdpPerCapita: 28000, population: 748 },
  { continent: 'Europe', year: 2020, lifeExpectancy: 79.0, gdpPerCapita: 30000, population: 746 },
  // North America
  { continent: 'North America', year: 2000, lifeExpectancy: 76.8, gdpPerCapita: 35000, population: 320 },
  { continent: 'North America', year: 2005, lifeExpectancy: 77.5, gdpPerCapita: 38000, population: 330 },
  { continent: 'North America', year: 2010, lifeExpectancy: 78.0, gdpPerCapita: 40000, population: 342 },
  { continent: 'North America', year: 2015, lifeExpectancy: 78.5, gdpPerCapita: 43000, population: 353 },
  { continent: 'North America', year: 2020, lifeExpectancy: 79.0, gdpPerCapita: 45000, population: 368 },
  // South America
  { continent: 'South America', year: 2000, lifeExpectancy: 70.2, gdpPerCapita: 8000, population: 380 },
  { continent: 'South America', year: 2005, lifeExpectancy: 71.4, gdpPerCapita: 9000, population: 392 },
  { continent: 'South America', year: 2010, lifeExpectancy: 72.5, gdpPerCapita: 10000, population: 407 },
  { continent: 'South America', year: 2015, lifeExpectancy: 73.0, gdpPerCapita: 11000, population: 422 },
  { continent: 'South America', year: 2020, lifeExpectancy: 73.5, gdpPerCapita: 12000, population: 435 },
  // Africa
  { continent: 'Africa', year: 2000, lifeExpectancy: 55.0, gdpPerCapita: 2000, population: 800 },
  { continent: 'Africa', year: 2005, lifeExpectancy: 56.5, gdpPerCapita: 2200, population: 850 },
  { continent: 'Africa', year: 2010, lifeExpectancy: 58.0, gdpPerCapita: 2500, population: 900 },
  { continent: 'Africa', year: 2015, lifeExpectancy: 60.0, gdpPerCapita: 2800, population: 960 },
  { continent: 'Africa', year: 2020, lifeExpectancy: 62.0, gdpPerCapita: 3200, population: 1030 },
  // Oceania
  { continent: 'Oceania', year: 2000, lifeExpectancy: 75.2, gdpPerCapita: 16000, population: 30 },
  { continent: 'Oceania', year: 2005, lifeExpectancy: 76.3, gdpPerCapita: 17000, population: 32 },
  { continent: 'Oceania', year: 2010, lifeExpectancy: 77.5, gdpPerCapita: 18000, population: 34 },
  { continent: 'Oceania', year: 2015, lifeExpectancy: 78.1, gdpPerCapita: 20000, population: 36 },
  { continent: 'Oceania', year: 2020, lifeExpectancy: 79.0, gdpPerCapita: 22000, population: 38 }
];