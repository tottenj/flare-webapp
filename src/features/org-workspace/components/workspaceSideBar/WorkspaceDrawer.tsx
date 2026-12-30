'use client';

import { faBars } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useState, type ReactNode } from 'react';
import HeroButton from '@/components/buttons/heroButton/HeroButton';
import HeroDrawer from '@/components/ui/HeroDrawer/HeroDrawer';
import WorkspaceNavLinks from './WorkspaceNavLinks';

type WorkspaceDrawerProps = {
  /**
   * The organization's name, shown beside the menu button and in the drawer.
   * Keep it outside the drawer too: OrgSwitcher checks membership when it renders,
   * and the drawer's content only renders while it is open.
   */
  organization: ReactNode;
};

export default function WorkspaceDrawer({ organization }: WorkspaceDrawerProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex items-center gap-3">
      <HeroDrawer isOpen={isOpen} onOpenChange={setIsOpen}>
        <HeroButton variant="tertiary" isIconOnly aria-label="Open organization menu">
          <FontAwesomeIcon icon={faBars} aria-hidden="true" />
        </HeroButton>
        <HeroDrawer.Backdrop>
          <HeroDrawer.Content placement="left">
            <HeroDrawer.Dialog aria-label="Organization menu">
              <HeroDrawer.CloseTrigger />
              <HeroDrawer.Header className="pr-10">{organization}</HeroDrawer.Header>
              <HeroDrawer.Body className="mt-4">
                <nav aria-label="Workspace sections">
                  {/* The layout stays mounted between sections, so close the drawer here. */}
                  <WorkspaceNavLinks onLinkClick={() => setIsOpen(false)} />
                </nav>
              </HeroDrawer.Body>
            </HeroDrawer.Dialog>
          </HeroDrawer.Content>
        </HeroDrawer.Backdrop>
      </HeroDrawer>
      <div className="min-w-0">{organization}</div>
    </div>
  );
}
