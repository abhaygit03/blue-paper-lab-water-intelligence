import mockSamples from "@/data/mock-samples.json";

export type WaterSource =
  | "Borewell"
  | "Municipal Supply"
  | "Tanker Water"
  | "Surface Water"
  | "RO Water"
  | "Open Well"
  | "Other";

export type WaterParameters = {
  ph: number;
  tds: number;
  turbidity: number;
  hardness: number;
  iron: number;
  fluoride: number;
  nitrate: number;
  chloride: number;
  dissolvedOxygen: number;
  temperature: number;
};

export type Sample = {
  id: string;
  sampledAt: string;
  latitude: number;
  longitude: number;
  state: string;
  district: string;
  city: string;
  locality: string;
  pincode: string;
  source: WaterSource;
  parameters: WaterParameters;
  notes: string;
  media: {
    waterSourcePhoto: string;
    testDevicePhoto: string;
  };
};

export type Assessment = {
  score: number;
  suitability: string;
  treatment: string;
  riskLevel: "Low" | "Moderate" | "High" | "Critical";
};

export const waterSources: WaterSource[] = [
  "Borewell",
  "Municipal Supply",
  "Tanker Water",
  "Surface Water",
  "RO Water",
  "Open Well",
  "Other"
];

export const parameterFields: Array<{
  key: keyof WaterParameters;
  label: string;
  unit: string;
  placeholder: string;
}> = [
  { key: "ph", label: "pH", unit: "pH", placeholder: "7.2" },
  { key: "tds", label: "TDS", unit: "mg/L", placeholder: "420" },
  { key: "turbidity", label: "Turbidity", unit: "NTU", placeholder: "2.0" },
  { key: "hardness", label: "Hardness", unit: "mg/L", placeholder: "180" },
  { key: "iron", label: "Iron", unit: "mg/L", placeholder: "0.2" },
  { key: "fluoride", label: "Fluoride", unit: "mg/L", placeholder: "0.8" },
  { key: "nitrate", label: "Nitrate", unit: "mg/L", placeholder: "25" },
  { key: "chloride", label: "Chloride", unit: "mg/L", placeholder: "160" },
  { key: "dissolvedOxygen", label: "Dissolved Oxygen", unit: "mg/L", placeholder: "6.4" },
  { key: "temperature", label: "Temperature", unit: "C", placeholder: "26" }
];

const parameterWeights: Record<keyof WaterParameters, number> = {
  ph: 0.14,
  tds: 0.13,
  turbidity: 0.12,
  hardness: 0.09,
  iron: 0.11,
  fluoride: 0.11,
  nitrate: 0.11,
  chloride: 0.08,
  dissolvedOxygen: 0.07,
  temperature: 0.04
};

export const samples = mockSamples as Sample[];

function clamp(value: number, min = 0, max = 100) {
  return Math.min(max, Math.max(min, value));
}

function upperLimitScore(value: number, ideal: number, max: number) {
  if (value <= ideal) {
    return 100;
  }

  return clamp(100 - ((value - ideal) / (max - ideal)) * 100);
}

function rangeScore(value: number, low: number, high: number, min: number, max: number) {
  if (value >= low && value <= high) {
    return 100;
  }

  if (value < low) {
    return clamp(100 - ((low - value) / (low - min)) * 100);
  }

  return clamp(100 - ((value - high) / (max - high)) * 100);
}

function lowerLimitScore(value: number, ideal: number, min: number) {
  if (value >= ideal) {
    return 100;
  }

  return clamp((value / ideal) * 100 - min);
}

export function calculateBwi(parameters: WaterParameters) {
  const scores: Record<keyof WaterParameters, number> = {
    ph: rangeScore(parameters.ph, 6.5, 8.5, 3, 11),
    tds: upperLimitScore(parameters.tds, 500, 2000),
    turbidity: upperLimitScore(parameters.turbidity, 1, 10),
    hardness: upperLimitScore(parameters.hardness, 200, 600),
    iron: upperLimitScore(parameters.iron, 0.3, 1.5),
    fluoride: rangeScore(parameters.fluoride, 0.6, 1.2, 0, 2),
    nitrate: upperLimitScore(parameters.nitrate, 45, 100),
    chloride: upperLimitScore(parameters.chloride, 250, 1000),
    dissolvedOxygen: lowerLimitScore(parameters.dissolvedOxygen, 5, 0),
    temperature: rangeScore(parameters.temperature, 18, 30, 5, 42)
  };

  return Math.round(
    Object.entries(scores).reduce((total, [key, score]) => {
      return total + score * parameterWeights[key as keyof WaterParameters];
    }, 0)
  );
}

export function assessWater(score: number): Assessment {
  if (score >= 85) {
    return {
      score,
      suitability: "Suitable for drinking with routine disinfection",
      treatment: "Maintain standard filtration and chlorination checks.",
      riskLevel: "Low"
    };
  }

  if (score >= 70) {
    return {
      score,
      suitability: "Conditionally suitable after basic treatment",
      treatment: "Use sediment filtration, activated carbon, and confirm microbial safety.",
      riskLevel: "Moderate"
    };
  }

  if (score >= 50) {
    return {
      score,
      suitability: "Not recommended for direct drinking",
      treatment: "Route through RO/UV treatment and prioritize lab confirmation.",
      riskLevel: "High"
    };
  }

  return {
    score,
    suitability: "Unsafe for drinking",
    treatment: "Issue advisory, restrict consumption, and escalate for remediation.",
    riskLevel: "Critical"
  };
}

export function getAssessment(parameters: WaterParameters) {
  return assessWater(calculateBwi(parameters));
}
