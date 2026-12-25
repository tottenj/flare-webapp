'use client';

import Link from 'next/link';
import { useParams, useSelectedLayoutSegment } from 'next/navigation';
import { workspaceHref, workspaceNavItems } from '@/features/org-workspace/lib/workspaceNavItems';

const listClass = 'flex gap-1 overflow-x-auto md:flex-col md:overflow-visible';
const itemClass =
  'block whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors motion-reduce:transition-none';

export default function WorkspaceNavLinks() {
  const { id } = useParams<{ id: string }>();
  const activeSegment = useSelectedLayoutSegment() ?? '';

  return (
    <ul className={listClass}>
      {workspaceNavItems.map((item) => {
        const href = workspaceHref(id, item.segment);
        const isActive = item.segment === activeSegment;

        return (
          <li key={item.label}>
            <Link
              href={href}
              aria-current={isActive ? 'page' : undefined}
              className={`${itemClass} focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-2 ${
                isActive
                  ? 'bg-accent-soft text-accent'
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

/** Same labels and layout as the real nav so the shell paints a complete sidebar. */
export function WorkspaceNavLinksFallback() {
  return (
    <ul className={listClass} aria-hidden>
      {workspaceNavItems.map((item) => (
        <li key={item.label}>
          <span className={`${itemClass} text-muted`}>{item.label}</span>
        </li>
      ))}
    </ul>
  );
}
