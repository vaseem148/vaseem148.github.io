import Link from 'next/link';
import type { CSSProperties } from 'react';
import { ME, SITE } from '@/content/me';
import { PROJECTS, TECHNOLOGIES } from '@/content/projects';
import { UI, home, other, work, type Locale, type Words } from '@/content/ui';
import { SLUGS, TOWERS, roof, type Slug } from '@/lib/towers';
import { Both, isLong } from './both';
import { Hour } from './hour';
import { Proof } from './proof';
import { Shot } from './shot';

const REPO = `${ME.github}/vaseem148.github.io`;
const HIGHEST = Math.max(...SLUGS.map((slug) => roof(TOWERS[slug].blocks)));
const share = (slug: Slug) => roof(TOWERS[slug].blocks) / HIGHEST;

/** The one long page: the skyline, the walk along the towers, their foundations, and the empty plot. */
export function Skyline({ locale }: { locale: Locale }) {
  const t = UI[locale];
  return (
    <>
      <a className="skip" href="#work">
        {t.skip}
      </a>
      <Top locale={locale} t={t} />
      <main>
        <Hero locale={locale} t={t} />
        <Tour locale={locale} t={t} />
        <Foundations locale={locale} t={t} />
        <About t={t} />
        <Contact t={t} />
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: ME.name,
            alternateName: ME.arabicName,
            jobTitle: 'Full Stack Developer',
            url: SITE + home(locale),
            sameAs: [ME.github, ME.linkedin].filter(Boolean),
          }),
        }}
      />
    </>
  );
}

