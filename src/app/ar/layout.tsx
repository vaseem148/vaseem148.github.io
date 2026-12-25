import type { ReactNode } from 'react';
import { Document, metadata as describe } from '@/components/document';
import { Stage } from '@/components/stage';
import { WINDOWS } from '@/lib/windows';

export { viewport } from '@/components/document';
export const metadata = describe('ar');

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <Document locale="ar">
      <Stage locale="ar" windows={WINDOWS} />
      {children}
    </Document>
  );
}
