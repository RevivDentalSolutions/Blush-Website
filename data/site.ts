export const canonicalUrl = "https://blushinkstudio.com";

export const site = {
  name: "Blush Ink & Beauty Studio",
  shortName: "BLUSH",
  bookingLink: "https://book.squareup.com/appointments/cwj3tt3bun4f31/location/L050BKE1TER30/services?rwg_token=AE37R_gam4Xsn3VajL1inrwgm-GMJcs_zF3fPoaGmJ1yD1chqy31WT9sEl8R6Xw9TwBc3Bih6Ny5qFA0L1IcfkNGSSKOllt_lQ%3D%3D",
  phone: "501-961-8064",
  phoneHref: "tel:+15019618064",
  smsHref: "sms:+15019618064",
  address: "6 Windsong Dr., North Little Rock, AR 72113",
  streetAddress: "6 Windsong Dr.", locality: "North Little Rock", region: "AR", postalCode: "72113",
  mapEmbed: "https://maps.google.com/maps?q=6%20Windsong%20Drive%20North%20Little%20Rock%20Arkansas&t=&z=13&ie=UTF8&iwloc=&output=embed"
};

export type BookingSource =
  | "homepage"
  | "service:powder-brows"
  | "service:lip-blushing"
  | "service:permanent-eyeliner"
  | "service:procell-microchanneling"
  | "service:scar-camouflage"
  | "service:stretch-mark-revision"
  | "service:corrections"
  | "touch-ups"
  | "book-now"
  | "contact"
  | "header"
  | "sticky";

export function bookingLinkFor(source: BookingSource) {
  return `${site.bookingLink}&blush_source=${encodeURIComponent(source)}`;
}

