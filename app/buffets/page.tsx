import Image from "next/image";
import { Split } from "../../components/ui";
import { BranchSelector } from "../../components/branches";
import { branches } from "../../content/branches";
import "./buffet-hero.css";

export const metadata = { title: "Buffets" };

export default function Page() {
  return <>
    <section className="buffet-hero" aria-labelledby="buffet-title">
      <Image src="/media/home/buffet-hero.webp" alt="South Indian vegetarian buffet with idli, poori, rice, and sambar" fill sizes="100vw" preload />
      <div className="container buffet-hero-copy">
        <p className="eyebrow">Weekend Buffet</p>
        <h1 id="buffet-title">Crave Everything,<br />All at Once.</h1>
        <p>Enjoy our South Indian weekend buffet in Scarborough and Delta, British Columbia.</p>
        <a className="button button-outline" href="#buffet-locations">Choose Your Location <span aria-hidden="true">↓</span></a>
      </div>
    </section>
    <section className="buffet-intro" aria-labelledby="buffet-intro-heading">
      <div className="container buffet-intro-layout">
        <div className="buffet-intro-photo">
          <Image src="/media/home/buffet-intro.webp" alt="A spread of dishes from the Saravanaa Bhavan buffet" fill sizes="(max-width:760px) 80vw, 42vw" />
        </div>
        <div className="buffet-intro-panel">
          <p className="eyebrow">The Weekend Buffet</p>
          <h2 id="buffet-intro-heading">A South Indian Feast Worth Sharing</h2>
          <p>Gather around crisp dosas, soft idlis, fragrant rice and comforting curries. Join us every Saturday and Sunday in Scarborough or Delta, BC.</p>
          <p className="buffet-intro-note">Please call your location for current pricing. Holiday, special-event and long-weekend prices may be higher.</p>
          <a className="button" href="#buffet-locations">See Locations &amp; Hours</a>
        </div>
      </div>
    </section>
    <section className="scarborough-buffet" id="scarborough-buffet" aria-labelledby="scarborough-buffet-heading">
      <div className="scarborough-buffet-copy">
        <h2 id="scarborough-buffet-heading">Brunch Buffet (Scarborough)</h2>
        <div className="scarborough-feature scarborough-hours">
          <Image src="/media/home/scarborough-buffet-servings.webp" alt="Steamed idlis, medhu vadas and sambar on a South Indian buffet" width={112} height={112} />
          <div><p className="scarborough-time">10AM - 4PM</p><p>( saturday &amp; sunday)</p></div>
        </div>
        <p className="scarborough-menu-copy">Special Soup | Plain Dosa | Milagai Podi Dosa | Butter Dosa | Ghee Dosa | Mini Uttappam | Idly | Poori | Rava Kichadi | Medhu Vada | Onion Pakora | Unlimited Dosa/Poori/Vada | Ghee Pongal | Potato Masala | Tiffin Sambhar | Mixed Vegetable Sambhar | Coconut Chutney | Special Chutney | Plain Rice | Special Rice / Noodles | Chef Special Biryani | Bisibelabath | Bagalabath (Curd Rice) | Vegetable Kootu | Vegetable Poriyal | Special Poriyal | Tandoori Curry | Special Kulambu | Rasam | Curd | Pachadi | Appalam | Moremilagai | Pickle | Payasam | Rava Kesari</p>
      </div>
      <div className="scarborough-buffet-photo">
        <Image src="/media/home/scarborough-buffet-spread.webp" alt="South Indian brunch buffet with idlis, medhu vadas, poori and sambar" fill sizes="(max-width:760px) 100vw, 52vw" />
      </div>
    </section>

    <section className="buffet-moment" aria-labelledby="buffet-moment-title">
      <div className="container buffet-moment-copy">
        <p className="eyebrow">Weekend Buffet</p>
        <h2 id="buffet-moment-title">Good Food Is Better Shared.</h2>
        <p>Pass the poori, go back for another dosa, and take your time over a South Indian weekend feast.</p>
      </div>
    </section>

    <div id="buffet-locations">
      <Split title="Check your local buffet" image="/media/spread.webp" alt="A table of vegetarian dishes">
        <p>Weekend buffets are listed for Scarborough and Delta, BC. Call ahead for current pricing, holidays and special dates.</p>
        <BranchSelector branches={branches} mode="buffet" />
      </Split>
    </div>
  </>;
}
