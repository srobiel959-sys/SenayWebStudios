import Image from "next/image";
import Link from "next/link";
import { PreviewBar } from "@/components/demo/PreviewBar";
import { ArrowIcon } from "@/components/Icons";
import { ScrollParallax, Stagger } from "@/components/motion";
import { demoShots } from "@/content/demo-shots.generated";
import { getDemo } from "@/content/demos";
import { demoHref, type Lang } from "@/lib/routes";

// Utstillingsvinduet på forsiden: ekte skjermbilder av fire eksempelsider, i nettleser og på telefon,
// på mørkeblå bunn. Bildene lages av scripts/demo-shots.mjs (se der for hvordan de tas på nytt).
// Hver ramme er merket «Eksempel»: bedriftene er oppdiktet.
//
// PC: to rader (nettleser + telefon, så telefon + nettleser) som glir rolig hver sin vei når man scroller.
// Telefonen har alltid skjermens egne mål (390 × 844), så ingenting av eksempelet klippes bort.
// Mobil og nettbrett: de to nettleserne under hverandre, så de to telefonene side om side.

const rows = [
  { browser: "restaurant", phone: "treningssenter" },
  { browser: "neglsalong", phone: "tannlege" },
];

/** Hvor langt radene glir sidelengs, i piksler hver vei. Den andre raden går motsatt vei. */
const drift = 28;

type Frame = { slug: string; kind: "browser" | "phone"; row: number };

// Plassen i rutenettet: 9 + 3 kolonner på PC. På mindre skjermer bestemmer `order` rekkefølgen.
const cell = {
  browser: ["col-span-2 order-1 lg:order-none lg:col-span-9", "col-span-2 order-2 lg:order-none lg:col-span-9"],
  phone: ["order-3 lg:order-none lg:col-span-3", "order-3 lg:order-none lg:col-span-3"],
};

const lift =
  "transition-[translate,box-shadow] duration-200 ease-calm group-hover:-translate-y-1 motion-reduce:group-hover:translate-y-0 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.75)]";

export function DemoShowcase({ lang, badge }: { lang: Lang; badge: string }) {
  const frames: Frame[] = rows.flatMap(({ browser, phone }, row) =>
    row % 2 === 0
      ? [
          { slug: browser, kind: "browser", row },
          { slug: phone, kind: "phone", row },
        ]
      : [
          { slug: phone, kind: "phone", row },
          { slug: browser, kind: "browser", row },
        ],
  );

  return (
    <Stagger as="ul" className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-6 sm:gap-y-14 lg:grid-cols-12 lg:gap-y-20">
      {frames.map(({ slug, kind, row }) => {
        const demo = getDemo(slug, lang);
        const shot = demoShots[slug];
        if (!demo || !shot) return null;
        return (
          <li key={`${kind}-${slug}`} className={cell[kind][row]}>
            <ScrollParallax axis="x" amount={row % 2 === 0 ? drift : -drift} className="h-full">
              <Link href={demoHref(lang, slug)} className="group flex h-full flex-col rounded-2xl">
                {kind === "browser" ? (
                  <div className={`overflow-hidden rounded-2xl bg-navy-soft ring-1 ring-white/10 ${lift}`}>
                    <PreviewBar badge={badge} tone="dark">
                      <span className="mx-auto min-w-0 truncate rounded-md bg-white/[0.06] px-3 py-1 text-xs text-cream-muted">{demo.name}</span>
                    </PreviewBar>
                    <div className="relative aspect-[16/10]">
                      <Image src={shot.pc} alt="" fill sizes="(min-width: 1024px) 62vw, 100vw" className="object-cover object-top" />
                    </div>
                  </div>
                ) : (
                  <div className={`relative rounded-[1.75rem] bg-navy-soft p-1.5 pt-4 ring-1 ring-white/15 sm:rounded-[2.25rem] sm:p-2 sm:pt-6 ${lift}`}>
                    {/* Høyttaleren øverst på telefonen (pynt). */}
                    <span className="absolute left-1/2 top-1.5 h-1 w-8 -translate-x-1/2 rounded-full bg-white/20 sm:top-2.5 sm:w-12" aria-hidden="true" />
                    <div className="relative aspect-[390/844] overflow-hidden rounded-[1.35rem] sm:rounded-[1.75rem]">
                      <Image src={shot.mob} alt="" fill sizes="(min-width: 1024px) 20vw, 50vw" className="object-cover object-top" />
                    </div>
                  </div>
                )}
                <span className="mt-4 flex items-start justify-between gap-3 px-1 sm:mt-5">
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-sm text-cream-muted">
                      {kind === "phone" ? (
                        <span className="rounded-full border border-white/25 px-2 py-px text-[0.7rem] font-medium uppercase tracking-wider text-cream">
                          {badge}
                        </span>
                      ) : null}
                      {demo.label[lang]}
                    </span>
                    <span className="mt-1 block truncate font-display text-lg tracking-tight sm:text-2xl">{demo.name}</span>
                  </span>
                  <ArrowIcon className="mt-1 hidden h-5 w-5 shrink-0 transition-transform duration-200 ease-calm group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0 sm:block" />
                </span>
              </Link>
            </ScrollParallax>
          </li>
        );
      })}
    </Stagger>
  );
}