export type Service = { slug:string; name:string; price?:string; desc:string; eyebrow:string; image?:string; alt?:string; overview:string; forWhom:string; benefits:string[]; recovery:string; timing:string; faqs:{q:string;a:string}[] };
export const services: Service[] = [
 {slug:"powder-brows",name:"Powder Brows",price:"$525",eyebrow:"Brow artistry",desc:"Soft, polished definition customized to your features.",image:"https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=1400&q=85",alt:"Editorial portrait highlighting softly defined brows",overview:"A softly shaded brow treatment designed around your natural structure, preferred shape, and selected pigment tone.",forWhom:"Guests seeking more consistent brow shape, fullness, or definition without a harsh finish.",benefits:["Customized mapping","Careful pigment selection","Soft, buildable definition"],recovery:"Color may appear stronger at first and soften as the area heals. Follow the personalized aftercare instructions provided at your visit.",timing:"The initial appointment is $525. The separate 6–8 week perfection session is $125 ($650 total when both are booked).",faqs:[{q:"Will my brows look too dark?",a:"Fresh pigment commonly appears bolder before softening. Your shape and color are selected with your preferences and features in mind."},{q:"How should I prepare?",a:"Contact the studio before your visit for current preparation guidance tailored to you."}]},
 {slug:"lip-blushing",name:"Lip Blushing",price:"$525",eyebrow:"Lip color",desc:"A balanced wash of color with softly refined contours.",image:"https://images.unsplash.com/photo-1588516903720-8ceb67f9ef84?auto=format&fit=crop&w=1400&q=85",alt:"Close beauty portrait emphasizing refined neutral lip color",overview:"A customized cosmetic tattoo service that enhances the look of lip tone and definition while preserving a natural appearance.",forWhom:"Guests who want a more balanced-looking lip tone or softly refined border.",benefits:["Customized color plan","Softly defined contour","Polished everyday appearance"],recovery:"Expect the appearance of color to evolve during healing. Follow the studio’s current aftercare instructions and avoid judging the final tone too early.",timing:"The initial appointment is $525. The separate 6–8 week perfection session is $125 ($650 total when both are booked).",faqs:[{q:"How is color selected?",a:"Your natural lip tone, preferences, and desired finish guide the color conversation."},{q:"Is everyone eligible?",a:"Not always. Share relevant health history and medications so the studio can advise whether consultation or clearance is appropriate."}]},
 {slug:"permanent-eyeliner",name:"Permanent Eyeliner",price:"$375 for Lash Line Enhancement",eyebrow:"Eye definition",desc:"Clean, effortless emphasis designed for your eye shape.",image:"https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1400&q=85",alt:"Editorial eye makeup portrait with clean eyeliner definition",overview:"A tailored lash-line enhancement designed to add lasting visual definition while complementing your eye shape.",forWhom:"Guests who want consistent eye definition or a simplified daily makeup routine.",benefits:["Eye-shape-led design","Consistent definition","Customized consultation"],recovery:"Temporary tenderness or visible intensity may occur. Follow all provided care instructions and contact the studio with concerns.",timing:"Treatment length and refinement timing depend on the selected style and are reviewed before booking.",faqs:[{q:"Can I choose the style?",a:"Your consultation covers style preferences and what is appropriate for your anatomy."},{q:"Can I wear contact lenses?",a:"Ask the studio for the current preparation protocol before your appointment."}]},
 {slug:"procell-microchanneling",name:"ProCell Microchanneling",price:"Face and body prices vary. Hair restoration $350",eyebrow:"Skin renewal",desc:"A professional treatment supporting smoother-looking, luminous skin.",image:"https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=1400&q=85",alt:"Adult woman with luminous realistic skin in warm studio light",overview:"A professional skin service focused on the appearance of texture and overall radiance through a carefully planned treatment.",forWhom:"Guests interested in a refreshed, smoother-looking complexion after an eligibility consultation.",benefits:["Personalized treatment plan","Texture-focused care","Aftercare guidance"],recovery:"Visible response varies. The studio will provide current post-treatment care and advise when to resume your usual routine.",timing:"Session timing and series recommendations are personalized during consultation.",faqs:[{q:"How many sessions will I need?",a:"Recommendations depend on your skin and goals; no result or session count is guaranteed."},{q:"Is there downtime?",a:"Response varies. Plan around the aftercare guidance shared during your consultation."}]},
 {slug:"scar-camouflage",name:"Scar Camouflage",price:"varies",eyebrow:"Paramedical artistry",desc:"Thoughtful pigment blending planned for eligible healed scars.",overview:"A consultation-led pigment service intended to soften the visual contrast of eligible, fully healed scar tissue.",forWhom:"Guests with fully healed scars who may be suitable for color matching after assessment.",benefits:["Individual assessment","Careful color matching","Conservative treatment planning"],recovery:"Camouflage work heals in stages and suitability varies. Follow all aftercare directions and allow the area to settle before evaluation.",timing:"Consultation is required to assess eligibility, timing, and a treatment plan.",faqs:[{q:"Can every scar be treated?",a:"No. Age, texture, color, location, and healing status affect eligibility. An assessment is required."},{q:"Are results guaranteed?",a:"No. Scar tissue and pigment response vary, so outcomes cannot be guaranteed."}]},
 {slug:"stretch-mark-revision",name:"Stretch Mark Revision",price:"$400",eyebrow:"Texture support",desc:"A personalized approach for eligible, fully healed stretch marks.",overview:"A consultation-led service for the appearance of eligible stretch marks, planned according to skin condition and treatment goals.",forWhom:"Guests with mature, fully healed stretch marks who are suitable following an in-person assessment.",benefits:["Eligibility assessment","Personalized plan","Clear aftercare"],recovery:"Skin response varies. Follow individualized aftercare and avoid making plans around an assumed healing timeline.",timing:"Treatment timing and session recommendations are confirmed during consultation.",faqs:[{q:"Is a consultation required?",a:"Yes. The area must be assessed before a treatment plan can be proposed."},{q:"Will marks disappear completely?",a:"No outcome can be guaranteed. The service is discussed in terms of appearance, not complete removal."}]}
];
// Service-specific editorial campaigns. These are representative images, not client results.
const campaignImages: Record<string, Pick<Service, "image" | "alt">> = {
  "powder-brows": {image: "/images/powder-brows-campaign.png", alt: "Luxury beauty portrait with both softly defined powder brows fully visible"},
  "lip-blushing": {image: "/images/lip-blushing-campaign.png", alt: "Luxury studio portrait emphasizing naturally enhanced rosy nude lips"},
  "permanent-eyeliner": {image: "/images/permanent-eyeliner-campaign.png", alt: "Luxury beauty portrait emphasizing light eyes and a subtle upper lash-line enhancement"},
  "procell-microchanneling": {image: "/images/procell-campaign.png", alt: "Luxury skin-care portrait with luminous, healthy-looking bronzed skin"}
};
services.forEach(service => Object.assign(service, campaignImages[service.slug] ?? {}));
export const getService=(slug:string)=>services.find(s=>s.slug===slug)!;
