import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { PageHero } from "@/components/PageHero";
import { COMPANY } from "@/lib/site";

export const Route = createFileRoute("/datenschutz")({
  head: () => ({
    meta: [
      { title: "Datenschutz – pim POOL" },
      { name: "description", content: "Datenschutzerklärung der Pim Pool GmbH: welche Daten diese Website verarbeitet, wozu und welche Rechte Sie haben." },
    ],
  }),
  component: DatenschutzPage,
});

function Abschnitt({ titel, children }: { titel: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-bold">{titel}</h2>
      {children}
    </section>
  );
}

function Extern({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="break-words text-primary underline">
      {children}
    </a>
  );
}

function DatenschutzPage() {
  return (
    <>
      <PageHero title="Datenschutzerklärung" crumbs={[{ label: "Datenschutz" }]} />
      <div className="container-page py-16 max-w-3xl text-foreground/85 leading-relaxed space-y-10">
        <p>
          Hier erfahren Sie, welche personenbezogenen Daten wir verarbeiten, wenn Sie diese Website besuchen oder uns
          kontaktieren, wozu wir das tun und welche Rechte Sie haben. Grundlage sind die Datenschutz-Grundverordnung
          (DSGVO), das Bundesdatenschutzgesetz (BDSG) und das Telekommunikation-Digitale-Dienste-Datenschutz-Gesetz (TDDDG).
        </p>

        <Abschnitt titel="1. Verantwortlicher">
          <p>
            {COMPANY.full}<br />
            {COMPANY.street}, {COMPANY.zip} {COMPANY.city}<br />
            Vertreten durch den Geschäftsführer {COMPANY.owner}<br />
            Telefon: <a href={COMPANY.phoneHref} className="text-primary underline">{COMPANY.phone}</a><br />
            E-Mail: <a href={`mailto:${COMPANY.email}`} className="text-primary underline">{COMPANY.email}</a>
          </p>
        </Abschnitt>

        <Abschnitt titel="2. Aufruf der Website und Hosting">
          <p>
            Beim Aufruf dieser Website werden technisch notwendige Zugriffsdaten verarbeitet: IP-Adresse, Datum und Uhrzeit,
            aufgerufene Seite oder Datei, übertragene Datenmenge, Meldung über den erfolgreichen Abruf, zuvor besuchte Seite
            sowie Browser und Betriebssystem. Das ist nötig, um die Website auszuliefern, stabil zu halten und vor Angriffen
            zu schützen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse ist der sichere und
            fehlerfreie Betrieb der Website.
          </p>
          <p>
            Die Website liegt bei <strong>Netlify, Inc.</strong>, 101 2nd Street, San Francisco, CA 94105, USA. Netlify
            verarbeitet die Daten in unserem Auftrag (Art. 28 DSGVO) und liefert die Seiten über ein weltweites Servernetz
            aus, in der Regel über einen Standort in Ihrer Nähe. Eine Verarbeitung in den USA ist möglich. Zugriffsdaten
            werden nur so lange gespeichert, wie es für die genannten Zwecke erforderlich ist. Eine feste Frist gibt Netlify
            nicht an. Mehr dazu:{" "}
            <Extern href="https://www.netlify.com/privacy/">Datenschutzhinweise von Netlify</Extern>.
          </p>
          <p>
            Technisch betreut wird die Website von der SVH Consulting eGbR (SvH Consulting), Orlfing 1, 84405 Dorfen. Sie kann
            dabei in unserem Auftrag Zugriff auf die hier beschriebenen Daten erhalten.
          </p>
        </Abschnitt>

        <Abschnitt titel="3. Anfrageformular">
          <p>
            Wenn Sie unser Anfrageformular nutzen, verarbeiten wir Ihren Namen, Ihre Telefonnummer, Ihre E-Mail-Adresse,
            Postleitzahl und Ort sowie Ihre Angaben zum Projekt (Art des Projekts, Poolgröße, Zeitraum, Grundstück). Diese
            Pflichtangaben brauchen wir, um Ihre Anfrage zu beantworten und das Beratungsgespräch vorzubereiten. Budget,
            Nachricht und die Frage, wie Sie auf uns aufmerksam wurden, sind freiwillig.
          </p>
          <p>
            Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, weil die Verarbeitung der Vorbereitung eines möglichen Vertrags auf
            Ihre Anfrage hin dient. Für freiwillige Angaben und allgemeine Anfragen ist es Art. 6 Abs. 1 lit. f DSGVO, unser
            Interesse, Ihr Anliegen passend zu beantworten. Zum Schutz vor automatisierten Anfragen (Spam) prüfen wir außerdem,
            wie lange das Ausfüllen gedauert hat und ob ein für Menschen unsichtbares Feld ausgefüllt wurde. Diese beiden
            Werte speichern wir nicht. Rechtsgrundlage ist auch hier Art. 6 Abs. 1 lit. f DSGVO.
          </p>
          <p>
            Ihre Anfrage wird verschlüsselt an unseren Server übertragen und uns als E-Mail zugestellt. Den Versand übernimmt in
            unserem Auftrag der Dienst <strong>Resend</strong> (Plus Five Five, Inc., 2261 Market Street #5039, San Francisco,
            CA 94114, USA). Resend speichert Inhalt und Versandprotokoll der E-Mail in den USA, nach eigenen Angaben für 30 Tage.
            Mehr dazu: <Extern href="https://resend.com/legal/privacy-policy">Datenschutzhinweise von Resend</Extern>.
          </p>
          <p>Auf der Website selbst speichern wir Ihre Anfrage nicht.</p>
        </Abschnitt>

        <Abschnitt titel="4. Kontakt per E-Mail und Telefon">
          <p>
            Schreiben Sie uns eine E-Mail oder rufen Sie uns an, verarbeiten wir Ihre Kontaktdaten und den Inhalt Ihres
            Anliegens, um es zu bearbeiten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, wenn es um einen Vertrag oder dessen
            Vorbereitung geht, sonst Art. 6 Abs. 1 lit. f DSGVO, unser Interesse an der Beantwortung Ihrer Nachricht.
          </p>
          <p>
            Unsere E-Mail-Postfächer liegen bei ALL-INKL.COM – Neue Medien Münnich, Inhaber René Münnich, Hauptstraße 68,
            02742 Friedersdorf. Das gilt auch für die E-Mails aus dem Anfrageformular. Mehr dazu:{" "}
            <Extern href="https://all-inkl.com/datenschutzinformationen/">Datenschutzhinweise von ALL-INKL.COM</Extern>.
          </p>
        </Abschnitt>

        <Abschnitt titel="5. Speicherdauer">
          <p>
            Wir löschen Ihre Anfrage, sobald sie abschließend bearbeitet ist und wir sie nicht mehr benötigen. Kommt ein Vertrag
            zustande oder handelt es sich um geschäftliche Korrespondenz, bewahren wir die Unterlagen so lange auf, wie es das
            Handels- und Steuerrecht verlangt (§ 257 HGB, § 147 AO), je nach Unterlage in der Regel sechs bis zehn Jahre. Länger
            speichern wir Daten nur, wenn wir sie zur Geltendmachung oder Abwehr von Rechtsansprüchen brauchen.
          </p>
        </Abschnitt>

        <Abschnitt titel="6. Karte von OpenStreetMap">
          <p>
            Auf der Kontaktseite können Sie eine Karte der OpenStreetMap Foundation (Vereinigtes Königreich) laden. Vorher
            werden keine Daten dorthin übertragen. Erst wenn Sie auf „Karte laden“ klicken, erhält OpenStreetMap unter anderem
            Ihre IP-Adresse, Angaben zu Browser und Gerät sowie den Zeitpunkt des Abrufs und kann Cookies setzen. Die
            Kartenbilder werden über ein weltweites Servernetz ausgeliefert.
          </p>
          <p>
            Rechtsgrundlage ist Ihre Einwilligung durch den Klick (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG). Sie gilt nur
            für den aktuellen Seitenaufruf. Beim nächsten Laden der Seite ist die Karte wieder ausgeschaltet. Mehr dazu:{" "}
            <Extern href="https://osmfoundation.org/wiki/Privacy_Policy">Datenschutzhinweise der OpenStreetMap Foundation</Extern>.
          </p>
        </Abschnitt>

        <Abschnitt titel="7. 3D-Pool-Konfigurator">
          <p>
            Der 3D-Pool-Konfigurator ist ein Angebot der CGT Alkor SAS, Rue Marret et Paturel, 60140 Liancourt, Frankreich. Er
            wird erst geladen, wenn Sie auf „Konfigurator laden“ klicken oder ihn in einem neuen Tab öffnen. Dann erhält CGT
            Alkor unter anderem Ihre IP-Adresse sowie Angaben zu Browser und Gerät und kann Cookies setzen oder weitere Dienste
            einbinden. Darauf haben wir keinen Einfluss. Für die Verarbeitung dort ist CGT Alkor verantwortlich.
          </p>
          <p>
            Rechtsgrundlage für das Laden ist Ihre Einwilligung durch den Klick (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG).
            Sie gilt nur für den aktuellen Seitenaufruf. Mehr dazu:{" "}
            <Extern href="https://www.cgt-alkor.com/terms">Rechtliche Hinweise von CGT Alkor</Extern>.
          </p>
        </Abschnitt>

        <Abschnitt titel="8. Cookies, Analyse und Schriften">
          <p>
            Diese Website setzt selbst keine Cookies und verwendet keine Analyse- oder Werbedienste. Die Schriftarten liegen auf
            unserem eigenen Webspace. Dafür wird keine Verbindung zu Google oder anderen Anbietern aufgebaut. Ein Cookie-Banner
            ist deshalb nicht nötig.
          </p>
        </Abschnitt>

        <Abschnitt titel="9. Empfänger und Übermittlung in Drittländer">
          <p>
            Ihre Daten erhalten nur die in dieser Erklärung genannten Dienstleister und nur, soweit es für die jeweilige Aufgabe
            nötig ist. Wir verkaufen keine Daten. Darüber hinaus geben wir Daten nur weiter, wenn es zur Vertragserfüllung
            erforderlich ist, wir gesetzlich dazu verpflichtet sind oder Sie eingewilligt haben.
          </p>
          <p>
            Netlify und Resend sitzen in den USA. Beide geben an, nach dem EU-US Data Privacy Framework zertifiziert zu sein. Für
            zertifizierte Unternehmen hat die Europäische Kommission ein angemessenes Datenschutzniveau festgestellt (Art. 45
            DSGVO). Zusätzlich sehen die Anbieter die Standardvertragsklauseln der Europäischen Kommission vor (Art. 46 Abs. 2
            lit. c DSGVO). Für das Vereinigte Königreich besteht ebenfalls ein Angemessenheitsbeschluss.
          </p>
        </Abschnitt>

        <Abschnitt titel="10. Ihre Rechte">
          <p>Sie haben uns gegenüber folgende Rechte zu Ihren personenbezogenen Daten:</p>
          <ul className="list-disc space-y-1 pl-6">
            <li>Auskunft (Art. 15 DSGVO)</li>
            <li>Berichtigung (Art. 16 DSGVO)</li>
            <li>Löschung (Art. 17 DSGVO)</li>
            <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
            <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
            <li>Widerruf einer Einwilligung jederzeit für die Zukunft (Art. 7 Abs. 3 DSGVO)</li>
          </ul>
          <p>Es genügt eine formlose Nachricht an <a href={`mailto:${COMPANY.email}`} className="text-primary underline">{COMPANY.email}</a>.</p>
          <div className="rounded-2xl border border-primary/30 bg-primary/5 p-5">
            <h3 className="font-bold">Widerspruchsrecht nach Art. 21 DSGVO</h3>
            <p className="mt-2">
              Soweit wir Ihre Daten auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO verarbeiten, können Sie aus Gründen, die sich aus
              Ihrer besonderen Situation ergeben, jederzeit Widerspruch einlegen. Wir verarbeiten die Daten dann nicht mehr, es
              sei denn, es gibt zwingende schutzwürdige Gründe, die Ihre Interessen überwiegen, oder die Verarbeitung dient der
              Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen.
            </p>
          </div>
        </Abschnitt>

        <Abschnitt titel="11. Beschwerde bei der Aufsichtsbehörde">
          <p>
            Sie können sich bei einer Datenschutz-Aufsichtsbehörde beschweren (Art. 77 DSGVO). Für uns zuständig ist das
            Bayerische Landesamt für Datenschutzaufsicht (BayLDA), Promenade 18, 91522 Ansbach,{" "}
            <Extern href="https://www.lda.bayern.de">www.lda.bayern.de</Extern>.
          </p>
        </Abschnitt>

        <Abschnitt titel="12. Pflichtangaben und automatisierte Entscheidungen">
          <p>
            Sie sind weder gesetzlich noch vertraglich verpflichtet, uns Daten zu geben. Ohne die Pflichtangaben im Formular können
            wir Ihre Anfrage dort aber nicht annehmen. Sie erreichen uns dann per Telefon oder E-Mail. Automatisierte Entscheidungen
            im Einzelfall einschließlich Profiling (Art. 22 DSGVO) finden nicht statt.
          </p>
        </Abschnitt>

        <p className="text-sm text-muted-foreground">Stand: 23. Dezember 2026</p>
      </div>
    </>
  );
}
