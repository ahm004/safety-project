/* Answers use only what the catalogues, the product pages and the site already say.
   Check the "price, minimum order and delivery" answer with the client before launch. */
export const FAQ_GROUPS = [
  {
    id: "quotes", name: "Quotes and orders",
    items: [
      { q: "How do I get a quote?",
        a: "Use the enquiry form on the Contact page, or email info@miningsafetyflag.com. Tell us the product, the quantity and where you will use it, and we will reply with availability and a quote.",
        link: { to: "/contact", label: "Get a quote" } },
      { q: "What should I put in my enquiry?",
        a: "The product name or code, how many you need, where it will be used, and any custom needs, such as text on a message plate or a belt colour." },
      { q: "What about price, minimum order and delivery?",
        a: "These depend on the product and the quantity, so we confirm them in your quote." },
      { q: "Where are you based?",
        a: "10th Floor, Parinee Cresenzo, C-30, G Block, Bandra Kurla Complex, Bandra East, Mumbai, India." },
      { q: "Is there a catalogue I can download?",
        a: "Yes. There is one for safety products and one for gloves, both as PDF.",
        link: { to: "/catalogues", label: "Download catalogues" } },
    ],
  },
  {
    id: "choosing", name: "Choosing products",
    items: [
      { q: "I am not sure what I need. Where do I start?",
        a: "Start with what you are trying to prevent. The Solutions pages group products by situation, such as directing traffic, blind corners or a chemical splash. Or tell us about your site and we will suggest products.",
        link: { to: "/solutions", label: "Browse by situation" } },
      { q: "Where can I read how to use a product?",
        a: "Every product page has a short list of where it is used and numbered steps for how to use it, with the full specifications from the catalogue." },
      { q: "Can products be customised?",
        a: "Some can. The cone message plate takes custom text, and the wall mounted queue manager comes with customised belt colours. Ask us about anything else you need." },
      { q: "What do the red, yellow, blue and green safety colours mean?",
        a: "Red and white means stop or keep out. Yellow and black means take care, there is a hazard. Blue means you must do something, such as wear gloves. Green marks safety equipment and first aid.",
        link: { to: "/awareness", label: "Read the colour guide" } },
    ],
  },
  {
    id: "gloves", name: "Gloves",
    items: [
      { q: "What do the bars on the glove meter mean?",
        a: "Each glove is rated on four tests: abrasion, blade cut, tear and puncture. Each bar is one level, and more bars mean more protection.",
        link: { to: "/products/safety-gloves", label: "Compare the gloves" } },
      { q: "Which glove should I use for sharp blades?",
        a: "All four UNXT gloves are rated level 1 or 2 for blade cut, so they suit handling and gripping. For sharp blades or sheet-metal edges, ask us for a higher-rated glove." },
      { q: "What sizes do the gloves come in?",
        a: "The four UNXT gloves are listed in sizes M and L." },
      { q: "Are the gloves CE marked?",
        a: "The glove catalogue carries the CE mark. Ask us for the certificate for the model you plan to buy." },
    ],
  },
  {
    id: "safety", name: "Helmets and emergency equipment",
    items: [
      { q: "Who makes the helmets?",
        a: "Concord Helmet and Safety Products makes them. UNXT works in partnership with Concord. You can see a selection of the helmets on our Concord page.",
        link: { to: "/concord", label: "See Concord helmets" } },
      { q: "How do I check that a helmet meets the standard?",
        a: "In India, industrial safety helmets are covered by IS 2925. Ask for the test certificate for the model you are buying, and check the marking on the shell." },
      { q: "How long should I flush my eyes after a chemical splash?",
        a: "Flush for a full 15 minutes, holding your eyelids open, then get medical help. The portable eyewash station is made for 15 minutes of continuous flushing." },
      { q: "When should I replace a safety product?",
        a: "Replace anything that is cracked, worn through, bent out of shape or has lost its reflective band. A helmet should also be replaced after a heavy blow, even when no damage shows." },
    ],
  },
];
