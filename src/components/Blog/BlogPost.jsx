import React, { Suspense } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { blogPosts } from '../../data/blog';
import BlogLayout from './BlogLayout';
import { Helmet } from 'react-helmet-async';
import SEO from '../SEO';
import { Bio } from '../../data/constants';

const BlogPost = () => {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return <Navigate to="/" replace />;
  }

  const MDXContent = post.component;

  return (
    <BlogLayout meta={post}>
      <SEO
        title={`${post.title} | Kishan DR`}
        description={post.description}
        image={`https://kishandr.vercel.app${post.cover}`}
        url={`https://kishandr.vercel.app/blog/${post.slug}`}
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.description,
          image: `https://kishandr.vercel.app${post.cover}`,
          datePublished: post.published,
          author: { '@type': 'Person', name: Bio.name, url: 'https://kishandr.vercel.app/' },
          mainEntityOfPage: `https://kishandr.vercel.app/blog/${post.slug}`,
        })}</script>
      </Helmet>
      <Suspense fallback={<div style={{ minHeight: '50vh' }} />}>
        <MDXContent />
      </Suspense>
    </BlogLayout>
  );
};

export default BlogPost;
