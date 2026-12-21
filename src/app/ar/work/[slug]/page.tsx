import { Work, describe, type Params } from '@/components/work';

export { generateStaticParams } from '@/components/work';
export const dynamicParams = false;

export const generateMetadata = ({ params }: Params) => describe('ar', params);

export default async function Page({ params }: Params) {
  return <Work locale="ar" slug={(await params).slug} />;
}
