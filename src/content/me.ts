/**
 * Everything personal is in this file. Whatever is null does not appear on the site.
 *
 * To add a contact, write it between quotes, for example
 *   email: 'name@example.com',
 *   whatsapp: '971500000000',        // country code and number, digits only
 *   linkedin: 'https://www.linkedin.com/in/…',
 *   cv: '/mohamed-vaseem-cv.pdf',    // and put the file into the folder public/
 */
export const ME: Me = {
  name: 'Mohamed Vaseem',
  arabicName: 'محمد وسيم',
  github: 'https://github.com/vaseem148',
  email: null,
  whatsapp: null,
  linkedin: null,
  cv: null,
};

interface Me {
  name: string;
  arabicName: string;
  github: string;
  email: string | null;
  whatsapp: string | null;
  linkedin: string | null;
  cv: string | null;
}

export const SITE = 'https://vaseem148.github.io';
