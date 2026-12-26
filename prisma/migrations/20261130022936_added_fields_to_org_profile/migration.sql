/*
  Warnings:

  - A unique constraint covering the columns `[email]` on the table `OrganizationProfile` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `description` to the `OrganizationProfile` table without a default value. This is not possible if the table is not empty.
  - Added the required column `email` to the `OrganizationProfile` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "OrganizationProfile" ADD COLUMN     "description" TEXT NOT NULL,
ADD COLUMN     "email" TEXT NOT NULL,
ADD COLUMN     "phone" TEXT,
ADD COLUMN     "website" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "OrganizationProfile_email_key" ON "OrganizationProfile"("email");
