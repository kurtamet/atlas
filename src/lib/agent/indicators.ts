/** Indicators an agent can rank by: plain names over the layer ids, with unit and source. Client-safe (no data). */
interface Indicator { id: string; about: string; unit: string; source: string; ranking?: string }

export const INDICATORS = {
  overall_score: { id: "QX00", about: "PROMETEO overall score, 100 is best, price not included", unit: "0-100", source: "PROMETEO", ranking: "mejores-comunas-para-vivir-santiago" },
  apartment_price: { id: "Hd", about: "median apartment sale price", unit: "UF per built m²", source: "SII", ranking: "comunas-departamentos-baratos-santiago" },
  house_price: { id: "Hc", about: "median house sale price, land included", unit: "UF per built m²", source: "SII" },
  violent_crime: { id: "RS01", about: "recorded violent crime", unit: "cases per 100,000 residents", source: "CEAD 2025", ranking: "comunas-mas-seguras-santiago" },
  victim_households: { id: "RS03", about: "households that were victims of violent crime", unit: "%", source: "ENUSC 2024", ranking: "comunas-mas-seguras-santiago" },
  public_transport: { id: "IN04", about: "bus and metro departures near each building, 7-9 am", unit: "departures per hour", source: "DTPM GTFS", ranking: "comunas-mejor-transporte-santiago" },
  walkable_services: { id: "IN01", about: "groceries, health, pharmacies and stops on foot", unit: "0-100", source: "Overture Maps", ranking: "comunas-mejor-transporte-santiago" },
  vegetation: { id: "EN04", about: "satellite vegetation index, higher is greener", unit: "NDVI", source: "Sentinel-2, January 2026", ranking: "comunas-mas-verdes-tranquilas-santiago" },
  daytime_noise: { id: "EN03", about: "average daytime traffic noise", unit: "dBA", source: "MMA 2023", ranking: "comunas-mas-verdes-tranquilas-santiago" },
  air_pm25: { id: "EN01", about: "fine particles, annual mean 2023-2025", unit: "µg/m³", source: "SINCA", ranking: "comunas-mas-verdes-tranquilas-santiago" },
  hot_days: { id: "CL01", about: "days a year above 30 °C, 1980-2010", unit: "days", source: "ARClim" },
  flood_exposure: { id: "RS07", about: "residents living in flood zones", unit: "%", source: "MINVU, 2024 Census", ranking: "comunas-menor-riesgo-natural-santiago" },
  landslide_exposure: { id: "RS09", about: "residents living in landslide zones", unit: "%", source: "MINVU, 2024 Census", ranking: "comunas-menor-riesgo-natural-santiago" },
  poor_seismic_soil: { id: "RS05", about: "residents living on very poor seismic soil", unit: "%", source: "MINVU, 2024 Census", ranking: "comunas-menor-riesgo-natural-santiago" },
  density: { id: "SO01", about: "population density", unit: "people per km²", source: "2024 Census" },
} as const satisfies Record<string, Indicator>;

export type IndicatorKey = keyof typeof INDICATORS;
