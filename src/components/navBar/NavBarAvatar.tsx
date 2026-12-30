import HeroAvatar from '@/components/ui/HeroAvatar/HeroAvatar';
import ImageAvatar from '@/components/ui/ImageAvatar/ImageAvatar';
import { UserContextService } from '@/lib/services/userContextService/userContextService';
import { faUser } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import NavBarAvatarDropdown from './NavBarAvatarDropdown';
import Link from 'next/link';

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

  const initials =
    email
      .split('@')[0]
      .split(/[._-]/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join('') || email[0].toUpperCase();

  return (
    <NavBarAvatarDropdown>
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
