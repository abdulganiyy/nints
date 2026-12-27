-- CreateEnum
CREATE TYPE "CreditRiskGrade" AS ENUM ('A', 'B', 'C', 'D', 'E', 'F');

-- CreateEnum
CREATE TYPE "CreditFeatureType" AS ENUM ('TRANSACTION_VOLUME', 'TRANSACTION_FREQUENCY', 'AIRTIME_SPEND', 'DATA_SPEND', 'BILL_SPEND', 'WALLET_INFLOW', 'WALLET_OUTFLOW', 'AVERAGE_BALANCE', 'ACCOUNT_AGE', 'REPAYMENT_RATE', 'ON_TIME_REPAYMENT_RATE', 'LATE_REPAYMENT_COUNT', 'DEFAULT_COUNT', 'FAILED_TRANSACTION_RATE', 'OTHER');

-- CreateEnum
CREATE TYPE "FinancingType" AS ENUM ('QARD_HASAN', 'MURABAHA', 'IJARAH', 'MUSHARAKAH', 'OTHER');

-- CreateEnum
CREATE TYPE "LendingProviderType" AS ENUM ('INSTITUTION', 'P2P', 'COMMUNITY');

-- CreateEnum
CREATE TYPE "LendingPartnerStatus" AS ENUM ('ACTIVE', 'INACTIVE', 'SUSPENDED');

-- CreateEnum
CREATE TYPE "ApplicationSource" AS ENUM ('DIRECT', 'PUBLIC_OFFER', 'PRIVATE_INVITATION', 'BORROWER_PUBLIC_REQUEST');

-- CreateEnum
CREATE TYPE "ApplicationVisibility" AS ENUM ('PRIVATE', 'VERIFIED_LENDERS');

-- CreateEnum
CREATE TYPE "OfferVisibility" AS ENUM ('PRIVATE', 'PUBLIC');

