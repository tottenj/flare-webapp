import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn, screen, waitFor } from 'storybook/test';
import HeroButton from '@/components/buttons/heroButton/HeroButton';
import HeroDrawer from './HeroDrawer';

const drawerContent = (placement: 'left' | 'right' | 'bottom') => (
  <>
    <HeroButton variant="tertiary">Open filters</HeroButton>
    <HeroDrawer.Backdrop>
      <HeroDrawer.Content placement={placement}>
        <HeroDrawer.Dialog>
          <HeroDrawer.CloseTrigger />
          <HeroDrawer.Header>
            <HeroDrawer.Heading>Filters</HeroDrawer.Heading>
          </HeroDrawer.Header>
          <HeroDrawer.Body>Narrow events by city, date or price.</HeroDrawer.Body>
          <HeroDrawer.Footer>
            <HeroButton slot="close">Done</HeroButton>
          </HeroDrawer.Footer>
        </HeroDrawer.Dialog>
      </HeroDrawer.Content>
    </HeroDrawer.Backdrop>
  </>
);

const meta = {
  component: HeroDrawer,
  args: {
    onOpenChange: fn(),
    children: drawerContent('left'),
  },
} satisfies Meta<typeof HeroDrawer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OpensAndCloses: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open filters' }));
    // The drawer renders outside the story's canvas.
    await waitFor(() => expect(screen.getByRole('dialog', { name: 'Filters' })).toBeVisible());
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(true);

    await userEvent.click(screen.getByRole('button', { name: 'Done' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(false);
  },
};

export const Left: Story = {
  args: { defaultOpen: true },
};

export const Right: Story = {
  args: { defaultOpen: true, children: drawerContent('right') },
};

export const Bottom: Story = {
  args: { defaultOpen: true, children: drawerContent('bottom') },
};
