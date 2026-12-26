import { useEffect, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn, waitFor } from 'storybook/test';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import OrganizationFormPresentational from './OrganizationFormPresentational';
import {
  orgCreateSchema,
  steps,
  type orgCreateFields,
  type orgCreateInput,
  type orgCreateValues,
} from '../schemas/orgCreateSchema';
import { emptyDraft } from '../schemas/orgCreateStateMachine';

type OrganizationFormStoryProps = {
  initialStep: number;
  defaultValues?: Partial<orgCreateInput>;
  // Run client validation for the starting step as soon as the story loads.
  validateOnLoad?: boolean;
  // Field errors as the server action would return them.
  serverErrors?: Partial<Record<orgCreateFields, string>>;
  submitError?: string;
  isSubmitting?: boolean;
  onValidSubmit: (values: orgCreateValues) => void;
};

// Owns a real form and step state, like the container does, without the
// server action, uploads, saved draft, or router.
function OrganizationFormStory({
  initialStep,
  defaultValues,
  validateOnLoad,
  serverErrors,
  submitError,
  isSubmitting = false,
  onValidSubmit,
}: OrganizationFormStoryProps) {
  const [step, setStep] = useState(initialStep);
  const methods = useForm<orgCreateInput, unknown, orgCreateValues>({
    resolver: zodResolver(orgCreateSchema),
    defaultValues: { ...emptyDraft, ...defaultValues },
    mode: 'onTouched',
  });
  const { trigger, setError, handleSubmit } = methods;

  useEffect(() => {
    if (validateOnLoad) void trigger(steps[initialStep].fields);
    for (const [name, message] of Object.entries(serverErrors ?? {})) {
      setError(name as orgCreateFields, { type: 'server', message });
    }
  }, [validateOnLoad, serverErrors, initialStep, trigger, setError]);

  const next = async () => {
    if (await trigger(steps[step].fields, { shouldFocus: true })) setStep((s) => s + 1);
  };

  return (
    <OrganizationFormPresentational
      methods={methods}
      step={step}
      onNext={next}
      onBack={() => setStep((s) => s - 1)}
      onSubmit={handleSubmit(onValidSubmit)}
      isSubmitting={isSubmitting}
      submitError={submitError}
    />
  );
}

const filledIn: Partial<orgCreateInput> = {
  name: 'Rainbow Run Club',
  description: 'A weekly social run for LGBTQ+ folks of every pace.',
  email: 'hello@rainbowrun.example',
  phone: '416-555-0123',
  website: 'https://rainbowrun.example',
  socialProofType: 'instagram',
  socialProofDetails: '@rainbowrunclub',
};

const meta = {
  title: 'Features/Org Signup/Organization Form',
  component: OrganizationFormStory,
  tags: ['autodocs'],
  argTypes: {
    initialStep: {
      control: { type: 'inline-radio' },
      options: steps.map((_, index) => index),
      description: 'Starting step (0-based). Next and Back still work.',
    },
  },
  args: {
    initialStep: 0,
    isSubmitting: false,
    onValidSubmit: fn(),
  },
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-2xl">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof OrganizationFormStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OrganizationDetails: Story = {};

export const ContactInformation: Story = {
  args: { initialStep: 1, defaultValues: filledIn },
};

export const SocialProof: Story = {
  args: { initialStep: 2, defaultValues: filledIn },
};

export const ClientValidationErrors: Story = {
  args: { initialStep: 1, validateOnLoad: true, defaultValues: { phone: '555-0100' } },
};

export const ServerProofError: Story = {
  args: {
    initialStep: 2,
    defaultValues: filledIn,
    serverErrors: { socialProofFile: 'Upload your proof file again' },
  },
};

export const FormLevelError: Story = {
  args: {
    initialStep: 2,
    defaultValues: filledIn,
    submitError: 'Something went wrong. Please try again.',
  },
};

export const Submitting: Story = {
  args: { initialStep: 2, defaultValues: filledIn, isSubmitting: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Submit' })).toBeDisabled();
  },
};

export const NextNeedsValidFields: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Next' }));
    await expect(await canvas.findByText('Organization name is required')).toBeVisible();
    await expect(canvas.getByRole('heading', { name: 'Organization Details' })).toBeVisible();
  },
};

export const CompletesEveryStep: Story = {
  args: { defaultValues: filledIn },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Next' }));
    await canvas.findByRole('heading', { name: 'Contact Information' });
    await userEvent.click(canvas.getByRole('button', { name: 'Next' }));
    await canvas.findByRole('heading', { name: 'Social Proof' });
    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }));
    await waitFor(() => expect(args.onValidSubmit).toHaveBeenCalledOnce());
  },
};

export const Dark: Story = {
  args: { initialStep: 2, defaultValues: filledIn },
  globals: { theme: 'dark' },
};

export const DarkWithErrors: Story = {
  args: { initialStep: 1, validateOnLoad: true, defaultValues: { phone: '555-0100' } },
  globals: { theme: 'dark' },
};

export const Mobile: Story = {
  args: { initialStep: 2, defaultValues: filledIn },
  globals: { viewport: { value: 'mobile1', isRotated: false } },
};
