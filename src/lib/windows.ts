import tests from '@/content/tests.json';
import { SLUGS } from './towers';

/** How many windows the towers have, one for each test. The server counts them, so the city need not wait for names. */
export const WINDOWS = SLUGS.map((slug) => tests[slug].api.length + tests[slug].web.length);
