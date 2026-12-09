import Image from "next/image";
import "./contact-hero.css";
import "./contact-locations.css";
import { BranchFinder } from "../../components/branches";
import { EnquiryForm } from "../../components/enquiry";
import { branches } from "../../content/branches";
export const metadata = { title: "Contact Us" };
export default function Page() { return <><section className="contact-hero page-hero" aria-labelledby="contact-title">
  <Image src="/media/home/contact-welcome-hero.webp" alt="" fill sizes="100vw" preload />
  <div className="container contact-hero-copy">
    <p className="eyebrow">Contact Us</p>
    <h1 id="contact-title">We Look Forward to<br /> Welcoming You.</h1>
    <p>Find your nearest Saravanaa Bhavan or get in touch with our team.</p>
    <a className="contact-location-link" href="#locations">Find a Location <span aria-hidden="true">↓</span></a>
  </div>
</section>
<section className="section contact-locations" id="locations" aria-labelledby="contact-locations-title">
  <div className="container">
    <div className="contact-locations-intro">
      <p className="eyebrow">Our Canadian Locations</p>
      <h2 id="contact-locations-title">Find a <span>Restaurant</span></h2>
      <p>Join us for South Indian vegetarian food in Scarborough, Mississauga, Brampton or Delta. Find branch hours, directions and phone numbers below.</p>
    </div>
    <BranchFinder branches={branches} />
  </div>
</section>
<div className="contact-dining-banner">
  <Image src="/media/home/contact-evening-dining.webp" alt="An amber-lit dining room with olive booths and dark wood tables" fill sizes="100vw" />
</div>
<section className="section feature" aria-labelledby="contact-enquiry-title">
  <div className="container split contact-enquiry-layout">
    <div>
      <h2 id="contact-enquiry-title">Get in touch</h2>
      <p>Have a question about your visit or feedback to share? Tell us which location it relates to.</p>
      <div className="contact-enquiry-photo" data-reveal="soft-image">
        <Image src="/media/home/catering-platter.webp" alt="South Indian vegetarian dishes served on a banana-leaf-lined platter" fill sizes="(max-width: 760px) 92vw, 45vw" />
      </div>
    </div>
    <EnquiryForm branches={branches} />
  </div>
</section></>; }
