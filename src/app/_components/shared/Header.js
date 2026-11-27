import Link from "next/link";
import { Menu } from "lucide-react";
import ThemeToggle from "@/app/_components/theme/Theme";

const navigation = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  return (
    <header className="relative z-20 w-full px-6 pt-6 md:px-12 xl:px-[6.2vw]">
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="font-display text-[1.75rem] leading-none tracking-[0.01em] text-[#F8F1E8]"
        >
          ALEX HUNTER<span className="ml-1 text-[#F15C24]">.</span>
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-[0.8rem] font-medium uppercase tracking-[0.2em] text-[#F8F1E8] transition-colors hover:text-[#F15C24]"
            >
              {item.label}
            </Link>
          ))}
          <span aria-hidden className="h-7 w-px bg-[#F8F1E8]/20" />
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-4 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label="Open navigation menu"
            className="flex h-10 w-10 items-center justify-center text-[#F8F1E8]"
          >
            <Menu size={23} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </header>
  );
}
