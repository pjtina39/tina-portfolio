import Link from "next/link";
import { Seal } from "@/components/Seal";

const links = [
  { href: "/#about", label: "About me" },
  { href: "/#projects", label: "Projects" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-20 border-b border-rule/70 bg-paper/85 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <Link href="/" className="flex items-center gap-3 font-serif text-xl text-ink">
          <Seal size={28} />
          Tina Zeng
        </Link>
        <ul className="flex gap-6 text-sm text-ink-soft">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-celadon-deep">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
