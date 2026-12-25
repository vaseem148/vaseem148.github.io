import type { ReactNode } from 'react';
import { Document, metadata as describe } from '@/components/document';
import { Stage } from '@/components/stage';
import { WINDOWS } from '@/lib/windows';

export { viewport } from '@/components/document';
export const metadata = describe('en');

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <Document locale="en">
      <Stage locale="en" windows={WINDOWS} />
      {children}
    </Document>
  );
}
