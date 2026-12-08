import { Banner } from "../../components/ui";
import { Gallery } from "../../components/gallery";
const photos = [
  { src: "/media/spread.webp", alt: "A table filled with vegetarian dishes", category: "Food" },
  { src: "/media/dining.webp", alt: "Saravanaa Bhavan dining room", category: "Restaurants" },
];
export const metadata = { title: "Gallery" };
export default function Page() { return <><Banner label="Gallery" title="Moments, memories and flavours" intro="A glimpse of what’s on the table and where we gather." /><section className="container section"><Gallery photos={photos} /></section></>; }
