import type { Slug } from '@/lib/towers';

/** A picture of a project in two sizes. The files are made by hand, so the page needs no image server. */
export function Shot({
  slug,
  name,
  alt,
  sizes,
}: {
  slug: Slug;
  name: string;
  alt: string;
  sizes: string;
}) {
  const file = (width: number) => `/work/${slug}/${name}-${width}.webp`;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- next/image cannot make sizes without a server
    <img
      src={file(720)}
      srcSet={`${file(720)} 720w, ${file(1440)} 1440w`}
      sizes={sizes}
      width={1440}
      height={900}
      alt={alt}
      loading="lazy"
      decoding="async"
    />
  );
}
