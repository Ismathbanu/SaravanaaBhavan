import Image from "next/image";
import { BuffetWheel } from "../../components/buffet-wheel";
import { branches } from "../../content/branches";
import "./buffet-hero.css";
import "./buffet-editorial.css";

export const metadata = { title: "Buffets" };
const media = "/media/home/";
const menus = [
  {
    id: "scarborough", title: "Brunch Buffet", location: "Scarborough",
    feature: "Unlimited dosa, poori and vada",
    groups: [
      ["Soup, Dosas & Tiffin", "Special Soup, Plain Dosa, Milagai Podi Dosa, Butter Dosa, Ghee Dosa, Mini Uttappam, Idly, Poori, Rava Kichadi, Medhu Vada, Onion Pakora, Ghee Pongal"],
      ["Rice, Curries & Vegetables", "Plain Rice, Special Rice / Noodles, Chef Special Biryani, Bisibelabath, Bagalabath (Curd Rice), Potato Masala, Vegetable Kootu, Vegetable Poriyal, Special Poriyal, Tandoori Curry, Special Kulambu"],
      ["Sambhar, Sides & Sweets", "Tiffin Sambhar, Mixed Vegetable Sambhar, Coconut Chutney, Special Chutney, Rasam, Curd, Pachadi, Appalam, Moremilagai, Pickle, Payasam, Rava Kesari"],
    ],
  },
  {
    id: "delta", title: "Buffet", location: "Delta, British Columbia",
    feature: "Dosa and poori are served hot and fresh at your table.",
    groups: [
      ["Dosas & Tiffin", "Plain Dosa, Poori, Idly, Potato Masala, Medhu Vada, Ghee Pongal, Rava Kichadi"],
      ["Rice, Curries & Vegetables", "Chef Special Biryani, North Indian Curry, Bisibelabath, Bagalabath (Curd Rice), Vegetable Kootu, Special Kulambu, Plain Rice, Vegetable Poriyal, Special Poriyal"],
      ["Sambhar, Chutneys & Sides", "Tiffin Sambhar, Coconut Chutney, Special Chutney, Mixed Vegetable Sambhar, Rasam, Appalam, Curd, Pickle, Moremilagai, Pachadi"],
    ],
  },
];

function BuffetLocation({ menu }: { menu: typeof menus[number] }) {
  const branch = branches.find(item => item.id === menu.id);
  if (!branch?.buffet) return null;
  return <section className={`buffet-location buffet-location-${menu.id}`} id={`${menu.id}-buffet`} aria-labelledby={`${menu.id}-buffet-heading`}>
    <div className="container buffet-location-layout">
      <div className="buffet-location-copy">
        <p className="buffet-location-label">{menu.location}</p>
        <h2 id={`${menu.id}-buffet-heading`}>{menu.title}</h2>
        <p className="buffet-location-hours">{branch.buffet.hours}</p>
        <p className="buffet-location-feature">{menu.feature}</p>
        <div className="buffet-accordion">
          {menu.groups.map(([title, dishes], index) => <details key={title} open={index === 0}>
            <summary>{title}</summary><p>{dishes}</p>
          </details>)}
        </div>
        <a className="buffet-price-link" href={`tel:+1${branch.phone}`}>Call for current pricing</a>
      </div>
      <Image className="buffet-location-dish" src={media + `buffet-vessel-${menu.id}.webp`} alt="" width={720} height={720} sizes="(max-width:760px) 90vw, 45vw" />
    </div>
  </section>;
}

export default function Page() {
  return <>
    <section className="buffet-hero page-hero" aria-labelledby="buffet-title">
      <Image src="/media/home/buffet-hero.webp" alt="South Indian vegetarian buffet with idli, poori, rice, and sambar" fill sizes="100vw" preload />
      <div className="container buffet-hero-copy">
        <p className="eyebrow">Weekend Buffet</p>
        <h1 id="buffet-title">Crave Everything,<br />All at Once.</h1>
        <p>Enjoy our South Indian weekend buffet in Scarborough and Delta, British Columbia.</p>
      </div>
    </section>
    <section className="buffet-welcome" aria-labelledby="buffet-welcome-title">
      <div className="buffet-counter buffet-counter-left"><Image src={media + "buffet-edge-left.webp"} alt="" fill sizes="30vw" /></div>
      <div className="buffet-counter buffet-counter-right"><Image src={media + "buffet-edge-right.webp"} alt="" fill sizes="30vw" /></div>
      <div className="container buffet-welcome-copy">
        <p className="eyebrow">The Weekend Buffet</p>
        <h2 id="buffet-welcome-title">A South Indian Feast<br />Worth Sharing</h2>
        <p>Gather around crisp dosas, soft idlis, fragrant rice<br className="buffet-desktop-break" /> and comforting curries. Join us every Saturday<br className="buffet-desktop-break" /> and Sunday in Scarborough or Delta, BC.</p>
        <p>Please call your location for current pricing.<br />Holiday, special-event and long-weekend prices may be higher.</p>
      </div>
    </section>
    <BuffetLocation menu={menus[0]} />
    <BuffetWheel />
    <BuffetLocation menu={menus[1]} />
    <div className="buffet-photo-strip" aria-label="The buffet experience">
      <div className="buffet-photo-track">
        {[false, true].map(copy => <div className="buffet-photo-row" key={String(copy)} aria-hidden={copy || undefined}>
          {[
            ["scarborough-buffet.webp", "A row of buffet dishes"],
            ["about-dine.webp", "A server bringing a meal to the table"],
            ["scarborough-buffet-servings.webp", "Idlis and vadas ready to serve"],
            ["serving.webp", "Sambar being served"],
            ["family.webp", "Family sharing a meal"],
          ].map(([file, alt]) => <Image key={file} src={media + file} alt={copy ? "" : alt} width={400} height={450} sizes="(max-width:760px) 42vw, 20vw" />)}
        </div>)}
      </div>
    </div>
  </>;
}
