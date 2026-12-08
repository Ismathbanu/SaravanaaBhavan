import { Banner } from "../../components/ui";
import { BranchFinder } from "../../components/branches";
import { EnquiryForm } from "../../components/enquiry";
import { branches } from "../../content/branches";
export const metadata = { title: "Contact Us" };
export default function Page() { return <><Banner label="Contact us" title="Your home away from home" intro="Find a Canadian restaurant, plan your visit or get in touch." />
<section className="container section" id="locations"><h2>Find a restaurant</h2><BranchFinder branches={branches} /></section>
<section className="section feature"><div className="container split"><div><h2>Get in touch</h2><p>Have a question about your visit or feedback to share? Tell us which location it relates to.</p></div><EnquiryForm branches={branches} /></div></section></>; }
