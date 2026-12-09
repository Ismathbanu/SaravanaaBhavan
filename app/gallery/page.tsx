import Image from "next/image";
import { Gallery } from "../../components/gallery";
import "./gallery-editorial.css";

export const metadata = { title: "Gallery" };
const instagram = "https://www.instagram.com/saravanaabhavancanada/";
const media = "/media/home/";
const photos = [
  { src: media + "gallery-serving.webp", alt: "A server brings a dosa to the table", category: "Restaurant" },
  { src: media + "gallery-buffet.webp", alt: "A row of South Indian buffet dishes", category: "Buffet" },
  { src: media + "gallery-interior.webp", alt: "A warmly lit South Indian dining room", category: "Restaurant" },
  { src: media + "gallery-tiffin.webp", alt: "Idlis and medhu vada with chutneys", category: "Food" },
  { src: media + "gallery-catering.webp", alt: "A catered buffet set for guests", category: "Catering" },
  { src: media + "gallery-coffee.webp", alt: "Filter coffee in a steel tumbler", category: "Food" },
];
const socialPhotos = [
  ["dosa.webp", "Golden dosa"],
  ["story.webp", "South Indian cooking"],
  ["thali.webp", "Vegetarian thali"],
  ["gallery-serving.webp", "Dosa served at the table"],
  ["pongal.webp", "Ghee pongal"],
  ["gallery-buffet.webp", "Buffet selection"],
];

export default function Page() {
  return <div className="gallery-page">
    <section className="gallery-page-hero page-hero" aria-labelledby="gallery-page-title">
      <Image src={media + "gallery-page-hero.webp"} alt="" fill sizes="100vw" preload />
      <div className="container gallery-hero-copy">
        <p className="eyebrow">Our Gallery</p>
        <h1 id="gallery-page-title">Moments, Memories<br />and Flavours.</h1>
        <p>A glimpse of what’s on the table and where we gather.</p>
      </div>
    </section>
    <section className="gallery-editorial" id="gallery-photos" aria-labelledby="gallery-photos-heading">
      <div className="container">
        <h2 id="gallery-photos-heading">Gallery</h2>
        <div className="gallery-divider" aria-hidden="true"><span>◆</span></div>
        <Gallery photos={photos} />
      </div>
    </section>
    <section className="gallery-instagram" aria-labelledby="gallery-instagram-heading">
      <div className="container">
        <h2 id="gallery-instagram-heading">Find Us on Instagram</h2>
        <div className="gallery-divider" aria-hidden="true"><span>◆</span></div>
        <div className="gallery-social-strip" data-reveal="soft-image">
          {socialPhotos.map(([file, alt]) => <Image key={file} src={media + file} alt={alt} width={240} height={240} sizes="(max-width:760px) 32vw, 16vw" />)}
        </div>
        <a href={instagram}>Follow Us on Instagram</a>
      </div>
    </section>
  </div>;
}
