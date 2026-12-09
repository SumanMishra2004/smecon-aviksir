"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { SiteSettingsData } from "@/lib/sanity";
import Image from "next/image";

// When we're on a sub-page (not "/"), anchor links like "#about" become
// full-page links "/#about" so the browser navigates to the home section.
function useNavHref(href: string) {
  const pathname = usePathname();
  if (href.startsWith("#")) {
    return pathname === "/" ? href : `/${href}`;
  }
  return href;
}

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "#about" },
  { label: "Tracks", href: "#tracks" },
  { label: "Speakers", href: "#speakers" },
  { label: "Programme", href: "/schedule" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "#contact" },
];

function NavLink({ label, href, onClick }: { label: string; href: string; onClick?: () => void }) {
  const resolvedHref = useNavHref(href);
  const pathname = usePathname();

  // Active state: exact match for page routes; never active for anchor-only links
  const isActive =
    href.startsWith("/") && !href.startsWith("/#")
      ? pathname === href
      : false;

  return (
    <Link
      href={resolvedHref}
      onClick={onClick}
      className={
        isActive
          ? "text-[#914630] border-b-2 border-[#914630] pb-0.5 text-sm font-medium"
          : "text-[#54433e] hover:text-[#914630] transition-colors text-sm font-medium"
      }
    >
      {label}
    </Link>
  );
}

export default function Navbar({ data }: { data?: SiteSettingsData | null }) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 inset-x-0 z-50 h-[76px] bg-[#FBF7EF] border-b border-[#E6D9C9]">
      <div className="w-full px-4 sm:px-6 lg:px-10 flex items-center justify-between h-full">
        {/* LEFT: Logo */}
        <Link href="/" className="flex items-center">
          <span className="rounded bg-[#fceded] text-white p-2 flex items-center justify-center">
            <Image src="/smeconlogo.png" alt="SMECON" height={100} width={100} className="w-12 h-12" />
          </span>
        </Link>

        {/* CENTER: Nav links */}
        <div className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.href} label={link.label} href={link.href} />
          ))}
        </div>

        {/* RIGHT: CTA + mobile toggle */}
        <div className="flex items-center gap-2">
          <Link
            href="/#contact"
            className="hidden md:inline-flex bg-[#914630] text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-[#7a3927] transition-colors"
          >
            Explore SMECon
          </Link>
          <div className="hidden sm:flex h-9 w-9 rounded-full bg-[#914630] text-white items-center justify-center text-xs font-bold ml-2">
            SM
          </div>
          <button
            className="md:hidden p-2 text-[#54433e]"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden fixed inset-x-0 top-[76px] bg-[#FBF7EF] border-b border-[#E6D9C9] z-40 px-4 pb-4 shadow-md">
          {NAV_LINKS.map((link) => (
            <div key={link.href} className="block py-3 border-b last:border-0" style={{ borderColor: "var(--color-outline-variant)" }}>
              <NavLink
                label={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
              />
            </div>
          ))}
        </div>
      )}
    </nav>
  );
}
