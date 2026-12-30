'use client';

import { faChevronLeft, faEye } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { ReactNode } from 'react';
import HeroButton from '@/components/buttons/heroButton/HeroButton';
import LinkButton from '@/components/buttons/linkButton/LinkButton';
import HeroDrawer from '@/components/ui/HeroDrawer/HeroDrawer';
import DevicePreview from '../device-preview/DevicePreview';

type EventEditorProps = {
  title: string;
  backHref: string;
  form: ReactNode;
  preview: ReactNode;
};

/**
 * Large screens: form and preview side by side.
 * Small screens: only the form, with a button that opens the preview in a drawer.
 */
export default function EventEditor({ title, backHref, form, preview }: EventEditorProps) {
  return (
    <div className="flex flex-col">
      <header className="border-separator flex items-center justify-between gap-3 border-b pb-4">
        <div className="flex min-w-0 items-center gap-2">
          <LinkButton href={backHref} variant="ghost" isIconOnly aria-label="Back to events">
            <FontAwesomeIcon icon={faChevronLeft} aria-hidden="true" />
          </LinkButton>
          {/* No room beside the buttons on phones, where the form's heading is right below. */}
          <p className="hidden truncate font-semibold sm:block">{title}</p>
        </div>
        {/* TODO: enable these once events can be saved. */}
        <div className="flex shrink-0 gap-2">
          <HeroButton variant="tertiary" isDisabled>
            Save draft
          </HeroButton>
          <HeroButton isDisabled>Publish</HeroButton>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-8">
        <div className="min-w-0 py-6 lg:py-8">{form}</div>

        <section
          aria-label="Live preview"
          className="bg-surface-secondary sticky top-6 my-8 hidden min-w-0 self-start rounded-2xl p-5 lg:block"
        >
          <DevicePreview>{preview}</DevicePreview>
        </section>
      </div>

      <div className="bg-background border-separator sticky bottom-0 z-10 -mx-4 border-t p-4 lg:hidden">
        <HeroDrawer>
          <HeroButton variant="tertiary" fullWidth>
            <FontAwesomeIcon icon={faEye} aria-hidden="true" />
            Preview event
          </HeroButton>
          <HeroDrawer.Backdrop>
            <HeroDrawer.Content placement="bottom">
              <HeroDrawer.Dialog className="h-[85vh] px-4">
                <HeroDrawer.CloseTrigger />
                <HeroDrawer.Header>
                  <HeroDrawer.Heading>Event preview</HeroDrawer.Heading>
                </HeroDrawer.Header>
                {/* Undoes the drawer's small, muted text so the preview matches the real event. */}
                <HeroDrawer.Body className="text-foreground mt-4 text-base">
                  {preview}
                </HeroDrawer.Body>
              </HeroDrawer.Dialog>
            </HeroDrawer.Content>
          </HeroDrawer.Backdrop>
        </HeroDrawer>
      </div>
    </div>
  );
}
