import { PromisePlate } from "../../components/promise-plate";
import { HomeMotion } from "../../components/home-interactions";
import Image from "next/image";
import Link from "next/link";
import { GlobalPresence } from "../../components/global-presence";
import { Action } from "../../components/ui";
import { finder } from "../../content/site";
import "../home-global.css";
import "./about.css";
import "./promise.css";

export const metadata = { title: "About Us" };

const objectives = [
  { title: "Quality in Every Kitchen", copy: "Serve flavourful vegetarian food and uphold high hygiene standards." },
  { title: "Improve How We Work", copy: "Review quality, reduce waste and develop our teams." },
  { title: "Grow with Our Guests", copy: "Build lasting relationships and bring our food to more communities." },
];

const services = [
  { title: "Eat With Us", image: "about-dine", copy: "Dine-In", href: finder },
  { title: "Enjoy at Home", image: "about-takeaway", copy: "Takeaway · Home Delivery", href: "/menu" },
  { title: "Plan an Event", image: "about-event", copy: "Outdoor Catering · Party Orders", href: "/catering" },
];

export default function Page() {
  return <div className="about-page"><HomeMotion />
    <section className="about-hero">
      <Image src="/media/home/about-heritage-hero.webp" alt="Sambar being served from a brass ladle onto a South Indian banana-leaf meal" fill sizes="100vw" preload />
      <div className="container about-hero-copy">
        <nav className="about-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">About Us</span></nav>
        <p className="eyebrow">Our Story</p>
        <h1><span>Celebrating the Soul of</span><span>South Indian Cuisine.</span></h1>
        <p>Rooted in tradition, inspired by culture and brought to life through authentic flavours. Discover the story behind our passion for South Indian food.</p>
      </div>
    </section>

    <section className="about-roots" aria-labelledby="story-heading">
      <Image src="/media/home/about-roots.webp" alt="" fill sizes="100vw" />
      <div className="about-roots-copy" data-reveal>
        <p className="eyebrow">Who We Are</p>
        <h2 id="story-heading">More Than Food.<br />A Celebration of Our Roots.</h2>
        <div className="about-roots-rule" aria-hidden="true">◆</div>
        <p>The crackle of mustard seeds in hot oil. The aroma of curry leaves as they hit the pan. A banana leaf laid out for a shared meal. For many of us, these are the sounds, scents and gestures of home.</p>
        <p>At Saravanaa Bhavan Canada, we bring that feeling to the table through South Indian vegetarian cooking. From a crisp dosa at breakfast to a generous traditional meal, each dish carries the flavours and customs we grew up sharing.</p>
        <p>Whether these flavours are familiar or you’re discovering them for the first time, there’s a place for you at our table.</p>
        <Link href="/menu" className="about-roots-link">Explore Our Menu <span aria-hidden="true">→</span></Link>
      </div>
    </section>
    <GlobalPresence about />
    <section className="about-promise" aria-labelledby="promise-heading">
      <div className="container">
        <h2 id="promise-heading">The Promise on the Plate</h2>
        <div className="promise-grid">
          <article><p className="eyebrow">Our Mission</p><h3>Passion to Serve Better</h3><p>Serve authentic Indian vegetarian food with consistent quality and make every guest feel at home.</p></article>
          <PromisePlate />
          <article><p className="eyebrow">Our Vision</p><h3>Raising the Bar of Excellence</h3><p>Set a higher standard for vegetarian dining through quality food, warm hospitality and fair prices.</p></article>
        </div>
        <h3 className="promise-objective-title">Our Objectives</h3>
        <div className="promise-objectives">
          {objectives.map(item => <article key={item.title}><h4>{item.title}</h4><p>{item.copy}</p></article>)}
        </div>
      </div>
    </section>

    <section className="about-services about-services-editorial" aria-labelledby="services-heading"><div className="container">
      <div className="about-section-intro"><p className="eyebrow">Our Services</p><h2 id="services-heading">Your Food, Your Way</h2><p>At our table, at home, or at your next celebration.</p></div>
      <div className="about-card-grid">
        {services.map(service => <Link href={service.href} className="about-service-card" key={service.title} data-reveal="photo">
          <Image src={"/media/home/" + service.image + ".webp"} alt="" fill sizes="(max-width:760px) 92vw, 31vw" />
          <div><h3>{service.title}</h3><p>{service.copy}</p></div>
        </Link>)}
      </div>
    </div></section>

    <section className="about-closing about-feast">
      <Image src="/media/home/about-feast.webp" alt="" fill sizes="100vw" />
      <div className="container"><h2>Experience Authentic Indian Vegetarian Cuisine</h2><p>Whether you’re dining with family, meeting friends or celebrating a special occasion, enjoy good food and warm hospitality with us.</p>
        <div className="actions"><Action href="/menu">Explore Our Menu</Action><Action href={finder} subtle>Find a Restaurant</Action></div>
      </div>
    </section>
  </div>;
}
