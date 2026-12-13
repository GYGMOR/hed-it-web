import { site } from "@/lib/site";
import type { Dictionary } from "./de";
import type { FlowItem, IconItem, LegalSection, Mark, Package, Reference, Service, Testimonial, TitledText } from "./types";

const services: Service[] = [
  {
    slug: "web",
    number: "01",
    title: "Web Development",
    heroTitle: "Websites\n*that perform.*",
    short: "Custom websites and web apps built with React and Next.js: fast, secure and flawless on every device.",
    intro:
      "From landing pages to complex portals: we build websites and web applications with clean code, short loading times and a design that fits your brand. No site builder, but handcrafted work with state-of-the-art frameworks.",
    price: "from CHF 1,500",
    tags: ["React", "Next.js", "TypeScript", "E-commerce"],
    image: "laptopCode",
    imageAlt: "Laptop with source code on a bright desk",
    image2: "devMonitors",
    image2Alt: "Developer working on several screens",
    items: [
      { title: "Landing pages & company websites", text: "Clearly structured sites that convince and turn visitors into enquiries." },
      { title: "Web applications & portals", text: "Booking systems, customer portals and internal tools, tailored to your processes." },
      { title: "E-commerce & online shops", text: "Products, cart, payment with TWINT and card and order management from a single source." },
      { title: "Progressive web apps (PWA)", text: "Websites that feel like apps: installable, fast and usable offline." },
      { title: "CMS: edit your own content", text: "Change copy, images and news yourself, no coding skills required." },
      { title: "Performance & accessibility", text: "Optimised for Core Web Vitals and accessible to everyone." },
    ],
    benefits: [
      "Fixed price with no hidden hours",
      "Perfect on smartphone, tablet and desktop",
      "Fast loading times and a solid SEO foundation",
      "Privacy compliant under the Swiss FADP and GDPR",
    ],
    tools: ["React", "Next.js", "TypeScript", "Node.js", "Tailwind CSS", "Vite", "PostgreSQL", "Stripe"],
    metaDescription:
      "Web development by hed-it from Seengen (Aargau): custom websites, web apps and online shops built with React and Next.js. Fixed prices from CHF 1,500.",
  },
  {
    slug: "cloud",
    number: "02",
    title: "Cloud & Hosting",
    heroTitle: "Your infrastructure.\n*Run worry-free.*",
    short: "Managed hosting on Hetzner, Microsoft 365 and email: set up, monitored and backed up.",
    intro:
      "Scalable infrastructure on servers in Switzerland and Germany. We set up, monitor and keep your cloud running, so you don’t have to think about it.",
    price: "from CHF 189 / year",
    tags: ["Hetzner", "Microsoft 365", "Backups", "Monitoring"],
    image: "serverRack",
    imageAlt: "Server rack with neatly routed network cables",
    image2: "serverWalk",
    image2Alt: "Two technicians with a laptop in a data centre",
    items: [
      { title: "Managed hosting on Hetzner", text: "ISO-certified data centres, updates and maintenance included." },
      { title: "Microsoft 365 migration & setup", text: "Mailboxes, Teams and SharePoint set up or migrated seamlessly." },
      { title: "SSL, backups & monitoring", text: "Automatic certificates, daily backups and round-the-clock monitoring." },
      { title: "Domain & email management", text: "Domains, DNS and email addresses, properly managed and documented." },
      { title: "Cloud migration", text: "We move your existing infrastructure to the cloud without downtime." },
      { title: "Deployment & automation", text: "Docker, CI/CD with GitHub Actions and reproducible server setups." },
    ],
    benefits: [
      "Data in ISO-certified data centres",
      "Outages spotted before your customers notice",
      "Daily backups with fast recovery",
      "One contact for servers, domains and email",
    ],
    tools: ["Hetzner Cloud", "Microsoft 365", "Docker", "Caddy", "Linux", "GitHub Actions", "PostgreSQL", "Let’s Encrypt"],
    metaDescription:
      "Cloud & hosting by hed-it: managed hosting on Hetzner, Microsoft 365 migration, SSL, backups and monitoring. From CHF 189 per year.",
  },
  {
    slug: "seo",
    number: "03",
    title: "SEO & Visibility",
    heroTitle: "Get found.\n*By the right people.*",
    short: "Technical SEO, content and Core Web Vitals, so people find you on Google.",
    intro:
      "What good is the most beautiful website if nobody finds it? We make sure you are visible on Google, technically and in terms of content, and show you every month what it achieves.",
    price: "from CHF 800",
    tags: ["Technical SEO", "Keywords", "Core Web Vitals", "Local SEO"],
    image: "analytics",
    imageAlt: "Laptop with an open analytics dashboard",
    image2: "meetingDuo",
    image2Alt: "Two women discussing results on a laptop",
    items: [
      { title: "Technical & on-page SEO", text: "Clean structure, metadata, internal linking and fast loading times." },
      { title: "Keyword research & strategy", text: "We find out what your customers are really searching for." },
      { title: "Core Web Vitals", text: "Measurably faster pages that Google and visitors love alike." },
      { title: "Local SEO", text: "Visible in your region, including your Google Business Profile." },
      { title: "Structured data", text: "Schema.org and sitemaps, so Google understands your content." },
      { title: "Monthly reports", text: "Clear insights instead of jargon." },
    ],
    benefits: [
      "More qualified enquiries via Google",
      "Measurable results in clear reports",
      "Lasting rankings instead of short-term tricks",
      "Visibility in your region",
    ],
    tools: ["Google Search Console", "Google Analytics 4", "PageSpeed Insights", "Lighthouse", "Schema.org", "Google Business Profile"],
    metaDescription:
      "SEO & visibility by hed-it: technical SEO, keyword strategy, Core Web Vitals and local SEO for Swiss SMEs. From CHF 800.",
  },
  {
    slug: "security",
    number: "04",
    title: "IT Security",
    heroTitle: "Security,\n*before anything happens.*",
    short: "Audits, access control, monitoring and FADP compliance: we close gaps before anyone finds them.",
    intro:
      "Cyber attacks hit SMEs too. We analyse your digital assets, close gaps and set up monitoring before anything happens. Explained in plain language and implemented pragmatically.",
    price: "on request",
    tags: ["Audits", "Firewall", "Monitoring", "FADP"],
    image: "securityLaptop",
    imageAlt: "Person working on a laptop with a security notice on screen",
    image2: "network",
    image2Alt: "Network switch with blue cables",
    items: [
      { title: "Security audits & pentesting", text: "We check websites, servers and accounts for vulnerabilities." },
      { title: "Firewall & access control", text: "Only those who should get in: firewalls, VPN and clear permissions." },
      { title: "24/7 monitoring & alerting", text: "Anomalies are detected and reported immediately." },
      { title: "Backup & disaster recovery plan", text: "So you can get back to work quickly after an incident." },
      { title: "Two-factor & password policies", text: "Simple measures with a big impact for the whole team." },
      { title: "GDPR / FADP compliance", text: "Data protection implemented properly, legally and technically." },
    ],
    benefits: [
      "Close gaps before they are exploited",
      "Clear priorities instead of scaremongering",
      "Legally compliant under the FADP and GDPR",
      "Sleep well thanks to round-the-clock monitoring",
    ],
    tools: ["Microsoft Defender", "Entra ID", "MFA / 2FA", "WireGuard VPN", "Uptime monitoring", "Let’s Encrypt"],
    metaDescription:
      "IT security by hed-it: security audits, firewall, access control, 24/7 monitoring and FADP compliance for SMEs in Switzerland.",
  },
  {
    slug: "support",
    number: "05",
    title: "IT Consulting & Support",
    heroTitle: "Personal advice.\n*Fast help.*",
    short: "IT strategy, software selection, training and ticket-based support, without agency overhead.",
    intro:
      "Personal IT consulting without agency overhead. You get direct answers, a clear plan and someone who is still there after the project, with a response time of under four hours.",
    price: "from CHF 150 / hr",
    tags: ["Strategy", "Training", "Tickets", "Maintenance"],
    image: "consultation",
    imageAlt: "Consultation at a table with a laptop",
    image2: "headset",
    image2Alt: "Support agent with a headset at a computer",
    items: [
      { title: "IT strategy & roadmap", text: "Where are you, where do you want to go and what is the most sensible next step?" },
      { title: "Software selection & rollout", text: "Find the right solution, set it up and introduce it properly." },
      { title: "Staff training", text: "Clear training so your team works safely and efficiently." },
      { title: "Ticket-based support", text: "Log requests in the customer portal and track their status at any time." },
      { title: "Remote & on site", text: "Fast help via remote support or in person in Aargau and the surrounding area." },
      { title: "Maintenance contracts", text: "Predictable costs for updates, changes and monitoring." },
    ],
    benefits: [
      "Response time under 4 hours",
      "One dedicated contact",
      "Transparent billing without surprises",
      "Help that stays after the project",
    ],
    tools: ["Microsoft 365", "Teams", "SharePoint", "Customer portal", "Remote support", "Documentation"],
    metaDescription:
      "IT consulting & support by hed-it in Seengen (Aargau): IT strategy, software rollout, training and ticket-based support. Response time under 4 hours.",
  },
  {
    slug: "apps",
    number: "06",
    title: "Mobile & Apps",
    heroTitle: "Apps that\n*feel native.*",
    short: "Apps for iOS and Android with React Native: one codebase, two platforms.",
    intro:
      "Mobile first is no longer a trend, it’s the standard. We build apps for iOS and Android that feel like native applications and guide you all the way into the App Store.",
    price: "from CHF 8,000",
    tags: ["React Native", "iOS", "Android", "Push"],
    image: "mobileApp",
    imageAlt: "Hand holding a smartphone with an app, laptop in the background",
    image2: "appDesign",
    image2Alt: "Smartphone showing an app design above a laptop",
    items: [
      { title: "React Native cross-platform", text: "One codebase for iOS and Android saves time and money." },
      { title: "App Store & Google Play", text: "We handle submission, approval and updates." },
      { title: "Push notifications", text: "Reach your customers at the right moment." },
      { title: "API integration & backend", text: "Connection to your existing systems or a brand-new backend." },
      { title: "Offline features", text: "The app works reliably even without reception." },
      { title: "Maintenance & further development", text: "New features and updates for new OS versions." },
    ],
    benefits: [
      "One codebase for iOS and Android",
      "Native performance and usability",
      "Guidance all the way into the App Store",
      "Scales as your business grows",
    ],
    tools: ["React Native", "Expo", "TypeScript", "Node.js", "REST APIs", "JWT auth"],
    metaDescription:
      "App development by hed-it: apps for iOS and Android with React Native, including backend, push notifications and App Store submission.",
  },
];

