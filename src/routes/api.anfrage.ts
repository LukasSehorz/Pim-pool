import { createFileRoute } from "@tanstack/react-router";
import { anfrageSchema } from "@/lib/anfrage";
import { sendeAnfrage } from "@/lib/anfrage-mail.server";

const MAX_ZEICHEN = 20_000;
const MIN_DAUER_MS = 3000;

const antwort = (status: number, ok: boolean) => Response.json({ ok }, { status, headers: { "Cache-Control": "no-store" } });

export const Route = createFileRoute("/api/anfrage")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (!request.headers.get("content-type")?.includes("application/json")) return antwort(415, false);

        const roh = await request.text();
        if (roh.length > MAX_ZEICHEN) return antwort(413, false);

        let body: unknown;
        try {
          body = JSON.parse(roh);
        } catch {
          return antwort(400, false);
        }
        const daten = anfrageSchema.safeParse(body);
        if (!daten.success) return antwort(400, false);

        // Spamschutz: unsichtbares Feld ausgefüllt oder schneller als ein Mensch.
        // Bewusst mit Fehler statt „gesendet“, damit keine echte Anfrage still verloren geht.
        const { website, dauer } = body as { website?: unknown; dauer?: unknown };
        if (website || typeof dauer !== "number" || dauer < MIN_DAUER_MS) return antwort(400, false);

        return (await sendeAnfrage(daten.data)) ? antwort(200, true) : antwort(503, false);
      },
    },
  },
});
