import { CateringOccasion } from "../components/catering-occasion";
import { TestimonialCarousel } from "../components/testimonial-carousel";
import "./testimonials.css";
import Image, { getImageProps } from "next/image";
import { Action } from "../components/ui";
import { GlobalPresence } from "../components/global-presence";
import "./home-global.css";
import { InteriorCarousel } from "../components/interior-carousel";
import "./global-flavours.css";
import { HomeMotion, SignatureDishes } from "../components/home-interactions";
import { branches } from "../content/branches";
import { RestaurantFilms } from "../components/restaurant-films";
import "./home.css";
import "./home-refinements.css";
import "./catering-celebration.css";
import "./dining-hero.css";
import "./home-leaf-buttons.css";

const media = "/media/home/";
const occasions = [
  ["Weddings", "Traditional South Indian feasts for your special day."],
  ["Corporate Events", "Vegetarian catering for meetings and corporate gatherings."],
  ["Family Celebrations", "Bring everyone together for birthdays and anniversaries."],
  ["Festivals & Functions", "Celebrate special occasions with South Indian favourites."],
];

const reviews = [
  { name: "Weekendswith Albert", date: "November 3, 2025", dateTime: "2025-11-03", stars: 4, quote: "Good south Indian vegetarian cuisine" },
  { name: "Kanwal Dave", date: "November 2, 2025", dateTime: "2025-11-02", stars: 5 },
  { name: "Tushar Harde", date: "October 31, 2025", dateTime: "2025-10-31", stars: 4, quote: "Food taste awesome" },
];

function EditorialPhoto({ name, alt, className = "", sizes = "(max-width: 760px) 92vw, 50vw" }: { name: string; alt: string; className?: string; sizes?: string }) {
  return <div className={"editorial-photo " + className} data-reveal="mask">
    <Image src={name === "dining" ? "/media/dining.webp" : media + name + ".webp"} alt={alt} fill sizes={sizes} />
  </div>;
}

export default function Home() {
  const heroProps = { alt: "A server presenting a golden dosa to diners in a sunlit South Indian restaurant", fill: true, sizes: "100vw" };
  const { props: desktopHero } = getImageProps({ ...heroProps, src: media + "dining-hero.webp", fetchPriority: "high" });
  const { props: mobileHero } = getImageProps({ ...heroProps, src: media + "dining-hero-mobile.webp" });
  return <div className="home">
    <HomeMotion />
    <section className="home-hero dining-hero" aria-labelledby="hero-heading">
      <div className="home-hero-art">
        <picture><source media="(max-width: 760px)" srcSet={mobileHero.srcSet} sizes="100vw" /><img {...desktopHero} loading="eager" /></picture>
      </div>
      <div className="hero-wash" />
      <div className="hero-corner corner-bottom" aria-hidden="true"><span /><span /></div>
      <div className="container home-hero-inner">
        <p className="eyebrow hero-enter">Authentic South Indian Cuisine</p>
        <h1 id="hero-heading"><span className="hero-enter">Where Tradition</span><span className="hero-enter">Meets Every Taste.</span></h1>
        <p className="hero-enter">Discover the authentic flavours of South India, inspired by generations of culinary traditions and prepared with passion, freshness and love.</p>
        <div className="actions hero-enter"><Action href="/menu">Explore Our Menu</Action></div>
      </div>
      <a href="#our-story" className="hero-scroll" aria-label="Scroll to Our Story"><span /></a>
    </section>

    <section id="our-story" className="home-section story-section">
      <Image className="story-decoration" src={media + "spices.webp"} alt="" width={440} height={440} />
      <div className="container home-split">
        <div className="story-collage">
          <RestaurantFilms />
          <EditorialPhoto name="story-spice-box" alt="Traditional wooden spice box with chillies and curry leaves" className="story-detail" sizes="(max-width: 760px) 35vw, 235px" />
        </div>
        <div className="home-copy" data-reveal>
          <p className="eyebrow">Our Story</p><h2>Rooted in Tradition.<br />Crafted with Passion.</h2>
          <p>South Indian cuisine is more than a collection of recipes. It is a celebration of culture, family, flavours and generations of culinary traditions.</p>
          <p>We bring these traditions to your table through carefully prepared dishes, authentic ingredients and the warmth of South Indian hospitality.</p>
          <p>Every meal tells a story, and every flavour carries a little piece of our heritage.</p>
          <Action href="/about" subtle>Discover Our Story</Action>
        </div>
      </div>
    </section>

    <section className="home-section signature-section">
      <span className="food-corner" aria-hidden="true" />
      <div className="container">
        <div className="home-intro" data-reveal><p className="eyebrow">Signature Dishes · Vegetarian</p><h2>A Taste Worth Remembering.</h2><p>Explore a selection of South Indian favourites, thoughtfully prepared to bring authentic flavours and traditional recipes to your table.</p></div>
        <SignatureDishes />
        <div className="home-center"><Action href="/menu">Explore Full Menu</Action></div>
      </div>
    </section>

    <section className="home-section catering-section catering-celebration" aria-labelledby="home-catering">
      <div className="catering-backdrop"><Image src={media + "catering-celebration.webp"} alt="" fill sizes="100vw" /></div>
      <div className="container celebration-content">
        <div data-reveal>
          <p className="eyebrow">Catering Services</p>
          <h2 id="home-catering">Bring South Indian Flavours to Your Celebration</h2>
          <p className="celebration-intro">From family gatherings to grand celebrations, share freshly prepared South Indian vegetarian food with the people who matter to you.</p>
        </div>
        <ul className="celebration-occasions">
          {occasions.map(([title, copy], index) => <CateringOccasion key={title} title={title}
            description={copy} image={media + "occasion-" + index + ".webp"} index={index} />)}
        </ul>
        <div className="celebration-actions"><Action href="/catering#enquiry">Request Catering Quote</Action></div>
      </div>
    </section>

    <section className="home-section experience-section">
      <div className="home-intro" data-reveal>
        <p className="eyebrow">Restaurant Experience</p>
        <h2>More Than a Meal. A Place to Come Together.</h2>
        <p>Pull up a chair, share a meal and enjoy the warmth of South Indian hospitality.</p>
        <Action href="/gallery" subtle>Experience Our Restaurant</Action>
      </div>
      <InteriorCarousel />
    </section>

    <section className="home-section guest-section">
      <div className="container">
        <div className="home-intro" data-reveal><p className="eyebrow">Testimonials</p><h2>What Our Guests Say.</h2><p>Sample reviews for layout preview</p></div>
        <TestimonialCarousel reviews={reviews} />
        <div className="guest-review-links" aria-label="Read current branch reviews">{branches.map(branch => <a key={branch.id} className="text-link" href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Saravanaa Bhavan " + branch.address)} aria-label={"Read guest reviews for " + branch.name}>{branch.name} reviews</a>)}</div>
      </div>
    </section>

    <GlobalPresence />
    <section className="home-closing" aria-labelledby="home-closing-title">
      <Image src="/media/home/closing-restaurant.webp" alt="" fill sizes="100vw" />
      <div className="container home-closing-copy" data-reveal>
        <h2 id="home-closing-title">A Seat at Our Table.<br />A Taste of Home.</h2>
        <p>From crisp dosas to traditional South Indian meals, come share the flavours you love at Saravanaa Bhavan Canada.</p>
        <div className="actions">
          <Action href="/contact">Contact Us</Action>
        </div>
      </div>
    </section>
  </div>;
}
