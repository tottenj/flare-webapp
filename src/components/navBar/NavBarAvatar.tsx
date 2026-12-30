import HeroAvatar from '@/components/ui/HeroAvatar/HeroAvatar';
import ImageAvatar from '@/components/ui/ImageAvatar/ImageAvatar';
import { UserContextService } from '@/lib/services/userContextService/userContextService';
import { faGear, faUser, faUsers } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Link from 'next/link';
import NavBarAvatarDropdown, { type NavBarDropdownItem } from './NavBarAvatarDropdown';

export default async function NavBarAvatar() {
  const context = await UserContextService.getContext();
  if (!context) {
    return (
      <Link href={'/signin'}>
        <HeroAvatar color="accent" variant="soft">
          <HeroAvatar.Fallback>
            <FontAwesomeIcon aria-hidden="true" icon={faUser} />
          </HeroAvatar.Fallback>
        </HeroAvatar>
      </Link>
    );
  }

  const { email, profilePic } = context.user;

  const links: NavBarDropdownItem[] = [
    { label: 'Profile', href: '/dashboard', icon: faUser },
    { label: 'Settings', href: '/settings', icon: faGear },
  ];

  const orgLinks = context.organizationMemberships.map((membership) => ({
    label: membership.organization.orgName,
    href: `/dashboard/organizations/${membership.organization.id}`,
  }));

  if (orgLinks.length > 0) {
    links.push({
      label: 'Organizations',
      icon: faUsers,
      subLinks: orgLinks,
    });
  }

  const initials =
    email
      .split('@')[0]
      .split(/[._-]/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join('') || email[0].toUpperCase();

  return (
    <NavBarAvatarDropdown links={links}>
      <ImageAvatar
        color="accent"
        variant="soft"
        path={profilePic}
        fallback={initials}
        alt={`Profile picture for ${email}`}
      />
    </NavBarAvatarDropdown>
  );
}
