import Link from "next/link";
import Image from "next/image";
import { Fragment } from "react";

import { Brand } from "@/components/automa/brand";
import { BusinessFooter } from "@/components/automa/business-footer";
import { cosaFacciamo, generale, Icona } from "@/lib/content";

// Il testo tra **asterischi** viene evidenziato in verde.
function TestoEvidenziato({ testo }: { testo?: string }) {
  return (testo ?? "").split(/\*\*(.+?)\*\*/g).map((parte, index) =>
    index % 2 === 1 ? (
      <strong key={index} className="font-black text-primary">
        {parte}
      </strong>
    ) : (
      <Fragment key={index}>{parte}</Fragment>
    ),
  );
}

export default function CosaFacciamoPage() {
  return (
    <main className="automa-grid relative min-h-screen overflow-hidden px-5 py-6 pb-40 text-white md:px-8">
      {cosaFacciamo.immagineSfondo && (
      <Image
        src={cosaFacciamo.immagineSfondo}
        alt=""
        fill
        priority
        unoptimized
        aria-hidden="true"
        className="pointer-events-none z-0 object-cover opacity-12 mix-blend-screen"
      />
      )}
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_26%,rgba(95,255,140,0.12),transparent_32%),linear-gradient(180deg,rgba(0,0,0,0.38),rgba(0,0,0,0.82)_42%,rgba(0,0,0,0.58))]" />

      <Link
        href="/"
        className="relative z-10 inline-flex rounded-2xl border border-white/60 bg-[#192323]/65 px-6 py-3 text-sm uppercase tracking-[0.2em] text-[#b6e9bd] transition hover:border-primary hover:text-primary"
      >
        {generale.bottoneTornaHome}
      </Link>

      <Brand />

      <section className="relative z-10 mx-auto mt-10 w-full max-w-6xl overflow-hidden rounded-3xl border border-primary/30 bg-black/40 p-6 shadow-[0_0_32px_rgba(95,255,140,0.16),inset_0_0_28px_rgba(95,255,140,0.06)] backdrop-blur-md md:p-8 lg:p-10">
        <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_360px] lg:items-start">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.24em] text-primary">
              {cosaFacciamo.etichetta}
            </p>
            <h1 className="max-w-4xl text-4xl font-bold uppercase leading-tight text-white md:text-6xl">
              {cosaFacciamo.titolo}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-[#d6dfdc] md:text-xl">
              <TestoEvidenziato testo={cosaFacciamo.intro} />
            </p>
            <p className="mt-5 max-w-3xl text-base leading-7 text-[#b9c8c3] md:text-lg">
              {cosaFacciamo.sottotitolo}
            </p>
          </div>

          <div className="grid gap-5">

            <div className="rounded-3xl border border-primary/25 bg-[#122018]/60 p-5 shadow-[0_0_24px_rgba(95,255,140,0.16)]">
              <p className="text-xs uppercase tracking-[0.22em] text-primary">
                {cosaFacciamo.outputTitolo}
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
                {(cosaFacciamo.output ?? []).map((file, index) => {
                  return (
                    <div
                      key={index}
                      style={{ backgroundColor: file.colore }}
                      className={`relative flex h-24 flex-col items-center justify-end overflow-hidden rounded-lg pb-3 text-lg font-black text-white shadow-[0_8px_20px_rgba(0,0,0,0.32)] before:absolute before:right-0 before:top-0 before:border-l-[22px] before:border-t-[22px] before:border-l-white/55 before:border-t-white`}
                    >
                      <Icona
                        nome={file.icona}
                        aria-hidden="true"
                        className="mb-2 size-8 drop-shadow-[0_0_10px_rgba(255,255,255,0.45)]"
                        strokeWidth={2.4}
                      />
                      {file.etichetta}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-10 grid gap-4">
          {(cosaFacciamo.fasi ?? []).map((step, index) => (
            <article
              key={index}
              className="grid gap-4 rounded-3xl border border-primary/20 bg-[#0c1713]/70 p-5 shadow-[inset_0_0_24px_rgba(95,255,140,0.05)] md:grid-cols-[72px_1fr] md:p-6"
            >
              <div className="flex size-14 items-center justify-center rounded-2xl border border-primary/60 bg-primary/10 text-xl font-black text-primary shadow-[0_0_22px_rgba(95,255,140,0.35)]">
                {String(index + 1).padStart(2, "0")}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">{step.titolo}</h2>
                <p className="mt-3 text-base leading-7 text-[#d6dfdc] md:text-lg">
                  {step.descrizione}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <BusinessFooter />
    </main>
  );
}
