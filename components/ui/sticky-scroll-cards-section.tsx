import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type StickyCardItem = {
  id: string;
  title: string;
  description: string;
  image: string;
  /** Small mono label above the title, e.g. "Client · Bipp Finance". */
  eyebrow?: string;
  /** When set, the whole card links out in a new tab. */
  href?: string;
};

/**
 * Cards that pin to the top of the viewport and stack as you scroll.
 * Each card sticks a few pixels lower than the one before it, so the
 * edges of earlier cards stay visible like a deck. Pure CSS (position:
 * sticky), so it renders on the server and needs no scroll listeners.
 *
 * Colors come from the --ui-* variables of the surrounding theme.
 */
export function StickyScrollCards({
  items,
  className,
}: {
  items: StickyCardItem[];
  className?: string;
}) {
  return (
    <ol
      className={cn(
        "list-none [--sticky-top:72px] [--sticky-step:6px] md:[--sticky-top:96px] md:[--sticky-step:10px]",
        className,
      )}
    >
      {items.map((item, index) => {
        const content = (
          <>
            <div className="flex flex-col justify-center gap-2 p-5 md:gap-3 md:p-10">
              {item.eyebrow && (
                <p className="font-[family-name:var(--ui-font-mono)] text-[11px] uppercase tracking-[0.08em] text-[var(--ui-muted-foreground)]">
                  {item.eyebrow}
                </p>
              )}
              <h3 className="flex items-center gap-2 text-xl font-semibold tracking-[-0.02em] md:text-3xl">
                {item.title}
                {item.href && (
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-5 shrink-0 text-[var(--ui-muted-foreground)] transition-[translate,color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)] md:size-6"
                  />
                )}
              </h3>
              <p className="max-w-[46ch] text-sm leading-relaxed text-[var(--ui-muted-foreground)] md:text-base">
                {item.description}
              </p>
            </div>
            <div className="relative order-first aspect-[16/10] overflow-hidden border-b border-[var(--ui-border)] bg-[#0e1012] md:order-none md:border-b-0 md:border-l">
              <Image
                src={item.image}
                alt=""
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover object-top transition-[scale] duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </>
        );

        const cardClass =
          "group grid overflow-hidden rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-background)] shadow-[0_-12px_32px_-12px_rgb(0_0_0/0.6)] md:grid-cols-2";

        return (
          <li
            key={item.id}
            className="sticky mb-6 last:mb-0 md:mb-10"
            style={{ top: `calc(var(--sticky-top) + ${index} * var(--sticky-step))` }}
          >
            {item.href ? (
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className={cn(
                  cardClass,
                  "transition-colors hover:border-[var(--ui-input)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]",
                )}
              >
                {content}
              </a>
            ) : (
              <div className={cardClass}>{content}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
