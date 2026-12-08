import { Banner } from "../../components/ui";
import { EnquiryForm } from "../../components/enquiry";
import { branches } from "../../content/branches";
import { enquiryEmail } from "../../content/site";
export const metadata = { title: "Catering" };
export default function Page() { return <><Banner label="Vegetarian catering" title="Tradition for every celebration" intro="Share South Indian vegetarian favourites at your wedding, family gathering or office event." />
<section id="enquiry" className="container section split" style={{ scrollMarginTop: "8rem" }}><div><h2>Tell us what you’re planning</h2><p>Share your date, location and guest count so the team can discuss menu options with you.</p><p><a className="text-link" href={"mailto:" + enquiryEmail}>{enquiryEmail}</a></p></div><EnquiryForm branches={branches} catering /></section></>; }

