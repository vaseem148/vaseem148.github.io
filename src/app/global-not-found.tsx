import type { Metadata } from 'next';
import Link from 'next/link';
import { Document } from '@/components/document';
import { UI, home } from '@/content/ui';

export const metadata: Metadata = { title: UI.en.missing.heading, robots: { index: false } };

export default function Missing() {
  return (
    <Document locale="en">
      <div className="stage" />
      <main className="missing">
        <h1>{UI.en.missing.heading}</h1>
        <p>{UI.en.missing.text}</p>
        <div className="buttons">
          <Link className="button lit" href={home('en')}>
            {UI.en.missing.home}
          </Link>
          <Link className="button" href={home('ar')} lang="ar" dir="rtl">
            {UI.ar.missing.home}
          </Link>
        </div>
      </main>
    </Document>
  );
}
