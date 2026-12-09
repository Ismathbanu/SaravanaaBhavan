import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { branches } from "../content/branches";
import { enquiryEmail, finder, navigation } from "../content/site";
import { Header } from "../components/header";
import { ScrollReveals } from "../components/scroll-reveals";
import "./globals.css";
import "./leaf-buttons.css";

const cormorant = localFont({ src: "../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2", variable: "--font-heading", display: "swap", weight: "300 700" });
const lato = localFont({ src: [
  { path: "../node_modules/@fontsource/lato/files/lato-latin-400-normal.woff2", weight: "400" },
  { path: "../node_modules/@fontsource/lato/files/lato-latin-700-normal.woff2", weight: "700" },
], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Saravanaa Bhavan Canada", template: "%s | Saravanaa Bhavan Canada" },
  description: "South Indian vegetarian dining in Canada. Explore our menus, weekend buffets, catering and restaurant locations.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-CA" className={cormorant.variable + " " + lato.variable}>
    <body>
      <a href="#main-content" className="skip">Skip to content</a>
      <Header branches={branches} />
      <main id="main-content">{children}<ScrollReveals /></main>
      <footer className="footer"><div className="container footer-content">
        <div><p className="eyebrow">Saravanaa Bhavan Canada</p><h2>The Taste of Home,<br />Wherever You Are.</h2><Link href={finder}>Find a Restaurant</Link></div>
        <nav aria-label="Footer navigation">{navigation.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}</nav>
        <div className="footer-contact"><p className="eyebrow">Our restaurants</p>
          {branches.map(branch => <a key={branch.id} href={"tel:+1" + branch.phone}>{branch.name} · {branch.phone}</a>)}
          <a href={"mailto:" + enquiryEmail}>{enquiryEmail}</a>
        </div>
      </div></footer>
    </body>
  </html>;
}
