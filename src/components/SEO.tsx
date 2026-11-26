import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonicalUrl?: string;
}

const SEO: React.FC<SEOProps> = ({
  title = 'AM LIMO | Taxi & Airport Transfer Brussels Belgium | am-limo.com',
  description = 'Book 24/7 private taxi & luxury airport transfer services in Brussels, Zaventem Airport (BRU), Charleroi (CRL), Antwerp, Bruges & Ghent. Premium chauffeur service by am-limo.com.',
  keywords = 'am-limo.com, am limo, taxi Brussels, taxi Bruxelles, taxi Zaventem airport, taxi Charleroi airport, Brussels airport transfer, private driver Belgium, تاكسي مطار بروكسل, تاكسي بلجيكا',
  canonicalUrl = 'https://www.am-limo.com/',
}) => {
  const { i18n } = useTranslation();

  useEffect(() => {
    // Update Document Title
    document.title = title;

    // Update Meta Description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description);
    } else {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      metaDescription.setAttribute('content', description);
      document.head.appendChild(metaDescription);
    }

    // Update Meta Keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', keywords);
    }

    // Update Canonical URL
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', canonicalUrl);
    }

    // Update HTML Lang Attribute
    document.documentElement.lang = i18n.language || 'en';
  }, [title, description, keywords, canonicalUrl, i18n.language]);

  return null;
};

export default SEO;
