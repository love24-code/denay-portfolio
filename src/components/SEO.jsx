import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import {
  getPageSEO,
  siteConfig,
} from "../data/seo";

/* ======================================================
   META TAG MANAGEMENT
====================================================== */

function updateMetaTag(attribute, identifier, content) {
  const selector = `meta[${attribute}="${identifier}"]`;

  const existingTags =
    document.head.querySelectorAll(selector);

  let element = existingTags[0];

  if (!content) {
    existingTags.forEach((tag) => tag.remove());
    return;
  }

  if (!element) {
    element = document.createElement("meta");

    element.setAttribute(attribute, identifier);

    document.head.appendChild(element);
  }

  element.setAttribute("content", content);

  // Prevent duplicate metadata tags.
  Array.from(existingTags)
    .slice(1)
    .forEach((tag) => tag.remove());
}


/* ======================================================
   CANONICAL URL MANAGEMENT
====================================================== */

function updateCanonicalUrl(url) {
  const existingLinks =
    document.head.querySelectorAll(
      'link[rel="canonical"]'
    );

  let canonicalLink = existingLinks[0];

  if (!url) {
    existingLinks.forEach((link) => link.remove());
    return;
  }

  if (!canonicalLink) {
    canonicalLink = document.createElement("link");

    canonicalLink.setAttribute(
      "rel",
      "canonical"
    );

    document.head.appendChild(canonicalLink);
  }

  canonicalLink.setAttribute("href", url);

  Array.from(existingLinks)
    .slice(1)
    .forEach((link) => link.remove());
}


/* ======================================================
   DYNAMIC SEO COMPONENT
====================================================== */

export default function SEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    const metadata = getPageSEO(pathname);

    /* --------------------------------------------------
       DOCUMENT TITLE
    -------------------------------------------------- */

    document.title = metadata.title;


    /* --------------------------------------------------
       DOCUMENT LANGUAGE
    -------------------------------------------------- */

    document.documentElement.lang =
      siteConfig.language;


    /* --------------------------------------------------
       PRIMARY SEO METADATA
    -------------------------------------------------- */

    updateMetaTag(
      "name",
      "description",
      metadata.description
    );

    updateMetaTag(
      "name",
      "author",
      metadata.author
    );

    updateMetaTag(
      "name",
      "robots",
      metadata.robots
    );

    updateMetaTag(
      "name",
      "theme-color",
      metadata.themeColor
    );


    /* --------------------------------------------------
       PROFESSIONAL KEYWORDS
    -------------------------------------------------- */

    updateMetaTag(
      "name",
      "keywords",
      metadata.keywords?.join(", ")
    );


    /* --------------------------------------------------
       CANONICAL URL
    -------------------------------------------------- */

    updateCanonicalUrl(
      metadata.canonicalUrl
    );

  }, [pathname]);

  return null;
}