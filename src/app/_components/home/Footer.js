import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Suspense } from "react";

const navigation = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

function Copyright() {
  return (
    <span>© {new Date().getFullYear()} Alex Hunter. All rights reserved.</span>
  );
}

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-[#F8F1E8]/10 bg-[#160F0A]/40 px-6 py-6 sm:px-10 lg:px-[7%]">
      <div className="mx-auto flex max-w-[1440px] items-center justify-end gap-8">
        <p className="flex items-center gap-1.5 text-[0.65rem] tracking-wide text-[#F8F1E8]/35">
          Designed & built with intention
        </p>

        <a
          href="#top"
          className="group flex items-center gap-3 text-xs text-[#F8F1E8]/60 transition-colors duration-300 hover:text-[#F8F1E8]"
        >
          Back to top
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F8F1E8]/15 transition-all duration-300 group-hover:border-[#C58A60] group-hover:bg-[#C58A60] group-hover:text-[#160F0A]">
            <ArrowUp
              size={15}
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </span>
        </a>
      </div>
    </footer>
  );
}
