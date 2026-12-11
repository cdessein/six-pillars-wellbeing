import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";

import logoImg from "@/assets/praktijk-sanitas-logo.jpg";
import { Button } from "@/components/ui/button";
import { PRACTICE_INFO, SITE_NAME } from "@/data/lifestyle-content";

// Hoofdmenu bovenaan: inhoudelijke pagina's. De pagina Contact is hier bereikbaar
// via de actieknop "Plan kennismaking" en staat apart in de footer.
const HEADER_NAV_LINKS = [
  { to: "/pijlers" as const, label: "De zes pijlers" },
  { to: "/aanpak" as const, label: "Aanpak" },
  { to: "/tarieven" as const, label: "Tarieven" },
  { to: "/vragen" as const, label: "Vragen" },
  { to: "/wie-ben-ik" as const, label: "Wie ben ik?" },
];

// Voettekst: volledig overzicht van de site, inclusief het contactadres.
const FOOTER_NAV_LINKS = [...HEADER_NAV_LINKS, { to: "/contact" as const, label: "Contact" }];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/92 backdrop-blur-md">
      <div className="container-editorial flex h-16 items-center justify-between gap-4 md:h-20">
        <Link to="/" className="flex items-center gap-3" onClick={() => setMenuOpen(false)}>
          <img
            src={logoImg}
            alt=""
            className="h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-primary/20 md:h-12 md:w-12"
          />
          <span className="font-display text-xl font-medium tracking-tight text-foreground">
            {SITE_NAME}
          </span>
        </Link>

        <nav aria-label="Hoofdnavigatie" className="hidden items-center gap-8 lg:flex">
          {HEADER_NAV_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground [&.active]:text-foreground"
            >
              {item.label}
            </Link>
          ))}
          <Button asChild size="default">
            <Link to="/contact">Plan kennismaking</Link>
          </Button>
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-foreground hover:bg-secondary lg:hidden"
          aria-label={menuOpen ? "Sluit menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen ? (
        <nav
          aria-label="Mobiele navigatie"
          className="border-t border-border bg-background px-5 py-5 lg:hidden"
        >
          <div className="flex flex-col gap-4">
            {HEADER_NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-base font-medium text-foreground"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Button asChild className="mt-2 w-full">
              <Link to="/contact" onClick={() => setMenuOpen(false)}>
                Plan kennismaking
              </Link>
            </Button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background py-14">
      <div className="container-editorial grid gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <img
              src={logoImg}
              alt=""
              className="h-12 w-12 shrink-0 rounded-full object-cover ring-1 ring-primary/20"
            />
            <p className="font-display text-lg font-medium text-foreground">{SITE_NAME}</p>
          </div>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Wetenschappelijk onderbouwde integratieve geneeskunde gericht op duurzaam herstel,
            energie en preventie.
          </p>
        </div>

        <div>
          <p className="text-sm font-medium text-foreground">Navigatie</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link to="/" className="hover:text-foreground">
                Startpagina
              </Link>
            </li>
            {FOOTER_NAV_LINKS.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="hover:text-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-medium text-foreground">Praktijkgegevens</p>
          <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
            <li>{PRACTICE_INFO.doctor}</li>
            <li>{PRACTICE_INFO.address}</li>
            {PRACTICE_INFO.phone ? <li>{PRACTICE_INFO.phone}</li> : null}
            <li>{PRACTICE_INFO.email}</li>
            <li>{PRACTICE_INFO.hours}</li>
          </ul>
        </div>
      </div>

      <div className="container-editorial mt-12 border-t border-border pt-6 text-xs text-muted-foreground">
        © {new Date().getFullYear()} {SITE_NAME}. Alle rechten voorbehouden.
      </div>
    </footer>
  );
}
