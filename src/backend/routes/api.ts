/**
 * GridMind REST API Routes & Controllers
 */
import { Router, Request, Response } from 'express';
import { InMemoryStore } from '../db/store';
import { ForecastingService } from '../services/forecastingService';
import { ClusteringService } from '../services/clusteringService';
import { GaPricingService } from '../services/gaPricingService';
import { FogService } from '../services/fogService';
import { BlockchainService } from '../services/blockchainService';
import { SimulationService } from '../services/simulationService';
import { AiService } from '../services/aiService';
import { MonitoringService } from '../services/monitoringService';

const router = Router();

const store = InMemoryStore.getInstance();
const forecaster = new ForecastingService();
const clusterer = new ClusteringService();
const gaPricer = new GaPricingService();
const fogger = new FogService();
const blockchainer = new BlockchainService();
const simulator = new SimulationService();
const aiAssistant = new AiService();
const monitor = new MonitoringService();

// 1. Auth & Profile Routes
router.post('/auth/login', (req: Request, res: Response) => {
  const { email } = req.body;
  res.json({
    success: true,
    user: store.currentUser,
    token: 'jwt_gridmind_simulated_token_2026',
  });
});

router.get('/user/profile', (req: Request, res: Response) => {
  res.json({ success: true, user: store.currentUser });
});

// 2. Energy Data Routes
router.get('/energy/current', (req: Request, res: Response) => {
  const current = store.history24h[store.history24h.length - 1];
  res.json({
    success: true,
    data: current,
    userSummary: {
      grossDemandKwh: store.currentUser.currentConsumptionKwh,
      solarGenKwh: store.currentUser.currentSolarKwh,
      netDemandKwh: store.currentUser.currentNetDemandKwh,
      todaysSavingsRs: store.currentUser.todaysSavingsRs,
      clusterId: store.currentUser.clusterId,
    },
  });
});

router.get('/energy/history', (req: Request, res: Response) => {
  res.json({ success: true, count: store.history24h.length, data: store.history24h });
});

router.post('/energy/user-input', (req: Request, res: Response) => {
  const { grossDemand, solarGen, temperature, irradiance } = req.body;

  const grossD = Number(grossDemand) || 8.4;
  const solarG = Number(solarGen) || 5.1;
  const temp = Number(temperature) || 31;
  const irrad = Number(irradiance) || 650;

  // Run data pipeline
  const netD = Number(Math.max(0.1, grossD - solarG).toFixed(2));
  store.currentUser.currentConsumptionKwh = grossD;
  store.currentUser.currentSolarKwh = solarG;
  store.currentUser.currentNetDemandKwh = netD;

  const clusterRes = clusterer.classifyConsumer(netD, solarG);
  store.currentUser.clusterId = clusterRes.cluster.id;

  const forecastRes = forecaster.generate24HourForecast('lstm', grossD, solarG, temp, irrad);
  const gaRes = gaPricer.runGaOptimization(forecastRes.readings);

  res.json({
    success: true,
    input: { grossDemand: grossD, solarGen: solarG, netDemand: netD, temperature: temp, irradiance: irrad },
    assignedCluster: clusterRes,
    forecast: forecastRes,
    gaOptimization: gaRes,
    message: 'User input successfully processed through automated smart grid data pipeline.',
  });
});

// 3. Solar & Renewable Routes
router.get('/solar', (req: Request, res: Response) => {
  const current = store.history24h[store.history24h.length - 1];
  const penetrationPct = Math.min(100, Math.round((current.solarGenKwh / Math.max(0.1, current.grossDemandKwh)) * 100));

  res.json({
    success: true,
    data: {
      solarGenKwh: current.solarGenKwh,
      solarIrradianceWm2: current.solarIrradianceWm2,
      grossDemandKwh: current.grossDemandKwh,
      netDemandKwh: current.netDemandKwh,
      penetrationPct,
      gridExportKwh: current.gridExportKwh,
      capacityKw: store.currentUser.solarCapacityKw,
    },
  });
});

// 4. Forecasting Engine Routes
router.get('/forecast', (req: Request, res: Response) => {
  const modelId = (req.query.model as any) || store.activeModelId;
  const forecastData = forecaster.generate24HourForecast(modelId);
  const benchmark = forecaster.getActiveModel();

  res.json({
    success: true,
    activeModel: benchmark,
    forecast: forecastData,
  });
});

router.post('/forecast/model', (req: Request, res: Response) => {
  const { modelId } = req.body;
  if (['arx-wma', 'ann', 'lstm', 'gru', 'xgboost'].includes(modelId)) {
    forecaster.setActiveModel(modelId);
    res.json({ success: true, activeModel: forecaster.getActiveModel() });
  } else {
    res.status(400).json({ success: false, error: 'Invalid model algorithm identifier.' });
  }
});

