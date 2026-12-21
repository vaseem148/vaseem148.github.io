import { PROJECTS } from '@/content/projects';
import type { Locale } from '@/content/ui';
import type { Slug } from '@/lib/towers';

/** The name in both scripts, one from each side of the line, as on a road sign in Dubai. */
export function Both({ slug, locale }: { slug: Slug; locale: Locale }) {
  const { name, arabic } = PROJECTS[slug];
  const names = [
    <span key="en" lang="en" dir="ltr">
      {name}
    </span>,
    ' ',
    <span key="ar" lang="ar" dir="rtl">
      {arabic}
    </span>,
  ];
  return locale === 'ar' ? names.reverse() : names;
}

export const isLong = (slug: Slug) => PROJECTS[slug].name.length > 9;
