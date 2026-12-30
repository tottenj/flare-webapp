import { faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { breadcrumbsVariants, cn, linkVariants } from '@heroui/styles';
import Link from 'next/link';
import type { ReactNode } from 'react';

export type HeroBreadCrumbItem = {
  label: ReactNode;
  href: string;
};

export type HeroBreadCrumbProps = {
  items: HeroBreadCrumbItem[];
  current: ReactNode;
  className?: string;
};

const breadcrumbs = breadcrumbsVariants();
const link = linkVariants();

/**
 * Shows where a page sits, with a link to each page above it. Uses HeroUI's breadcrumb styles on
 * Next.js links, because HeroUI's own breadcrumb links reload the whole page.
 */
export default function HeroBreadCrumb({ items, current, className }: HeroBreadCrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className={cn(breadcrumbs.base(), 'flex-wrap')}>
        {items.map(({ label, href }) => (
          <li key={href} className={cn(breadcrumbs.item(), 'max-w-full')}>
            <Link
              href={href}
              className={cn(link.base(), breadcrumbs.link(), 'min-w-0 wrap-anywhere')}
            >
              {label}
            </Link>
            <FontAwesomeIcon
              icon={faChevronRight}
              aria-hidden="true"
              className="text-muted shrink-0 text-[0.625rem]"
            />
          </li>
        ))}
        <li className={cn(breadcrumbs.item(), 'max-w-full')}>
          <span
            aria-current="page"
            className="text-foreground min-w-0 text-sm leading-5 font-medium wrap-anywhere"
          >
            {current}
          </span>
        </li>
      </ol>
    </nav>
  );
}
