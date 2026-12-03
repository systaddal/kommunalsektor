"use client";

import { useState } from "react";
import Image from "next/image";

export type Partnar = {
  _id: string;
  namn: string;
  rolle: "kjerne" | "praksis" | "fag";
  tittel?: string;
  organisasjon?: string;
  kortOm?: string;
  omrade?: string[];
  effektar?: string[];
  lenkje?: string;
  portrett?: string | null;
};

const BOLKAR: { rolle: Partnar["rolle"]; tittel: string; ingress: string }[] = [
  {
    rolle: "kjerne",
    tittel: "Kjernepraksispartnarar",
    ingress: "Dei me arbeider tettast med, ute hos kundane.",
  },
  {
    rolle: "praksis",
    tittel: "Praksispartnarar",
    ingress: "Folk som har gjort det sjølve, og som me hentar inn når oppdraget treng det.",
  },
  {
    rolle: "fag",
    tittel: "Fagpersonar",
    ingress: "Forskarar og fagfolk som held oss etterrettelege.",
  },
];

function Pille({
  aktiv,
  onClick,
  children,
}: {
  aktiv: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={aktiv}
      onClick={onClick}
      className={`text-[14px] rounded-full px-3.5 py-1.5 ring-1 transition-colors ${
        aktiv
          ? "bg-[#314D3C] text-[#FAF8F3] ring-[#314D3C]"
          : "bg-[#FAF8F3] text-[#2F2B26] ring-[#B9B0A2]/60 hover:ring-[#314D3C]"
      }`}
    >
      {children}
    </button>
  );
}

export default function SSPartnarListe({
  partnarar,
  omrade,
  effektar,
}: {
  partnarar: Partnar[];
  omrade: string[];
  effektar: string[];
}) {
  const [valtOmrade, setOmrade] = useState<string | null>(null);
  const [valtEffekt, setEffekt] = useState<string | null>(null);

  const synlege = partnarar.filter(
    (p) =>
      (!valtOmrade || p.omrade?.includes(valtOmrade)) &&
      (!valtEffekt || p.effektar?.includes(valtEffekt)),
  );

  return (
    <div>
      <div className="mt-12 space-y-4" aria-label="Filter">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[14px] text-[#6B645A] mr-1">Område</span>
          {omrade.map((o) => (
            <Pille key={o} aktiv={valtOmrade === o} onClick={() => setOmrade(valtOmrade === o ? null : o)}>
              {o}
            </Pille>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[14px] text-[#6B645A] mr-1">Effekt</span>
          {effektar.map((e) => (
            <Pille key={e} aktiv={valtEffekt === e} onClick={() => setEffekt(valtEffekt === e ? null : e)}>
              {e}
            </Pille>
          ))}
        </div>
      </div>

      <p className="mt-6 text-[14px] text-[#6B645A]" aria-live="polite">
        Viser {synlege.length} av {partnarar.length}
      </p>

      {BOLKAR.map((bolk) => {
        const folk = synlege.filter((p) => p.rolle === bolk.rolle);
        if (folk.length === 0) return null;
        return (
          <section key={bolk.rolle} className="mt-14">
            <h2 className="text-2xl font-medium text-[#2F2B26] tracking-tight">{bolk.tittel}</h2>
            <p className="mt-2 text-[#6B645A]">{bolk.ingress}</p>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2">
              {folk.map((p) => (
                <li key={p._id} className="rounded-2xl bg-[#FAF8F3] ring-1 ring-black/[0.05] p-5 flex flex-col">
                  <div className="flex items-center gap-4">
                    {p.portrett ? (
                      <Image
                        src={p.portrett}
                        alt=""
                        width={64}
                        height={64}
                        className="h-16 w-16 rounded-full object-cover bg-[#E4DAC8]"
                      />
                    ) : (
                      <span
                        aria-hidden
                        className="h-16 w-16 shrink-0 rounded-full bg-[#ECE4D6] text-[#314D3C] flex items-center justify-center text-lg font-medium"
                      >
                        {p.namn
                          .split(" ")
                          .filter((d) => d[0] === d[0]?.toUpperCase())
                          .map((d) => d[0])
                          .slice(0, 2)
                          .join("")}
                      </span>
                    )}
                    <div>
                      <h3 className="text-lg font-medium text-[#2F2B26] tracking-tight leading-snug">{p.namn}</h3>
                      <p className="text-[14px] text-[#6B645A] leading-snug">
                        {[p.tittel, p.organisasjon].filter(Boolean).join(", ")}
                      </p>
                    </div>
                  </div>
                  {p.kortOm && <p className="mt-4 text-[#2F2B26] leading-[1.6]">{p.kortOm}</p>}
                  {p.omrade && p.omrade.length > 0 && (
                    <p className="mt-4 text-[13px] text-[#6B645A]">{p.omrade.join(" · ")}</p>
                  )}
                  {p.lenkje && (
                    <a
                      href={p.lenkje}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 text-[14px] text-[#314D3C] underline underline-offset-4"
                    >
                      Les meir om {p.namn.split(" ")[0]}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      {synlege.length === 0 && (
        <p className="mt-10 text-[#6B645A]">Ingen passar begge vala. Prøv å ta bort eitt av dei.</p>
      )}
    </div>
  );
}
