import Image from "next/image";
import { EnquiryForm } from "../../components/enquiry";
import { branches } from "../../content/branches";

import "./catering-page.css";

export const metadata = { title: "Catering" };
const media = "/media/home/";
const services = [
  { title: "Weddings & Celebrations", copy: "Weddings, birthdays, baby showers, bridal showers and special events" },
  { title: "Dosa Parties & High Tea", copy: "Dosa parties, high tea and special platter orders" },
  { title: "Corporate Catering", copy: "Corporate meetings and workplace gatherings" },
  { title: "Pickup & Delivery", copy: "Available for catering orders" },
];

export default function Page() {
  return <div className="catering-page">
    <section className="catering-page-hero page-hero" aria-labelledby="catering-title">
      <Image src={media + "catering-page-hero.webp"} alt="A server bringing South Indian food to a family celebration" fill sizes="100vw" preload />
      <div className="container catering-hero-copy">
        <p className="eyebrow">Catering Services</p>
        <h1 id="catering-title">Bringing the Flavours of South India to Your Celebrations.</h1>
      </div>
    </section>

    <section id="catering-services" className="catering-service-section" aria-labelledby="catering-services-title">
      <Image className="catering-corner catering-corner-leaf" src={media + "catering-corner-leaf.webp"} alt="" width={240} height={240} />
      <Image className="catering-corner catering-corner-spices" src={media + "catering-corner-spices.webp"} alt="" width={200} height={200} />
      <div className="container catering-service-layout">
        <ul className="catering-service-cards">
          {services.map((service, index) => <li key={service.title}>
            <Image className="catering-service-icon" src={media + `catering-icon-${index}.webp`} alt="" width={88} height={76} />
            <h3>{service.title}</h3><p>{service.copy}</p>
          </li>)}
        </ul>
        <div className="catering-service-copy">
          <h2 id="catering-services-title">Cater Your Events With Us for a Special Experience</h2>
          <p>Bring your friends, family, or colleagues together over South Indian vegetarian food. From savoury snacks and crisp dosas to traditional desserts, we’ll help you put together a spread for your occasion.</p>
          <p>Call or visit us to discuss your event, or use the catering enquiry form below.</p>
          <a className="button catering-green-action" href="#enquiry">Plan Your Event</a>
        </div>
      </div>
    </section>

    <section className="catering-kitchen" aria-labelledby="catering-kitchen-title">
      <Image src={media + "catering-kitchen-dark.webp"} alt="" fill sizes="100vw" />
      <div className="container catering-kitchen-copy">
        <h2 id="catering-kitchen-title">From Our Kitchen<br />to Your Event</h2>
        <p>Crisp dosas, savoury snacks, and traditional sweets, made to share.</p>
        <a className="button catering-gold-action" href="#enquiry">Plan Your Event</a>
      </div>
    </section>

    <section id="enquiry" className="catering-enquiry-section" aria-labelledby="catering-plan-title">
      <div className="container catering-enquiry-layout">
        <div className="catering-plan-copy">
          <h2 id="catering-plan-title">Plan Your Event</h2>
          <p>Tell us a little about your gathering. We’ll help you plan a South Indian vegetarian spread for your guests.</p>
          <h3>Pickup &amp; Delivery Available</h3>
          <Image src={media + "catering-platter.webp"} alt="A catered platter of idlis, vadas and South Indian rice dishes" width={900} height={620} sizes="(max-width:760px) 92vw, 36vw" />
        </div>
        <div className="catering-enquiry-card">
          <h2>Catering Enquiry</h2>
          <EnquiryForm branches={branches} catering />
        </div>
      </div>
    </section>
  </div>;
}
