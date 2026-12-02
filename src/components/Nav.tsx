import Link from "next/link";
import { Seal } from "@/components/Seal";

const links = [
  { href: "/#about", label: "About me" },
  { href: "/#projects", label: "Projects" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-20 border-b border-ink bg-paper/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3 font-serif text-xl text-ink">
          <Seal size={28} />
          Tina Zeng
        </Link>
        <ul className="flex gap-2 text-sm font-medium text-ink">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="block border border-transparent px-3 py-1.5 transition-colors hover:border-ink hover:bg-pop">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
