import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service';
import { CreditScoringService } from './credit-scoring.service';

@Injectable()
export class CreditService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly scoring: CreditScoringService,
  ) {}

  async findProfile(userId: string) {
    const profile = await this.prisma.creditProfile.findUnique({
      where: { userId },
    });

    if (!profile) {
      throw new NotFoundException(
        'Credit profile has not been created',
      );
    }

    return profile;
  }

  async getScore(userId: string) {
    const profile = await this.findProfile(userId);

    return {
      score: profile.score,
      riskGrade: profile.riskGrade,
      status: profile.status,
      lastCalculatedAt: profile.lastCalculatedAt,
    };
  }

  async getHistory(userId: string) {
    return this.prisma.creditSnapshot.findMany({
      where: { userId },
      orderBy: { calculatedAt: 'desc' },
    });
  }

  async recalculate(userId: string) {
    const user = await this.prisma.user.findFirst({
      where: {
        id: userId,
        deleted: false,
      },
      select: {
        id: true,
        createdAt: true,
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const existing = await this.prisma.creditProfile.findUnique({
      where: { userId },
    });

    // The existing profile is the source for these metrics.
    // A separate aggregation service should populate it from
    // verified transactions, wallet activity and repayment data.
    const metrics = {
      transactionCount: existing?.transactionCount ?? 0,
      totalTransactionVolume: Number(
        existing?.totalTransactionVolume ?? 0,
      ),
      averageWalletBalance: Number(
        existing?.averageWalletBalance ?? 0,
      ),
      successfulTransactionRate: Number(
        existing?.successfulTransactionRate ?? 0,
      ),
      repaymentRate: Number(
        existing?.repaymentRate ?? 0,
      ),
      onTimeRepaymentRate: Number(
        existing?.onTimeRepaymentRate ?? 0,
      ),
      lateRepaymentCount: existing?.lateRepaymentCount ?? 0,
      defaultCount: existing?.defaultCount ?? 0,
      accountAgeDays: Math.floor(
        (Date.now() - user.createdAt.getTime()) /
        (1000 * 60 * 60 * 24),
      ),
    };

    const result = this.scoring.calculate(metrics);

    // Avoid presenting a score as a reliable lending decision
    // when the user has insufficient verified history.
    const hasSufficientHistory =
      metrics.transactionCount >= 5 &&
      metrics.accountAgeDays >= 30;

    const status = hasSufficientHistory
      ? result.score >= 550
        ? 'ELIGIBLE'
        : 'NOT_ELIGIBLE'
      : 'REVIEW_REQUIRED';

    return this.prisma.$transaction(async (tx) => {
      const profile = await tx.creditProfile.upsert({
        where: { userId },
        create: {
          userId,
          score: result.score,
          riskGrade: result.riskGrade,
          status,
          transactionCount: metrics.transactionCount,
          totalTransactionVolume:
            metrics.totalTransactionVolume,
          averageWalletBalance:
            metrics.averageWalletBalance,
          accountAgeDays: metrics.accountAgeDays,
          lastCalculatedAt: new Date(),
        },
        update: {
          score: result.score,
          riskGrade: result.riskGrade,
          status,
          accountAgeDays: metrics.accountAgeDays,
          lastCalculatedAt: new Date(),
        },
      });

      await tx.creditSnapshot.create({
        data: {
          userId,
          score: result.score,
          riskGrade: result.riskGrade,
          totalTransactionVolume:
            profile.totalTransactionVolume,
          transactionCount: profile.transactionCount,
          averageWalletBalance:
            profile.averageWalletBalance,
          repaymentRate: profile.repaymentRate,
          defaultCount: profile.defaultCount,
          modelVersion: 'nintpay-credit-v1',
        },
      });

      return profile;
    });
  }

  async checkEligibility(userId: string) {
    const profile = await this.findProfile(userId);

    return {
      eligible: profile.status === 'ELIGIBLE',
      status: profile.status,
      score: profile.score,
      riskGrade: profile.riskGrade,
    };
  }
}