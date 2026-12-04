import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Suspense } from "react";

const navigation = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

function Copyright() {
  return (
    <span>© {new Date().getFullYear()} Opia prosper. All rights reserved.</span>
  );
}

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-[#F8F1E8]/10 bg-[#160F0A]/40 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-6">
      <div className="mx-auto flex w-full max-w-[1920px] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-6 sm:px-8 md:justify-end md:px-12 xl:px-[6.2vw]">
        <p className="text-[0.65rem] tracking-wide text-[#F8F1E8]/45 md:text-[#F8F1E8]/35">
          Designed & built with intention
        </p>

        <a
          href="#top"
          className="group -my-1.5 ml-auto flex items-center gap-3 py-1.5 text-xs text-[#F8F1E8]/60 transition-colors duration-300 hover:text-[#F8F1E8] md:ml-0"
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
