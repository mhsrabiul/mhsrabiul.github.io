import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const sharedPostFields = { title: z.string(), description: z.string(), draft: z.boolean().default(false) };

const travel = defineCollection({ loader: glob({ base: './src/content/travel', pattern: '**/*.md' }), schema: z.object({ ...sharedPostFields, pubDate: z.coerce.date(), updatedDate: z.coerce.date().optional(), location: z.string(), region: z.string().optional(), travelType: z.string().optional(), keywords: z.array(z.string()).default([]), coverImage: z.string().optional(), photos: z.array(z.string()).default([]) }) });
const thoughts = defineCollection({ loader: glob({ base: './src/content/thoughts', pattern: '**/*.md' }), schema: z.object({ ...sharedPostFields, pubDate: z.coerce.date(), category: z.string().default('General'), image: z.string().optional(), size: z.enum(['small', 'medium', 'large']).default('medium'), featured: z.boolean().default(false) }) });
const bookReviews = defineCollection({ loader: glob({ base: './src/content/book-reviews', pattern: '**/*.md' }), schema: z.object({ ...sharedPostFields, bookAuthor: z.string(), rating: z.number().min(0).max(5).optional(), genre: z.array(z.string()).default([]), originalPublicationYear: z.coerce.number().int().positive().optional(), reviewDate: z.coerce.date(), coverImage: z.string().optional() }) });
const projects = defineCollection({ loader: glob({ base: './src/content/projects', pattern: '**/*.md' }), schema: z.object({ ...sharedPostFields, date: z.coerce.date(), category: z.string(), role: z.string(), technologies: z.array(z.string()).default([]), featuredImage: z.string() }) });
const experience = defineCollection({ loader: glob({ base: './src/content/experience', pattern: '**/*.md' }), schema: z.object({ ...sharedPostFields, organization: z.string(), role: z.string(), detail: z.string().optional(), period: z.string(), location: z.string().optional(), logo: z.string().optional(), order: z.coerce.number().int().default(0) }) });
const research = defineCollection({ loader: glob({ base: './src/content/research', pattern: '**/*.md' }), schema: z.object({ ...sharedPostFields, authors: z.array(z.string()).min(1), year: z.coerce.number().int().positive(), journalOrConference: z.string(), category: z.enum(['Journal article', 'Pre-print article', 'Conference proceeding']), publisher: z.string().optional(), doi: z.url().optional(), externalLink: z.url().optional(), pdf: z.string().optional() }).refine((data) => data.doi || data.externalLink, { message: 'Provide either a DOI or an external link.', path: ['doi'] }) });

export const collections = { travel, thoughts, bookReviews, projects, experience, research };
