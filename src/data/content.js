// Photos from Unsplash (free under the Unsplash License, attribution optional).
// The CDN lets us request any size, so we ask for a web-friendly width.
const u = (id, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const photos = {
  hero: u("photo-1506399558188-acca6f8cbf41", 1200), // server racks in a data center (imgix)
  server: u("photo-1698668975271-2ba9a323be6b"), // rack of servers with cabling
  network: u("photo-1544197150-b99a580bb7a8"), // blue network patch cable
  security: u("photo-1614064850003-13dbfd69fd11"), // padlock (FlyD)
  cloud: u("photo-1667984390538-3dea7a3fe33d"), // cloud computing render
  laptop: u("photo-1623177623442-979c1e42c255"), // laptop on desk (ergonofis)
  facilities: u("photo-1643123182527-3bd30840e7ed"), // CCTV camera (Franck V.)
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Solutions", href: "#solutions" },
  { label: "Services", href: "#services" },
  { label: "Partners", href: "#partners" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { value: 50, suffix: "+", label: "Enterprise clients served" },
  { value: 40, suffix: "+", label: "Certified vendor partners" },
  { value: 3, suffix: " yrs", label: "Industry experience" },
  { value: 99, suffix: "%", label: "Client retention rate" },
];

// Each item shows its `image`; if it fails to load, the SVG illustration is used instead.
export const solutions = [
  {
    icon: "server",
    image: photos.server,
    title: "Infrastructure & Servers",
    text: "Enterprise servers, storage and data center hardware, sized, configured and delivered ready to deploy.",
  },
  {
    icon: "network",
    image: photos.network,
    title: "Networking & Wireless",
    text: "Switching, routing, Wi-Fi and SD-WAN solutions that keep every site and branch securely connected.",
  },
  {
    icon: "shield",
    image: photos.security,
    title: "Cybersecurity",
    text: "Firewalls, endpoint protection and identity security bundled with licensing and expert configuration.",
  },
  {
    icon: "cloud",
    image: photos.cloud,
    title: "Cloud & Software",
    text: "Software licensing, Microsoft and cloud subscriptions, plus migration and optimisation support.",
  },
  {
    icon: "laptop",
    image: photos.laptop,
    title: "End-User Computing",
    text: "Laptops, desktops, printers and peripherals procured, imaged and supplied at scale.",
  },
  {
    icon: "power",
    image: photos.facilities,
    title: "Power & Facilities",
    text: "UPS, solar-backed power, structured cabling and surveillance for resilient business operations.",
  },
];

export const services = [
  {
    title: "Design & Consulting",
    text: "We assess your environment and design a right-sized technology roadmap before you spend a naira.",
  },
  {
    title: "Procurement & Supply",
    text: "Genuine products from authorised channels with competitive pricing, warranty and fast delivery.",
  },
  {
    title: "Deployment & Integration",
    text: "Certified engineers install, configure and integrate everything so it works from day one.",
  },
  {
    title: "Managed Support",
    text: "Proactive monitoring, maintenance contracts and SLA-backed helpdesk to keep teams productive.",
  },
];

export const partners = [
  "Dell Technologies",
  "HP Enterprise",
  "Cisco",
  "Microsoft",
  "Lenovo",
  "Fortinet",
  "Ubiquiti",
  "VMware",
  "Huawei",
  "APC by Schneider",
  "Hikvision",
  "Kaspersky",
];

export const process = [
  {
    step: "01",
    title: "Discover",
    text: "We listen, audit your current setup and define clear business goals.",
  },
  {
    step: "02",
    title: "Design",
    text: "Our architects specify the right hardware, software and licensing mix.",
  },
  {
    step: "03",
    title: "Deliver",
    text: "We source, configure and deploy with minimal disruption to your team.",
  },
  {
    step: "04",
    title: "Support",
    text: "Ongoing management, warranty handling and optimisation as you grow.",
  },
];

export const whyUs = [
  "Authorised reseller status across leading global vendors",
  "Certified engineers for design, deployment and support",
  "Bundled hardware, software and services under one contract",
  "Flexible financing and volume pricing for enterprises",
  "Single point of accountability from quote to support",
];

export const contact = {
  email: "grapetzatech@gmail.com",
  phone: "+234 8031571423",
};