import { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";
import data from "@/lib/referenzen.json";

type Img = { src: string; thumb: string; w: number; h: number; caption: string };
type Group = { cat: string; key: string; title: string; images: Img[] };
const GROUPS = data as Group[];

/** Bildergalerie mit Großansicht für eine Kategorie aus Pims Referenzbildern. */
export function RefGallery({ cat, headings = true }: { cat: "poolprojekte" | "abdeckungen" | "technik"; headings?: boolean }) {
  const groups = useMemo(() => GROUPS.filter((g) => g.cat === cat), [cat]);
  const flat = useMemo(() => groups.flatMap((g) => g.images), [groups]);
  const [open, setOpen] = useState<number | null>(null);

  const prev = useCallback(() => setOpen((i) => (i === null ? i : (i - 1 + flat.length) % flat.length)), [flat.length]);
  const next = useCallback(() => setOpen((i) => (i === null ? i : (i + 1) % flat.length)), [flat.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, prev, next]);

  let offset = 0;
  return (
    <>
      {groups.map((g) => {
        const start = offset;
        offset += g.images.length;
        return (
          <div key={g.key} className="mt-12 first:mt-0">
            {headings && groups.length > 1 && (
              <div className="mb-6 flex items-center gap-4">
                <h2 className="text-2xl font-bold text-[#0A3A5F] md:text-3xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {g.title}
                </h2>
                <span className="h-px flex-1 bg-gradient-to-r from-[#00A1DE]/50 to-transparent" />
                <span className="text-sm text-muted-foreground">{g.images.length} Bilder</span>
              </div>
            )}
            <div className="columns-2 gap-3 md:columns-3 md:gap-4 lg:columns-4">
              {g.images.map((img, i) => (
                <button
                  key={img.src}
                  onClick={() => setOpen(start + i)}
                  className="group relative mb-3 block w-full overflow-hidden rounded-xl bg-[#E6F6FD] md:mb-4"
                  style={{ aspectRatio: `${img.w} / ${img.h}` }}
                  aria-label={img.caption || `${g.title}, Bild ${i + 1} vergrößern`}
                >
                  <img
                    src={img.thumb}
                    alt={img.caption || `${g.title} von pim POOL`}
                    loading="lazy"
                    width={img.w}
                    height={img.h}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-[#062440]/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <Expand className="absolute right-3 top-3 size-5 text-white opacity-0 drop-shadow transition-opacity duration-300 group-hover:opacity-100" />
                  {img.caption && (
                    <span className="absolute inset-x-0 bottom-0 p-3 text-left text-sm font-semibold text-white drop-shadow md:translate-y-2 md:opacity-0 md:transition md:duration-300 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                      {img.caption}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        );
      })}

      {open !== null && flat[open] && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#041a2e]/95 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Bildansicht"
          onClick={() => setOpen(null)}
        >
          <img
            src={flat[open].src}
            alt={flat[open].caption || "Referenzbild pim POOL"}
            className="max-h-[86vh] max-w-full rounded-lg object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <div className="absolute inset-x-0 bottom-4 text-center text-sm text-white/80">
            {flat[open].caption && <span className="font-semibold text-white">{flat[open].caption} · </span>}
            {open + 1} / {flat.length}
          </div>
          <button onClick={(e) => { e.stopPropagation(); setOpen(null); }} className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Schließen">
            <X className="size-6" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Vorheriges Bild">
            <ChevronLeft className="size-7" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Nächstes Bild">
            <ChevronRight className="size-7" />
          </button>
        </div>
      )}
    </>
  );
}
