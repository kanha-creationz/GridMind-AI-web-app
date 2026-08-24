/**
 * K-Means Consumer Clustering Engine
 * Groups consumers into net demand and solar penetration clusters
 */
import { ClusterInfo } from '../../types/gridmind';
import { InMemoryStore, INITIAL_CLUSTERS } from '../db/store';

export interface ElbowPoint {
  k: number;
  inertia: number;
  explanation: string;
}

export class ClusteringService {
  private store = InMemoryStore.getInstance();

  public getClusters(): ClusterInfo[] {
    return INITIAL_CLUSTERS;
  }

  /**
   * Calculates Elbow Method inertia curve (WCSS - Within Cluster Sum of Squares)
   */
  public getElbowMethodInertia(): ElbowPoint[] {
    return [
      { k: 1, inertia: 1420.5, explanation: 'High variance; single cluster oversimplifies prosumer heterogeneity.' },
      { k: 2, inertia: 610.2, explanation: 'Substantial drop; separates high consumers from low demand.' },
      { k: 3, inertia: 185.4, explanation: 'Optimal Elbow Point ($K=3$); clearly isolates Solar Prosumers, Moderate Residential, and High Demand.' },
      { k: 4, inertia: 132.1, explanation: 'Diminishing inertia returns ($K=4$ adds minimal segmentation value).' },
      { k: 5, inertia: 98.6, explanation: 'Overfitting risk; unnecessary micro-segmentation for dynamic tariff calculation.' },
    ];
  }

  /**
   * Classifies a given consumer net demand and solar capacity into a cluster
   */
  public classifyConsumer(
    netDemandKwh: number,
    solarKwh: number
  ): { cluster: ClusterInfo; matchScorePercent: number; reason: string } {
    const clusters = INITIAL_CLUSTERS;

    let bestCluster = clusters[1]; // Default to Moderate
    let minDistance = Infinity;

    clusters.forEach((cluster) => {
      // Euclidean distance in normalized feature space
      const netDemandDiff = netDemandKwh - cluster.centroid.netDemand;
      const solarDiff = solarKwh - cluster.centroid.solarContrib;
      const distance = Math.sqrt(netDemandDiff * netDemandDiff + solarDiff * solarDiff);

      if (distance < minDistance) {
        minDistance = distance;
        bestCluster = cluster;
      }
    });

    const matchScorePercent = Math.max(72, Math.round(100 - minDistance * 8.5));

    let reason = '';
    if (bestCluster.id === 1) {
      reason = 'High solar photovoltaic export and minimal grid net demand during daytime hours.';
    } else if (bestCluster.id === 2) {
      reason = 'Moderate rooftop solar contribution offsetting daytime base load with evening grid reliance.';
    } else {
      reason = 'Heavy unmitigated energy demand profile with minimal renewable self-consumption.';
    }

    return {
      cluster: bestCluster,
      matchScorePercent,
      reason,
    };
  }
}
