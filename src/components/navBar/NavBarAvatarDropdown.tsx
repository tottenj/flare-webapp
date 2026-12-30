'use client';

import HeroDropdown from '@/components/ui/HeroDropdown/HeroDropdown';
import { signOutUser } from '@/lib/firebase/auth/signOutUser';
import type { IconProp } from '@fortawesome/fontawesome-svg-core';
import { faRightFromBracket } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Header, useMediaQuery } from '@heroui/react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { ReactNode } from 'react';

type DropdownLink = {
  label: string;
  href: string;
  icon?: IconProp;
};

// Has no href, because choosing it opens the submenu.
type DropdownSubmenu = {
  label: string;
  icon?: IconProp;
  subLinks: DropdownLink[];
};

export type NavBarDropdownItem = DropdownLink | DropdownSubmenu;

type NavBarAvatarDropdownProps = {
  children: ReactNode;
  links: NavBarDropdownItem[];
};

export default function NavBarAvatarDropdown({ children, links }: NavBarAvatarDropdownProps) {
  const router = useRouter();
  // Below Tailwind's sm breakpoint.
  const isPhone = useMediaQuery('(max-width: 639px)');

  return (
    <HeroDropdown>
      <HeroDropdown.Trigger aria-label="Account menu">{children}</HeroDropdown.Trigger>
      <HeroDropdown.Popover className={'rounded-md'}>
        <div className="grid grid-cols-[auto_1fr] grid-rows-2 gap-x-4 px-3 py-2">
          <div className="row-span-2">{children}</div>
          <p className="font-bold">Your Account</p>
          <p className="text-muted text-xs">Personal Workspace</p>
        </div>
        <HeroDropdown.Menu>
          {links.map((link) => {
            if (!('subLinks' in link)) {
              return <NavBarAvatarDropdownLink key={link.href} {...link} />;
            }
            return isPhone ? (
              <NavBarAvatarLinkSection key={link.label} {...link} />
            ) : (
              <NavBarAvatarSubmenu key={link.label} {...link} />
            );
          })}
          <HeroDropdown.Item onAction={() => void signOutUser(router)} className="rounded-sm">
            <span className="flex items-center gap-2">
              <span className="inline-flex w-4 shrink-0 justify-center">
                <FontAwesomeIcon icon={faRightFromBracket} aria-hidden="true" />
              </span>
              <span>Sign out</span>
            </span>
          </HeroDropdown.Item>
        </HeroDropdown.Menu>
      </HeroDropdown.Popover>
    </HeroDropdown>
  );
}

/** The whole row is the link, so Enter opens it. A link inside the row wouldn't get the key press. */
function NavBarAvatarDropdownLink({ label, href, icon }: DropdownLink) {
  return (
    <HeroDropdown.Item
      href={href}
      textValue={label}
      className="rounded-sm"
      // Next.js's Link, because a plain menu link reloads the whole page.
      render={(props) => ('href' in props ? <Link {...props} href={href} /> : <div {...props} />)}
    >
      <span className="flex min-w-0 items-center gap-2">
        {icon && (
          <span className="inline-flex w-4 shrink-0 justify-center">
            <FontAwesomeIcon icon={icon} aria-hidden="true" />
          </span>
        )}
        <span className="max-w-60 truncate">{label}</span>
      </span>
    </HeroDropdown.Item>
  );
}

/** For phones, which have no room for a submenu beside the menu. */
function NavBarAvatarLinkSection({ label, subLinks }: DropdownSubmenu) {
  return (
    <HeroDropdown.Section>
      <Header className="text-muted px-2.5 pt-2 pb-1 text-xs font-medium">{label}</Header>
      {subLinks.map((link) => (
        <NavBarAvatarDropdownLink key={link.href} {...link} />
      ))}
    </HeroDropdown.Section>
  );
}

function NavBarAvatarSubmenu({ label, icon, subLinks }: DropdownSubmenu) {
  return (
    <HeroDropdown.SubmenuTrigger>
      <HeroDropdown.Item textValue={label} className="rounded-sm">
        <span className="flex items-center gap-2">
          {icon && (
            <span className="inline-flex w-4 shrink-0 justify-center">
              <FontAwesomeIcon icon={icon} aria-hidden="true" />
            </span>
          )}
          <span>{label}</span>
        </span>
        <HeroDropdown.SubmenuIndicator />
      </HeroDropdown.Item>
      <HeroDropdown.Popover className="rounded-md">
        <HeroDropdown.Menu>
          {subLinks.map((link) => (
            <NavBarAvatarDropdownLink key={link.href} {...link} />
          ))}
        </HeroDropdown.Menu>
      </HeroDropdown.Popover>
    </HeroDropdown.SubmenuTrigger>
  );
}
