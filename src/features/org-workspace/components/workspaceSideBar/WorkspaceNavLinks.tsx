'use client';

import Link from 'next/link';
import { useParams, useSelectedLayoutSegment } from 'next/navigation';
import { workspaceHref, workspaceNavItems } from '@/features/org-workspace/lib/workspaceNavItems';

const itemClass =
  'block rounded-lg px-3 py-2 text-sm font-medium transition-colors motion-reduce:transition-none';

type WorkspaceNavLinksProps = {
  onLinkClick?: () => void;
};

export default function WorkspaceNavLinks({ onLinkClick }: WorkspaceNavLinksProps) {
  const { id } = useParams<{ id: string }>();
  const activeSegment = useSelectedLayoutSegment() ?? '';

  return (
    <ul className="flex flex-col gap-1">
      {workspaceNavItems.map((item) => {
        const href = workspaceHref(id, item.segment);
        const isActive = item.segment === activeSegment;

        return (
          <li key={item.label}>
            <Link
              href={href}
              onClick={onLinkClick}
              aria-current={isActive ? 'page' : undefined}
              className={`${itemClass} focus-visible:outline-accent focus-visible:outline-2 focus-visible:-outline-offset-2 ${
                isActive
                  ? 'bg-accent-soft text-accent-soft-foreground'
                  : 'text-muted hover:bg-default hover:text-foreground'
              }`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