function Top({ locale, t }: { locale: Locale; t: Words }) {
  const away = other(locale);
  return (
    <header className="top">
      <a className="name" href="#top">
        {locale === 'ar' ? ME.arabicName : ME.name}
      </a>
      <nav>
        <ul>
          <li>
            <a href="#work">{t.nav.work}</a>
          </li>
          <li>
            <a href="#foundations">{t.nav.ground}</a>
          </li>
          <li>
            <a href="#about">{t.nav.about}</a>
          </li>
          <li className="keep">
            <a href="#contact">{t.nav.contact}</a>
          </li>
          <li className="keep">
            <Link href={home(away)} lang={away} hrefLang={away}>
              {t.nav.other}
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

function Hero({ locale, t }: { locale: Locale; t: Words }) {
  return (
    <section className="hero" id="top" data-stop="all">
      <div className="words">
        <h1>{t.hero.heading}</h1>
        <p>{t.hero.text}</p>
        <div className="buttons">
          <a className="button lit" href="#work">
            {t.hero.work}
          </a>
          <a className="button" href="#contact">
            {t.hero.contact}
          </a>
        </div>
      </div>
      <nav className="quay" aria-label={t.tour.index}>
        {SLUGS.map((slug) => (
          <a key={slug} href={`#${slug}`} data-tower={slug}>
            {locale === 'ar' ? PROJECTS[slug].arabic : PROJECTS[slug].short}
          </a>
        ))}
      </nav>
      <div className="foot">
        <p className="hint mouse">{t.hero.hint}</p>
        <p className="hint touch">{t.hero.touch}</p>
        <Hour locale={locale} />
      </div>
    </section>
  );
}

function Tour({ locale, t }: { locale: Locale; t: Words }) {
  return (
    <>
      <section className="tour" id="work" aria-labelledby="work-heading">
        <header>
          <h2 id="work-heading">{t.tour.heading}</h2>
          <p>{t.tour.intro}</p>
        </header>
        {SLUGS.map((slug) => (
          <Stop key={slug} slug={slug} locale={locale} t={t} />
        ))}
      </section>
      <nav className="index" aria-label={t.tour.index}>
        <ol>
          {SLUGS.map((slug) => (
            <li key={slug}>
              <a href={`#${slug}`} aria-label={PROJECTS[slug].name} title={PROJECTS[slug].name}>
                <span style={{ height: `${Math.round(share(slug) * 100)}%` }} />
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

function Stop({ slug, locale, t }: { slug: Slug; locale: Locale; t: Words }) {
  const project = PROJECTS[slug];
  const copy = project[locale];
  const page = work(locale, slug);
  return (
    <article className="stop" id={slug} data-stop={slug} aria-labelledby={`${slug}-name`}>
      <div className="sheet">
        <h3 className={isLong(slug) ? 'both long' : 'both'} id={`${slug}-name`}>
          <Both slug={slug} locale={locale} />
        </h3>
        <p className="line">{copy.line}</p>
        <p className="pitch">{copy.pitch}</p>
        <Link className="shot" href={page} tabIndex={-1}>
          <Shot
            slug={slug}
            name={project.pictures[0]}
            alt={copy.pictures[0]}
            sizes="(max-width: 899px) 92vw, 40vw"
          />
        </Link>
        <Proof slug={slug} locale={locale} />
        <p className="form">{copy.form}</p>
        <div className="links">
          <Link className="go" href={page} aria-describedby={`${slug}-name`}>
            {t.tour.details}
          </Link>
          <a href={project.repos.api}>{t.tour.backend}</a>
          <a href={project.repos.web}>{t.tour.frontend}</a>
        </div>
      </div>
    </article>
  );
}

function Foundations({ locale, t }: { locale: Locale; t: Words }) {
  return (
    <section className="solid" id="foundations">
      <h2>{t.ground.heading}</h2>
      <p className="lead">{t.ground.text}</p>
      <table className="piles" style={{ '--towers': SLUGS.length } as CSSProperties}>
        <colgroup>
          <col className="wide" />
          {SLUGS.map((slug) => (
            <col key={slug} />
          ))}
          <col className="number" />
        </colgroup>
        <thead>
          <tr>
            <td />
            {SLUGS.map((slug) => (
              <th key={slug} scope="col">
                <Link href={work(locale, slug)}>
                  <span>{locale === 'ar' ? PROJECTS[slug].arabic : PROJECTS[slug].short}</span>
                  <span
                    className="tower"
                    style={{ '--high': share(slug).toFixed(3) } as CSSProperties}
                  />
                </Link>
              </th>
            ))}
            <td />
          </tr>
        </thead>
        <tbody>
          {TECHNOLOGIES.map((technology) => {
            const used = new Set<Slug>(technology.used === 'all' ? SLUGS : technology.used);
            return (
              <tr key={technology.name}>
                <th scope="row">{technology[locale] ?? technology.name}</th>
                {SLUGS.map((slug) => (
                  <td key={slug}>
                    {used.has(slug) && <span className="pile" />}
                    <span className="hidden">{used.has(slug) ? t.ground.uses : t.ground.not}</span>
                  </td>
                ))}
                <td className="many">{t.ground.count(used.size, SLUGS.length)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}

function About({ t }: { t: Words }) {
  return (
    <section className="solid about" id="about">
      <h2>{t.about.heading}</h2>
      <div className="words">
        {t.about.text.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
      <dl>
        {t.about.facts.map((fact) => (
          <div key={fact.term}>
            <dt>{fact.term}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Contact({ t }: { t: Words }) {
  const ways = [
    ME.email && { href: `mailto:${ME.email}`, text: t.contact.email },
    ME.whatsapp && { href: `https://wa.me/${ME.whatsapp}`, text: t.contact.whatsapp },
    ME.linkedin && { href: ME.linkedin, text: t.contact.linkedin },
    { href: ME.github, text: t.contact.github },
    ME.cv && { href: ME.cv, text: t.contact.cv },
  ].filter((way) => !!way);
  return (
    <section className="contact" id="contact" data-stop="plot">
      <div className="words">
        <h2>{t.contact.heading}</h2>
        <p>{t.contact.text}</p>
        <div className="buttons">
          {ways.map((way, i) => (
            <a key={way.href} className={i ? 'button' : 'button lit'} href={way.href}>
              {way.text}
            </a>
          ))}
        </div>
      </div>
      <footer>
        <p>{t.footer.text}</p>
        <a href={REPO}>{t.footer.source}</a>
      </footer>
    </section>
  );
}
