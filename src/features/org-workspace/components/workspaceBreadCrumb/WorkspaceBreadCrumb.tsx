'use client';

import { useSelectedLayoutSegments } from 'next/navigation';
import HeroBreadCrumb from '@/components/ui/HeroBreadCrumb/HeroBreadCrumb';
import { getWorkspaceCrumbs } from '@/features/org-workspace/lib/getWorkspaceCrumbs';

type WorkspaceBreadCrumbProps = {
  orgNames: Record<string, string>;
};

/** Reads the path below the layout that renders it, so render it in the organizations layout. */
export default function WorkspaceBreadCrumb({ orgNames }: WorkspaceBreadCrumbProps) {
  const crumbs = getWorkspaceCrumbs(useSelectedLayoutSegments(), orgNames);
  if (!crumbs) return null;

  return <HeroBreadCrumb {...crumbs} />;
}
