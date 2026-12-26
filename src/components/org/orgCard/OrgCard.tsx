import ProfilePicture from '@/components/profiles/profilePicture/presentational/ProfilePicture';
import Link from 'next/link';

export interface OrgCardProps {
  name: string;
  location?: string | null;
  href?: string;
  dataCy?: string;
}

export default function OrgCard({ name, location, href, dataCy }: OrgCardProps) {
  const cardContent = (
    <div className="bg-background flex items-center gap-4 rounded-lg p-4">
      <ProfilePicture size={75} />
      <div className="flex flex-1 flex-col">
        <h2>{name}</h2>
        {location && <p>{location}</p>}
      </div>
    </div>
  );

  if (href) {
    return (
      <Link href={href} data-cy={dataCy}>
        {cardContent}
      </Link>
    );
  }

  return <div data-cy={dataCy}>{cardContent}</div>;
}
