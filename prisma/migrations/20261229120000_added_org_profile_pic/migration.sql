-- AlterTable
ALTER TABLE "OrganizationProfile" ADD COLUMN     "profilePicId" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "OrganizationProfile_profilePicId_key" ON "OrganizationProfile"("profilePicId");

-- AddForeignKey
ALTER TABLE "OrganizationProfile" ADD CONSTRAINT "OrganizationProfile_profilePicId_fkey" FOREIGN KEY ("profilePicId") REFERENCES "ImageAsset"("id") ON DELETE SET NULL ON UPDATE CASCADE;
