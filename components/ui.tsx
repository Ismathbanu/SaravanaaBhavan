import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export function Action({ href, children, subtle = false }: { href: string; children: ReactNode; subtle?: boolean }) {
  return <Link className={subtle ? "button button-outline" : "button"} href={href}>{children}</Link>;
}

export function Banner({ title, intro, label }: { title: string; intro: string; label: string }) {
  return <section className="banner"><div className="container">
    <p className="eyebrow">{label}</p><h1>{title}</h1><p className="lede">{intro}</p>
  </div></section>;
}

export function Split({ title, label, image, alt, reverse = false, children }: {
  title: string; label?: string; image?: string; alt?: string; reverse?: boolean; children: ReactNode;
}) {
  return <section className={reverse ? "container section split reverse" : "container section split"}>
    {image && <div className="split-media"><Image src={image} alt={alt ?? ""} fill sizes="(max-width: 760px) 100vw, 50vw" /></div>}
    <div className="split-copy">{label && <p className="eyebrow">{label}</p>}<h2>{title}</h2>{children}</div>
  </section>;
}
