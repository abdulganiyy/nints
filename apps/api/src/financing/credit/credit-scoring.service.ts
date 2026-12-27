import { Injectable } from '@nestjs/common';

interface CreditMetrics {
  transactionCount: number;
  totalTransactionVolume: number;
  averageWalletBalance: number;
  successfulTransactionRate: number;
  repaymentRate: number;
  onTimeRepaymentRate: number;
  lateRepaymentCount: number;
  defaultCount: number;
  accountAgeDays: number;
}

interface CreditResult {
  score: number;
  riskGrade: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
}

@Injectable()
export class CreditScoringService {
  calculate(metrics: CreditMetrics): CreditResult {
    // Each component is normalized to a score between 0 and 1.
    const transactionScore = Math.min(
      metrics.transactionCount / 100,
      1,
    );

    const volumeScore = Math.min(
      metrics.totalTransactionVolume / 1_000_000,
      1,
    );

    const balanceScore = Math.min(
      metrics.averageWalletBalance / 100_000,
      1,
    );

    const accountAgeScore = Math.min(
      metrics.accountAgeDays / 730,
      1,
    );

    const transactionReliability = this.normalize(
      metrics.successfulTransactionRate,
    );

    const repaymentScore = this.normalize(
      metrics.repaymentRate,
    );

    const punctualityScore = this.normalize(
      metrics.onTimeRepaymentRate,
    );

    const baseScore =
      transactionScore * 100 +
      volumeScore * 80 +
      balanceScore * 70 +
      accountAgeScore * 100 +
      transactionReliability * 150 +
      repaymentScore * 200 +
      punctualityScore * 200;

    // Explicit penalties for late repayments and defaults.
    const penalty =
      Math.min(metrics.lateRepaymentCount * 15, 75) +
      Math.min(metrics.defaultCount * 100, 300);

    const score = Math.max(
      0,
      Math.min(1000, Math.round(baseScore - penalty)),
    );

    return {
      score,
      riskGrade: this.getRiskGrade(score),
    };
  }

  private normalize(value: number): number {
    return Math.max(0, Math.min(1, value / 100));
  }

  private getRiskGrade(
    score: number,
  ): CreditResult['riskGrade'] {
    if (score >= 850) return 'A';
    if (score >= 750) return 'B';
    if (score >= 650) return 'C';
    if (score >= 550) return 'D';
    if (score >= 400) return 'E';

    return 'F';
  }
}