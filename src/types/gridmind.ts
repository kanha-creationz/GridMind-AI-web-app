/**
 * GridMind AI Data Structures & Types
 * Research Foundation: RE-Aware Personalized Dynamic Pricing Framework for Next Generation Smartgrid
 */

export interface EnergyReading {
  timestamp: string;
  hour: number;
  grossDemandKwh: number;
  solarGenKwh: number;
  netDemandKwh: number;
  temperatureC: number;
  solarIrradianceWm2: number;
  gridImportKwh: number;
  gridExportKwh: number;
  pricePerKwh: number;
  isSimulated: boolean;
}

export interface ModelBenchmark {
  id: 'arx-wma' | 'ann' | 'lstm' | 'gru' | 'xgboost';
  name: string;
  fullName: string;
  nrmse: number;
  maeWh: number;
  smapePercent: number;
  latencyMs: number;
  type: 'Research Benchmark' | 'Prototype Simulation';
  description: string;
}

export interface ClusterInfo {
  id: number;
  name: string;
  description: string;
  avgNetDemandKwh: number;
  solarPenetration: string;
  color: string;
  userCount: number;
  centroid: {
    netDemand: number;
    solarContrib: number;
    peakRatio: number;
  };
}

export interface GaPopulationIndividual {
  generation: number;
  tariffSchedule: number[]; // 24 hours price schedule
  fitness: number;
  peakDemandReductionPct: number;
  avgPrice: number;
}

export interface ApplianceScheduleRequest {
  applianceName: string;
  powerKw: number;
  durationHours: number;
  preferredStartHour?: number;
  preferredEndHour?: number;
}

export interface ApplianceScheduleResult {
  applianceName: string;
  optimalStartHour: number;
  optimalEndHour: number;
  predictedAvgPrice: number;
  standardCost: number;
  optimizedCost: number;
  savingsAmount: number;
  savingsPercentage: number;
  reason: string;
  solarCoveragePercent: number;
}

export interface FogNodeStatus {
  id: string;
  name: string;
  role: string;
  latencyMs: number;
  status: 'active' | 'degraded' | 'offline';
  processedCount: number;
  lastSync: string;
  cpuLoadPct: number;
  memUsageMb: number;
  activeFeatures: string[];
}

export interface BlockchainTransaction {
  id: string;
  blockNumber: number;
  timestamp: string;
  sender: string;
  recipient: string;
  energyKwh: number;
  ratePerKwh: number;
  totalAmount: number;
  txHash: string;
  previousHash: string;
  status: 'VERIFIED' | 'PENDING';
  type: 'P2P_SOLAR_TRADE' | 'GRID_SETTLEMENT' | 'DYNAMIC_DISCOUNT';
}

export interface GridAlert {
  id: string;
  timestamp: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  message: string;
  category: 'PRICING' | 'SOLAR' | 'DEMAND' | 'FOG_NODE' | 'SYSTEM';
  read: boolean;
  actionableRecommendation?: string;
}

export interface SystemHealthStatus {
  status: 'HEALTHY' | 'DEGRADED' | 'CRITICAL';
  uptimeSeconds: number;
  services: {
    expressApi: 'ONLINE' | 'OFFLINE';
    database: 'ONLINE' | 'DEGRADED';
    mlService: 'ONLINE' | 'SIMULATION';
    aiAssistant: 'ONLINE' | 'DISABLED';
    fogNodes: 'ONLINE' | 'PARTIAL';
    blockchainLedger: 'ONLINE' | 'OFFLINE';
  };
  metrics: {
    cpuPercent: number;
    memoryUsageMb: number;
    activeRequestsPerMin: number;
    avgLatencyMs: number;
    errorRatePct: number;
  };
  featureFlags: {
    AI_ENABLED: boolean;
    ML_ENABLED: boolean;
    BLOCKCHAIN_ENABLED: boolean;
    SIMULATION_MODE: boolean;
    FOG_PROCESSING: boolean;
  };
}

export interface UserEnergyProfile {
  userId: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  homeType: string;
  occupants: number;
  solarCapacityKw: number;
  clusterId: number;
  currentConsumptionKwh: number;
  currentSolarKwh: number;
  currentNetDemandKwh: number;
  todaysSavingsRs: number;
  monthlySavingsRs: number;
  preferredApplianceWindows: { [appliance: string]: number };
}
