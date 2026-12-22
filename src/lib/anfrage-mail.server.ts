import process from "node:process";
import type { Anfrage } from "./anfrage";
import { COMPANY } from "./site";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function zeilen(a: Anfrage): [string, string][] {
  return [
    ["Name", a.name],
    ["Telefon", a.phone],
    ["E-Mail", a.email],
    ["Projekt", a.projekt],
    ["Poolgröße", a.groesse],
    ["Zeitraum", a.zeitraum],
    ["Standort", `${a.plz} ${a.ort}`],
    ["Grundstück", a.grundstueck],
    ["Budget", a.budget ?? "keine Angabe"],
    ["Aufmerksam durch", a.quelle ?? "keine Angabe"],
    ["Nachricht", a.nachricht || "keine"],
  ];
}

/**
 * Schickt die Anfrage über Resend an pim POOL.
 *
 * Umgebungsvariablen (in Netlify setzen, nie ins Repo):
 *   RESEND_API_KEY   Pflicht. Ohne Schlüssel wird nichts gesendet und der Besucher sieht eine Fehlermeldung.
 *   ANFRAGE_VON      optional, Absender. Die Domain muss in Resend bestätigt sein.
 *   ANFRAGE_AN       optional, Empfänger. Standard: Adresse aus site.ts.
 */
export async function sendeAnfrage(a: Anfrage): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("Anfrageformular: RESEND_API_KEY fehlt, Anfrage nicht gesendet.");
    return false;
  }

  const daten = zeilen(a);
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        from: process.env.ANFRAGE_VON || "pim POOL Webseite <anfrage@pim-pool.de>",
        to: [process.env.ANFRAGE_AN || COMPANY.email],
        reply_to: a.email,
        subject: `Neue Pool-Anfrage: ${a.name}, ${a.plz} ${a.ort}`,
        text: daten.map(([k, v]) => `${k}: ${v}`).join("\n"),
        html: `<h2 style="font-family:sans-serif">Neue Anfrage über die Webseite</h2><table style="font-family:sans-serif;font-size:15px;border-collapse:collapse">${daten
          .map(
            ([k, v]) =>
              `<tr><td style="padding:6px 18px 6px 0;color:#666;vertical-align:top">${k}</td><td style="padding:6px 0;white-space:pre-wrap">${esc(v)}</td></tr>`,
          )
          .join("")}</table><p style="font-family:sans-serif;color:#666">Mit „Antworten“ schreiben Sie direkt an den Interessenten.</p>`,
      }),
    });
    if (!res.ok) {
      // Nur der Status, keine Kundendaten ins Protokoll.
      console.error(`Anfrageformular: Resend antwortet mit ${res.status}.`);
      return false;
    }
    return true;
  } catch (e) {
    console.error("Anfrageformular: Resend nicht erreichbar.", e instanceof Error ? e.name : "");
    return false;
  }
}