router.get('/forecast/benchmarks', (req: Request, res: Response) => {
  res.json({ success: true, benchmarks: forecaster.getModelBenchmarks() });
});

// 5. Dynamic Pricing & GA Routes
router.get('/pricing/current', (req: Request, res: Response) => {
  const current = store.history24h[store.history24h.length - 1];
  res.json({
    success: true,
    currentPricePerKwh: current.pricePerKwh,
    netDemandKwh: current.netDemandKwh,
    baseCost: 2.50,
    statusLabel: current.pricePerKwh <= 3.20 ? 'LOW COST / HIGH SOLAR' : current.pricePerKwh >= 5.50 ? 'PEAK TARIFF' : 'STANDARD TARIFF',
  });
});

router.get('/pricing/ga-optimization', (req: Request, res: Response) => {
  const forecast = forecaster.generate24HourForecast();
  const gaResult = gaPricer.runGaOptimization(forecast.readings);
  res.json({ success: true, optimization: gaResult });
});

// 6. K-Means Clustering Routes
router.get('/clusters', (req: Request, res: Response) => {
  res.json({ success: true, clusters: clusterer.getClusters() });
});

router.get('/clusters/elbow', (req: Request, res: Response) => {
  res.json({ success: true, elbowData: clusterer.getElbowMethodInertia() });
});

router.post('/clusters/classify', (req: Request, res: Response) => {
  const { netDemand, solarGen } = req.body;
  const result = clusterer.classifyConsumer(Number(netDemand) || 3.2, Number(solarGen) || 5.1);
  res.json({ success: true, classification: result });
});

// 7. Appliance Scheduler Routes
router.get('/appliance/optimize', (req: Request, res: Response) => {
  const applianceName = (req.query.appliance as string) || 'Washing Machine';
  const powerKw = Number(req.query.powerKw) || 1.8;
  const duration = Number(req.query.durationHours) || 2;

  const result = simulator.optimizeApplianceSchedule(applianceName, powerKw, duration);
  res.json({ success: true, result });
});

// 8. Fog Layer Routes
router.get('/fog/nodes', (req: Request, res: Response) => {
  res.json({ success: true, nodes: fogger.getFogNodesStatus() });
});

router.post('/fog/process', (req: Request, res: Response) => {
  const { grossDemand, solarGen, temp, irradiance } = req.body;
  const result = fogger.processEdgePacket(
    Number(grossDemand) || 8.4,
    Number(solarGen) || 5.1,
    Number(temp) || 31,
    Number(irradiance) || 650
  );
  res.json({ success: true, edgeProcessing: result });
});

// 9. Blockchain Ledger Routes
router.get('/blockchain/transactions', (req: Request, res: Response) => {
  res.json({ success: true, transactions: blockchainer.getTransactions() });
});

router.post('/blockchain/verify', (req: Request, res: Response) => {
  const { txHash } = req.body;
  const verification = blockchainer.verifyBlock(txHash || '');
  res.json({ success: true, verification });
});

// 10. Alerts Routes
router.get('/alerts', (req: Request, res: Response) => {
  res.json({ success: true, alerts: store.alertsLog });
});

router.post('/alerts/read', (req: Request, res: Response) => {
  const { alertId } = req.body;
  const alert = store.alertsLog.find((a) => a.id === alertId);
  if (alert) alert.read = true;
  res.json({ success: true, alert });
});

// 11. AI Assistant Chat Route
router.post('/ai/chat', async (req: Request, res: Response) => {
  const { message } = req.body;
  if (!message || typeof message !== 'string') {
    return res.status(400).json({ success: false, error: 'User message string is required.' });
  }

  const result = await aiAssistant.generateChatResponse(message);
  res.json({ success: true, reply: result.reply, contextInjected: result.contextInjected });
});

// 12. System Health & Simulation Controls
router.get('/system/health', (req: Request, res: Response) => {
  res.json({ success: true, health: monitor.getSystemHealth() });
});

router.get('/system/logs', (req: Request, res: Response) => {
  res.json({ success: true, logs: monitor.getErrorLogs() });
});

router.post('/system/simulation', (req: Request, res: Response) => {
  const { action, speed, hour } = req.body;

  if (action === 'toggle') {
    simulator.toggleSimulation();
  }
  if (action === 'speed' && speed) {
    simulator.setSimulationSpeed(Number(speed));
  }
  if (action === 'advance') {
    simulator.advanceHour();
  }

  res.json({ success: true, state: simulator.getStoreState() });
});

export default router;
