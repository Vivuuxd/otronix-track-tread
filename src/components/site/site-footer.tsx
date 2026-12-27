import { Link } from "@tanstack/react-router";

import { Logo } from "@/components/site/logo";
import { categories } from "@/data/catalog";
import { contact } from "@/lib/site-data";

const links = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Products", to: "/products" },
  { label: "Contact", to: "/contact" },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-3 text-sm text-muted-foreground">
            Rubber track pads, vibration mounts and solid tyres for heavy machinery.
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Manufactured by <span className="text-foreground">Movil Rubtech India LLP</span>
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm md:flex-col">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="rounded-sm text-muted-foreground outline-hidden transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <nav aria-label="Product categories" className="text-sm">
          <p className="font-medium text-foreground">Products</p>
          <ul className="mt-2 space-y-1.5">
            {categories.map((category) => (
              <li key={category.id}>
                <Link
                  to="/products"
                  search={{ category: category.id }}
                  hash="catalogue"
                  className="rounded-sm text-muted-foreground outline-hidden transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <address className="text-sm not-italic text-muted-foreground">
          {contact.usa.addressLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
          <a
            href={`mailto:${contact.usa.email}`}
            className="mt-1 inline-block rounded-sm text-foreground outline-hidden hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
          >
            {contact.usa.email}
          </a>
        </address>
      </div>
      <div className="border-t border-border px-5 py-5 text-center text-xs text-muted-foreground">
        © Otronix International LLC
      </div>
    </footer>
  );
}
