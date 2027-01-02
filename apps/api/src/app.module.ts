import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { CommonModule } from './common/common.module';
import { PrismaModule } from './prisma/prisma.module';
import { ConfigModule } from '@nestjs/config';
import { EmailModule } from './email/email.module';
import { ContactModule } from './contact/contact.module';
import { PaymentModule } from './payment/payment.module';
import { WalletModule } from './wallet/wallet.module';
import { VirtualAccountModule } from './virtualaccount/virtualaccount.module';
import { SmsModule } from './sms/sms.module';
import { OtpModule } from './otp/otp.module';
import { QueueModule } from './queue/queue.module';
import { VtuModule } from './vtu/vtu.module';
import { WebhookModule } from './webhook/webhook.module';
import { TransactionModule } from './transaction/transaction.module';
import { ReferralModule } from './referral/referral.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { RoleModule } from './role/role.module';
import { ChartOfAccountsModule } from './accountchart/accountchart.module';
import { LedgerEntriesModule } from './ledgerentry/ledgerentry.module';
import { FinancingModule } from './financing/financing.module';
import { LoggerModule } from 'nestjs-pino';
import { SentryModule } from '@sentry/nestjs/setup';
import { ObservabilityModule } from './observability/observability.module';

@Module({
  imports: [
    SentryModule.forRoot(),
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    LoggerModule.forRoot({
      pinoHttp: {
        level: process.env.NODE_ENV !== 'production' ? 'debug' : 'info',
        transport:
          process.env.NODE_ENV !== 'production'
            ? {
                target: 'pino-pretty',
                options: { colorize: true, singleLine: true },
              }
            : undefined,
      },
    }),
    CommonModule,
    UserModule,
    AuthModule,
    PrismaModule,
    EmailModule,
    ContactModule,
    PaymentModule,
    WalletModule,
    VirtualAccountModule,
    SmsModule,
    OtpModule,
    QueueModule,
    VtuModule,
    WebhookModule,
    TransactionModule,
    ReferralModule,
    DashboardModule,
    RoleModule,
    ChartOfAccountsModule,
    LedgerEntriesModule,
    FinancingModule,
    ObservabilityModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
