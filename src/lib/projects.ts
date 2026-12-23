export const CATEGORIES = ["All", "Web", "Product", "AI", "Trading", "Brand"] as const;

export type Category = Exclude<(typeof CATEGORIES)[number], "All">;

export type Project = {
  name: string;
  summary: string;
  categories: Category[];
  // leave out for projects with no public link
  url?: string;
  // show the running site in the card; only for sites that allow being framed
  live?: boolean;
  // kept here but not shown; delete the line to bring the project back
  hidden?: boolean;
  // screenshot in /public/work; leave out to show the name on a plain card
  image?: string;
};

// Listed best first: the order here is the order on the page, and the first half
// fills the top row of the scroll. To add one, add an entry and its screenshot.
export const PROJECTS: Project[] = [
  {
    name: "Coca-Cola Concept",
    summary: "Unofficial concept for learning: spinning 3D cans and a scroll-driven product page. Not affiliated with Coca-Cola.",
    categories: ["Web"],
    url: "/demos/coca-cola",
    live: true,
    image: "/work/coca-cola.jpg",
  },
  {
    name: "Ruchi Food Delivery",
    summary: "Prototype of a delivery platform: customer app, delivery partner app and admin panel, linked live with sample data.",
    categories: ["Product", "Web"],
    url: "/demos/ruchi",
    live: true,
    image: "/work/ruchi.jpg",
  },
  {
    name: "Tikko Ticket Booking",
    summary: "Prototype app for booking bus, train and movie tickets: search, seat map, checkout and a digital ticket with barcode and QR.",
    categories: ["Product", "Web"],
    url: "/demos/tikko",
    live: true,
    image: "/work/tikko.jpg",
  },
  {
    name: "Vandi Ride Booking",
    summary: "Prototype of a ride and shipment app: book a scooter, auto, cab or truck, with a live driver app on the other side.",
    categories: ["Product", "Web"],
    url: "/demos/vandi",
    live: true,
    image: "/work/vandi.jpg",
  },
  {
    name: "Aksharam Learning App",
    summary: "Prototype learning app with live video classes, a shared whiteboard and chat, and every class saved to a library you can replay.",
    categories: ["Product", "Web"],
    url: "/demos/aksharam",
    live: true,
    image: "/work/aksharam.jpg",
  },
  {
    name: "Angadi Local Marketplace",
    summary: "Prototype of an OLX-style marketplace with a Live Market: ads from any district or country hit a live floor where buyers bid for 30 seconds, plus local listings, offers and chat.",
    categories: ["Product", "Web"],
    url: "/demos/angadi",
    live: true,
    image: "/work/angadi.jpg",
  },
  {
    name: "Catalystree",
    summary: "Website for a digital marketing, web design and video agency.",
    categories: ["Web"],
    url: "https://catalystree.com/",
    live: true,
    image: "/work/catalystree.jpg",
  },
  {
    name: "AX Ventures",
    summary: "Website for a startup accelerator that works alongside founders.",
    categories: ["Web"],
    url: "https://www.axventures.in/",
    live: true,
    image: "/work/axventures.jpg",
  },
  {
    name: "Meridian Freight",
    summary: "Concept: a freight tracking page with an interactive globe of ports and routes.",
    categories: ["Web"],
    url: "/demos/meridian",
    live: true,
    image: "/work/meridian.jpg",
  },
  {
    name: "Aurum Watches",
    summary: "Concept: a watch store with a 3D watch you can rotate and configure.",
    categories: ["Web"],
    url: "/demos/aurum",
    live: true,
    image: "/work/aurum.jpg",
  },
  {
    name: "Lumen EV Charging",
    summary: "Concept: an EV charging site with a 3D car you scroll around.",
    categories: ["Web"],
    url: "/demos/lumen",
    live: true,
    image: "/work/lumen.jpg",
  },
  {
    name: "Kyvorant",
    summary: "IPO investment platform with an installable app, market briefings and a blog.",
    categories: ["Product", "Web"],
    url: "https://kyvorant.com/",
    image: "/work/kyvorant.jpg",
  },
  {
    name: "Lune",
    summary: "Concept: a dating app with curated profiles, compatibility scores and an AI assistant.",
    categories: ["Product", "AI"],
    url: "/demos/lune",
    live: true,
    image: "/work/lune.jpg",
  },
  {
    name: "3D Corridor Gallery",
    summary: "Concept: scroll to walk down a wireframe corridor with our projects on every wall.",
    categories: ["Web"],
    url: "/demos/corridor",
    live: true,
    image: "/work/corridor.jpg",
  },
  {
    name: "ProjectLabsX",
    summary: "Our flagship: the AI lab site for our models, products and research.",
    categories: ["AI", "Web"],
    url: "https://www.projectlabsx.com/",
    live: true,
    image: "/work/projectlabsx.jpg",
  },
  {
    name: "PropXLabs",
    summary: "Trading education platform with courses and live sessions.",
    categories: ["Product", "Web", "Trading"],
    url: "https://propxlabs-frontend.vercel.app/",
    live: true,
    image: "/work/propxlabs.jpg",
  },
  {
    name: "Ring",
    summary: "Concept: a calling app with live captions, call screening and call summaries.",
    categories: ["Product", "AI"],
    url: "/demos/ring",
    live: true,
    image: "/work/ring.jpg",
  },
  {
    name: "Hardware Shop Billing App",
    summary: "Billing and lead tracking for a hardware shop, with Excel export.",
    categories: ["Product"],
    url: "/demos/hardware-billing",
    live: true,
    image: "/work/hardware-billing.jpg",
  },
  {
    name: "NovaTrend",
    summary: "Shopping site for fashion, tech and fitness products.",
    categories: ["Web"],
    url: "/demos/novatrend",
    live: true,
    image: "/work/novatrend.jpg",
  },
  {
    name: "Talk of Town",
    summary: "Ongoing project: we're actively working on their upcoming new website and mobile app.",
    categories: ["Brand", "Web", "Product"],
    image: "/work/talk-of-town.png",
  },
  {
    name: "Stuffsus Shop",
    summary: "Online store with product categories, search and cart.",
    categories: ["Web"],
    url: "/demos/stuffsus",
    live: true,
    image: "/work/stuffsus.jpg",
  },
  {
    name: "DEMO — E-Commerce",
    summary: "Demo online store with a product catalogue and cart.",
    categories: ["Web"],
    url: "https://e-commerce-ruby-iota-62.vercel.app/",
    live: true,
    image: "/work/ecommerce.jpg",
  },
  {
    name: "Kyvorant App",
    summary: "Web app to stake, earn and manage a crypto portfolio.",
    categories: ["Product", "Web"],
    url: "https://kyvorant.io/",
    live: true,
    image: "/work/kyvorant-io.jpg",
  },
  {
    name: "Heka Labs",
    summary: "Installable web app with phone and Google sign-in.",
    categories: ["AI", "Product"],
    url: "https://heka-data-chunk.vercel.app/",
    live: true,
    image: "/work/heka.jpg",
  },
  {
    name: "HEka MythOs",
    hidden: true,
    summary: "Market analysis AI for Nifty 50 and Bitcoin, with live signals and paper trading.",
    categories: ["AI", "Trading"],
    image: "/work/heka-mythos.jpg",
  },
  {
    name: "APEX Brain",
    hidden: true,
    summary: "BTCUSDT futures scalp analysis bot that reads live Binance data with a local AI model.",
    categories: ["AI", "Trading"],
  },
  {
    name: "BTC 5-Min Scalper",
    hidden: true,
    summary: "TradingView strategy using EMA, MACD, RSI and volume filters with ATR-based exits.",
    categories: ["Trading"],
  },
  {
    name: "Surya Communication",
    hidden: true,
    summary: "Business website for Surya Communication.",
    categories: ["Web"],
    url: "https://www.suryacommunication.com/",
  },
];

// Shown in their own section, with a copyright notice. Not part of the filters.
export const UNDER_CONSTRUCTION: Project[] = [
  {
    name: "All In One",
    summary: "EV app prototype: charging map, wallet, vehicle lookup, challans and insurance.",
    categories: ["Product"],
    url: "/demos/all-in-one",
    live: true,
    image: "/work/all-in-one.jpg",
  },
];
