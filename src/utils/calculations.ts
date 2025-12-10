import { FootprintData } from '../App';

/**
 * Emission factors based on EPA and IPCC data
 */
export const EMISSION_FACTORS = {
  transport: {
    carPerKm: 0.2, // kg CO2 per km (average gasoline car)
    publicTransportPerKm: 0.05, // kg CO2 per km (bus/train average)
  },
  food: {
    'meat-heavy': 7,
    'vegetarian': 3,
    'vegan': 1,
  },
  energy: {
    'low': 3,
    'medium': 6,
    'high': 12,
  },
} as const;

/**
 * Calculate total carbon emissions from footprint data
 * @param data - User's footprint data
 * @returns Total monthly emissions in kg CO2
 */
export function calculateTotalEmissions(data: FootprintData): number {
  const carEmissions = data.transport.carKm * EMISSION_FACTORS.transport.carPerKm;
  const publicTransportEmissions = data.transport.publicTransportKm * EMISSION_FACTORS.transport.publicTransportPerKm;
  const transportTotal = carEmissions + publicTransportEmissions;
  
  const foodEmissions = EMISSION_FACTORS.food[data.food as keyof typeof EMISSION_FACTORS.food] || 0;
  const energyEmissions = EMISSION_FACTORS.energy[data.homeEnergy as keyof typeof EMISSION_FACTORS.energy] || 0;
  
  return transportTotal + foodEmissions + energyEmissions;
}

/**
 * Get breakdown of emissions by category
 */
export function getEmissionsBreakdown(data: FootprintData) {
  const carEmissions = data.transport.carKm * EMISSION_FACTORS.transport.carPerKm;
  const publicTransportEmissions = data.transport.publicTransportKm * EMISSION_FACTORS.transport.publicTransportPerKm;
  const transportTotal = carEmissions + publicTransportEmissions;
  
  const foodEmissions = EMISSION_FACTORS.food[data.food as keyof typeof EMISSION_FACTORS.food] || 0;
  const energyEmissions = EMISSION_FACTORS.energy[data.homeEnergy as keyof typeof EMISSION_FACTORS.energy] || 0;
  
  return {
    transport: transportTotal,
    food: foodEmissions,
    energy: energyEmissions,
    total: transportTotal + foodEmissions + energyEmissions,
  };
}

/**
 * Validate input values
 */
export function validateFootprintData(data: FootprintData): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  // Validate car km
  if (data.transport.carKm < 0) {
    errors.push('Car distance cannot be negative');
  }
  if (data.transport.carKm > 10000) {
    errors.push('Car distance seems unrealistic (max 10,000 km/month)');
  }
  
  // Validate public transport
  if (data.transport.publicTransportKm < 0) {
    errors.push('Public transport distance cannot be negative');
  }
  if (data.transport.publicTransportKm > 10000) {
    errors.push('Public transport distance seems unrealistic (max 10,000 km/month)');
  }
  
  // Validate food selection
  if (data.food && !['meat-heavy', 'vegetarian', 'vegan'].includes(data.food)) {
    errors.push('Please select a valid food preference');
  }
  
  // Validate energy selection
  if (data.homeEnergy && !['low', 'medium', 'high'].includes(data.homeEnergy)) {
    errors.push('Please select a valid energy usage level');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
}
