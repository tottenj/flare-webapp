'use client';

import { faDesktop, faMobileScreen } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useState, type ReactNode } from 'react';
import HeroToggleButtonGroup from '@/components/ui/HeroToggleButtonGroup/HeroToggleButtonGroup';
import ScaledFrame from './ScaledFrame';

const DESKTOP_WIDTH = 1024;

type Device = 'mobile' | 'desktop';

/**
 * Shows its content at the size of a phone or a computer. The content must size itself with
 * container queries (`@3xl:`), because screen breakpoints (`md:`) follow the real window.
 */
export default function DevicePreview({ children }: { children: ReactNode }) {
  const [device, setDevice] = useState<Device>('desktop');

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-heading font-bold">Live preview</h2>
        <HeroToggleButtonGroup
          aria-label="Preview size"
          size="sm"
          selectionMode="single"
          disallowEmptySelection
          selectedKeys={[device]}
          onSelectionChange={(keys) => setDevice(keys.has('mobile') ? 'mobile' : 'desktop')}
        >
          <HeroToggleButtonGroup.Button id="mobile">
            <FontAwesomeIcon icon={faMobileScreen} aria-hidden="true" />
            Mobile
          </HeroToggleButtonGroup.Button>
          <HeroToggleButtonGroup.Button id="desktop">
            <FontAwesomeIcon icon={faDesktop} aria-hidden="true" />
            Desktop
          </HeroToggleButtonGroup.Button>
        </HeroToggleButtonGroup>
      </div>

      {device === 'desktop' ? (
        <div className="max-h-[calc(100dvh-10rem)] overflow-y-auto">
          <ScaledFrame width={DESKTOP_WIDTH}>{children}</ScaledFrame>
        </div>
      ) : (
        // As wide and at most as tall as a common phone, so what sticks to its bottom shows.
        <div className="mx-auto max-h-[min(667px,calc(100dvh-10rem))] w-[375px] max-w-full overflow-y-auto">
          {children}
        </div>
      )}
    </div>
  );
}
