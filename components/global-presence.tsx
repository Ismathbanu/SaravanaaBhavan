import Image from "next/image";
import Link from "next/link";
import { finder } from "../content/site";

export function GlobalPresence({ about = false }: { about?: boolean }) {
  return (
    <section className="home-world home-section" id={about ? "global-presence" : undefined} aria-labelledby="home-world-title">
      <div className="container">
        <p className="eyebrow home-world-kicker">Our Global Presence</p>
        <h2 id="home-world-title">From India to the World</h2>
        <p className="home-world-intro">Since opening our first restaurant in 1981, Saravanaa Bhavan has brought South Indian vegetarian cooking to tables around the world. Every restaurant carries forward the flavours and warm hospitality that make guests feel at home.</p>
        <figure className="home-world-art">
          <Image src="/media/home/india-world.webp" alt="Illustrated world map filled with South Indian vegetarian dishes" width={1983} height={793} sizes="(max-width:760px) 94vw, 70vw" />
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M19 22 Q45 -12 65 51" />
          </svg>
          <Link href={finder} className="home-world-pin home-world-canada">Canada</Link>
          <a href="https://saravanabhavan.com/find-us" className="home-world-pin home-world-india">India</a>
        </figure>
        <dl className="home-world-stats">
          <div><dt>First restaurant opened</dt><dd>1981</dd></div>
          <div><dt>Countries reached</dt><dd>24</dd></div>
          <div><dt>Branches worldwide</dt><dd>100+</dd></div>
        </dl>
        {about ? <a className="home-world-directory" href="https://saravanabhavan.com/find-us">Explore Our Global Locations</a> : <Link className="home-world-directory" href="/about#global-presence">Explore Our Global Locations</Link>}
      </div>
    </section>
  );
}
