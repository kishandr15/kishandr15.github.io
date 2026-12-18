import React, { Suspense } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { blogPosts } from '../../data/blog';
import BlogLayout from './BlogLayout';
import SEO from '../SEO';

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
      <Suspense fallback={<div style={{ minHeight: '50vh' }} />}>
        <MDXContent />
      </Suspense>
    </BlogLayout>
  );
};

export default BlogPost;
