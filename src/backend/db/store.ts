/**
 * GridMind AI In-Memory & Persistent State Store
 */
import {
  EnergyReading,
  ModelBenchmark,
  ClusterInfo,
  BlockchainTransaction,
  GridAlert,
  SystemHealthStatus,
  UserEnergyProfile,
} from '../../types/gridmind';

// Research benchmarks taken directly from paper results
export const RESEARCH_BENCHMARKS: ModelBenchmark[] = [
  {
    id: 'lstm',
    name: 'LSTM',
    fullName: 'Long Short-Term Memory Neural Network',
    nrmse: 0.00867,
    maeWh: 84.45,
    smapePercent: 84.54,
    latencyMs: 1.45,
    type: 'Research Benchmark',
    description: 'Deep sequential memory model achieving lowest NRMSE error on temporal net demand forecasting.',
  },
  {
    id: 'xgboost',
    name: 'XGBoost',
    fullName: 'eXtreme Gradient Boosting Tree Regressor',
    nrmse: 0.064,
    maeWh: 72.597,
    smapePercent: 75.229,
    latencyMs: 0.032,
    type: 'Research Benchmark',
    description: 'Gradient boosted ensemble model providing superior MAE accuracy with ultra-low latency.',
  },
  {
    id: 'gru',
    name: 'GRU',
    fullName: 'Gated Recurrent Unit Network',
    nrmse: 0.0808,
    maeWh: 76.76,
    smapePercent: 77.08,
    latencyMs: 0.0697,
    type: 'Research Benchmark',
    description: 'Efficient recurrent architecture balancing high temporal sequence accuracy and speed.',
  },
  {
    id: 'arx-wma',
    name: 'ARX-WMA',
    fullName: 'Autoregressive Exogenous Weighted Moving Average',
    nrmse: 0.0818,
    maeWh: 112.38,
    smapePercent: 104.46,
    latencyMs: 0.016,
    type: 'Research Benchmark',
    description: 'Paper baseline hybrid model utilizing exogenous weather/irradiance features with low computation.',
  },
  {
    id: 'ann',
    name: 'ANN',
    fullName: 'Artificial Neural Network Multi-Layer Perceptron',
    nrmse: 0.1801,
    maeWh: 108.05,
    smapePercent: 85.94,
    latencyMs: 0.3934,
    type: 'Research Benchmark',
    description: 'Standard dense feed-forward network baseline for non-linear regression analysis.',
  },
];

export const INITIAL_CLUSTERS: ClusterInfo[] = [
  {
    id: 1,
    name: 'Solar Prosumers (Low Net Demand)',
    description: 'High solar PV generation with substantial battery storage; frequently exports excess energy to grid.',
    avgNetDemandKwh: 1.85,
    solarPenetration: '78%',
    color: '#10b981', // emerald
    userCount: 420,
    centroid: { netDemand: 1.85, solarContrib: 5.4, peakRatio: 0.35 },
  },
  {
    id: 2,
    name: 'Balanced Residential (Moderate Net Demand)',
    description: 'Moderate rooftop solar adoption; flexible loads during solar peak hours.',
    avgNetDemandKwh: 4.62,
    solarPenetration: '42%',
    color: '#06b6d4', // cyan
    userCount: 1150,
    centroid: { netDemand: 4.62, solarContrib: 2.8, peakRatio: 0.65 },
  },
  {
    id: 3,
    name: 'High Demand Consumers',
    description: 'Heavy HVAC and industrial/commercial EV loads; low or no local renewable generation.',
    avgNetDemandKwh: 9.35,
    solarPenetration: '12%',
    color: '#f59e0b', // amber
    userCount: 830,
    centroid: { netDemand: 9.35, solarContrib: 0.9, peakRatio: 0.92 },
  },
];

export class InMemoryStore {
  private static instance: InMemoryStore;

  public activeModelId: 'arx-wma' | 'ann' | 'lstm' | 'gru' | 'xgboost' = 'lstm';
  public currentSimulationHour: number = 14; // Start at 2:00 PM (High Solar)
  public simulationRunning: boolean = true;
  public simulationSpeed: number = 1; // 1x, 5x, 10x, 30x
  public selectedClusterId: number = 2;

  public currentUser: UserEnergyProfile = {
    userId: 'usr_gridmind_01',
    name: 'Dr. Souradeep Mohapatra',
    email: 'souradeepmohapatra@gmail.com',
    role: 'admin',
    homeType: 'Smart Solar Residential',
    occupants: 4,
    solarCapacityKw: 6.5,
    clusterId: 2,
    currentConsumptionKwh: 8.42,
    currentSolarKwh: 5.18,
    currentNetDemandKwh: 3.24,
    todaysSavingsRs: 42.60,
    monthlySavingsRs: 1280.50,
    preferredApplianceWindows: {
      'Washing Machine': 11,
      'EV Charger': 13,
      'Heat Pump': 14,
      'Dishwasher': 12,
    },
  };

  public history24h: EnergyReading[] = [];
  public forecast24h: EnergyReading[] = [];
  public currentPrices24h: number[] = [];
  public alertsLog: GridAlert[] = [];
  public blockchainTxs: BlockchainTransaction[] = [];
  public errorLogs: Array<{ id: string; timestamp: string; service: string; severity: string; message: string; suggestedFix: string }> = [];

