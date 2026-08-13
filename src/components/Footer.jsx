import Link from "next/link";
import { Mail, Phone, ArrowUpRight } from "lucide-react";
import { inter, plusJakartaSans } from "../lib/fonts";
import FlowithFooter from "./FlowithFooter";

const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/about-us" },
      { label: "Integrations", href: "/services-list" },
      { label: "All Services", href: "/services-list" },
      { label: "Pricing", href: "/contact-form" },
    ],
  },
  {
    title: "Hot Products",
    links: [
      { label: "AI Voice Calling Agent", href: "/services-list#hot-products" },
      { label: "Website Development", href: "/services-list#hot-products" },
      { label: "Social Media Automation", href: "/services-list#hot-products" },
      { label: "View all products", href: "/services-list#hot-products", highlight: true },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about-us" },
      { label: "Our Team", href: "/about-us#team" },
      { label: "Contact", href: "/contact-form" },
      { label: "Get Started", href: "/contact-form" },
    ],
  },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Cookie Policy", href: "#" },
];

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/aaicy",
    icon: (
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@AiandCodewithYar",
    icon: (
      <path
        fillRule="evenodd"
        d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C21.998 8.746 22 12 22 12s0 3.255-.418 4.814a2.504 2.504 0 0 1-1.768 1.768c-1.56.419-7.814.419-7.814.419s-6.255 0-7.814-.419a2.505 2.505 0 0 1-1.768-1.768C2 15.255 2 12 2 12s0-3.255.417-4.814a2.507 2.507 0 0 1 1.769-1.768C5.744 5 11.998 5 11.998 5s6.255 0 7.814.418ZM15.194 12 10 15V9l5.194 3Z"
        clipRule="evenodd"
      />
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/aiandcodewithyar/",
    icon: (
      <path
        fillRule="evenodd"
        d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 0 1 1.772 1.153 4.902 4.902 0 0 1 1.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 0 1-1.153 1.772 4.902 4.902 0 0 1-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 0 1-1.772-1.153 4.902 4.902 0 0 1-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 0 1 1.153-1.772A4.902 4.902 0 0 1 5.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 0 0-.748-1.15 3.098 3.098 0 0 0-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 1 1 0 10.27 5.135 5.135 0 0 1 0-10.27zm0 1.802a3.333 3.333 0 1 0 0 6.666 3.333 3.333 0 0 0 0-6.666zm5.338-3.205a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z"
        clipRule="evenodd"
      />
    ),
  },
];

function FooterColumn({ title, links }) {
  return (
    <div className="min-w-[140px]">
      <h3
        className={`${plusJakartaSans.className} mb-4 text-[12px] font-semibold uppercase tracking-[0.1em] text-neutral-900 dark:text-neutral-100`}
      >
        {title}
      </h3>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className={`${inter.className} group inline-flex items-center gap-1 text-[14px] leading-snug text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white`}
            >
              {link.label}
              {link.highlight && (
                <ArrowUpRight className="size-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
              )}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-200 bg-neutral-50 text-neutral-900 transition-colors duration-300 dark:border-neutral-800 dark:bg-neutral-950 dark:text-white">
      <FlowithFooter />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-5 lg:gap-10">
          <div className="sm:col-span-2 lg:col-span-2">
            <Link
              href="/"
              className={`${plusJakartaSans.className} inline-flex items-baseline text-[28px] font-bold tracking-[-0.04em] text-neutral-900 dark:text-white`}
            >
              AAICY
              <span className="text-brand-orange">.</span>
            </Link>
            <p
              className={`${inter.className} mt-4 max-w-sm text-[14px] leading-relaxed text-neutral-500 dark:text-neutral-400`}
            >
              AI voice agents, web development, and social automation — built
              for teams that ship fast and scale with confidence.
            </p>
            <div className={`${inter.className} mt-6 space-y-3`}>
              <a
                href="mailto:ahmedyarr1212@gmail.com"
                className="flex items-center gap-3 text-[14px] text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
              >
                <Mail className="size-4 shrink-0" />
                ahmedyarr1212@gmail.com
              </a>
              <a
                href="tel:+923715335433"
                className="flex items-center gap-3 text-[14px] text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
              >
                <Phone className="size-4 shrink-0" />
                +92 371 533 5433
              </a>
            </div>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <FooterColumn
              key={column.title}
              title={column.title}
              links={column.links}
            />
          ))}
        </div>
      </div>

      <div className="border-t border-neutral-200 dark:border-neutral-800">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-6 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <p
              className={`${inter.className} text-[13px] text-neutral-500 dark:text-neutral-400`}
            >
              &copy; {currentYear} AAICY. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {LEGAL_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`${inter.className} text-[13px] text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="text-neutral-400 transition-colors hover:text-neutral-900 dark:hover:text-white"
              >
                <svg
                  className="size-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  {social.icon}
                </svg>
              </a>
            ))}
            <Link
              href="/contact-form"
              className={`${plusJakartaSans.className} ml-2 inline-flex items-center justify-center rounded-full bg-neutral-900 px-5 py-2 text-[13px] font-semibold tracking-[-0.01em] text-white transition-colors hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200`}
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