const flow: FlowItem[] = [
  { title: "First meeting", text: "Free and without obligation: clarifying goals and requirements.", image: "consultation", alt: "Consultation at a table with a laptop" },
  { title: "Concept", text: "Structure, features and a clear fixed price.", image: "presenting", alt: "Presenting a concept to the team" },
  { title: "Design", text: "A look that fits your brand.", image: "productScreens", alt: "Monitor showing digital product designs" },
  { title: "Development", text: "Clean code with regular progress updates.", image: "devMonitors", alt: "Developer at several screens" },
  { title: "Infrastructure", text: "Hosting, backups and monitoring, set up securely.", image: "serverWalk", alt: "Technicians with a laptop in a data centre" },
  { title: "Launch", text: "Live on every device, with documentation and handover.", image: "laptopCode", alt: "Laptop with source code" },
  { title: "Seengen, Aargau", text: "Our base on Lake Hallwil.", image: "hallwilLake", alt: "Boathouse and harbour on Lake Hallwil" },
];

const why: IconItem[] = [
  { icon: "user", title: "Personal contact", text: "You always speak to the person building your project. No handing off, no call centres." },
  { icon: "tag", title: "Fixed-price guarantee", text: "What’s in the quote is what you pay. No hidden hours, no extra charges." },
  { icon: "clock", title: "Response time under 4 hours", text: "Fast help when it matters, via ticket, email or phone." },
  { icon: "shield", title: "Swiss quality", text: "Care, reliability and data protection to Swiss standards." },
  { icon: "layers", title: "Everything from one source", text: "Website, hosting, email and support from one partner, perfectly aligned." },
  { icon: "headset", title: "Long-term support included", text: "We’re still there after launch, with maintenance and a customer portal." },
];

