import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import VerifyOrgButton from '@/components/buttons/verifyOrgButton/VerifyOrgButton';
import type { AdminOrgDetailsViewModel } from '@/lib/schemas/admin/AdminOrgDetailsDto';
import AdminOrgPresentational from './AdminOrgPresentational';

const org: AdminOrgDetailsViewModel = {
  id: 'org_123',
  orgName: 'Flare Community',
  email: 'admin@flare.test',
  location: 'Chicago, IL',
  socials: {
    instagramHandle: '@flarecommunity',
    facebookHandle: null,
    xHandle: '@flarecommunity',
    otherText: null,
  },
  proofs: [
    {
      id: 'proof_1',
      platform: 'INSTAGRAM',
      storagePath: 'users/demo/proofs/instagram-proof.png',
      createdAt: new Date('2026-01-01T12:00:00.000Z'),
      imageUrl: '/sampleEvent2.jpg',
    },
  ],
};

const meta = {
  title: 'Admin/AdminOrgPresentational',
  component: AdminOrgPresentational,
  args: {
    org,
    actions: <VerifyOrgButton orgId={org.id} />,
  },
} satisfies Meta<typeof AdminOrgPresentational>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ProofPreviewUnavailable: Story = {
  args: {
    org: { ...org, proofs: org.proofs.map((proof) => ({ ...proof, imageUrl: null })) },
  },
};

export const NoSocialsOrProofs: Story = {
  args: {
    org: { ...org, socials: null, proofs: [] },
  },
};
