type Dish = { name: string; image: string; alt: string; description: string };

export type Flavour = {
  id: string; country: string; marker: [number, number]; label: [number, number];
  dishes: Dish[]; cta?: string;
};

const dishes = {
  canada: { name:"Masala Dosa", image:"dosa", alt:"Golden rolled dosa", description:"A crisp dosa folded around spiced potato masala." },
  usa: { name:"Medu Vada with Sambar", image:"vada", alt:"Golden lentil fritters with accompaniments", description:"Crisp lentil fritters served with a savoury lentil and vegetable stew." },
  uk: { name:"Ghee Roast Dosa", image:"dosa", alt:"Illustrative photograph of a golden dosa", description:"A thin dosa roasted with ghee until golden and crisp." },
  india: { name:"South Indian Thali", image:"thali", alt:"Vegetarian thali with rice and sides", description:"A meal of rice, vegetables and small accompaniments served together." },
  uae: { name:"Ghee Pongal", image:"pongal", alt:"Pongal served in a bowl", description:"Rice and lentils seasoned with ghee, pepper and curry leaves." },
  malaysia: { name:"Uthappam", image:"uthappam", alt:"Thick uthappam with vegetables", description:"A soft, thick savoury pancake made with fermented rice and lentil batter." },
  singapore: { name:"Idli with Sambar and Chutney", image:"idli", alt:"Steamed idli with accompaniments", description:"Soft steamed rice cakes with sambar and chutney." },
  australia: { name:"South Indian Filter Coffee", image:"steel-coffee", alt:"Filter coffee in a steel tumbler and dabarah", description:"Strong, frothy South Indian coffee served in a tumbler and dabarah." },
} satisfies Record<string, Dish>;

export const flavours: Flavour[] = [
  { id:"canada", country:"Canada", marker:[205,109], label:[140,66], dishes: [dishes.canada, dishes.india, dishes.australia], cta:"/contact#locations" },
  { id:"usa", country:"USA", marker:[225,154], label:[134,185], dishes: [dishes.usa, dishes.canada, dishes.india] },
  { id:"uk", country:"United Kingdom", marker:[491,115], label:[452,63], dishes: [dishes.uk, dishes.singapore, dishes.australia] },
  { id:"india", country:"India", marker:[717,193], label:[765,158], dishes: [dishes.india, dishes.uae, dishes.usa] },
  { id:"uae", country:"UAE", marker:[652,191], label:[616,231], dishes: [dishes.uae, dishes.canada, dishes.singapore] },
  { id:"malaysia", country:"Malaysia", marker:[783,249], label:[861,217], dishes: [dishes.malaysia, dishes.singapore, dishes.usa] },
  { id:"singapore", country:"Singapore", marker:[788,260], label:[718,300], dishes: [dishes.singapore, dishes.malaysia, dishes.canada] },
  { id:"australia", country:"Australia", marker:[871,346], label:[900,404], dishes: [dishes.australia, dishes.canada, dishes.singapore] },
];
