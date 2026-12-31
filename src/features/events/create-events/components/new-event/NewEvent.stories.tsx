import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, screen, waitFor, within } from 'storybook/test';
import NewEvent from './NewEvent';

const meta = {
  component: NewEvent,
  args: {
    organizerName: 'Together Toronto',
  },
} satisfies Meta<typeof NewEvent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {
  play: async ({ canvas }) => {
    const preview = within(canvas.getByRole('region', { name: 'Live preview' }));
    await expect(preview.getByRole('heading', { name: 'Your event name' })).toBeVisible();
    await expect(preview.getByText('Together Toronto')).toBeVisible();
  },
};

export const PreviewFollowsForm: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByLabelText('Event name'), 'Queer Dance Party');
    await userEvent.type(
      canvas.getByLabelText('Description'),
      'A night for dancing.{Enter}{Enter}Come solo or bring your people.'
    );
    await userEvent.click(canvas.getByRole('button', { name: /Category/ }));
    // The options render outside the story's canvas.
    await userEvent.click(await screen.findByRole('option', { name: 'Nightlife' }));
    // The page is hidden from screen readers until the list has closed.
    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
    await userEvent.click(canvas.getByRole('button', { name: /Age restriction/ }));
    await userEvent.click(await screen.findByRole('option', { name: '19+' }));
    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
    await userEvent.click(canvas.getByRole('button', { name: /Price type/ }));
    await userEvent.click(await screen.findByRole('option', { name: 'Range' }));
    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
    await userEvent.type(canvas.getByLabelText('Minimum (CAD)'), '20');
    await userEvent.type(canvas.getByLabelText('Maximum (CAD)'), '35');
    await userEvent.type(
      canvas.getByLabelText('Ticket link (optional)'),
      'https://example.com/tickets'
    );
    await userEvent.click(canvas.getAllByRole('spinbutton', { name: /month/ })[0]);
    await userEvent.keyboard('11142026900PM');
    const timeZone = canvas.getByRole('combobox', { name: 'Time zone' });
    await userEvent.click(timeZone);
    await userEvent.keyboard('los angeles');
    await userEvent.click(await screen.findByRole('option', { name: /Los Angeles/ }));
    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
    await userEvent.click(canvas.getByRole('combobox', { name: 'Tags (optional)' }));
    await userEvent.keyboard('Queer Joy{Enter}');
    await userEvent.tab();
    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());

    const preview = within(canvas.getByRole('region', { name: 'Live preview' }));
    await expect(preview.getByText('Saturday, November 14')).toBeVisible();
    await expect(preview.getByText('9:00 PM PST')).toBeVisible();
    await expect(preview.getByText(/Nightlife/)).toBeVisible();
    await expect(preview.getByText(/19\+/)).toBeVisible();
    await expect(preview.getByText('queer joy')).toBeVisible();
    await expect(preview.getByText(/\$20 – \$35/)).toBeVisible();
    await expect(preview.getByRole('link', { name: /Get tickets/ })).toHaveAttribute(
      'href',
      'https://example.com/tickets'
    );
    await expect(preview.getByRole('heading', { name: 'Queer Dance Party' })).toBeVisible();
    await expect(preview.getByRole('tabpanel')).toHaveTextContent(
      'A night for dancing. Come solo or bring your people.'
    );
  },
};

export const PhonePreview: Story = {
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByLabelText('Event name'), 'Queer Dance Party');
    await userEvent.click(canvas.getByRole('button', { name: 'Preview event' }));
    // The drawer renders outside the story's canvas.
    const drawer = await screen.findByRole('dialog', { name: 'Event preview' });
    await waitFor(() =>
      expect(within(drawer).getByRole('heading', { name: 'Queer Dance Party' })).toBeVisible()
    );
  },
};
