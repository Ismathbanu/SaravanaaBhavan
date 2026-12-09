"use client";

import { useState, type FormEvent } from "react";
import type { Branch } from "../content/branches";
import { enquiryEmail } from "../content/site";
import { BranchOptions } from "./branches";

export function EnquiryForm({ branches, catering = false }: { branches: Branch[]; catering?: boolean }) {
  const [draft, setDraft] = useState("");
  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const details = new FormData(event.currentTarget);
    const body = Array.from(details, ([label, value]) => label + ": " + value).join("\n");
    const subject = catering ? "Catering enquiry" : "Restaurant enquiry";
    setDraft("mailto:" + enquiryEmail + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body));
  }

  return <form className="enquiry" onSubmit={prepareEmail} onChange={() => setDraft("")}>
    {catering ? <>
      <label>Full Name<input name="Name" autoComplete="name" required maxLength={100} /></label>
      <label>Phone Number<input name="Phone" type="tel" autoComplete="tel" maxLength={30} /></label>
      <label>Email Address<input name="Email" type="email" autoComplete="email" required maxLength={254} /></label>
      <label>Event Type<select name="Event type" defaultValue="" required>
        <option value="" disabled>Select event type</option>
        <option>Wedding or celebration</option><option>Dosa party or high tea</option><option>Corporate event</option><option>Other</option>
      </select></label>
      <label>Event Date<input name="Event date" type="date" required /></label>
      <label>Guest Count<input name="Guests" type="number" min="1" max="10000" required /></label>
      <label>Event Location<input name="Event location" maxLength={120} required /></label>
      <label>Pickup or Delivery<select name="Service preference" defaultValue="">
        <option value="">Select a preference</option><option>Pickup</option><option>Delivery</option><option>Discuss with the team</option>
      </select></label>
      <label className="wide">Additional Details<textarea name="Message" rows={5} maxLength={1000} /></label>
    </> : <>
      <label>Name<input name="Name" autoComplete="name" required maxLength={100} /></label>
      <label>Email<input name="Email" type="email" autoComplete="email" required maxLength={254} /></label>
      <label>Phone<input name="Phone" type="tel" autoComplete="tel" maxLength={30} /></label>
      <label>Location<select name="Location"><option value="Any">Any branch</option><BranchOptions branches={branches} /></select></label>
      <label>Enquiry type<select name="Enquiry type"><option>General question</option><option>Visit or accessibility</option><option>Feedback</option></select></label>
      <label className="wide">Message<textarea name="Message" rows={5} maxLength={1000} required /></label>
    </>}
    <p className="wide">Prepare your details here, then send the draft from your email app.</p>
    <div className="wide actions"><button className="button">{catering ? "Prepare Catering Enquiry" : "Prepare email"}</button>{draft && <a className="button button-outline" href={draft}>Open email draft</a>}</div>
    <p role="status" className="sr-only">{draft ? "Your email draft is ready." : ""}</p>
  </form>;
}
