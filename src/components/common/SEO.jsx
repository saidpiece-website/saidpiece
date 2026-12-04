
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

const SEO = ({
  title,
  description,
  canonical,
  ogImage,
  ogType = 'website',
  noindex = false
}) => {
  const location = useLocation();

  const siteTitle = 'Saidpiece Architects';
  const siteUrl = 'https://www.saidpiece.com';

  const defaultDescription =
    'Saidpiece Architects is a registered Bhutanese firm specializing in architectural and engineering solutions, merging tradition with modern innovation.';

  const fullTitle = title
    ? `${title} | ${siteTitle}`
    : siteTitle;

  const metaDescription = description || defaultDescription;

  const currentPath =
    location.pathname.replace(/\/+$/, '') || '/';

  const fullUrl = new URL(
    canonical || currentPath,
    siteUrl
  ).href;

  const imageUrl = new URL(
    ogImage || '/logo.png',
    siteUrl
  ).href;

  return (
    <Helmet>
      <title>{fullTitle}</title>

      <meta
        name="description"
        content={metaDescription}
      />

      <meta
        name="robots"
        content={noindex ? 'noindex, nofollow' : 'index, follow'}
      />

      {!noindex && (
        <link rel="canonical" href={fullUrl} />
      )}

      {/* Open Graph */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:site_name" content={siteTitle} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={fullUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={imageUrl} />
    </Helmet>
  );
};

export default SEO;
