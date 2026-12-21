import { Work, describe, type Params } from '@/components/work';

export { generateStaticParams } from '@/components/work';
export const dynamicParams = false;

export const generateMetadata = ({ params }: Params) => describe('en', params);

export default async function Page({ params }: Params) {
  return <Work locale="en" slug={(await params).slug} />;
}
