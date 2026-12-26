import { faCalendar } from '@fortawesome/free-solid-svg-icons';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import IconText from './IconText';

const meta = {
  title: 'UI/Icon Text',
  component: IconText,
  args: {
    text: 'Saturday, Mar. 12',
    icon: faCalendar,
  },
} satisfies Meta<typeof IconText>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
