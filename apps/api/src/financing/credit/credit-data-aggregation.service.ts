import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '../../../generated/prisma';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class CreditDataAggregationService {
  constructor(private readonly prisma: PrismaService) {}

  async aggregate(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        wallet: {
          include: {
            account: {
              include: {
                ledgerEntries: {
                  include: {
                    transaction: true,
                  },
                  orderBy: { createdAt: 'asc' },
                },
              },
            },
          },
        },
        loans: {
          include: {
            repayments: true,
          },
        },
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const entries = user.wallet?.account?.ledgerEntries ?? [];

    // Count each transaction only once.
    const successfulTransactions = new Map(
      entries
        .filter((entry) => entry.transaction.status === 'SUCCESS')
        .map((entry) => [entry.transactionId, entry.transaction]),
    );

    const transactions = [...successfulTransactions.values()];

    const sum = (values: Prisma.Decimal[]) =>
      values.reduce((total, value) => total.add(value), new Prisma.Decimal(0));

    const totalVolume = sum(
      transactions.map((transaction) => transaction.amount),
    );

    const airtimeSpend = sum(
      transactions
        .filter((t) => t.type === 'AIRTIME_PURCHASE')
        .map((t) => t.amount),
    );

    const dataSpend = sum(
      transactions
        .filter((t) => t.type === 'DATA_PURCHASE')
        .map((t) => t.amount),
    );

    const billSpend = sum(
      transactions
        .filter((t) => t.type === 'BILL_PAYMENT')
        .map((t) => t.amount),
    );

    const walletInflow = sum(
      entries.filter((e) => e.direction === 'CREDIT').map((e) => e.amount),
    );

    const walletOutflow = sum(
      entries.filter((e) => e.direction === 'DEBIT').map((e) => e.amount),
    );

    const failedTransactions = new Set(
      entries
        .filter((e) => e.transaction.status === 'FAILED')
        .map((e) => e.transactionId),
    ).size;

    const totalTransactionCount = transactions.length + failedTransactions;

    const successfulRate = totalTransactionCount
      ? (transactions.length / totalTransactionCount) * 100
      : 0;

    const repayments = user.loans.flatMap((loan) => loan.repayments);

    const paidInstallments = repayments.filter(
      (r) => r.status === 'PAID' || r.status === 'PARTIAL',
    );

    const onTimeInstallments = repayments.filter(
      (r) => r.paidAt && r.paidAt <= r.dueDate,
    );

    const now = new Date();

    const overdueRepayments = repayments.filter(
      (r) =>
        (r.status === 'PENDING' || r.status === 'PARTIAL') &&
        new Date(r.dueDate) < now,
    );

    const defaultCount = repayments.filter((r) => {
      const isUnpaid = r.status === 'PENDING' || r.status === 'PARTIAL';

      const daysOverdue = Math.floor(
        (now.getTime() - new Date(r.dueDate).getTime()) / (1000 * 60 * 60 * 24),
      );

      return isUnpaid && daysOverdue >= 90;
    }).length;

    const completedDueInstallments = repayments.filter(
      (r) => r.dueDate <= new Date(),
    );

    const repaymentRate = completedDueInstallments.length
      ? (paidInstallments.length / completedDueInstallments.length) * 100
      : 0;

    const onTimeRate = completedDueInstallments.length
      ? (onTimeInstallments.length / completedDueInstallments.length) * 100
      : 0;

    const accountAgeDays = Math.max(
      0,
      Math.floor((Date.now() - user.createdAt.getTime()) / 86_400_000),
    );

    // This is an average of recorded ledger balance samples,
    // not a true time-weighted daily average.
    const balanceSamples = entries
      .map((e) => e.balanceAfter)
      .filter((v): v is Prisma.Decimal => v !== null);

    const averageBalance = balanceSamples.length
      ? sum(balanceSamples).div(balanceSamples.length)
      : new Prisma.Decimal(0);

    return {
      userId,
      totalTransactionVolume: totalVolume,
      transactionCount: transactions.length,
      monthlyTransactionVolume: totalVolume,
      monthlyTransactionCount: transactions.length,
      averageTransactionAmount: transactions.length
        ? totalVolume.div(transactions.length)
        : new Prisma.Decimal(0),
      airtimeSpend,
      dataSpend,
      billSpend,
      walletInflow,
      walletOutflow,
      averageWalletBalance: averageBalance,
      accountAgeDays,
      successfulTransactionRate: successfulRate,
      failedTransactionRate: 100 - successfulRate,
      repaymentRate,
      onTimeRepaymentRate: onTimeRate,
      lateRepaymentCount: overdueRepayments.length,
      defaultCount,
    };
  }
}
