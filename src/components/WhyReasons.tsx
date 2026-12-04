import { Reveal } from "@/components/motion";
import { card } from "@/lib/ui";

/** De fire grunnene til å ha en nettside (why.items). Brukes på forsiden og på Hvorfor-siden. */
export function WhyReasons({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {items.map((item, i) => (
        <li key={item.title}>
          <Reveal delay={(i % 2) * 90} className="h-full">
            <div className={`${card} h-full p-8 sm:p-10`}>
              <h3 className="font-display text-2xl leading-snug sm:text-4xl">{item.title}</h3>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-muted">{item.text}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
