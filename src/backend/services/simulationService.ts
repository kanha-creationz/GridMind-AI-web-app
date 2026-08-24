/**
 * GridMind Telemetry Simulation Engine & Appliance Scheduler
 */
import { ApplianceScheduleResult, EnergyReading } from '../../types/gridmind';
import { InMemoryStore } from '../db/store';
import { ForecastingService } from './forecastingService';
import { GaPricingService } from './gaPricingService';

export class SimulationService {
  private store = InMemoryStore.getInstance();
  private forecaster = new ForecastingService();
  private gaPricer = new GaPricingService();

  public getStoreState() {
    return {
      currentHour: this.store.currentSimulationHour,
      simulationRunning: this.store.simulationRunning,
      simulationSpeed: this.store.simulationSpeed,
      activeModelId: this.store.activeModelId,
      currentUser: this.store.currentUser,
      history24h: this.store.history24h,
      alertsCount: this.store.alertsLog.filter((a) => !a.read).length,
    };
  }

  public toggleSimulation(running?: boolean) {
    this.store.simulationRunning = running !== undefined ? running : !this.store.simulationRunning;
    return this.store.simulationRunning;
  }

  public setSimulationSpeed(speed: number) {
    this.store.simulationSpeed = speed;
    return this.store.simulationSpeed;
  }

  /**
   * Advances simulation clock by 1 hour and processes automated data pipeline
   */
  public advanceHour(): EnergyReading {
    this.store.currentSimulationHour = (this.store.currentSimulationHour + 1) % 24;
    const h = this.store.currentSimulationHour;

    // Diurnal solar & temperature physics
    let solarIrradiance = 0;
    if (h >= 6 && h <= 18) {
      const angle = ((h - 6) / 12) * Math.PI;
      solarIrradiance = Math.round(Math.sin(angle) * 850 + (Math.random() - 0.5) * 40);
    }
    const solarGen = Number(((solarIrradiance / 850) * 5.2).toFixed(2));

    let grossDemand = 2.8;
    if (h >= 7 && h <= 9) grossDemand = 7.2;
    if (h >= 11 && h <= 15) grossDemand = 5.8;
    if (h >= 18 && h <= 21) grossDemand = 9.4; // Peak load

    grossDemand = Number((grossDemand + (Math.random() - 0.5) * 0.8).toFixed(2));
    const netDemand = Number(Math.max(0.1, grossDemand - solarGen).toFixed(2));
    const tempC = Math.round(25 + Math.sin(((h - 8) / 12) * Math.PI) * 7);

    // Dynamic price calculation
    const basePrice = 2.50;
    const pricePerKwh = Number((basePrice + netDemand * 0.44 - (solarGen > 4.0 ? 0.6 : 0)).toFixed(2));

    const newReading: EnergyReading = {
      timestamp: new Date().toISOString(),
      hour: h,
      grossDemandKwh: grossDemand,
      solarGenKwh: solarGen,
      netDemandKwh: netDemand,
      temperatureC: tempC,
      solarIrradianceWm2: solarIrradiance,
      gridImportKwh: netDemand,
      gridExportKwh: solarGen > grossDemand ? Number((solarGen - grossDemand).toFixed(2)) : 0,
      pricePerKwh,
      isSimulated: true,
    };

    this.store.history24h.shift();
    this.store.history24h.push(newReading);

    // Update current user state
    this.store.currentUser.currentConsumptionKwh = grossDemand;
    this.store.currentUser.currentSolarKwh = solarGen;
    this.store.currentUser.currentNetDemandKwh = netDemand;

    return newReading;
  }

  /**
   * Optimizes appliance running window based on forecasted net demand and solar availability
   */
  public optimizeApplianceSchedule(
    applianceName: string,
    powerKw: number,
    durationHours: number
  ): ApplianceScheduleResult {
    const forecastResult = this.forecaster.generate24HourForecast();
    const gaResult = this.gaPricer.runGaOptimization(forecastResult.readings);

    let bestStartHour = 12;
    let minCost = Infinity;

    // Search 24h rolling window
    for (let startH = 0; startH <= 24 - durationHours; startH++) {
      let windowCost = 0;
      for (let offset = 0; offset < durationHours; offset++) {
        const h = startH + offset;
        const tariff = gaResult.optimized24hSchedule[h]?.tariffRs || 5.0;
        windowCost += powerKw * tariff;
      }

      if (windowCost < minCost) {
        minCost = windowCost;
        bestStartHour = startH;
      }
    }

    // Standard peak cost (e.g. at 19:00 PM evening peak)
    let standardCost = 0;
    for (let offset = 0; offset < durationHours; offset++) {
      const h = (18 + offset) % 24;
      const peakTariff = gaResult.optimized24hSchedule[h]?.tariffRs || 6.80;
      standardCost += powerKw * peakTariff;
    }

    const savingsAmount = Number(Math.max(0, standardCost - minCost).toFixed(2));
    const savingsPercentage = Number(((savingsAmount / Math.max(0.1, standardCost)) * 100).toFixed(1));

    const endHour = (bestStartHour + durationHours) % 24;
    const bestStartReading = forecastResult.readings[bestStartHour] || { solarGenKwh: 4.0 };
    const solarCoveragePercent = Math.min(100, Math.round((bestStartReading.solarGenKwh / (powerKw || 1)) * 100));

    const formatTime = (hour: number) => {
      const period = hour >= 12 ? 'PM' : 'AM';
      const displayH = hour % 12 === 0 ? 12 : hour % 12;
      return `${displayH}:00 ${period}`;
    };

    return {
      applianceName,
      optimalStartHour: bestStartHour,
      optimalEndHour: endHour,
      predictedAvgPrice: Number((minCost / (powerKw * durationHours)).toFixed(2)),
      standardCost: Number(standardCost.toFixed(2)),
      optimizedCost: Number(minCost.toFixed(2)),
      savingsAmount,
      savingsPercentage,
      reason: `Optimal time window selected at ${formatTime(bestStartHour)} - ${formatTime(endHour)} during peak rooftop solar generation (${solarCoveragePercent}% solar coverage).`,
      solarCoveragePercent,
    };
  }
}
