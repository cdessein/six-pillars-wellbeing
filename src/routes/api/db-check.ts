// TIJDELIJK: alleen voor de Hostinger-testapp met DB_TEST_TOKEN. Verwijderen na de geslaagde test.
import { createFileRoute } from "@tanstack/react-router";
import { isAuthorized, runDbCheck } from "@/lib/db-check.server";

const HEADERS = {
  "Cache-Control": "no-store",
  "X-Robots-Tag": "noindex, nofollow",
};

export const Route = createFileRoute("/api/db-check")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async ({ request }) => {
        if (!isAuthorized(request.headers.get("authorization"))) {
          return new Response("Not Found", { status: 404, headers: HEADERS });
        }
        try {
          return Response.json(await runDbCheck(), { headers: HEADERS });
        } catch {
          return Response.json(
            { status: "DATABASE_CONNECTION_FAILED" },
            { status: 200, headers: HEADERS },
          );
        }
      },
    },
  },
});
