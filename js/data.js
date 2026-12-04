/* ============================================================
   MDData — catalog, categories, reviews, promos.
   Prices in USD. sizes multiply base price; toppings add.
   ============================================================ */
window.MDData = (function () {
  "use strict";

  const CATEGORIES = [
    { slug: "cakes",         name: "Cakes",         art: "cake",       blurb: "Layer cakes glazed, torched & hand-finished daily" },
    { slug: "cupcakes",      name: "Cupcakes",      art: "cupcake",    blurb: "Cloud-soft sponges crowned with silk buttercream" },
    { slug: "cookies",       name: "Cookies",       art: "cookie",     blurb: "Brown-butter classics baked in small batches" },
    { slug: "croissants",    name: "Croissants",    art: "croissant",  blurb: "72-hour laminated viennoiserie, baked at dawn" },
    { slug: "pastries",      name: "Pastries",      art: "tart",       blurb: "Tarts, éclairs & patisserie from our atelier" },
    { slug: "custom-cakes",  name: "Custom Cakes",  art: "wedding",    blurb: "Bespoke creations designed with our chefs" }
  ];

  const SIZES = {
    cake: [
      { id: "petite",  label: "Petite · 15 cm",  serves: "serves 6",  mult: 1 },
      { id: "grande",  label: "Grande · 20 cm",  serves: "serves 10", mult: 1.45 },
      { id: "royale",  label: "Royale · 25 cm",  serves: "serves 16", mult: 2 }
    ],
    cupcake: [
      { id: "single", label: "Single",   serves: "1 piece",  mult: 1 },
      { id: "four",   label: "Box of 4", serves: "4 pieces", mult: 3.6 },
      { id: "dozen",  label: "Dozen",    serves: "12 pieces", mult: 10 }
    ],
    cookie: [
      { id: "single", label: "Single",    serves: "1 piece",  mult: 1 },
      { id: "half",   label: "Half dozen", serves: "6 pieces",  mult: 5.5 },
      { id: "dozen",  label: "Dozen",     serves: "12 pieces", mult: 10.5 }
    ],
    viennoiserie: [
      { id: "single", label: "Single",     serves: "1 piece", mult: 1 },
      { id: "four",   label: "Box of 4",   serves: "4 pieces", mult: 3.7 },
      { id: "six",    label: "Box of 6",   serves: "6 pieces", mult: 5.4 }
    ],
    custom: [
      { id: "signature", label: "Signature",  serves: "serves 20", mult: 1 },
      { id: "prestige",  label: "Prestige",   serves: "serves 40", mult: 1.8 },
      { id: "grand",     label: "Grand",      serves: "serves 80", mult: 3.2 }
    ]
  };

  const FLAVORS = {
    chocolate: { label: "Valrhona Chocolate", add: 0 },
    vanilla:   { label: "Madagascar Vanilla", add: 0 },
    pistachio: { label: "Sicilian Pistachio", add: 4 },
    raspberry: { label: "Wild Raspberry",     add: 3.5 },
    caramel:   { label: "Salted Caramel",     add: 3 },
    lemon:     { label: "Amalfi Lemon",       add: 2.5 },
    coffee:    { label: "Éthiopie Coffee",    add: 3 },
    rose:      { label: "Rose & Lychee",      add: 4.5 }
  };

  const TOPPINGS = [
    { id: "gold-leaf",   label: "24k Gold Leaf",        price: 12 },
    { id: "berries",     label: "Fresh Berry Crown",    price: 8 },
    { id: "macarons",    label: "Macaron Garland",      price: 14 },
    { id: "chocolate",   label: "Chocolate Sculpture",  price: 10 },
    { id: "candles",     label: "Celebration Candles",  price: 4 },
    { id: "flowers",     label: "Edible Flowers",       price: 9 }
  ];

  const PRODUCTS = [
    {
      id: "opera-royale",
      name: "Opéra Royale",
      category: "cakes", art: "cake", variant: "choco",
      price: 68, compareAt: null,
      rating: 4.9, reviews: 214, stock: 12,
      badge: "Signature",
      short: "Seven layers of coffee-soaked joconde, ganache and gold leaf.",
      description: "Our founding recipe since 1987. Seven gossamer layers of coffee-soaked joconde, dark Valrhona ganache and glossy chocolate mirror, finished with a whisper of 24-karat gold leaf. Rested 12 hours before serving so every layer melts in sequence.",
      sizes: "cake",
      flavors: ["chocolate", "coffee", "vanilla", "caramel"],
      ingredients: "Almond flour, Valrhona 70% chocolate, Éthiopie coffee butter, free-range eggs, Normandy butter, sea salt.",
      bestseller: true, featured: true
    },
    {
      id: "velvet-chocolate",
      name: "Velvet Chocolate Seduction",
      category: "cakes", art: "cake", variant: "choco",
      price: 58, compareAt: 66,
      rating: 4.8, reviews: 167, stock: 9,
      badge: null,
      short: "Triple chocolate mousse cake with molten hazelnut core.",
      description: "Three chocolates — 70% ganache, milk chocolate mousse and a white chocolate velvet glaze — wrapped around a molten Piedmont hazelnut core. A dramatic centerpiece that slices like velvet.",
      sizes: "cake",
      flavors: ["chocolate", "caramel", "raspberry"],
      ingredients: "Valrhona chocolate blend, Piedmont hazelnuts, cream, cocoa, free-range eggs.",
      bestseller: true, featured: true
    },
    {
      id: "pistachio-rose",
      name: "Pistachio Rose Layer Cake",
      category: "cakes", art: "cake", variant: "pistachio",
      price: 72, compareAt: null,
      rating: 4.9, reviews: 132, stock: 6,
      badge: "New",
      short: "Sicilian pistachio sponge, rose cream and lychee pearls.",
      description: "A springtime wedding favourite. Bronte pistachio sponge layered with rose-infused crème légère and fresh lychee pearls, iced in pistachio buttercream and crowned with candied rose petals.",
      sizes: "cake",
      flavors: ["pistachio", "rose", "vanilla", "raspberry"],
      ingredients: "Bronte pistachios, rose water, lychee, wheat flour, cream, cane sugar.",
      bestseller: false, featured: true
    },
    {
      id: "salted-caramel-cloud",
      name: "Salted Caramel Cloud",
      category: "cupcakes", art: "cupcake", variant: "gold",
      price: 6.5, compareAt: null,
      rating: 4.9, reviews: 341, stock: 48,
      badge: "Best Seller",
      short: "Brown sugar sponge with caramel core and silk frosting.",
      description: "Brown-butter sponge injected with slow-cooked salted caramel, crowned with torched caramel silk buttercream and a single flake of Guérande sea salt.",
      sizes: "cupcake",
      flavors: ["caramel", "vanilla", "chocolate"],
      ingredients: "Brown butter, cane sugar, Guérande salt, cream, free-range eggs.",
      bestseller: true, featured: true
    },
    {
      id: "vanilla-silk",
      name: "Madagascar Vanilla Silk",
      category: "cupcakes", art: "cupcake", variant: "vanilla",
      price: 5.5, compareAt: null,
      rating: 4.7, reviews: 208, stock: 52,
      badge: null,
      short: "Vanilla bean sponge with bourbon vanilla buttercream.",
      description: "The purest expression of vanilla: sponge folded with Madagascar bourbon seeds, topped with silky vanilla bean buttercream and a crisp pearl of sugar.",
      sizes: "cupcake",
      flavors: ["vanilla", "pistachio", "lemon"],
      ingredients: "Madagascar vanilla, Normandy butter, wheat flour, cane sugar, free-range eggs.",
      bestseller: false, featured: false
    },
    {
      id: "raspberry-noir",
      name: "Raspberry Noir",
      category: "cupcakes", art: "cupcake", variant: "berry",
      price: 6, compareAt: 7,
      rating: 4.8, reviews: 154, stock: 30,
      badge: "Limited",
      short: "Dark chocolate sponge, raspberry heart, noir glaze.",
      description: "A moody little luxury — 70% dark chocolate sponge hiding a fresh raspberry heart, veiled in bitter noir glaze and finished with a freeze-dried raspberry.",
      sizes: "cupcake",
      flavors: ["raspberry", "chocolate"],
      ingredients: "Valrhona 70%, raspberries, cream, butter, free-range eggs.",
      bestseller: true, featured: false
    },
    {
      id: "brown-butter-cookie",
      name: "Brown Butter Sea Salt Cookie",
      category: "cookies", art: "cookie", variant: "gold",
      price: 4, compareAt: null,
      rating: 5.0, reviews: 428, stock: 80,
      badge: "Icon",
      short: "Nutty brown butter, Valrhona chunks, flaky sea salt.",
      description: "Baked to order in 20-minute cycles. Beurre noisette dough ripened 36 hours, studded with hand-cut Valrhona chunks and finished with Maldon flakes. Crisp edges, molten heart.",
      sizes: "cookie",
      flavors: ["vanilla", "chocolate", "caramel"],
      ingredients: "Brown butter, Valrhona chocolate, wheat flour, cane sugar, sea salt, free-range eggs.",
      bestseller: true, featured: true
    },
    {
      id: "double-choc-ember",
      name: "Double Chocolate Ember",
      category: "cookies", art: "cookie", variant: "choco",
      price: 4.5, compareAt: null,
      rating: 4.8, reviews: 196, stock: 64,
      badge: null,
      short: "Double cocoa dough with molten chocolate pockets.",
      description: "A cookie for the devoted: dark cocoa dough, cocoa nibs and pockets of molten 66% chocolate that stay liquid for a full ten minutes out of the oven.",
      sizes: "cookie",
      flavors: ["chocolate", "coffee"],
      ingredients: "Cocoa, Valrhona 66%, cocoa nibs, butter, wheat flour, free-range eggs.",
      bestseller: false, featured: false
    },
    {
      id: "croissant-beurre",
      name: "Croissant au Beurre",
      category: "croissants", art: "croissant", variant: "gold",
      price: 5, compareAt: null,
      rating: 4.9, reviews: 387, stock: 40,
      badge: "Baked at Dawn",
      short: "72-hour laminated dough, AOP Charentes butter.",
      description: "Three days of lamination, 27 layers, AOP Charentes-Poitou butter. Shaped by hand each dawn at 4am, out of the oven at 7. Shatteringly crisp outside, honeycombed within.",
      sizes: "viennoiserie",
      flavors: ["vanilla"],
      ingredients: "AOP butter, stoneground wheat, levain, sea salt, milk.",
      bestseller: true, featured: true
    },
    {
      id: "almond-royale",
      name: "Almond Croissant Royale",
      category: "croissants", art: "croissant", variant: "vanilla",
      price: 6.5, compareAt: null,
      rating: 4.8, reviews: 245, stock: 28,
      badge: null,
      short: "Twice-baked with frangipane and toasted almonds.",
      description: "Day-old croissants reborn: slit, filled with rum-frangipane, baked again until the almond cream fuses with the honeycomb, then snowed with icing sugar and toasted flakes.",
      sizes: "viennoiserie",
      flavors: ["vanilla", "pistachio"],
      ingredients: "Almonds, AOP butter, rum, wheat, icing sugar.",
      bestseller: true, featured: false
    },
    {
      id: "lemon-meringue-tart",
      name: "Lemon Meringue Tartlette",
      category: "pastries", art: "tart", variant: "vanilla",
      price: 8, compareAt: null,
      rating: 4.9, reviews: 176, stock: 18,
      badge: null,
      short: "Amalfi lemon curd, torched Swiss meringue.",
      description: "Buttery sablé shell filled with slow-cooked Amalfi lemon curd, armoured with torched Swiss meringue peaks. Sharp, sweet and cloud-light all at once.",
      sizes: "viennoiserie",
      flavors: ["lemon", "vanilla", "raspberry"],
      ingredients: "Amalfi lemons, free-range eggs, sugar, butter, wheat.",
      bestseller: true, featured: true
    },
    {
      id: "creme-brulee-eclair",
      name: "Crème Brûlée Éclair",
      category: "pastries", art: "eclair", variant: "choco",
      price: 8.5, compareAt: null,
      rating: 4.8, reviews: 143, stock: 16,
      badge: "Chef's Pick",
      short: "Choux, vanilla custard, caramelised glass top.",
      description: "Our most photographed piece. A choux éclair filled with Madagascar vanilla crème, capped with a sheet of caramelised sugar that cracks like crème brûlée.",
      sizes: "viennoiserie",
      flavors: ["vanilla", "coffee", "caramel"],
      ingredients: "Choux pastry, vanilla custard, cane sugar, cream.",
      bestseller: false, featured: true
    },
    {
      id: "wild-berry-danish",
      name: "Wild Berry Danish",
      category: "pastries", art: "tart", variant: "berry",
      price: 7.5, compareAt: null,
      rating: 4.7, reviews: 121, stock: 20,
      badge: null,
      short: "Laminated pinwheel, vanilla cream, berry compote.",
      description: "A pinwheel of our croissant laminated dough, pooled with vanilla crème pâtissière and wild berry compote foraged from the Hudson Valley.",
      sizes: "viennoiserie",
      flavors: ["raspberry", "vanilla"],
      ingredients: "Laminated dough, mixed berries, vanilla cream, cane sugar.",
      bestseller: false, featured: false
    },
    {
      id: "macaron-atelier",
      name: "Macaron Atelier — Box of 12",
      category: "pastries", art: "macaron", variant: "pistachio",
      price: 34, compareAt: 38,
      rating: 4.9, reviews: 267, stock: 24,
      badge: "Gift Classic",
      short: "Twelve macarons in six signature flavours.",
      description: "Two dozen delicate shells in six house flavours — pistachio, rose, salted caramel, vanilla, coffee and lemon — resting 24 hours for the perfect macaron chew. Presented in our signature gold-embossed box.",
      sizes: "viennoiserie",
      flavors: ["pistachio", "rose", "caramel", "vanilla"],
      ingredients: "Almond flour, egg white, cane sugar, natural flavourings.",
      bestseller: true, featured: false
    },
    {
      id: "wedding-signature",
      name: "The Signature Wedding Cake",
      category: "custom-cakes", art: "wedding", variant: "vanilla",
      price: 180, compareAt: null,
      rating: 5.0, reviews: 89, stock: 4,
      badge: "Bespoke",
      short: "Three-tier bespoke design with tasting consultation.",
      description: "A fully bespoke three-tier creation. Begins with a private tasting and design consultation with Chef Élodie, continues with hand-crafted sugar florals, and ends with a cake your guests will photograph before you do. Price is a base for the Signature tier; final quote confirmed at consultation.",
      sizes: "custom",
      flavors: ["vanilla", "pistachio", "raspberry", "lemon", "chocolate"],
      ingredients: "Determined at your tasting — every element is chosen with you.",
      bestseller: false, featured: false
    },
    {
      id: "childrens-dream",
      name: "Children's Dream Cake",
      category: "custom-cakes", art: "cake", variant: "rose",
      price: 120, compareAt: null,
      rating: 4.9, reviews: 76, stock: 5,
      badge: "Bespoke",
      short: "Hand-painted theme cake with surprise centre.",
      description: "Dragons, rockets, unicorns or a whole candyland — our decorators hand-paint and sculpt your child's imagination in sugar. Includes a hidden piñata centre of rainbow sprinkles and white chocolate pearls.",
      sizes: "custom",
      flavors: ["vanilla", "chocolate", "caramel"],
      ingredients: "Vanilla or chocolate sponge, white chocolate ganache, sugar art, sprinkles.",
      bestseller: false, featured: false
    },
    {
      id: "corporate-couture",
      name: "Corporate Couture Cake",
      category: "custom-cakes", art: "wedding", variant: "gold",
      price: 150, compareAt: null,
      rating: 4.8, reviews: 41, stock: 6,
      badge: "Bespoke",
      short: "Logo-precise cakes for launches and milestones.",
      description: "Brand-perfect celebration cakes for launches, anniversaries and milestones. Exact pantone matching, edible logo printing, and delivery choreographed to your event minute.",
      sizes: "custom",
      flavors: ["vanilla", "chocolate", "coffee"],
      ingredients: "Choice of sponge and filling, edible ink, chocolate plaque.",
      bestseller: false, featured: false
    },
    {
      id: "basque-burnt",
      name: "Basque Burnt Cheesecake",
      category: "cakes", art: "cheesecake", variant: "berry",
      price: 46, compareAt: null,
      rating: 4.9, reviews: 198, stock: 10,
      badge: null,
      short: "Caramelised top, molten centre, no crust needed.",
      description: "Baked hot and fast until the top turns deep amber while the centre stays trembling and molten. Served at room temperature, the way San Sebastián intended.",
      sizes: "cake",
      flavors: ["vanilla", "caramel", "coffee"],
      ingredients: "Cream cheese, free-range eggs, cream, cane sugar, vanilla.",
      bestseller: true, featured: false
    }
  ];

  const REVIEWS = [
    { name: "Isabella Laurent", role: "Food Critic, Le Petit Gourmet", rating: 5, color: "#F0DAD2",
      text: "The Opéra Royale is the finest slice of pâtisserie I have eaten outside Paris. Seven layers, each one deliberate. This is craft, not baking." },
    { name: "James Whitmore", role: "Ordered the Wedding Cake", rating: 5, color: "#EDEDDF",
      text: "Our guests are still talking about the cake three months later. The tasting consultation felt like a private chef experience. Worth every penny." },
    { name: "Amara Osei", role: "Regular since 2019", rating: 5, color: "#F3E3DA",
      text: "I order the salted caramel cupcakes for every office birthday. The packaging alone feels like opening jewellery. Immaculate, every single time." },
    { name: "Chloé Martin", role: "Event Planner, Maison Events", rating: 5, color: "#EDEDDF",
      text: "Corporate clients with impossible briefs, meet your answer. Pantone-matched cake delivered to the minute. Flawless professionalism." },
    { name: "Daniel Reyes", role: "Sunday Croissant Pilgrim", rating: 5, color: "#F3E3DA",
      text: "I set an alarm for 7am on Sundays. Twenty-seven layers of the best croissant in New York — shatters like glass, melts like honey." },
    { name: "Sofia Bergström", role: "Ordered Macaron Atelier", rating: 5, color: "#F0DAD2",
      text: "Sent the macaron box as a gift to my mother in Boston. She called me mid-bite. The rose one made her cry a little, apparently." }
  ];

  const PROMOS = {
    DOREE10:  { type: "percent", value: 10, label: "10% off your order",        min: 0 },
    SWEET20:  { type: "percent", value: 20, label: "20% off orders over $60",   min: 60 },
    FREESHIP: { type: "shipping", value: 0, label: "Free priority delivery",    min: 30 },
    DAWN5:    { type: "fixed",   value: 5,  label: "$5 off your morning order", min: 15 }
  };

  const DELIVERY_FEE = 9.5;
  const TAX_RATE = 0.0875;

  function byCategory(slug) {
    return slug ? PRODUCTS.filter(p => p.category === slug) : PRODUCTS.slice();
  }
  function find(id) { return PRODUCTS.find(p => p.id === id) || null; }
  function featured() { return PRODUCTS.filter(p => p.featured); }
  function bestsellers() { return PRODUCTS.filter(p => p.bestseller); }

  return {
    CATEGORIES, SIZES, FLAVORS, TOPPINGS, PRODUCTS, REVIEWS, PROMOS,
    DELIVERY_FEE, TAX_RATE,
    byCategory, find, featured, bestsellers
  };
})();
