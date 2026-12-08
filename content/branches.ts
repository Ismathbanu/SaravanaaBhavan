export type Branch = {
  id: string;
  name: string;
  province: string;
  address: string;
  phone: string;
  hours: string[];
  menuUrl: string;
  orderUrl: string;
  buffet?: { hours: string };
};

const menu = "https://saravanabhavan.ca/";
const order = "https://www.ubereats.com/ca/store/";
const ontarioHours = ["Monday–Friday · 11:30 am–10 pm", "Saturday–Sunday · 10 am–10 pm"];

export const branches: Branch[] = [
  { id: "scarborough", name: "Scarborough", province: "Ontario", address: "1571 Sandhurst Circle, Unit 153, Scarborough, ON M1V 1V2", phone: "416-293-7755", hours: ontarioHours, menuUrl: menu + "our-menu/scarborough/", orderUrl: order + "saravanaa-bhavan-sandhurst/9lzzewOmSa-YBIgL0bEkcA", buffet: { hours: "Saturday–Sunday · 10 am–4 pm" } },
  { id: "mississauga", name: "Mississauga", province: "Ontario", address: "4559 Hurontario Street, Unit 12B, Mississauga, ON L4Z 3L9", phone: "905-290-0769", hours: ontarioHours, menuUrl: menu + "our-menu/mississauga/", orderUrl: order + "saravanaa-bhavan-mississauga/ePu2djHWRSO80bPaDJZB-g" },
  { id: "brampton", name: "Brampton", province: "Ontario", address: "295A Queen Street East, Unit 50, Brampton, ON L6W 3R1", phone: "905-457-7575", hours: ontarioHours, menuUrl: menu + "our-menu/brampton/", orderUrl: order + "saravanaa-bhavan-295a-queen-street-east-brampton/6iJ_BnVHXc-kJrQbuj9cwg" },
  { id: "delta", name: "Delta", province: "British Columbia", address: "8701 120th Street, Delta, BC V4C 6R4", phone: "778-578-7575", hours: ["Monday–Friday · 11 am–10 pm", "Call for weekend dining hours"], menuUrl: menu + "delta/", orderUrl: order + "saravanaa-bhavan-delta/8oZcNewpRlaIbZYkxWgUHg", buffet: { hours: "Saturday–Sunday · 10 am–5 pm" } },
];
