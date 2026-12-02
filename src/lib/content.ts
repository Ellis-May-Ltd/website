import { getCollection } from 'astro:content';

// On the live Netlify site (CONTEXT=production) placeholders and drafts are hidden.
const isLive = process.env.CONTEXT === 'production';

export async function getServices() {
  return (await getCollection('services')).sort((a, b) => a.data.order - b.data.order);
}

export async function getCaseStudies() {
  return (await getCollection('caseStudies', ({ data }) => !(isLive && data.draft))).sort(
    (a, b) => a.data.order - b.data.order,
  );
}

export async function getTestimonials() {
  return (await getCollection('testimonials', ({ data }) => !(isLive && data.placeholder))).sort(
    (a, b) => a.data.order - b.data.order,
  );
}