  private constructor() {
    this.seedInitialData();
  }

  public static getInstance(): InMemoryStore {
    if (!InMemoryStore.instance) {
      InMemoryStore.instance = new InMemoryStore();
    }
    return InMemoryStore.instance;
  }

  private seedInitialData() {
    const now = new Date();
    // Seed 24 hours of realistic energy readings
    for (let h = 0; h < 24; h++) {
      const hourTime = new Date(now.getTime() - (23 - h) * 3600 * 1000);

      // Diurnal Solar generation curve peaking at 12-2 PM
      let solarIrradiance = 0;
      if (h >= 6 && h <= 18) {
        const angle = ((h - 6) / 12) * Math.PI;
        solarIrradiance = Math.round(Math.sin(angle) * 880 + Math.random() * 30);
      }
      const solarGen = Number((solarIrradiance * 0.0068).toFixed(2));

      // Demand curve: low at night, morning rise, afternoon moderate, evening peak (18-21)
      let grossDemand = 2.5 + Math.random() * 0.5;
      if (h >= 7 && h <= 9) grossDemand += 3.2;
      if (h >= 11 && h <= 15) grossDemand += 2.8;
      if (h >= 18 && h <= 21) grossDemand += 5.5; // Evening peak

      grossDemand = Number(grossDemand.toFixed(2));
      const netDemand = Number(Math.max(0.1, grossDemand - solarGen).toFixed(2));
      const gridImport = netDemand;
      const gridExport = solarGen > grossDemand ? Number((solarGen - grossDemand).toFixed(2)) : 0;

      // Dynamic price calculation estimate (Wholesale base ₹2.50 + Net Demand factor)
      const basePrice = 2.50;
      const pricePerKwh = Number((basePrice + netDemand * 0.45).toFixed(2));

      const tempC = Math.round(24 + Math.sin(((h - 8) / 12) * Math.PI) * 8);

      const reading: EnergyReading = {
        timestamp: hourTime.toISOString(),
        hour: h,
        grossDemandKwh: grossDemand,
        solarGenKwh: solarGen,
        netDemandKwh: netDemand,
        temperatureC: tempC,
        solarIrradianceWm2: solarIrradiance,
        gridImportKwh: gridImport,
        gridExportKwh: gridExport,
        pricePerKwh,
        isSimulated: true,
      };

      this.history24h.push(reading);
    }

    // Seed Blockchain Ledger
    this.blockchainTxs = [
      {
        id: 'tx_9841',
        blockNumber: 10428,
        timestamp: new Date(Date.now() - 3600000 * 2).toISOString(),
        sender: 'Prosumer_Node_01 (6.5kW Solar)',
        recipient: 'Microgrid_Feeder_B',
        energyKwh: 3.42,
        ratePerKwh: 3.20,
        totalAmount: 10.94,
        txHash: '0x7f8a91b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0',
        previousHash: '0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2',
        status: 'VERIFIED',
        type: 'P2P_SOLAR_TRADE',
      },
      {
        id: 'tx_9842',
        blockNumber: 10429,
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        sender: 'GridMind_GA_Optimization',
        recipient: 'Consumer_Cluster_2',
        energyKwh: 8.42,
        ratePerKwh: 4.26,
        totalAmount: 35.87,
        txHash: '0x8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9',
        previousHash: '0x7f8a91b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0',
        status: 'VERIFIED',
        type: 'GRID_SETTLEMENT',
      },
    ];

    // Seed Alerts
    this.alertsLog = [
      {
        id: 'alt_01',
        timestamp: new Date(Date.now() - 1800000).toISOString(),
        severity: 'medium',
        title: 'High Solar Generation Opportunity',
        message: 'Solar irradiance reached 780 W/m² in Fog Region 1. Electricity dynamic price reduced to ₹3.20/kWh.',
        category: 'SOLAR',
        read: false,
        actionableRecommendation: 'Shift heavy appliance loads (e.g. EV Charging, Washing Machine) between 11:00 AM and 2:00 PM for maximum cost savings.',
      },
      {
        id: 'alt_02',
        timestamp: new Date(Date.now() - 7200000).toISOString(),
        severity: 'high',
        title: 'Evening Peak Demand Forecast Warning',
        message: 'Net grid demand projected to spike at 19:00 PM. GA Tariff engine will adjust peak price to ₹6.80/kWh.',
        category: 'PRICING',
        read: true,
        actionableRecommendation: 'Pre-cool living areas or discharge home battery storage before 6:00 PM.',
      },
    ];

    // Seed System Error Diagnostic Logs
    this.errorLogs = [
      {
        id: 'err_102',
        timestamp: new Date(Date.now() - 14400000).toISOString(),
        service: 'Fog Node 2 (Net Demand Calculator)',
        severity: 'LOW',
        message: 'Transient packet jitter detected on MQTT telemetry input stream.',
        suggestedFix: 'Fog Node automatically rerouted telemetry packet buffer. Zero data loss recorded.',
      },
    ];
  }
}
