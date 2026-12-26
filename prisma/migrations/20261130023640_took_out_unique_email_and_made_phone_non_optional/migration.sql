/*
  Warnings:

  - Made the column `phone` on table `OrganizationProfile` required. This step will fail if there are existing NULL values in that column.

*/
-- DropIndex
DROP INDEX "OrganizationProfile_email_key";

-- AlterTable
ALTER TABLE "OrganizationProfile" ALTER COLUMN "phone" SET NOT NULL;