const comparisonRows: { label: string; marks: Mark[] }[] = [
  { label: "Personal contact", marks: ["yes", "partial", "no"] },
  { label: "Swiss quality standards", marks: ["yes", "partial", "no"] },
  { label: "Fair, transparent prices", marks: ["yes", "no", "yes"] },
  { label: "100% custom solution", marks: ["yes", "yes", "no"] },
  { label: "Response time under 4 hours", marks: ["yes", "no", "partial"] },
  { label: "Long-term support included", marks: ["yes", "partial", "no"] },
  { label: "No agency overhead", marks: ["yes", "no", "partial"] },
];

const references: Reference[] = [
  {
    slug: "vierkorken",
    client: "Vierkorken",
    title: "Exclusive online wine shop",
    text: "Custom e-commerce shop focused on premium wines, with a loyalty club, events and automated inventory management.",
    industry: "Wine trade",
    tags: ["Web design", "React", "E-commerce", "Customer account"],
    url: "https://vierkorken.ch/",
    image: "refVierkorken",
  },
  {
    slug: "metallwerk",
    client: "Metallwerk Swiss",
    title: "Modern metalwork presence",
    text: "Showcasing demanding metal construction projects with a focus on design, references and technical excellence.",
    industry: "Metal construction",
    tags: ["Web design", "Portfolio", "SEO"],
    url: "https://gygmor.github.io/Metallwerk/",
    image: "refMetallwerk",
  },
  {
    slug: "kaeserei",
    client: "Käserei Seetal",
    title: "Traditional craftsmanship",
    text: "Digital presence for a traditional Swiss cheese dairy, showcasing regional products and the online shop.",
    industry: "Food",
    tags: ["Web development", "Local SEO", "CMS"],
    url: "https://gygmor.github.io/kaeserei-seetal/",
    image: "refKaeserei",
  },
  {
    slug: "cleanflow",
    client: "Baumann Reinigungssysteme",
    title: "Professional cleaning systems",
    text: "Modern website for a cleaning company with an interactive enquiry form and a clear service overview.",
    industry: "Services",
    tags: ["Frontend", "UX/UI", "Service app"],
    url: "https://gygmor.github.io/clean-flow/",
    image: "refCleanflow",
  },
];

const testimonials: Testimonial[] = [
  {
    quote: "Joel rebuilt our entire web presence from scratch. The site is fast, looks professional and our customers love it.",
    name: "Vierkorken GmbH",
    role: "Hospitality & wine trade",
    initials: "VK",
  },
  {
    quote: "Easy collaboration, fast delivery and always reachable. Our new website has noticeably increased enquiries.",
    name: "Metallwerk Swiss",
    role: "Metalworking & industry",
    initials: "MS",
  },
  {
    quote: "Simply excellent. Joel understood exactly what we wanted and delivered it perfectly. Highly recommended!",
    name: "Bäckerei Bamann",
    role: "Traditional bakery",
    initials: "BB",
  },
];

const packages: Package[] = [
  {
    name: "Starter",
    price: "CHF 1,500",
    note: "Fixed price, one-off",
    text: "For freelancers and small businesses",
    features: ["Landing page (1–3 pages)", "Responsive design", "Contact form", "SSL certificate", "Google-ready (basic SEO)"],
    cta: "Choose Starter",
  },
  {
    name: "Business",
    price: "CHF 3,500",
    note: "Fixed price, one-off",
    text: "For growing SMEs with higher demands",
    features: ["Company website (5–15 pages)", "CMS: edit content yourself", "SEO Pro", "Hosting CHF 189 / year", "Basic maintenance CHF 49 / mo."],
    cta: "Choose Business",
    highlight: "Recommended",
  },
  {
    name: "Enterprise",
    price: "from CHF 8,000",
    note: "Fixed price after concept",
    text: "For complex projects and web applications",
    features: ["Custom web app / portal", "API integration with third-party systems", "Custom design & animations", "Dedicated support", "Response time under 4 hours"],
    cta: "Enquire",
  },
];

const imprint: LegalSection[] = [
  {
    title: "Company details",
    paragraphs: [
      `${site.name}<br/>Owner: ${site.owner}<br/>${site.address.street ? `${site.address.street}<br/>` : ""}${site.address.zip} ${site.address.city}, Canton of ${site.address.cantonName}<br/>Switzerland`,
      `Email: <a href="mailto:${site.email}">${site.email}</a>${site.phone ? `<br/>Phone: <a href="tel:${site.phone.replace(/\s/g, "")}">${site.phone}</a>` : ""}<br/>Web: <a href="${site.url}">${site.domain}</a>`,
    ],
  },
  {
    title: "Responsible for content",
    paragraphs: [`${site.owner} (owner)<br/>Email: <a href="mailto:${site.email}">${site.email}</a>`],
  },
  {
    title: "Disclaimer",
    paragraphs: [
      `${site.name} assumes no liability for the timeliness, accuracy, completeness or quality of the information provided. Liability claims against ${site.name} for material or immaterial damage caused by the use or non-use of the information provided are excluded.`,
      "All offers are non-binding. We expressly reserve the right to change, supplement or delete parts of the pages or the entire offer without separate notice, or to discontinue publication temporarily or permanently.",
    ],
  },
  {
    title: "External links",
    paragraphs: [
      "This website contains links to external third-party websites over whose content we have no control. The respective provider or operator is always responsible for the content of linked pages. The linked pages were checked for possible legal violations at the time of linking; no unlawful content was apparent.",
    ],
  },
  {
    title: "Copyright",
    paragraphs: [
      `The content and works created by ${site.name} on these pages are subject to Swiss copyright law. Reproduction, editing, distribution and any kind of use beyond the limits of copyright law require the written consent of the respective author or creator.`,
    ],
  },
  {
    title: "Image credits",
    paragraphs: [
      'Photos: <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer">Unsplash</a> (Unsplash License). Reference images: screenshots of the respective client websites.',
    ],
  },
  {
    title: "Applicable law and place of jurisdiction",
    paragraphs: [`Swiss law applies exclusively. The place of jurisdiction is ${site.address.city}, Canton of ${site.address.cantonName}, Switzerland.`],
  },
];

