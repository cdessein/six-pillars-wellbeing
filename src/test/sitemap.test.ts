import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { sitemapStaticPaths, sitemapXML } from "@/lib/sitemap";
import { routeTree } from "@/routeTree.gen";

const SITEMAP_NAMESPACE = "http://www.sitemaps.org/schemas/sitemap/0.9";

describe("Sitemap inventory", () => {
  it("includes only the seven public indexable routes and excludes /sitemap.xml", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const paths = sitemapStaticPaths(router);

    expect(paths).toEqual([
      "/",
      "/aanpak",
      "/contact",
      "/pijlers",
      "/tarieven",
      "/vragen",
      "/wie-ben-ik",
    ]);
    expect(paths).not.toContain("/sitemap.xml");
  });

  it("generates a parseable sitemap with exactly seven url and loc elements", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const entries = sitemapStaticPaths(router).map((path) => ({ path }));

    const xml = sitemapXML("https://praktijksanitas.be", entries);
    const document = new DOMParser().parseFromString(xml, "application/xml");

    expect(document.getElementsByTagName("parsererror")).toHaveLength(0);
    expect(xml).toContain('<?xml version="1.0" encoding="UTF-8"?>');
    expect(document.documentElement.tagName).toBe("urlset");
    expect(document.documentElement.namespaceURI).toBe(SITEMAP_NAMESPACE);

    const urls = Array.from(document.documentElement.children);
    expect(urls).toHaveLength(7);

    const locations = urls.map((url) => {
      expect(url.tagName).toBe("url");
      expect(url.namespaceURI).toBe(SITEMAP_NAMESPACE);

      const locationElements = Array.from(url.children);
      expect(locationElements).toHaveLength(1);
      expect(locationElements[0]?.tagName).toBe("loc");
      expect(locationElements[0]?.namespaceURI).toBe(SITEMAP_NAMESPACE);
      return locationElements[0]?.textContent;
    });

    expect(locations).toEqual([
      "https://praktijksanitas.be/",
      "https://praktijksanitas.be/aanpak",
      "https://praktijksanitas.be/contact",
      "https://praktijksanitas.be/pijlers",
      "https://praktijksanitas.be/tarieven",
      "https://praktijksanitas.be/vragen",
      "https://praktijksanitas.be/wie-ben-ik",
    ]);
    expect(document.getElementsByTagNameNS(SITEMAP_NAMESPACE, "lastmod")).toHaveLength(0);
  });

  it("escapes XML characters without changing the decoded URL", () => {
    const xml = sitemapXML("https://praktijksanitas.be", [{ path: "/a&b" }]);
    const document = new DOMParser().parseFromString(xml, "application/xml");

    expect(xml).toContain("<loc>https://praktijksanitas.be/a&amp;b</loc>");
    expect(document.getElementsByTagName("parsererror")).toHaveLength(0);
    expect(document.getElementsByTagNameNS(SITEMAP_NAMESPACE, "loc")[0]?.textContent).toBe(
      "https://praktijksanitas.be/a&b",
    );
  });
});
