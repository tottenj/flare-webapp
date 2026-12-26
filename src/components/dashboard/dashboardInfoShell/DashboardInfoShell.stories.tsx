import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import EditProfilePictureButtonPresentational from '@/components/buttons/editProfilePictureButton/EditProfilePictureButtonPresentational';
import HeroButton from '@/components/buttons/heroButton/HeroButton';
import ProfilePicture from '@/components/profiles/profilePicture/presentational/ProfilePicture';
import ProfilePictureSkeleton from '@/components/profiles/profilePicture/presentational/ProfilePictureSkeleton';
import DashboardInfoShell from './DashboardInfoShell';

const meta = {
  title: 'Dashboard/DashboardInfoShell',
  component: DashboardInfoShell,
  args: {
    profilePicture: <ProfilePicture size={175} />,
    profileInfo: (
      <div>
        <p className="font-semibold">Rainbow Collective</p>
        <p className="text-sm text-gray-500">contact@rainbow.org</p>
        <p className="text-xs">Verified</p>
      </div>
    ),
    editProfilePictureTrigger: (
      <EditProfilePictureButtonPresentational onChange={fn()} isDisabled={false} />
    ),
    profilePicSize: 175,
  },
  decorators: [
    (Story) => (
      <div className="flex h-[220px] w-[600px] items-center">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DashboardInfoShell>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithSettings: Story = {
  args: {
    settingsTrigger: <HeroButton variant="ghost">Settings</HeroButton>,
  },
};

export const LoadingProfilePicture: Story = {
  args: {
    profilePicture: <ProfilePictureSkeleton size={175} />,
    editProfilePictureTrigger: (
      <EditProfilePictureButtonPresentational onChange={fn()} isDisabled={true} />
    ),
  },
};