const privacy: LegalSection[] = [
  {
    title: "1. Controller",
    paragraphs: [
      `The controller responsible for data processing on this website is:<br/>${site.name}, ${site.owner}, ${site.address.street ? `${site.address.street}, ` : ""}${site.address.zip} ${site.address.city}, Switzerland<br/>Email: <a href="mailto:${site.email}">${site.email}</a>`,
      "This privacy policy is based on the Swiss Federal Act on Data Protection (FADP) and, where applicable, the EU General Data Protection Regulation (GDPR).",
    ],
  },
  {
    title: "2. Principles",
    paragraphs: [
      "We process personal data only within the scope of applicable law, as little as possible and only for as long as necessary for the respective purpose. We do not sell personal data.",
    ],
  },
  {
    title: "3. Visiting the website (server log files)",
    paragraphs: ["When you visit our website, our hosting provider automatically stores technical information transmitted by your browser. This includes:"],
    list: ["IP address of the requesting device", "date and time of access", "page or file requested", "browser type, operating system and referrer URL"],
  },
  {
    title: "",
    paragraphs: [
      "This data is used exclusively to operate the website securely and reliably. It is not combined with other data sources and is deleted after a short period.",
    ],
  },
  {
    title: "4. Contact and price calculator",
    paragraphs: [
      "If you contact us by email, phone or via the contact form, we process your details (e.g. name, company, email address, phone number and message) to answer your enquiry and, if applicable, prepare a quote. We do not pass this data on without your consent.",
      "Your configuration in the fixed-price calculator is stored only locally in your browser and is only transmitted when you actively request a quote.",
    ],
  },
  {
    title: "5. Customer portal",
    paragraphs: [
      "To provide the customer portal, we process your account details (name, company, email address, billing address), your quotes, contracts, invoices and support tickets, as well as technical login data. Sign-in is encrypted; if you wish, you can additionally protect your account with two-factor authentication.",
      "Online invoice payments are processed by Stripe (Stripe Payments Europe Ltd., Ireland). Your payment details are processed directly by Stripe and are not stored on our servers.",
    ],
  },
  {
    title: "6. Cookies and local storage",
    paragraphs: [
      "This website does not use tracking or marketing cookies or analytics tools. Should this change, we will update this privacy policy and obtain your consent where required.",
      "Your display preference (light/dark), the calculator configuration and, in the customer portal, your sign-in token are stored only locally in your browser (local or session storage).",
    ],
  },
  {
    title: "7. External content and services",
    paragraphs: [
      "Some images are loaded via the content delivery network of Unsplash (Unsplash Inc., USA). Your IP address is transmitted to Unsplash so the images can be delivered to your browser.",
      "Fonts are served locally from our server. No connection to Google Fonts is made.",
      "If you click the link to Google Maps, you leave our website. Google’s privacy policy then applies.",
      "Website check: if you use this feature, the web address you enter is sent to Google’s PageSpeed Insights API (Google LLC, USA), which analyses the page. Your IP address is also transmitted to Google.",
      "Appointment booking: a booking calendar (e.g. Cal.com, Cal.com, Inc., USA) is only loaded when you actively click “Load calendar”. Any details you enter when booking are then processed by that provider.",
    ],
  },
  {
    title: "8. Data security",
    paragraphs: [
      "We take appropriate technical and organisational measures to protect your data against loss, misuse and unauthorised access. The website is transmitted in encrypted form (HTTPS). Our servers are located in ISO-certified data centres in Switzerland and Germany.",
    ],
  },
  {
    title: "9. Your rights",
    paragraphs: ["Within the scope of applicable data protection law, you have in particular the right to:"],
    list: [
      "information about the data processed about you",
      "correction of inaccurate data",
      "deletion or restriction of processing",
      "release or transfer of your data",
      "withdrawal of consent given",
    ],
  },
  {
    title: "",
    paragraphs: [
      `To exercise these rights, contact <a href="mailto:${site.email}">${site.email}</a>. You also have the right to lodge a complaint with the Federal Data Protection and Information Commissioner (FDPIC).`,
    ],
  },
  {
    title: "10. Changes",
    paragraphs: ["We may amend this privacy policy at any time. The version published on this website applies."],
  },
];

