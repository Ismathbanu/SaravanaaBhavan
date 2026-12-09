import Image from "next/image";
import { BranchMenu } from "../../components/branch-menu";
import { branches } from "../../content/branches";
import menus from "../../content/branch-menus.json";
import "./menu-editorial.css";

export const metadata = { title: "Menu" };

export default function Page() {
  return <>
    <section className="menu-page-hero page-hero" aria-labelledby="menu-page-title">
      <Image src="/media/home/menu-page-hero.webp" alt="Dosa, idli, vada, rice and South Indian accompaniments on a banana leaf" fill sizes="100vw" preload />
      <div className="container menu-page-hero-copy">
        <p className="eyebrow">Our Menu</p>
        <h1 id="menu-page-title">South Indian Favourites,<br />Made Fresh.</h1>
        <p>Explore crisp dosas, comforting tiffin and vegetarian favourites.</p>
      </div>
    </section>
    <BranchMenu branches={branches} menus={menus} />
  </>;
}
