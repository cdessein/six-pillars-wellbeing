import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { sitemapStaticPaths, sitemapXML } from "@/lib/sitemap";
import { routeTree } from "@/routeTree.gen";

describe("Sitemap inventory", () => {
  it("includes only the five public indexable routes and excludes /sitemap.xml", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const paths = sitemapStaticPaths(router);

    expect(paths).toEqual(["/", "/aanpak", "/contact", "/pijlers", "/wie-ben-ik"]);
    expect(paths).not.toContain("/sitemap.xml");
  });

  it("generates valid XML with absolute https://praktijksanitas.be URLs", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const entries = sitemapStaticPaths(router).map((path) => ({ path }));

    const xml = sitemapXML("https://praktijksanitas.be", entries);

    expect(xml).toContain('<?xml version="1.0" encoding="UTF-8"?>');
    expect(xml).toContain('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');
    expect(xml).toContain("<loc>https://praktijksanitas.be/</loc>");
    expect(xml).toContain("<loc>https://praktijksanitas.be/aanpak</loc>");
    expect(xml).toContain("<loc>https://praktijksanitas.be/contact</loc>");
    expect(xml).toContain("<loc>https://praktijksanitas.be/pijlers</loc>");
    expect(xml).toContain("<loc>https://praktijksanitas.be/wie-ben-ik</loc>");
    expect(xml).not.toContain("<lastmod>");
  });
});