const agb: LegalSection[] = [
  {
    title: "1. Scope and contracting parties",
    paragraphs: [
      `These General Terms and Conditions (GTC) apply to all contracts between<br/>${site.name}, ${site.owner}, ${site.address.street ? `${site.address.street}, ` : ""}${site.address.zip} ${site.address.city}, Canton of ${site.address.cantonName}, Switzerland, email: <a href="mailto:${site.email}">${site.email}</a><br/>and customers (natural or legal persons) who obtain IT services, web development, cloud solutions or other services from ${site.name}.`,
      `Deviating, conflicting or supplementary terms of the customer do not become part of the contract unless ${site.name} expressly agrees to their validity in writing.`,
    ],
  },
  {
    title: "2. Services",
    paragraphs: [`${site.name} provides IT services, in particular:`],
    list: [
      "concept, design and development of websites and web applications",
      "cloud migration and infrastructure setup (Hetzner, Microsoft 365)",
      "IT support, maintenance and monitoring",
      "IT consulting services",
      "hosting and operation of web applications",
    ],
  },
  {
    title: "",
    paragraphs: [
      `The exact scope of services is set out in the individual offer or quote. ${site.name} may delegate parts of the services to qualified subcontractors but remains responsible to the customer.`,
    ],
  },
  {
    title: "3. Offers and conclusion of contract",
    paragraphs: [
      `Quotes and offers from ${site.name} are subject to change and non-binding unless expressly stated otherwise. A quote is valid for 30 days from the date of issue unless another period is stated.`,
      "The contract is concluded by:",
    ],
    list: [
      `written or electronic order confirmation by ${site.name},`,
      "digital signature of the quote by the customer (e.g. in the customer portal), or",
      `commencement of performance by ${site.name} following the customer’s order.`,
    ],
  },
  {
    title: "4. Prices and terms of payment",
    paragraphs: [
      "All prices are in Swiss francs (CHF) plus statutory VAT, unless expressly stated as gross prices.",
      "Payment terms:",
    ],
    list: [
      "Invoices are payable within 30 days of the invoice date without deduction.",
      `For projects over CHF 5,000, ${site.name} may request a down payment of up to 50%.`,
      "In the event of late payment, default interest of 5% p.a. will be charged.",
    ],
  },
  {
    title: "",
    paragraphs: ["One-off services are invoiced on completion; recurring services (hosting, maintenance) are invoiced monthly or annually in advance."],
  },
  {
    title: "5. Delivery, acceptance and notice of defects",
    paragraphs: [
      `Delivery dates and deadlines are binding if they have been designated as such in writing. ${site.name} is entitled to make partial deliveries.`,
      "After delivery, the customer has 10 working days to inspect the work and report any defects in writing. Obvious defects that are apparent on careful inspection must be reported immediately, at the latest 5 working days after delivery. Late notices are excluded.",
      "The work is deemed accepted when the customer uses it productively or the notice period expires unused.",
    ],
  },
  {
    title: "6. Customer’s duty to cooperate",
    paragraphs: [
      `The customer provides ${site.name} in good time with all required documents, access data, content and information. Delays caused by a lack of cooperation extend agreed deadlines accordingly; any additional costs are borne by the customer.`,
    ],
  },
  {
    title: "7. Intellectual property and rights of use",
    paragraphs: [
      `Upon full payment of the agreed fee, ${site.name} grants the customer a non-exclusive, perpetual right to use the works created specifically for them.`,
      `The following remain the property of ${site.name} or third parties:`,
    ],
    list: ["reusable code libraries, frameworks and templates", "internally developed tools and processes", "open-source components (subject to their own licences)"],
  },
  {
    title: "",
    paragraphs: [
      `The customer warrants that content they provide (texts, images, logos) is free of third-party rights and indemnifies ${site.name} against any related claims.`,
    ],
  },
  {
    title: "8. Warranty",
    paragraphs: [
      `${site.name} warrants that the services provided comply with the agreed specification. The warranty period is 12 months from acceptance. Impairments caused by improper use, changes made by the customer or problems caused by third-party software are not considered defects.`,
      "The warranty is limited to rectification. If rectification fails twice, the customer may demand a price reduction or withdraw from the contract.",
    ],
  },
  {
    title: "9. Limitation of liability",
    paragraphs: [
      `${site.name} is liable for direct damage resulting from a culpable breach of material contractual obligations, limited to the damage typically foreseeable under the contract and to a maximum of the invoice value of the respective service.`,
      "Any liability for the following damage is excluded to the extent permitted by law:",
    ],
    list: [
      "indirect damage, consequential damage, loss of profit",
      "data loss (the customer is responsible for regular backups unless a backup service has been agreed)",
      "damage caused by force majeure or hacker attacks despite appropriate security measures",
      "damage caused by faulty third-party products or open-source software",
    ],
  },
  {
    title: "",
    paragraphs: ["The above limitation of liability does not apply in cases of intent or gross negligence."],
  },
  {
    title: "10. Term and termination",
    paragraphs: [
      "Project contracts end with acceptance of the agreed service.",
      "Ongoing contracts (hosting, maintenance, support) run for the agreed term and are then automatically renewed for the same period unless terminated in writing with 30 days’ notice before the end of the term.",
      "Extraordinary termination for good cause is possible for both parties at any time. Good cause includes in particular payment arrears of more than 60 days, a serious breach of contract or the insolvency of a party.",
    ],
  },
  {
    title: "11. Confidentiality",
    paragraphs: [
      "Both parties undertake to treat confidential information of the other party, in particular trade secrets, technical data and customer data, as confidential and not to disclose it to third parties. This obligation continues after the end of the contract.",
    ],
  },
  {
    title: "12. Data protection",
    paragraphs: [
      "Personal data is processed in accordance with our privacy policy, the Swiss Federal Act on Data Protection (FADP) and, where applicable, the GDPR. Both parties undertake to comply with the applicable data protection laws.",
    ],
  },
  {
    title: "13. Applicable law and place of jurisdiction",
    paragraphs: [
      "These GTC and all contracts concluded between the parties are governed exclusively by Swiss law, excluding the provisions of private international law and the UN Convention on Contracts for the International Sale of Goods (CISG).",
      `The exclusive place of jurisdiction is ${site.address.city}, Canton of ${site.address.cantonName}, Switzerland. ${site.name} is also entitled to take legal action against the customer at their place of residence or registered office.`,
    ],
  },
  {
    title: "14. Severability and amendments",
    paragraphs: [
      "Should individual provisions of these GTC be or become invalid or unenforceable, the remaining provisions remain unaffected. The invalid provision shall be replaced by a valid provision that comes closest to its economic purpose.",
      `${site.name} reserves the right to amend these GTC at any time. Changes will be communicated to the customer in writing or by email with 30 days’ notice. If the customer does not object within 14 days, the amended GTC are deemed accepted.`,
    ],
  },
  {
    title: "Note",
    paragraphs: ["This English version is a courtesy translation. In case of discrepancies, the German version shall prevail."],
  },
];

