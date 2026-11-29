import { CommandPalette } from "@/components/site/command-palette";
import { ContactDialog } from "@/components/site/contact-dialog";
import { email, links, projects, projectTitle } from "@/components/site/content";
import { GitHubStat } from "@/components/site/github-stat";
import { dictionaries, homePath, type Locale } from "@/components/site/i18n";
import { MontrealClock } from "@/components/site/montreal-clock";
import { NowBuilding } from "@/components/site/now-building";
import { StickyScrollCards } from "@/components/ui/sticky-scroll-cards-section";
import "@/components/site/site.css";

export function Home({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const other: Locale = locale === "en" ? "fr" : "en";

  return (
    <div className="dl">
      <div className="dl-wrap">
        <header className="dl-nav">
          <a href={homePath[locale]} className="dl-logo">
            <span className="dl-mark" aria-hidden="true">[d]</span>ditolab
          </a>
          <div className="dl-nav-right">
            <CommandPalette locale={locale} />
            <a
              href={homePath[other]}
              hrefLang={other}
              lang={other}
              className="dl-btn dl-lang"
              aria-label={t.nav.switchLabel}
            >
              {t.nav.switchShort}
            </a>
            <ContactDialog
              locale={locale}
              trigger={t.bookCall.trigger}
              triggerClassName="dl-btn dl-btn-primary"
              title={t.bookCall.title}
              description={t.bookCall.description}
            />
          </div>
        </header>

        <main>
          <section className="dl-bento" aria-label={t.overview}>
            <div className="dl-tile dl-intro">
              <p className="dl-label">{t.intro.label}</p>
              <div>
                <h1>{t.intro.title}</h1>
                <p className="dl-lede">{t.intro.lede}</p>
                <div className="dl-actions">
                  <a href="#work" className="dl-btn dl-btn-primary">{t.intro.seeWork}</a>
                  <a href={`mailto:${email}`} className="dl-btn">{email}</a>
                </div>
              </div>
            </div>

            <div className="dl-tile dl-stat">
              <GitHubStat locale={locale} />
            </div>

            <div className="dl-tile dl-clock">
              <p className="dl-label">{t.clock.city}</p>
              <div>
                <MontrealClock locale={locale} />
                <p className="dl-live">{t.clock.open}</p>
              </div>
            </div>

            <div className="dl-tile dl-now">
              <NowBuilding locale={locale} />
            </div>
          </section>

          <section id="work" aria-labelledby="work-h">
            <h2 id="work-h" className="dl-h2">{t.work.title}</h2>
            <StickyScrollCards
              items={projects.map((p) => ({
                id: p.id,
                title: projectTitle(p, locale),
                description: p.blurb[locale],
                image: p.image,
                href: p.url,
                eyebrow:
                  (p.client ? `${t.work.client} · ${p.client}` : t.work.product) +
                  (p.private ? ` · ${t.work.private}` : ""),
              }))}
            />
          </section>

          <section id="contact" className="dl-contact" aria-labelledby="contact-h">
            <div className="dl-tile dl-contact-main">
              <p className="dl-label">{t.contact.label}</p>
              <h2 id="contact-h">{t.contact.title}</h2>
              <div className="dl-actions">
                <ContactDialog
                  locale={locale}
                  trigger={t.sendMessage.trigger}
                  triggerClassName="dl-btn dl-btn-primary"
                  title={t.sendMessage.title}
                  description={t.sendMessage.description}
                />
              </div>
            </div>
            <ul className="dl-tile dl-links">
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href}>
                    <span>{l.label === "Email" ? t.links.email : l.label}</span>
                    <span>{l.value}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </main>

        <footer className="dl-foot">
          <span>© {new Date().getFullYear()} ditolab</span>
        </footer>
      </div>
    </div>
  );
}
