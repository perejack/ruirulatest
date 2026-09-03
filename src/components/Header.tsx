import { Link, NavLink } from "react-router-dom";
import { PHONE_DISPLAY, callLink } from "@/lib/contact";

const nav = [
  { to: "/", label: "Homepage" },
  { to: "/products", label: "Products" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const Logo = () => (
  <Link to="/" className="flex items-center gap-2 group shrink-0">
    {/* House silhouette mark */}
    <svg
      viewBox="0 0 64 56"
      className="h-12 w-12 transition-transform group-hover:scale-105"
      aria-hidden="true"
    >
      {/* Back roof (cyan) */}
      <path d="M14 28 L34 6 L54 28 L54 50 L14 50 Z" fill="hsl(var(--secondary))" />
      {/* Front roof (red) */}
      <path d="M4 30 L24 8 L44 30 L44 50 L4 50 Z" fill="hsl(var(--primary))" />
      {/* Door */}
      <rect x="20" y="34" width="8" height="16" fill="hsl(var(--background))" />
    </svg>
    <div className="leading-tight">
      <div className="flex gap-0.5">
        <span className="flex h-5 w-5 items-center justify-center rounded-sm bg-primary text-[10px] font-bold text-primary-foreground">R</span>
        <span className="flex h-5 w-5 items-center justify-center rounded-sm bg-secondary text-[10px] font-bold text-secondary-foreground">M</span>
        <span className="flex h-5 w-5 items-center justify-center rounded-sm bg-primary text-[10px] font-bold text-primary-foreground">F</span>
      </div>
      <div className="mt-1 text-[11px] font-bold tracking-tight text-primary md:text-xs">
        Ruiru Mabati Factory Ltd.
      </div>
    </div>
  </Link>
);

const Header = () => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur-md">
      {/* Top row: logo + nav + phone */}
      <div className="container flex h-20 items-center justify-between gap-4 md:h-24">
        <Logo />

        {/* Desktop nav — large pill buttons like screenshot */}
        <nav className="hidden flex-1 items-center justify-center gap-0 lg:flex">
          <div className="flex items-center rounded-xl border border-border bg-muted/50 p-1 shadow-soft">
            {nav.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === "/"}
                className={({ isActive }) =>
                  `rounded-lg px-5 py-2.5 text-sm font-semibold transition-base ${
                    isActive
                      ? "bg-secondary text-secondary-foreground shadow-soft"
                      : "text-foreground/80 hover:bg-background hover:text-foreground"
                  }`
                }
              >
                {n.label}
              </NavLink>
            ))}
          </div>
        </nav>

        {/* Right: tagline + phone */}
        <div className="hidden flex-col items-end gap-1 md:flex">
          <div className="text-right text-xs font-semibold leading-tight text-foreground md:text-sm">
            <div>Leading Roofing Sheets &</div>
            <div>Construction Materials Supplier in Kenya</div>
          </div>
          <a
            href={callLink}
            className="text-base font-bold text-primary transition-colors hover:text-primary-glow md:text-lg"
          >
            {PHONE_DISPLAY}
          </a>
        </div>

        {/* Mobile phone */}
        <a
          href={callLink}
          className="rounded-full bg-primary px-3 py-1.5 text-xs font-bold text-primary-foreground shadow-soft md:hidden"
        >
          Call
        </a>
      </div>

      {/* Mobile / tablet nav row */}
      <nav className="flex items-center gap-1 overflow-x-auto border-t border-border bg-muted/30 px-3 py-2 lg:hidden">
        {nav.map((n) => (
          <NavLink
            key={n.to}
            to={n.to}
            end={n.to === "/"}
            className={({ isActive }) =>
              `whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-base ${
                isActive
                  ? "bg-secondary text-secondary-foreground shadow-soft"
                  : "text-foreground/80 hover:bg-background"
              }`
            }
          >
            {n.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
};

export default Header;