const en: Dictionary = {
  meta: {
    siteTitle: "hed-it – Web development, cloud & IT support from Seengen (Aargau)",
    siteDescription:
      "hed-it from Seengen in the canton of Aargau: custom websites and web apps, cloud & hosting, SEO, IT security and personal IT support. Fixed prices, Swiss quality.",
    servicesTitle: "Services",
    servicesDescription:
      "Web development, cloud & hosting, SEO, IT security, IT consulting & support and mobile apps: all hed-it services and fixed prices at a glance.",
    referencesTitle: "References",
    referencesDescription: "Selected projects by hed-it: online shops, company websites and web apps for Swiss businesses.",
    aboutTitle: "About",
    aboutDescription: "hed-it is an owner-managed IT company from Seengen in the canton of Aargau. Personal, local, Switzerland-wide.",
    contactTitle: "Contact",
    contactDescription: "Free first meeting with hed-it in Seengen (Aargau): tell us about your project. We’ll get back to you personally.",
    imprintTitle: "Legal notice",
    privacyTitle: "Privacy",
    agbTitle: "Terms",
    agbDescription: "General Terms and Conditions of hed-it.",
    estimatorTitle: "Fixed-price calculator",
    estimatorDescription: "Configure your web project and see the fixed price live: website, online shop or web app including hosting and maintenance.",
    checkTitle: "Website check",
    checkDescription: "Free website check: test your site’s loading speed, mobile friendliness, SEO and accessibility in seconds.",
  },
  nav: {
    home: "Home",
    services: "Services",
    references: "References",
    about: "About",
    contact: "Contact",
    cta: "Start a project",
    login: "Login",
    portal: "Customer portal",
    menu: "Menu",
    close: "Close",
    language: "Language",
    switchTo: "Deutsch",
    skip: "Skip to content",
    homeLabel: "hed-it – go to homepage",
    servicesOverview: "View all services",
    reachUs: "Write to us",
    estimator: "Calculator",
    check: "Website check",
  },
  theme: { label: "Appearance", light: "Light", dark: "Dark", system: "Auto" },
  brand: {
    slogan: "Innovative IT Solutions",
    label: "Our mark",
    title: "One arrow.\n*One goal.*",
    text: "Our mark is an arrow made of circuit traces. It stands for what we do: combining technology and experience to get you straight to your goal.",
    parts: [
      { title: "Experience", text: "The fletching gives direction and stability: more than five years of hands-on web and IT work." },
      { title: "Technology", text: "Circuit traces with nodes: modern technologies, cleanly connected." },
      { title: "Focus", text: "The shaft stays on course: clear plans instead of detours." },
      { title: "Your goal", text: "The tip points forward: solutions that really work." },
    ] as TitledText[],
  },
  common: {
    learnMore: "Learn more",
    allServices: "All services",
    contactUs: "Get in touch",
    backHome: "Back to home",
    scroll: "Scroll",
    of: "of",
    view: "View",
    visit: "Visit",
    available: "Currently available for new projects",
  },
  home: {
    hero: {
      meta: ["IT partner for SMEs", "Seengen, Canton of Aargau"],
      title: "IT that simply\n*works.*",
      srTitle: "hed-it – web development, cloud and IT support from Seengen: ",
      text: "Outstanding web development, scalable cloud solutions and first-class support. We guide you from the first idea to stable operation, personally and at a fixed price.",
      primary: "Calculate your project",
      secondary: "Our services",
      imageAlt: "Two developers working with focus at computers in a bright office",
      cards: {
        monitorTitle: "Monitoring",
        monitorStatus: "All systems online",
        monitorMetric: "Uptime over the last 90 days",
        ticketTitle: "Ticket #1048 resolved",
        ticketText: "Customer portal · 12 minutes ago",
      },
    },
    marquee: ["React", "TypeScript", "Next.js", "Node.js", "Docker", "Hetzner Cloud", "Microsoft 365", "PostgreSQL", "Tailwind", "GitHub Actions", "Linux", "Stripe"],
    intro: {
      label: "Behind the scenes",
      text: "As an owner-managed company, we put our name behind the quality of every project. To us, IT isn’t a cost factor, it’s your competitive edge.",
      link: "More about us",
    },
    services: {
      label: "Services",
      title: "Everything from one source.\n*From idea to operation.*",
      text: "We combine strategic thinking with technical excellence to create solutions that really work.",
    },
    flow: {
      label: "Insights",
      title: "How a project\n*comes together.*",
      text: "Transparent, structured and always in dialogue with you. Seven stages, from the first meeting to stable operation.",
      endTitle: "Your project is next.",
      endButton: "Start a project",
      items: flow,
    },
    showcase: {
      label: "Live showcase",
      title: "What we\n*build for you.*",
      steps: [
        { title: "Websites that perform.", text: "Fast, perfect on smartphones and designed for your brand, so visitors become customers." },
        { title: "Shops that sell.", text: "Products, cart and payment with TWINT or card: a frictionless shopping experience." },
        { title: "Cloud that just runs.", text: "Hosting, backups and round-the-clock monitoring. We spot outages before your customers do." },
        { title: "Support that answers.", text: "Log requests in the customer portal and follow their status live, with a response in under four hours." },
      ] as TitledText[],
    },
    references: {
      label: "References",
      title: "Real projects.\n*Real results.*",
      text: "A selection of our latest work for businesses across Switzerland.",
      all: "All references",
    },
    tools: {
      label: "Free tools",
      title: "Try it\n*for yourself.*",
      text: "Two tools that give you clarity in seconds. Free and without obligation.",
      estimatorTitle: "Fixed-price calculator",
      estimatorText: "Configure your project and see the price live. No hidden costs.",
      estimatorButton: "Calculate now",
      checkTitle: "Website check",
      checkText: "How fast and how easy to find is your website? Find out instantly.",
      checkButton: "Check website",
      chips: ["Landing page", "Website", "Online shop", "Hosting", "Maintenance"],
    },
  },
  process: {
    label: "Process",
    aside: "4 steps",
    title: "How we work.\n*Transparently.*",
    text: "Transparent, structured and always in dialogue with you. You always know where your project stands.",
    steps: [
      { title: "Consultation", text: "Free first meeting: we analyse your requirements and goals, without pressure." },
      { title: "Concept & quote", text: "Detailed project plan with clear milestones and a transparent fixed price." },
      { title: "Development", text: "Agile delivery with regular updates: you see progress in real time." },
      { title: "Launch & support", text: "Professional deployment, handover with documentation and long-term support." },
    ] as TitledText[],
  },
  why: {
    label: "Why hed-it",
    aside: "What you can expect",
    title: "What you can\n*rely on.*",
    text: "Why more and more Swiss SMEs choose hed-it.",
    items: why,
    stats: [
      { value: 25, suffix: "+", label: "Projects completed" },
      { value: 100, suffix: "%", label: "Customer satisfaction" },
      { value: 24, suffix: "/7", label: "Support & monitoring" },
      { value: 5, suffix: "+", label: "Years of experience" },
    ],
  },
  comparison: {
    label: "Comparison",
    title: "hed-it\n*compared.*",
    text: "Why more and more Swiss SMEs choose hed-it.",
    feature: "Feature",
    columns: ["hed-it", "Large agency", "Freelancer platform"],
    rows: comparisonRows,
    legend: { yes: "Yes", partial: "Depends on provider", no: "No" } as Record<Mark, string>,
  },
  testimonials: {
    label: "Testimonials",
    title: "What our\n*clients say.*",
    text: "Real projects, real results, from businesses across Switzerland.",
    items: testimonials,
  },
  pricing: {
    label: "Packages",
    title: "Transparent. Fixed price.\n*Clear.*",
    text: "All prices are fixed prices: no hidden hours, no extra charges.",
    packages,
    footnote: "All prices in CHF. Not subject to VAT. Custom configuration in the calculator.",
  },
  cta: {
    label: "Contact",
    title: "Ready for\n*your project?*",
    text: "Free first meeting: no obligation, direct and without agency overhead.",
    button: "Get in touch",
    secondary: "Calculate now",
    or: "Or write to",
  },
  faq: {
    label: "FAQ",
    aside: "FAQ",
    title: "Frequently asked\n*questions.*",
    text: "Everything you need to know, honest and direct.",
    items: [
      {
        title: "How much does a professional website cost?",
        text: "It depends on the scope: a landing page starts at CHF 1,500, a company website at CHF 3,500 and web applications from CHF 8,000. Our calculator shows you the fixed price instantly. All prices are fixed, with no hidden costs.",
      },
      {
        title: "How long does a web project take?",
        text: "A simple website is ready in 2–3 weeks. Larger projects with custom features typically take 4–8 weeks. After the first meeting you receive a detailed timeline.",
      },
      {
        title: "Do you offer hosting?",
        text: "Yes. We host on Hetzner Cloud in ISO-certified data centres (GDPR compliant). Managed hosting including SSL, backups, monitoring, a .ch domain and email addresses costs CHF 189 per year.",
      },
      {
        title: "What happens after launch?",
        text: "We hand everything over with documentation and access data. After that we offer maintenance contracts and support tickets via the customer portal and are always there for changes.",
      },
      {
        title: "Can I edit my website myself afterwards?",
        text: "On request we integrate a CMS. It lets you change copy, images and content yourself, no coding skills required. We train you in how to use it.",
      },
      {
        title: "Do you also work for small businesses and start-ups?",
        text: "Absolutely. Many of our clients are SMEs, sole proprietors and start-ups. Associations receive a 25% discount, private individuals 50%. You pay exactly for what you need.",
      },
    ] as TitledText[],
  },
  services: {
    page: {
      eyebrow: "Everything from one source",
      title: "Our\n*services.*",
      text: "From the first idea to ongoing operation: digital excellence for Swiss businesses.",
      combineLabel: "Working together",
      combineTitle: "Stronger\n*together.*",
      combineText:
        "Each service works on its own. It gets really powerful when everything interlocks: the website runs on our cloud, is found on Google, is secured, and you have one contact for everything.",
      combineSteps: ["Website", "Cloud", "Visibility", "Support"],
      price: "Price",
    },
    detail: {
      eyebrow: "Service",
      included: "Services in detail",
      includedTitle: "What we\n*deliver for you.*",
      benefits: "Your benefits",
      benefitsTitle: "What’s in it\n*for you.*",
      tools: "Technologies & platforms",
      others: "More services",
      back: "All services",
      price: "Price",
      calculate: "Calculate",
    },
    list: services,
  },
  references: {
    page: {
      eyebrow: "Portfolio",
      title: "Our\n*references.*",
      text: "We turn visions into digital reality. Discover a selection of our latest projects.",
    },
    client: "Client",
    visit: "Visit website",
    list: references,
  },
  about: {
    hero: {
      eyebrow: "About",
      title: "Owner-managed.\n*Personal.*",
      text: "hed-it is an IT company from Seengen in the canton of Aargau. We support businesses, associations and private individuals from the first idea to stable operation: personally, locally and across Switzerland.",
      imageAlt: "Team working together at a computer in a bright office",
    },
    story: {
      label: "Behind the scenes",
      title: "Real expertise\n*is personal.*",
      paragraphs: [
        "As an owner-managed company, I put my name behind the quality of every project. We don’t see IT as a mere cost factor, but as a strategic competitive advantage.",
        "Instead of agency overhead, you get direct answers, a clear plan and a dedicated contact who is still there after the project. Personal support on equal terms is our standard.",
      ],
      quote: "IT isn’t a cost factor. It’s your competitive edge.",
      quoteBy: "Owner",
      badges: ["Certified partners of Hetzner & Microsoft", "100% custom instead of off-the-shelf"],
    },
    values: {
      label: "Values",
      title: "Four\n*principles.*",
      items: [
        { title: "Personal", text: "One dedicated contact who knows your business and thinks ahead." },
        { title: "Quality", text: "Clean code, well-designed infrastructure and attention to detail." },
        { title: "Transparency", text: "Fixed prices, clear plans and honest advice, even when it’s inconvenient." },
        { title: "Reliability", text: "Response time under four hours and support that stays." },
      ] as TitledText[],
    },
    facts: {
      label: "At a glance",
      items: [
        { key: "Owner", value: site.owner },
        { key: "Based in", value: "Seengen, Canton of Aargau" },
        { key: "Experience", value: "5+ years" },
        { key: "Response time", value: "< 4 hours" },
      ],
    },
    location: {
      label: "Location",
      title: "At home in Seengen.\n*Working across Switzerland.*",
      text: "Our base is in Seengen on Lake Hallwil in the canton of Aargau, between Aarau, Zurich and Lucerne. We’re happy to meet you in person or by video call.",
      button: "Plan your route",
      imageAlt: "Boathouse and harbour on Lake Hallwil",
    },
  },
  contact: {
    booking: {
      title: "Prefer to book a meeting?",
      text: "Book a free 30-minute first meeting, by video call or in person in Seengen.",
      load: "Load calendar",
      consent: "Loading embeds an external booking calendar.",
      mail: "Suggest a time by email",
      mailSubject: "First meeting request",
    },
    hero: {
      eyebrow: "Contact",
      title: "Get in\n*touch.*",
      text: "We look forward to hearing about your project. Whether it’s a first idea or a concrete plan: we’ll get back to you personally.",
    },
    info: {
      email: "Email",
      phone: "Phone",
      address: "Location",
      map: "Open in Google Maps",
      portal: "Existing clients",
      portalText: "Log support tickets in the customer portal",
      nextTitle: "What happens next",
      next: [
        "We read your message and get back to you personally within 24 hours.",
        "In a free first meeting, we clarify goals and requirements.",
        "You receive a transparent quote with a binding fixed price.",
      ],
    },
    form: {
      title: "Write to us",
      name: "Name",
      company: "Company",
      email: "Email",
      phone: "Phone",
      optional: "optional",
      interests: "What are you interested in?",
      interestOptions: ["Website", "Online shop", "Web app", "Cloud & hosting", "SEO", "IT security", "IT support", "Mobile app", "Something else"],
      budget: "Budget range",
      budgetOptions: ["Not sure yet", "up to CHF 3,000", "CHF 3,000 – 8,000", "CHF 8,000 – 20,000", "over CHF 20,000"],
      message: "Your message",
      messagePlaceholder: "What is it about? What would you like to achieve?",
      privacyBefore: "I have read the",
      privacyLink: "privacy policy",
      privacyAfter: "and agree to the processing of my details.",
      submit: "Send message",
      sending: "Sending …",
      successTitle: "Thank you!",
      successText: "Your enquiry has reached us. We’ll get back to you within 24 hours.",
      mailtoTitle: "Almost done!",
      mailtoText: "Your email app has opened with your enquiry. Please send the prepared message.",
      again: "New enquiry",
      mailSubject: "Project enquiry via hed-it.ch",
      errors: {
        required: "Please fill in this field.",
        email: "Please enter a valid email address.",
        privacy: "Please confirm the privacy policy.",
        send: "Unfortunately something went wrong. Please write to us directly at",
      },
    },
  },
  legal: {
    imprint: { eyebrow: "Legal", title: "Legal notice", updated: "As of December 2026", sections: imprint },
    privacy: { eyebrow: "Legal", title: "Privacy policy", updated: "As of December 2026", sections: privacy },
    agb: { eyebrow: "Legal", title: "General Terms and Conditions", updated: "Valid from 1 January 2025 · As of December 2026 · Swiss law", sections: agb },
  },
  estimator: {
    eyebrow: "Free & without obligation",
    title: "Your fixed-price\n*calculator.*",
    text: "Configure your project and the price is calculated live. No hidden costs, with a fixed-price guarantee.",
    sections: {
      client: "Are you …",
      site: "What kind of website?",
      languages: "How many languages?",
      extras: "Additional services",
      hosting: "Hosting",
      care: "Maintenance",
    },
    clients: {
      company: { title: "Business / SME", text: "Company, sole proprietorship, GmbH, AG etc." },
      association: { title: "Association / organisation", text: "Club, foundation, cooperative, NGO." },
      private: { title: "Private individual", text: "Personal project, portfolio, blog." },
    },
    standard: "Standard",
    sites: {
      landing: { title: "Landing page", text: "1–3 pages · focused on one action (booking, enquiry, sale)." },
      business: { title: "Company website", text: "5–15 pages · about, services, references, contact etc." },
      webapp: { title: "Web application", text: "Custom-built: portal, booking, internal tool etc." },
      shop: { title: "E-commerce / online shop", text: "Including products, cart, payment and order management." },
    },
    languagesHint: "First language included · each additional + {price}",
    languageOne: "language",
    languageMany: "languages",
    fewer: "One language fewer",
    more: "One language more",
    extrasHint: "Select as many as you like",
    extras: {
      logo: { title: "Logo design", text: "Professional logo including various formats." },
      texts: { title: "Professional copywriting", text: "Compelling copy tailored to your audience." },
      photos: { title: "Professional photos", text: "On-site photo shoot including editing." },
      drone: { title: "Drone footage", text: "Impressive aerial shots (photo/video)." },
      cms: { title: "CMS: edit content yourself", text: "Change copy, images and news yourself." },
      animations: { title: "Custom animations", text: "Motion, scroll effects, custom hover states." },
      seo: { title: "SEO Pro: visible on Google", text: "Keyword research, on-page SEO, Schema.org, sitemap." },
      api: { title: "API integration with a third-party system", text: "CRM, accounting, newsletter tool etc." },
      cookies: { title: "Cookie banner & FADP/GDPR", text: "Compliant consent tool including privacy policy." },
      legal: { title: "Legal notice & privacy policy", text: "Legally sound legal texts (Switzerland & EU)." },
    },
    hosting: {
      none: { title: "No hosting", text: "You host it yourself." },
      hosting: { title: "Hosting", text: "Including Node.js, backup, SSL, .ch domain and email addresses." },
    },
    care: {
      none: { title: "No maintenance contract", text: "Updates on request." },
      basic: { title: "Basic", text: "Small changes (15 min/mo.), uptime monitoring." },
      pro: { title: "Pro", text: "Changes (2 hrs/mo.), performance and uptime monitoring, 4-hour response time." },
    },
    perYear: "/ year",
    perMonth: "/ mo.",
    from: "from",
    resultLabel: "Your fixed price",
    lines: { base: "Base package", languages: "Additional languages", discount: "Discount", hosting: "Hosting", care: "Maintenance" },
    duration: "Delivery",
    weeks: "weeks",
    send: "Request fixed-price quote",
    pdf: "Save as PDF",
    call: "Prefer to call?",
    guaranteeTitle: "Fixed-price guarantee:",
    guarantee: "What you see here is what you pay. No hidden hours, no extra charges. The first meeting is always free.",
    note: "All prices in CHF. Not subject to VAT.",
    showSummary: "Details",
    prefillIntro: "Configuration from the fixed-price calculator:",
    pdfTitle: "Your fixed-price configuration",
    pdfDate: "Created on",
  },
  check: {
    eyebrow: "Website check",
    title: "How good is\n*your website?*",
    text: "Enter your web address. We measure loading speed, mobile friendliness, SEO and accessibility using Google’s tools.",
    placeholder: "your-company.ch",
    button: "Check now",
    mobile: "Smartphone",
    desktop: "Desktop",
    loading: ["Opening the page …", "Measuring loading speed …", "Checking SEO …", "Analysing accessibility …", "Preparing your result …"],
    duration: "This usually takes 15 to 30 seconds.",
    categories: { performance: "Speed", seo: "SEO", accessibility: "Accessibility", "best-practices": "Technology" },
    metrics: "Metrics",
    metricNames: { lcp: "Largest content visible", fcp: "First content visible", cls: "Layout stability", tbt: "Blocking time" },
    good: "Very good",
    ok: "Room to improve",
    bad: "Critical",
    verdictGood: "A strong foundation. With targeted fine-tuning we can get even more out of it.",
    verdictOk: "There’s potential here: with a few optimisations your website will be noticeably faster and easier to find.",
    verdictBad: "Your website is losing customers. We’d be happy to show you how to change that quickly.",
    cta: "Discuss the result with us",
    again: "Check another website",
    errorInvalid: "Please enter a valid web address.",
    errorFetch: "The check isn’t possible right now (e.g. too many requests or the website is unreachable). Please try again in a minute.",
    privacy: "The address you enter is sent to Google PageSpeed Insights for analysis.",
    prefillIntro: "Result from the website check for",
  },
  footer: {
    ctaTitle: "Ready for your project?",
    tagline: "Specialised in high-end web development, cloud migrations and modern infrastructure in Switzerland.",
    services: "Services",
    company: "Company",
    contact: "Contact",
    legal: "Legal",
    imprint: "Legal notice",
    privacy: "Privacy",
    agb: "Terms",
    portal: "Customer portal",
    rights: "All rights reserved.",
    localTime: "Local time Seengen",
    country: "Switzerland",
  },
  notFound: {
    title: "Page\n*not found.*",
    text: "The page you are looking for doesn’t exist or has been moved.",
    button: "Back to home",
  },
};

export default en;
