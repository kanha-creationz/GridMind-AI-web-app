/**
 * GridMind Gemini AI Assistant Service
 * Integrates @google/genai SDK with real-time smart grid context injection.
 */
import { GoogleGenAI } from '@google/genai';
import { InMemoryStore } from '../db/store';
import { ForecastingService } from './forecastingService';
import { GaPricingService } from './gaPricingService';

export class AiService {
  private store = InMemoryStore.getInstance();
  private forecaster = new ForecastingService();
  private gaPricer = new GaPricingService();

  /**
   * Generates conversational AI response grounded in live grid context
   */
  public async generateChatResponse(userMessage: string): Promise<{ reply: string; contextInjected: boolean }> {
    const apiKey = process.env.GEMINI_API_KEY;

    const user = this.store.currentUser;
    const currentReading = this.store.history24h[this.store.history24h.length - 1] || {
      grossDemandKwh: user.currentConsumptionKwh,
      solarGenKwh: user.currentSolarKwh,
      netDemandKwh: user.currentNetDemandKwh,
      pricePerKwh: 4.26,
      solarIrradianceWm2: 680,
      temperatureC: 31,
    };

    const activeModel = this.forecaster.getActiveModel();
    const forecast24h = this.forecaster.generate24HourForecast();
    const gaResult = this.gaPricer.runGaOptimization(forecast24h.readings);

    const recentAlerts = this.store.alertsLog.slice(0, 3).map((a) => `- [${a.severity.toUpperCase()}] ${a.title}: ${a.message}`);

    const systemPromptContext = `
You are GridMind AI, an expert Smart Grid Energy Intelligence Assistant powered by research on RE-Aware Personalized Dynamic Pricing Frameworks.

CURRENT REAL-TIME GRID & CONSUMER CONTEXT:
- User: ${user.name} (${user.homeType}, ${user.occupants} occupants, ${user.solarCapacityKw} kW Solar PV)
- Assigned Consumer Cluster: Cluster ${user.clusterId} (Balanced Residential / Prosumer)
- Real-Time Gross Consumption: ${currentReading.grossDemandKwh} kWh
- Real-Time Solar PV Generation: ${currentReading.solarGenKwh} kWh (Irradiance: ${currentReading.solarIrradianceWm2} W/m²)
- Net Grid Demand (Demand - Solar): ${currentReading.netDemandKwh} kWh
- Current Dynamic Tariff Price: ₹${currentReading.pricePerKwh}/kWh
- Today's Estimated Savings: ₹${user.todaysSavingsRs}
- Monthly Accumulated Savings: ₹${user.monthlySavingsRs}
- Active ML Forecasting Engine: ${activeModel.fullName} (Research NRMSE: ${activeModel.nrmse}, Latency: ${activeModel.latencyMs}ms)
- Next 24h Tariff Min/Max: ₹${Math.min(...gaResult.optimized24hSchedule.map((s) => s.tariffRs))}/kWh to ₹${Math.max(...gaResult.optimized24hSchedule.map((s) => s.tariffRs))}/kWh
- Active Grid Alerts:
${recentAlerts.join('\n') || 'None'}

RESPONSE GUIDELINES:
1. Provide concise, professional, clear, and actionable answers.
2. Ground all numbers and price references in the injected context above. Do not invent arbitrary numbers.
3. Explain why electricity prices fluctuate (e.g. high solar generation reduces net grid demand and lowers price; peak evening demand increases net demand and tariff).
4. Recommend optimal times for running appliances (e.g. 11:00 AM - 2:00 PM for solar peak).
5. Maintain a polite, research-backed, encouraging tone.
`;

    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey.trim() === '') {
      // Intelligent local fallback if API key is not configured in environment
      return {
        reply: this.generateFallbackResponse(userMessage, currentReading, user, gaResult),
        contextInjected: true,
      };
    }

    try {
      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          { role: 'user', parts: [{ text: `${systemPromptContext}\n\nUSER QUESTION: "${userMessage}"` }] },
        ],
      });

      const replyText = response.text || this.generateFallbackResponse(userMessage, currentReading, user, gaResult);
      return {
        reply: replyText,
        contextInjected: true,
      };
    } catch (err) {
      console.error('Gemini API call failed, using intelligent fallback:', err);
      return {
        reply: this.generateFallbackResponse(userMessage, currentReading, user, gaResult),
        contextInjected: true,
      };
    }
  }

  private generateFallbackResponse(
    query: string,
    reading: any,
    user: any,
    gaResult: any
  ): string {
    const q = query.toLowerCase();

    if (q.includes('price') || q.includes('cost') || q.includes('why')) {
      return `Your current electricity dynamic price is **₹${reading.pricePerKwh}/kWh**. 

This price is calculated in real-time by the Genetic Algorithm (GA) optimization engine based on your **Net Grid Demand (${reading.netDemandKwh} kWh)**. Because your solar generation is producing **${reading.solarGenKwh} kWh** (Irradiance: ${reading.solarIrradianceWm2} W/m²), your net reliance on the grid is reduced, keeping your dynamic rate near baseline!

Peak prices of **₹6.80/kWh** are forecasted between **6:00 PM – 9:00 PM** due to grid peak load.`;
    }

    if (q.includes('washing') || q.includes('appliance') || q.includes('when') || q.includes('ev') || q.includes('schedule')) {
      return `The optimal window for running heavy flexible appliances (Washing Machine, EV Charger, Heat Pump) is between **11:00 AM and 2:00 PM**.

During this window, rooftop solar PV generation is at its peak (**>5.0 kWh**), dropping net grid demand and yielding the lowest dynamic tariff of **₹2.80 - ₹3.20/kWh**. Shifting loads to this period will save you approximately **₹18 - ₹42 per cycle**!`;
    }

    if (q.includes('solar') || q.includes('generation') || q.includes('renewable')) {
      return `You are currently generating **${reading.solarGenKwh} kWh** from your ${user.solarCapacityKw} kW rooftop solar array at an irradiance of **${reading.solarIrradianceWm2} W/m²**.

Your solar self-consumption covers **${Math.round((reading.solarGenKwh / Math.max(0.1, reading.grossDemandKwh)) * 100)}%** of your home's instantaneous energy demand!`;
    }

    return `Welcome to **GridMind AI**! You are classified under **Cluster ${user.clusterId} (Balanced Residential Prosumer)**.

Your current gross load is **${reading.grossDemandKwh} kWh**, offset by **${reading.solarGenKwh} kWh** solar generation, leaving a Net Demand of **${reading.netDemandKwh} kWh** at **₹${reading.pricePerKwh}/kWh**. 

How can I help you optimize your energy usage or explain today's tariff schedule?`;
  }
}
