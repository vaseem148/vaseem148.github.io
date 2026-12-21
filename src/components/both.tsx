import { PROJECTS } from '@/content/projects';
import type { Locale } from '@/content/ui';
import type { Slug } from '@/lib/towers';

/** The name. On the Arabic pages it stands in both scripts, one from each side of the line, as on a road sign in Dubai. */
export function Both({ slug, locale }: { slug: Slug; locale: Locale }) {
  const { name, arabic } = PROJECTS[slug];
  const latin = (
    <span lang="en" dir="ltr">
      {name}
    </span>
  );
  if (locale === 'en') return latin;
  return (
    <>
      <span lang="ar" dir="rtl">
        {arabic}
      </span>{' '}
      {latin}
    </>
  );
}

export const isLong = (slug: Slug) => PROJECTS[slug].name.length > 9;
