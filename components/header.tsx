"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import type { Branch } from "../content/branches";
import { navigation } from "../content/site";
import { BranchSelector } from "./branches";

export function Header({ branches }: { branches: Branch[] }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const order = useRef<HTMLDialogElement>(null);
  const path = usePathname();

  return <header className="header">
    <div className="announcement">South Indian vegetarian dining in Canada</div>
    <div className="container header-row">
      <Link href="/" className="brand" onClick={() => setMobileOpen(false)}>
        <Image src="/media/logo.png" alt="Saravanaa Bhavan" width={54} height={54} />
        <span>Saravanaa Bhavan<small>Canada</small></span>
      </Link>
      <nav id="site-nav" aria-label="Main navigation" className={mobileOpen ? "navigation open" : "navigation"}>
        {navigation.map(link => <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)} aria-current={path === link.href ? "page" : undefined}>{link.label}</Link>)}
      </nav>
      <button className="button" onClick={() => { setMobileOpen(false); order.current?.showModal(); }}>Order Online</button>
      <button className="mobile-toggle" aria-expanded={mobileOpen} aria-controls="site-nav" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? "Close" : "Menu"}</button>
    </div>
    <dialog ref={order} aria-labelledby="order-title">
      <form method="dialog" className="dialog-close"><button aria-label="Close ordering">×</button></form>
      <h2 id="order-title">Order online</h2>
      <BranchSelector branches={branches} mode="order" />
    </dialog>
  </header>;
}
