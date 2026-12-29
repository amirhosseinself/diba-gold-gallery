-- Auth hardening: purpose-scoped OTPs, attempt limits, temporary lock, and JWT revocation.
ALTER TABLE "User"
ADD COLUMN "otpPurpose" TEXT,
ADD COLUMN "otpAttempts" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN "otpLockedUntil" TIMESTAMP(3),
ADD COLUMN "tokenVersion" INTEGER NOT NULL DEFAULT 0;