-- CreateEnum
CREATE TYPE "OfferStatus" AS ENUM ('DRAFT', 'PUBLISHED', 'PAUSED', 'CLOSED', 'EXPIRED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "InvitationStatus" AS ENUM ('PENDING', 'ACCEPTED', 'DECLINED', 'EXPIRED', 'REVOKED');

-- CreateEnum
CREATE TYPE "LoanApplicationStatus" AS ENUM ('DRAFT', 'SUBMITTED', 'UNDER_REVIEW', 'MORE_INFORMATION_REQUIRED', 'APPROVED', 'REJECTED', 'ACCEPTED', 'WITHDRAWN', 'EXPIRED');

-- CreateEnum
CREATE TYPE "LoanStatus" AS ENUM ('PENDING_AGREEMENT', 'PENDING_FUNDING', 'ACTIVE', 'PARTIALLY_REPAID', 'OVERDUE', 'RESTRUCTURED', 'COMPLETED', 'DEFAULTED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "FundingStatus" AS ENUM ('PENDING', 'FUNDED', 'FAILED', 'REFUNDED');

-- CreateEnum
CREATE TYPE "RepaymentStatus" AS ENUM ('PENDING', 'PARTIAL', 'PAID', 'WAIVED');

-- CreateEnum
CREATE TYPE "RepaymentPaymentStatus" AS ENUM ('PENDING', 'SUCCESSFUL', 'FAILED', 'REVERSED');

-- CreateEnum
CREATE TYPE "EligibilityStatus" AS ENUM ('ELIGIBLE', 'NOT_ELIGIBLE', 'REVIEW_REQUIRED');

-- DropIndex
DROP INDEX "User_password_key";

-- CreateTable
CREATE TABLE "CreditProfile" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "score" INTEGER,
    "riskGrade" "CreditRiskGrade",
    "status" "EligibilityStatus" NOT NULL DEFAULT 'REVIEW_REQUIRED',
    "totalTransactionVolume" DECIMAL(20,2) NOT NULL DEFAULT 0,
    "transactionCount" INTEGER NOT NULL DEFAULT 0,
    "monthlyTransactionVolume" DECIMAL(20,2) NOT NULL DEFAULT 0,
    "monthlyTransactionCount" INTEGER NOT NULL DEFAULT 0,
    "averageTransactionAmount" DECIMAL(20,2) NOT NULL DEFAULT 0,
    "airtimeSpend" DECIMAL(20,2) NOT NULL DEFAULT 0,
    "dataSpend" DECIMAL(20,2) NOT NULL DEFAULT 0,
    "billSpend" DECIMAL(20,2) NOT NULL DEFAULT 0,
    "walletInflow" DECIMAL(20,2) NOT NULL DEFAULT 0,
    "walletOutflow" DECIMAL(20,2) NOT NULL DEFAULT 0,
    "averageWalletBalance" DECIMAL(20,2) NOT NULL DEFAULT 0,
    "accountAgeDays" INTEGER NOT NULL DEFAULT 0,
    "successfulTransactionRate" DECIMAL(5,2) NOT NULL DEFAULT 0,
    "failedTransactionRate" DECIMAL(5,2) NOT NULL DEFAULT 0,
    "repaymentRate" DECIMAL(5,2) NOT NULL DEFAULT 0,
    "onTimeRepaymentRate" DECIMAL(5,2) NOT NULL DEFAULT 0,
    "lateRepaymentCount" INTEGER NOT NULL DEFAULT 0,
    "defaultCount" INTEGER NOT NULL DEFAULT 0,
    "lastCalculatedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CreditProfile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CreditFeature" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "type" "CreditFeatureType" NOT NULL,
    "value" DECIMAL(20,4) NOT NULL,
    "periodStart" TIMESTAMP(3),
    "periodEnd" TIMESTAMP(3),
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CreditFeature_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CreditSnapshot" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "score" INTEGER,
    "riskGrade" "CreditRiskGrade",
    "totalTransactionVolume" DECIMAL(20,2) NOT NULL,
    "transactionCount" INTEGER NOT NULL,
    "averageWalletBalance" DECIMAL(20,2) NOT NULL,
    "repaymentRate" DECIMAL(5,2) NOT NULL,
    "defaultCount" INTEGER NOT NULL,
    "modelVersion" TEXT NOT NULL,
    "calculatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CreditSnapshot_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LendingPartner" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "type" "LendingProviderType" NOT NULL,
    "status" "LendingPartnerStatus" NOT NULL DEFAULT 'ACTIVE',
    "apiBaseUrl" TEXT,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LendingPartner_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LoanApplication" (
    "id" TEXT NOT NULL,
    "borrowerId" TEXT NOT NULL,
    "offerId" TEXT,
    "partnerId" TEXT,
    "invitationId" TEXT,
    "source" "ApplicationSource" NOT NULL,
    "visibility" "ApplicationVisibility" NOT NULL DEFAULT 'PRIVATE',
    "requestedAmount" DECIMAL(20,2) NOT NULL,
    "approvedAmount" DECIMAL(20,2),
    "currency" "Currency" NOT NULL DEFAULT 'NGN',
    "financingType" "FinancingType" NOT NULL,
    "purpose" TEXT,
    "description" TEXT,
    "tenureDays" INTEGER,
    "creditScore" INTEGER,
    "riskGrade" "CreditRiskGrade",
    "creditModelVersion" TEXT,
    "creditAssessedAt" TIMESTAMP(3),
    "proposedProfit" DECIMAL(20,2),
    "status" "LoanApplicationStatus" NOT NULL DEFAULT 'DRAFT',
    "rejectionReason" TEXT,
    "submittedAt" TIMESTAMP(3),
    "reviewedAt" TIMESTAMP(3),
    "expiresAt" TIMESTAMP(3),
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "targetLenderId" TEXT,

    CONSTRAINT "LoanApplication_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Loan" (
    "id" TEXT NOT NULL,
    "borrowerId" TEXT NOT NULL,
    "loanApplicationId" TEXT NOT NULL,
    "principalAmount" DECIMAL(20,2) NOT NULL,
    "profitAmount" DECIMAL(20,2) NOT NULL DEFAULT 0,
    "totalRepayable" DECIMAL(20,2) NOT NULL,
    "currency" "Currency" NOT NULL DEFAULT 'NGN',
    "financingType" "FinancingType" NOT NULL,
    "tenureDays" INTEGER NOT NULL,
    "totalRepaid" DECIMAL(20,2) NOT NULL DEFAULT 0,
    "status" "LoanStatus" NOT NULL DEFAULT 'PENDING_AGREEMENT',
    "agreementUrl" TEXT,
    "agreementVersion" TEXT,
    "borrowerAcceptedAt" TIMESTAMP(3),
    "funderAcceptedAt" TIMESTAMP(3),
    "approvedAt" TIMESTAMP(3),
    "disbursedAt" TIMESTAMP(3),
    "dueDate" TIMESTAMP(3),
    "completedAt" TIMESTAMP(3),
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "lendingPartnerId" TEXT,
    "lendingOfferId" TEXT,

    CONSTRAINT "Loan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LendingOffer" (
    "id" TEXT NOT NULL,
    "lenderId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "financingType" "FinancingType" NOT NULL,
    "visibility" "OfferVisibility" NOT NULL DEFAULT 'PRIVATE',
    "status" "OfferStatus" NOT NULL DEFAULT 'DRAFT',
    "currency" "Currency" NOT NULL DEFAULT 'NGN',
    "amount" DECIMAL(20,2) NOT NULL,
    "minAmount" DECIMAL(20,2),
    "maxAmount" DECIMAL(20,2),
    "tenureDays" INTEGER NOT NULL,
    "profitAmount" DECIMAL(20,2) NOT NULL DEFAULT 0,
    "expiresAt" TIMESTAMP(3),
    "publishedAt" TIMESTAMP(3),
    "targetApplicationId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LendingOffer_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LendingInvitation" (
    "id" TEXT NOT NULL,
    "offerId" TEXT NOT NULL,
    "lenderId" TEXT NOT NULL,
    "applicantId" TEXT NOT NULL,
    "status" "InvitationStatus" NOT NULL DEFAULT 'PENDING',
    "message" TEXT,
    "expiresAt" TIMESTAMP(3),
    "respondedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LendingInvitation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LoanRepayment" (
    "id" TEXT NOT NULL,
    "loanId" TEXT NOT NULL,
    "installmentNo" INTEGER NOT NULL,
    "principalDue" DECIMAL(20,2) NOT NULL,
    "profitDue" DECIMAL(20,2) NOT NULL DEFAULT 0,
    "totalDue" DECIMAL(20,2) NOT NULL,
    "amountPaid" DECIMAL(20,2) NOT NULL DEFAULT 0,
    "currency" "Currency" NOT NULL DEFAULT 'NGN',
    "dueDate" TIMESTAMP(3) NOT NULL,
    "paidAt" TIMESTAMP(3),
    "status" "RepaymentStatus" NOT NULL DEFAULT 'PENDING',
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LoanRepayment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LoanRepaymentPayment" (
    "id" TEXT NOT NULL,
    "repaymentId" TEXT NOT NULL,
    "amount" DECIMAL(20,2) NOT NULL,
    "currency" "Currency" NOT NULL DEFAULT 'NGN',
    "reference" TEXT NOT NULL,
    "status" "RepaymentPaymentStatus" NOT NULL DEFAULT 'PENDING',
    "transactionId" TEXT,
    "provider" TEXT,
    "providerReference" TEXT,
    "paidAt" TIMESTAMP(3),
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LoanRepaymentPayment_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "CreditProfile_userId_key" ON "CreditProfile"("userId");

-- CreateIndex
CREATE INDEX "CreditProfile_score_idx" ON "CreditProfile"("score");

-- CreateIndex
CREATE INDEX "CreditProfile_riskGrade_idx" ON "CreditProfile"("riskGrade");

-- CreateIndex
CREATE INDEX "CreditFeature_userId_idx" ON "CreditFeature"("userId");

-- CreateIndex
CREATE INDEX "CreditFeature_type_idx" ON "CreditFeature"("type");

-- CreateIndex
CREATE INDEX "CreditFeature_createdAt_idx" ON "CreditFeature"("createdAt");

-- CreateIndex
CREATE INDEX "CreditSnapshot_userId_idx" ON "CreditSnapshot"("userId");

-- CreateIndex
CREATE INDEX "CreditSnapshot_calculatedAt_idx" ON "CreditSnapshot"("calculatedAt");

-- CreateIndex
CREATE UNIQUE INDEX "LoanApplication_invitationId_key" ON "LoanApplication"("invitationId");

-- CreateIndex
CREATE INDEX "LoanApplication_borrowerId_status_idx" ON "LoanApplication"("borrowerId", "status");

-- CreateIndex
CREATE INDEX "LoanApplication_offerId_status_idx" ON "LoanApplication"("offerId", "status");

-- CreateIndex
CREATE INDEX "LoanApplication_partnerId_status_idx" ON "LoanApplication"("partnerId", "status");

-- CreateIndex
CREATE INDEX "LoanApplication_visibility_status_idx" ON "LoanApplication"("visibility", "status");

-- CreateIndex
CREATE INDEX "LoanApplication_source_status_idx" ON "LoanApplication"("source", "status");

-- CreateIndex
CREATE UNIQUE INDEX "Loan_loanApplicationId_key" ON "Loan"("loanApplicationId");

-- CreateIndex
CREATE INDEX "Loan_borrowerId_status_idx" ON "Loan"("borrowerId", "status");

-- CreateIndex
CREATE INDEX "Loan_status_dueDate_idx" ON "Loan"("status", "dueDate");

-- CreateIndex
CREATE UNIQUE INDEX "LendingOffer_targetApplicationId_key" ON "LendingOffer"("targetApplicationId");

-- CreateIndex
CREATE INDEX "LendingOffer_lenderId_status_idx" ON "LendingOffer"("lenderId", "status");

-- CreateIndex
CREATE INDEX "LendingOffer_visibility_status_publishedAt_idx" ON "LendingOffer"("visibility", "status", "publishedAt");

-- CreateIndex
CREATE INDEX "LendingOffer_expiresAt_idx" ON "LendingOffer"("expiresAt");

-- CreateIndex
CREATE INDEX "LendingInvitation_applicantId_status_idx" ON "LendingInvitation"("applicantId", "status");

-- CreateIndex
CREATE INDEX "LendingInvitation_lenderId_status_idx" ON "LendingInvitation"("lenderId", "status");

-- CreateIndex
CREATE UNIQUE INDEX "LendingInvitation_offerId_applicantId_key" ON "LendingInvitation"("offerId", "applicantId");

-- CreateIndex
CREATE INDEX "LoanRepayment_loanId_status_idx" ON "LoanRepayment"("loanId", "status");

-- CreateIndex
CREATE INDEX "LoanRepayment_dueDate_status_idx" ON "LoanRepayment"("dueDate", "status");

-- CreateIndex
CREATE UNIQUE INDEX "LoanRepayment_loanId_installmentNo_key" ON "LoanRepayment"("loanId", "installmentNo");

-- CreateIndex
CREATE UNIQUE INDEX "LoanRepaymentPayment_reference_key" ON "LoanRepaymentPayment"("reference");

-- CreateIndex
CREATE UNIQUE INDEX "LoanRepaymentPayment_transactionId_key" ON "LoanRepaymentPayment"("transactionId");

-- CreateIndex
CREATE INDEX "LoanRepaymentPayment_repaymentId_status_idx" ON "LoanRepaymentPayment"("repaymentId", "status");

-- CreateIndex
CREATE UNIQUE INDEX "LoanRepaymentPayment_provider_providerReference_key" ON "LoanRepaymentPayment"("provider", "providerReference");

-- AddForeignKey
ALTER TABLE "CreditProfile" ADD CONSTRAINT "CreditProfile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CreditFeature" ADD CONSTRAINT "CreditFeature_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CreditSnapshot" ADD CONSTRAINT "CreditSnapshot_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LoanApplication" ADD CONSTRAINT "LoanApplication_borrowerId_fkey" FOREIGN KEY ("borrowerId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LoanApplication" ADD CONSTRAINT "LoanApplication_offerId_fkey" FOREIGN KEY ("offerId") REFERENCES "LendingOffer"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LoanApplication" ADD CONSTRAINT "LoanApplication_partnerId_fkey" FOREIGN KEY ("partnerId") REFERENCES "LendingPartner"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LoanApplication" ADD CONSTRAINT "LoanApplication_invitationId_fkey" FOREIGN KEY ("invitationId") REFERENCES "LendingInvitation"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LoanApplication" ADD CONSTRAINT "LoanApplication_targetLenderId_fkey" FOREIGN KEY ("targetLenderId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Loan" ADD CONSTRAINT "Loan_borrowerId_fkey" FOREIGN KEY ("borrowerId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Loan" ADD CONSTRAINT "Loan_loanApplicationId_fkey" FOREIGN KEY ("loanApplicationId") REFERENCES "LoanApplication"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Loan" ADD CONSTRAINT "Loan_lendingPartnerId_fkey" FOREIGN KEY ("lendingPartnerId") REFERENCES "LendingPartner"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Loan" ADD CONSTRAINT "Loan_lendingOfferId_fkey" FOREIGN KEY ("lendingOfferId") REFERENCES "LendingOffer"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LendingOffer" ADD CONSTRAINT "LendingOffer_lenderId_fkey" FOREIGN KEY ("lenderId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LendingOffer" ADD CONSTRAINT "LendingOffer_targetApplicationId_fkey" FOREIGN KEY ("targetApplicationId") REFERENCES "LoanApplication"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LendingInvitation" ADD CONSTRAINT "LendingInvitation_offerId_fkey" FOREIGN KEY ("offerId") REFERENCES "LendingOffer"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LendingInvitation" ADD CONSTRAINT "LendingInvitation_lenderId_fkey" FOREIGN KEY ("lenderId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LendingInvitation" ADD CONSTRAINT "LendingInvitation_applicantId_fkey" FOREIGN KEY ("applicantId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LoanRepayment" ADD CONSTRAINT "LoanRepayment_loanId_fkey" FOREIGN KEY ("loanId") REFERENCES "Loan"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LoanRepaymentPayment" ADD CONSTRAINT "LoanRepaymentPayment_repaymentId_fkey" FOREIGN KEY ("repaymentId") REFERENCES "LoanRepayment"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LoanRepaymentPayment" ADD CONSTRAINT "LoanRepaymentPayment_transactionId_fkey" FOREIGN KEY ("transactionId") REFERENCES "Transaction"("id") ON DELETE SET NULL ON UPDATE CASCADE;
