import type { Metadata } from 'next';
import Link from 'next/link';
import { ME } from '@/content/me';
import { PROJECTS } from '@/content/projects';
import tests from '@/content/tests.json';
import { UI, home, other, work, type Locale } from '@/content/ui';
import { SLUGS, TOWERS, type Slug } from '@/lib/towers';
import { Both, isLong } from './both';
import { alternates } from './document';
import { Front } from './front';
import { Proof } from './proof';
import { Shot } from './shot';

export interface Params {
  params: Promise<{ slug: string }>;
}

export const generateStaticParams = () => SLUGS.map((slug) => ({ slug }));

export async function describe(locale: Locale, params: Params['params']): Promise<Metadata> {
  const slug = (await params).slug as Slug;
  const project = PROJECTS[slug];
  const { line, pitch } = project[locale];
  const name = locale === 'ar' ? `${project.arabic} ${project.name}` : project.name;
  const title = `${name}: ${line}`;
  return {
    title,
    description: pitch,
    alternates: alternates(locale, `work/${slug}/`),
    openGraph: {
      title,
      description: pitch,
      url: work(locale, slug),
      images: [
        { url: `/work/${slug}/${project.pictures[0]}-1440.webp`, alt: project[locale].pictures[0] },
      ],
    },
  };
}

/** How many test names are shown before the list has to be opened. */
const SHOWN = 8;

export function Work({ locale, slug: given }: { locale: Locale; slug: string }) {
  const slug = given as Slug;
  const t = UI[locale];
  const project = PROJECTS[slug];
  const copy = project[locale];
  const { api, web } = tests[slug];
  const names = [...api, ...web];
  // A few from everywhere, so that the list does not begin with ten tests of the same function.
  const step = Math.floor(names.length / SHOWN);
  const sample = names.filter((_, i) => i % step === 0).slice(0, SHOWN);
  const rest = names.filter((name) => !sample.includes(name));
  const next = SLUGS[(SLUGS.indexOf(slug) + 1) % SLUGS.length];
  const away = other(locale);
  const [first, ...more] = project.pictures;

  return (
    <>
      <header className="top">
        <Link className="name" href={home(locale)}>
          {locale === 'ar' ? ME.arabicName : ME.name}
        </Link>
        <nav>
          <ul>
            <li className="keep">
              <Link href={`${home(locale)}#${slug}`}>{t.project.back}</Link>
            </li>
            <li>
              <Link href={`${home(locale)}#contact`}>{t.nav.contact}</Link>
            </li>
            <li className="keep">
              <Link href={work(away, slug)} lang={away} hrefLang={away}>
                {t.nav.other}
              </Link>
            </li>
          </ul>
        </nav>
      </header>
      <main>
        <section className="tour">
          <div className="stop" data-stop={slug}>
            <div className="sheet">
              <h1 className={isLong(slug) ? 'both long' : 'both'}>
                <Both slug={slug} locale={locale} />
              </h1>
              <p className="line">{copy.line}</p>
              <p className="pitch">{copy.pitch}</p>
              <p className="form">{copy.form}</p>
              <div className="buttons">
                <a className="button lit" href={project.repos.api}>
                  {t.tour.backend}
                </a>
                <a className="button" href={project.repos.web}>
                  {t.tour.frontend}
                </a>
              </div>
            </div>
          </div>
        </section>
        <div className="solid page">
          <a className="shot" href={`/work/${slug}/${first}-1440.webp`} title={t.project.open}>
            <Shot
              slug={slug}
              name={first}
              alt={copy.pictures[0]}
              sizes="(max-width: 1340px) 92vw, 1200px"
            />
          </a>

          <section className="split">
            <h2>{copy.hard.title}</h2>
            <div className="words">
              {copy.hard.text.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            <Proof slug={slug} locale={locale} />
          </section>

          <section>
            <h2>{t.project.section}</h2>
            <p className="lead">{t.project.sectionText}</p>
            <ol className="floors">
              {copy.layers.map((layer) => (
                <li key={layer.name}>
                  <b>{layer.name}</b>
                  <span>{layer.text}</span>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2>{t.project.measured}</h2>
            <dl className="numbers">
              {copy.facts.map((fact) => (
                <div key={fact.text}>
                  {/* On the Arabic pages the sign of "+18%" would otherwise stand behind the number. */}
                  <dt>
                    {/\p{Script=Arabic}/u.test(fact.value) ? (
                      fact.value
                    ) : (
                      <bdi dir="ltr">{fact.value}</bdi>
                    )}
                  </dt>
                  <dd>{fact.text}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section>
            <h2>{t.project.gallery}</h2>
            <div className="gallery">
              {more.map((name, i) => (
                <figure key={name}>
                  <a
                    className="shot"
                    href={`/work/${slug}/${name}-1440.webp`}
                    title={t.project.open}
                  >
                    <Shot
                      slug={slug}
                      name={name}
                      alt=""
                      sizes="(max-width: 899px) 92vw, (max-width: 1320px) 46vw, 600px"
                    />
                  </a>
                  <figcaption>{copy.pictures[i + 1]}</figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section>
            <h2>{t.project.tests}</h2>
            <p className="lead">{t.project.testsText}</p>
            <div className="front">
              <Front
                blocks={TOWERS[slug].blocks}
                api={api}
                web={web}
                words={{ api: t.tour.api, web: t.tour.web }}
              />
              <div lang="en" dir="ltr">
                <ol>
                  {sample.map((name) => (
                    <li key={name}>{name}</li>
                  ))}
                </ol>
                <details>
                  <summary lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
                    {t.project.all(names.length)}
                  </summary>
                  <ol>
                    {rest.map((name, i) => (
                      <li key={i}>{name}</li>
                    ))}
                  </ol>
                </details>
              </div>
            </div>
          </section>

          <section>
            <Link className="onward" href={work(locale, next)}>
              <small>{t.project.next}</small>
              <span className={isLong(next) ? 'both long' : 'both'}>
                <Both slug={next} locale={locale} />
              </span>
            </Link>
          </section>
        </div>
      </main>
    </>
  );
}
