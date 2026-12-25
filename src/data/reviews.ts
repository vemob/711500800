// Use only verified, authorised quotations with the original profile and source links.
type Review = { author: string; rating: number; text: string; url: string; lang: string };
export const reviews: { profile: string; rating: number; count: number; entries: Review[] } = {
  profile: '',
  rating: 0,
  count: 0,
  entries: [],
};
