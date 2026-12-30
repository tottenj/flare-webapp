import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';
import EventActions from './EventActions';

const event = {
  id: 'event-1',
  price: { amount: '$20 – $35', currency: 'CAD' },
  ticketLink: 'https://tickets.example.com/event-1',
  canSave: true,
  isSaved: false,
};

const meta = {
  component: EventActions,
  args: { event },
} satisfies Meta<typeof EventActions>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('link', { name: /Get tickets/ })).toHaveAttribute(
      'href',
      event.ticketLink
    );
    await userEvent.click(canvas.getByRole('button', { name: 'Save event' }));
    await expect(await canvas.findByRole('button', { name: /^Saved/ })).toBeInTheDocument();
  },
};

export const Stacked: Story = {
  args: { stacked: true },
  render: (args) => (
    <div className="max-w-80">
      <EventActions {...args} />
    </div>
  ),
};

export const Saved: Story = {
  args: { event: { ...event, isSaved: true } },
};

export const OwnOrganizationEvent: Story = {
  args: { event: { ...event, canSave: false } },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('button', { name: 'Save event' })).not.toBeInTheDocument();
  },
};

export const FreeWithoutTickets: Story = {
  args: { event: { ...event, price: { amount: 'Free', currency: null }, ticketLink: null } },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('link', { name: /Get tickets/ })).not.toBeInTheDocument();
  },
};
