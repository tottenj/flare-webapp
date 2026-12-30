import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn } from 'storybook/test';
import HeroTabs from './HeroTabs';

const meta = {
  component: HeroTabs,
  args: {
    onSelectionChange: fn(),
    children: (
      <>
        <HeroTabs.ListContainer>
          <HeroTabs.List aria-label="Event information">
            <HeroTabs.Tab id="about">
              About
              <HeroTabs.Indicator />
            </HeroTabs.Tab>
            <HeroTabs.Tab id="good-to-know">
              Good to know
              <HeroTabs.Indicator />
            </HeroTabs.Tab>
            <HeroTabs.Tab id="organizer">
              Organizer
              <HeroTabs.Indicator />
            </HeroTabs.Tab>
          </HeroTabs.List>
        </HeroTabs.ListContainer>
        <HeroTabs.Panel id="about">An evening of live music and dancing.</HeroTabs.Panel>
        <HeroTabs.Panel id="good-to-know">Doors open at 7 PM.</HeroTabs.Panel>
        <HeroTabs.Panel id="organizer">Hosted by a local community group.</HeroTabs.Panel>
      </>
    ),
  },
} satisfies Meta<typeof HeroTabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('tab', { name: 'Good to know' }));
    await expect(args.onSelectionChange).toHaveBeenLastCalledWith('good-to-know');
    await expect(canvas.getByRole('tab', { name: 'Good to know' })).toHaveAttribute(
      'aria-selected',
      'true'
    );
    await expect(canvas.getByRole('tabpanel')).toHaveTextContent('Doors open at 7 PM.');
  },
};

export const Secondary: Story = {
  args: { variant: 'secondary' },
};

export const Vertical: Story = {
  args: { orientation: 'vertical' },
};

export const DisabledTab: Story = {
  args: { disabledKeys: ['organizer'] },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('tab', { name: 'Organizer' })).toHaveAttribute(
      'aria-disabled',
      'true'
    );
  },
};
