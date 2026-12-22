import { z } from "zod";

// Auswahlmöglichkeiten und Prüfregeln des Anfrageformulars.
// Wird vom Formular (kontakt.tsx) und vom Server (api.anfrage.ts) gemeinsam genutzt.
export const PROJEKT = ["Neuer Pool", "Bestehenden Pool sanieren", "Noch unsicher"] as const;
export const GROESSE = ["Bis ca. 6 × 3 m", "Bis ca. 8 × 4 m", "Größer als 8 × 4 m", "Noch offen"] as const;
export const ZEITRAUM = ["In den nächsten 6 Monaten", "In 6 bis 12 Monaten", "In mehr als 12 Monaten", "Noch offen"] as const;
export const BUDGET = ["Unter 40.000 €", "40.000 – 60.000 €", "60.000 – 90.000 €", "Über 90.000 €", "Noch offen"] as const;
export const GRUNDSTUECK = ["Ja, eigenes Grundstück", "Neubau in Planung", "Nein / gemietet"] as const;
export const QUELLE = ["Google", "Instagram", "Facebook", "Empfehlung", "Unsere Firmenfahrzeuge gesehen", "Sonstiges"] as const;

export const NACHRICHT_MAX = 4000;

// Einzeilige Felder: keine Zeilenumbrüche oder Steuerzeichen (landen z. B. im Betreff).
const zeile = (max: number) =>
  z
    .string()
    .transform((s) => s.replace(/\p{Cc}+/gu, " ").trim())
    .pipe(z.string().min(1).max(max));

export const anfrageSchema = z.object({
  projekt: z.enum(PROJEKT),
  groesse: z.enum(GROESSE),
  zeitraum: z.enum(ZEITRAUM),
  plz: z.string().regex(/^\d{5}$/),
  ort: zeile(100),
  grundstueck: z.enum(GRUNDSTUECK),
  budget: z.enum(BUDGET).optional(),
  name: zeile(120),
  phone: zeile(50),
  email: z.string().trim().max(200).email(),
  quelle: z.enum(QUELLE).optional(),
  nachricht: z.string().trim().max(NACHRICHT_MAX).optional(),
  consent: z.literal("ja"),
});

export type Anfrage = z.infer<typeof anfrageSchema>;
