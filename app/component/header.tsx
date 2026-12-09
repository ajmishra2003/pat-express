
import Link from "next/link";
import { ArrowUpRight, Menu, Truck } from "lucide-react";

export default function Header() {
  return (
    <>
      {/* TOP BAR */}
      <div className="hidden bg-black text-white md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 text-xs">
          <p className="text-white/65">
            Your trusted 3PL logistics partner in Australia.
          </p>

          <Link
            href="/contact"
            className="font-bold text-[#FFD600]"
          >
            Get in touch <ArrowUpRight size={14} className="inline" />
          </Link>
        </div>
      </div>

      {/* MAIN HEADER */}
      <header className="relative z-50 bg-primary position-sticky">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-6">
          <Link href="/" className="flex items-center gap-3">
            <img src="images/headerlogo.webp" alt="PAT Express Logo" className="h-15 w-auto" />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            <Link href="/">Home</Link>
            <Link href="/about">About Us</Link>
            <Link href="/services">Services</Link>
            <Link href="/freight-forwarding">Freight Forwarding</Link>
            <Link href="/career">Careers</Link>
          </nav>

          <Link
            href="/contact"
            className="hidden items-center gap-2 bg-[#FFD600] px-6 py-3 text-sm font-bold lg:flex"
          >
            Request a Quote
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </header>
    </>
  );
}
