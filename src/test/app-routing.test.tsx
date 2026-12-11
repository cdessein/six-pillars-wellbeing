import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { validateContactForm } from "@/routes/contact";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it.each(["/", "/pijlers", "/aanpak", "/tarieven", "/wie-ben-ik", "/vragen", "/contact"])(
    "matches a page for %s instead of falling back to not found",
    (path) => {
      const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

      const matches = router.matchRoutes(path);

      expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    },
  );
});

describe("validateContactForm", () => {
  it("rejects empty and malformed fields", () => {
    const errors = validateContactForm({
      name: "A",
      email: "ongeldig",
      phone: "abc",
      topic: "Algemene vraag",
      message: "Kort",
    });

    expect(errors.name).toBeDefined();
    expect(errors.email).toBeDefined();
    expect(errors.phone).toBeDefined();
    expect(errors.message).toBeDefined();
  });

  it("accepts a valid request with optional phone left blank", () => {
    const errors = validateContactForm({
      name: "Sanne de Vries",
      email: "sanne@voorbeeld.nl",
      phone: "",
      topic: "Algemene vraag",
      message: "Ik wil graag meer weten over een intake voor slaap en herstel.",
    });

    expect(Object.keys(errors)).toHaveLength(0);
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});
