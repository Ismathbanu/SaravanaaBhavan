import { Banner } from "../../components/ui";
import { BranchSelector } from "../../components/branches";
import { MenuCategories } from "../../components/menu";
import { branches } from "../../content/branches";
import { dishes } from "../../content/site";
export const metadata = { title: "Menu" };
export default function Page() { return <><Banner label="Vegetarian menu" title="Flavours worth coming home for" intro="From crisp dosas and soft idlis to South Indian thalis and filter coffee." />
<section className="container section"><h2>Menus by location</h2><BranchSelector branches={branches} mode="menu" /></section>
<section className="section feature"><div className="container"><h2>Explore signature dishes</h2><p>Check your branch menu for current availability and prices.</p><MenuCategories items={dishes} /></div></section></>; }
