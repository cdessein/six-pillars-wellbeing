// TIJDELIJK: alleen voor de Hostinger-testapp met DB_TEST_TOKEN. Verwijderen na de geslaagde test.
import { createFileRoute } from "@tanstack/react-router";
import { authorizationFailure, runDbCheck } from "@/lib/db-check.server";

const HEADERS = {
  "Cache-Control": "no-store",
  "X-Robots-Tag": "noindex, nofollow",
};

export const Route = createFileRoute("/api/db-check")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async ({ request }) => {
        const afwijzing = authorizationFailure(request.headers.get("authorization"));
        if (afwijzing) {
          // TIJDELIJKE DIAGNOSE: alleen een vaste redencode, geen configuratiegegevens.
          return new Response("Not Found", {
            status: 404,
            headers: { ...HEADERS, "X-Diag": afwijzing },
          });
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
