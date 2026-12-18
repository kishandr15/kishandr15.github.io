import React from 'react';

/**
 * Blog posts registry.
 * To add a new post:
 * 1. Create a .mdx file in src/data/blog/
 * 2. Add an entry here with slug, meta, and lazy-loaded component
 */
export const blogPosts = [
  {
    slug: 'rising-star-matters-offsite-2026',
    title: 'Rising Star: Two Days at the Matters.AI Offsite',
    description: 'On 21-22 August 2026 the Matters.AI team went offsite at Aldovia Resort, Bengaluru. Day 2 brought security leaders into the room, and I received the Rising Star Award.',
    date: 'Dec 2026',
    published: '2026-12',
    readTime: '4 min read',
    tags: ['Matters.AI', 'Offsite', 'Award'],
    cover: '/blog/images/rising-star-award.webp',
    component: React.lazy(() => import('./rising-star-matters-offsite-2026.mdx')),
  },
  {
    slug: 'rethinking-enterprise-reporting',
    title: 'Rethinking Enterprise Reporting from First Principles',
    description: 'How I cut PDF report development at Matters.AI from ~30 days to 1-2 days in a 15-day hackathon - one of the winning projects.',
    date: 'Feb 2026',
    published: '2026-02',
    readTime: '6 min read',
    tags: ['System Design', 'PDF Service', 'Hackathon'],
    cover: '/blog/images/kishan-dr-matters-ai.webp',
    component: React.lazy(() => import('./rethinking-enterprise-reporting.mdx')),
  },
];
