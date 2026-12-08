// English content. Same shape as no.ts (enforced by the Content type).

import type { Content } from "./no";
import { brand, draftDays, lighthouse, money } from "./shared";

// Prices written the English way: «NOK 4,599», «NOK 799/mo».
const m = money("en");
/** Ved prisene: kunden kjøper og betaler domenet selv, og Frontdor setter det opp gratis (Senays beslutning 08.12.2026). */
const domainNote = "You buy and pay for the domain yourself, and we set it up for free.";

// "2026-11-15" → "15 November 2026"
const measuredDate = new Date(`${lighthouse.measured}T12:00:00Z`).toLocaleDateString("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export const en: Content = {
  site: {
    tagline: brand.tagline.en,
    description:
      `${brand.name} builds fast websites for businesses ${brand.area.en}. We build your website for free. If you are happy, you pay ${m.website} when it goes live and ${m.perMonth} for hosting. No lock-in.`,
    locale: "en_GB",
  },

  nav: {
    home: "Home",
    why: "Why a website",
    demos: "Examples",
    services: "Services",
    process: "Process",
    pricing: "Pricing",
    about: "About",
    contact: "Contact",
    privacy: "Privacy",
  },

  ui: {
    skipToContent: "Skip to content",
    homeLabel: `${brand.name}, home`,
    mainMenu: "Main menu",
    mobileMenu: "Mobile menu",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    requestQuote: "Get a free draft",
    requestQuoteShort: "Free draft",
    language: "Language",
    chooseLanguage: "Choose language",
    readMore: "Read more",
    getInTouch: "Get in touch",
    footerPages: "Pages",
    footerContact: "Contact",
    sendInquiry: "Send an enquiry →",
    footerMenu: "Footer menu",
    orgNr: "Org. no.",
    sellerHeading: "Business details",
    startHere: "Start here",
    youGet: "You get",
    you: "You",
    we: "We",
    step: "Step",
    included: "Included",
    notIncluded: "Not included",
    whatsIncluded: "What's included",
    downside: "Downside",
    upside: "Upside",
    questions: "Questions",
    whatYouWonder: "Common questions",
  },

  meta: {
    // TODO: engelsk tittel er en oversettelse, ikke bekreftet av eieren.
    home: { title: `${brand.name} – websites for businesses ${brand.area.en}`, description: "" },
    why: {
      title: "Why a website",
      description:
        "Customers search before they call. With a website, your business shows up when they look.",
    },
    demos: {
      title: "Examples",
      description: "Example websites for 30 industries, from hair salons and cafés to electricians and carpenters.",
    },
    services: {
      title: "Services",
      description: "Design, development, search visibility and hosting for your website, from one supplier.",
    },
    process: {
      title: "Process",
      description: "Four steps from the first conversation to a finished website. You know the price before we start.",
    },
    pricing: {
      title: "Pricing",
      description: `One package: ${m.zero} to build your website, ${m.website} when it goes live and ${m.perMonth} for hosting and maintenance. No lock-in.`,
    },
    about: {
      title: "About",
      description:
        `${brand.name} builds fast websites for businesses ${brand.area.en}. You deal with the same person all the way.`,
    },
    contact: {
      title: "Contact",
      description: "Tell us briefly about your business and we'll get in touch about your new website.",
    },
    privacy: { title: "Privacy", description: `How ${brand.name} handles personal data.` },
  },

  hero: {
    title: brand.tagline.en,
    question: "Customers google you. What do they find?",
    lead: "Type the name of your business and see what your website could look like.",
    primaryCta: "Get a free draft",
    secondaryCta: "See how it works",
    scrollHint: "Scroll down",
    reassurance: `${m.zero} for the draft · Usually ready within ${draftDays} business days · No lock-in`,
  },
  builder: {
    nameLabel: "Business name",
    namePlaceholder: "Your business name",
    industryLabel: "Industry",
    build: "Build my website",
    fallbackName: "Your business",
    hint: "The website updates as you type.",
    steps: ["Design", "Text", "Mobile", "Done"],
    srPreview: "Preview of the website for {navn}.",
    doneTitle: "This is a quick sketch.",
    doneText: `We build the real website for free, usually within ${draftDays} business days.`,
    doneCta: "Get this as a free draft",
    contactMessage: "I would like a website like the sketch for {bransje}.",
  },
  industry: {
    eyebrow: "Websites for {bransje}",
    title: "Websites for {bransje}",
    lead: `We build your website for free. You usually get a draft within ${draftDays} business days and only pay if you want it live: ${m.website} when it goes live and ${m.perMonth} for hosting. No lock-in. ${m.vat}`,
    metaDescription: `Websites for {bransje}: free draft, usually within ${draftDays} business days, ${m.website} when it goes live and ${m.perMonth}. No lock-in, and you own the site.`,
    primaryCta: "Get a free draft",
    needsTitle: "What your website should have",
    needsLead: "This is what customers look for when they find you on Google. We build it in from the start.",
    exampleTitle: "How it could look",
    exampleNote: "The business in the example is fictional. Your website is built from scratch.",
    openExample: "Open the example in full size",
    pricingTitle: "What it costs",
    otherTitle: "Other industries",
    footerTitle: "Industries",
    allIndustries: "All industries",
    needs: {
      beauty: ["Online booking, around the clock", "Treatments and prices in one place", "Photos that show the atmosphere", "Opening hours and directions"],
      health: ["Online booking or easy contact", "What you treat, explained simply", "Who works there", "Address, parking and opening hours"],
      food: ["A menu with prices that is easy to read", "Opening hours and where you are", "Table booking or ordering", "Photos of the food and the place"],
      trades: ["Your services explained briefly", "A form to request a quote", "Photos from jobs you have done", "Which areas you cover"],
      services: ["What you offer, and for whom", "An easy way to get in touch", "Who you are", "Answers to the most common questions"],
      retail: ["Your range shown with good photos", "Opening hours and where the shop is", "News and offers", "Contact and ordering"],
    },
  },
  proof: {
    title: "How fast is this page? We measured it.",
    lead: "We measure the websites we build with Google Lighthouse. This is how the page you are reading scores.",
    outOf: "out of 100",
    labels: { performance: "Performance", accessibility: "Accessibility", bestPractices: "Best practices", seo: "SEO" },
    note: `Measured on mobile on ${measuredDate}.`,
  },
  story: {
    label: "How customers choose",
    query: "hairdresser near me",
    searchLabel: "Search",
    tabs: ["All", "Maps", "Images"],
    steps: [
      { kicker: "It's 8:14 pm", text: "A customer needs a hairdresser and searches on her phone." },
      { kicker: "Three seconds later", text: "She looks at the first results and picks one of them." },
      { kicker: "Your business", text: "You have no website, so you don't show up." },
      { kicker: "With a website", text: "Now you show up in the search, and she calls you." },
    ],
    results: [
      { name: "Lykke Salon", url: "lykkesalon.no", text: "Hair salon in the city centre · Open now · Book online" },
      { name: "Cut & Co", url: "cutandco.no", text: "Women's and men's cuts · Book online" },
      { name: "North Hair Studio", url: "northhairstudio.no", text: "Colour, highlights and styling · Open until 9 pm" },
    ],
    you: { name: "Your business", missing: "No website found", url: "yourbusiness.no", text: "Your hair salon · Open now · Book online" },
    fictional: "Example with fictional businesses",
  },

  statement: "When people need what you offer, they search first. What they find decides who they call.",
  // TODO: engelsk slagord er ikke bestemt (se brand.ts). Vises ikke før det finnes.
  slogan: brand.slogan.en,

  personal: {
    priceTitle: "What the website for {navn} costs",
    ctaTitle: "Get a free draft of the website for {navn}",
    progressLead: "You've already taken the first step.",
    progressSteps: ["Sketch", "Free draft", "Live"],
  },

  numbers: {
    title: "What it costs",
    items: [
      { value: 0, prefix: m.prefix, suffix: m.suffix, label: "to build your website" },
      { value: m.websiteAmount, prefix: m.prefix, suffix: m.suffix, label: "when it goes live" },
      { value: m.hostingAmount, prefix: m.prefix, suffix: `${m.suffix}${m.perMonthSuffix}`, label: "for hosting and small changes" },
    ],
    note: `No lock-in. You own the website. ${m.vat} ${domainNote}`,
    link: "See what's included",
  },

  demos: {
    title: "Example websites",
    homeTitle: "Find your industry among 30 examples",
    homeLead: "The businesses are fictional. Your website is built from scratch.",
    lead: "Pick an industry. The businesses are fictional, and your website is built from scratch.",
    all: "All",
    open: "Open in full size",
    choose: "Choose an industry",
    showing: "Showing the example for",
    fictional: "Example, fictional business",
    /** Merket i nettleserlinja over hver forhåndsvisning. */
    badge: "Example",
    allExamples: "See all examples",
    random: "Show me a random example",
    bannerText: `This is an example made by ${brand.name}. The business is fictional.`,
    bannerCta: "Want a website like this?",
    backToExamples: "← All examples",
    count: "industries",
  },

  agencies: {
    title: "How we differ from a typical agency",
    others: {
      label: "",
      title: "Typical agency",
      items: [
        "Tens of thousands of kroner upfront before you see anything",
        "Weeks of waiting",
        "You pay before you know if it's any good",
        "Lock-in periods and long contracts",
        "The agency often owns your website",
      ],
    },
    us: {
      label: "",
      title: `${brand.name}`,
      items: [
        `${m.zero} to get started`,
        `First draft, usually within ${draftDays} business days`,
        "You see the result before you pay",
        "No lock-in, no hidden fees",
        "You own the website, domain and content",
      ],
    },
    note: `We build your website for free. You pay ${m.website} only when it goes live, and then ${m.perMonth} for hosting. ${m.vat}`,
    cta: "Get a free draft",
  },

  why: {
    eyebrow: "Why a website",
    title: "Why your business needs a website",
    lead: "People check businesses online before they buy. If you're not there, they choose someone who is.",
    reasonsHeading: "Four reasons",
    items: [
      {
        title: "Customers search before they call",
        text: "When someone needs what you offer, they start on Google. Without a website, it's your competitors who get found.",
      },
      {
        title: "A serious first impression",
        text: "A tidy website shows that your business is serious. A poor first impression costs you customers you never hear about.",
      },
      {
        title: "Answers even when you are closed",
        text: "Your website answers the common questions and takes enquiries when you are busy or closed.",
      },
      {
        title: "You decide",
        text: "Facebook and Instagram are owned by others, and the algorithm decides who sees you. On your own website, you decide.",
      },
    ],
  },

  comparison: {
    title: "Without a website and with one",
    without: {
      title: "Without a website",
      items: [
        "Customers find your competitor on Google",
        "You seem less serious than you are",
        "Information is scattered and hard to find",
        "You miss enquiries outside opening hours",
      ],
    },
    with: {
      title: `With a website from ${brand.name}`,
      items: [
        "You show up when customers search",
        "A tidy first impression",
        "Services, prices and contact details in one place",
        "Enquiries even when you are closed",
      ],
    },
    cta: "Get a free draft",
  },

  services: {
    title: "What we do",
    lead: "We build your website and keep it running afterwards. You deal with one supplier.",
    listLabel: "Our services",
    items: [
      {
        title: "Design",
        text: "A design that fits your business. Visitors should quickly see what you offer and how to get in touch.",
        includes: ["Design in your colours and style", "Clear structure and navigation", "Works on mobile, tablet and desktop"],
      },
      {
        title: "Development",
        text: "Pages load fast and work as well on a phone as on a computer.",
        includes: ["Fast loading", "Contact form", "Training in updating content"],
      },
      {
        title: "Search visibility",
        text: "Technical setup that helps Google understand your site, so you can be found when people search for what you offer.",
        includes: ["Correct structure and metadata", "Image and text when the site is shared", "Basic search engine optimisation"],
      },
      {
        title: "Hosting and maintenance",
        text: "We keep the website live and up to date, and make small changes to text and images, up to 1 hour a month. Larger jobs are priced separately. The website is still yours.",
        includes: ["Hosting and uptime", "Security updates", "Small changes, up to 1 hour a month"],
      },
    ],
  },

  process: {
    title: "From the first conversation to a finished website",
    lead: "Four steps. You always know what comes next and what it costs.",
    listLabel: "The steps",
    steps: [
      {
        title: "Conversation",
        text: "We start with a chat about your business and what the website should do for you.",
        you: "Tell us about your business and what you need.",
        we: "Ask questions and tell you what we would do.",
      },
      {
        title: "Free draft",
        text: `You get a first draft of your website, usually within ${draftDays} business days. It is free and commits you to nothing.`,
        you: "Look at the draft and tell us what to change.",
        we: "Make the draft and adjust it until you are happy.",
      },
      {
        title: "Design and development",
        text: "We design and build the site. You see it along the way and give feedback before we move on.",
        you: "Send text, logo and images, and give feedback.",
        we: "Design, build and test on mobile and desktop.",
      },
      {
        title: "Launch",
        text: "If you are happy, we publish the website. Only then do you pay. We show you how to update it.",
        you: "Share the website with your customers.",
        we: "Publish, train you and keep the site up to date.",
      },
    ],
  },

  pricing: {
    title: "What it costs",
    domainNote,
    lead: `We build your website for free. If you are happy, you pay ${m.website} when it goes live, and then ${m.perMonth} for hosting and maintenance. No lock-in. ${m.vat}`,
    packagesHeading: "The package",
    note: "If you are not happy, you pay nothing. If you want something completely new, like an online shop, you get a separate fixed-price quote first. We only sell to businesses with an organisation number.",
    faqTitle: "Questions about price",
    bundle: {
      name: "Website + hosting",
      badge: "Hosting included",
      description:
        "We build your website for free and take care of hosting afterwards.",
      steps: [
        { price: "0", label: "to build your website", note: "You see the result before you pay" },
        { price: m.websiteNumber, label: "when the website goes live", note: "One-off payment, only if you are happy" },
        { price: m.hostingNumber, label: "per month", note: "Hosting and maintenance · no lock-in" },
      ],
      guarantee: {
        title: "You own the website",
        text: "If you cancel, you get the domain, texts, images and a copy of the finished site. We hand it over free within 14 days.",
      },
      featuresTitle: "What's included",
      featureGroups: [
        {
          title: "The website",
          items: [`First draft, usually within ${draftDays} business days`, "A design made for you, in your colours", "Works on mobile, tablet and desktop", "Contact form"],
        },
        {
          title: "Hosting and security",
          items: ["Basic search engine optimisation", "Hosting and uptime", "Security updates", "Small changes, up to 1 hour a month"],
        },
        {
          title: "You and us",
          items: ["Training in updating content", "One dedicated contact", "You own the website, domain and content", "No lock-in, cancel any time"],
        },
      ],
      cta: "Get a free draft",
    },
    faq: [
      {
        q: "How much does it cost?",
        a: `It costs ${m.zero} to have your website built. If you are happy and want it live, you pay ${m.website} once, and then ${m.perMonth} for hosting and maintenance. No lock-in. ${m.vat}`,
      },
      {
        q: `What do I get for ${m.perMonth}?`,
        a: "Hosting, security updates and small changes to text and images, up to 1 hour a month. Let us know and we'll take care of it. Larger jobs are priced separately.",
      },
      {
        q: "What if I'm not happy?",
        a: "Then you pay nothing. You are not committed to anything until you choose to put the website live.",
      },
      {
        q: "Who owns the website?",
        a: "You do. The website, domain and content are yours. We run it for you, but ownership stays with you, even if you one day want to switch provider.",
      },
      {
        q: "Is there anything extra?",
        a: `Not to us: ${m.website} when the site goes live and ${m.perMonth}, and that's it. ${domainNote} If you want something completely new, like an online shop, you get a separate fixed-price quote first, and you decide whether you want it. ${m.vat}`,
      },
      {
        q: "Can I cancel?",
        a: "Yes, whenever you like. There is no lock-in on the monthly price. If you cancel, you take the domain, texts, images and a copy of the finished site with you, to keep using. We hand it over free within 14 days.",
      },
    ],
  },

  // «[fyll inn: …]» are blanks only Senay can fill in (see no.ts). Never in `paragraphs` (the chat answer).
  about: {
    title: `About ${brand.name}`,
    sectionLabel: "Who we are",
    kicker: `About ${brand.name}`,
    heading: "I build websites that make it easy to choose you.",
    lead: `${brand.name} is a small agency with one person behind it: me, Senay. I design and build every website myself, and I'm the one you talk to all the way.`,
    portraitAlt: `Senay, who runs ${brand.name}`,
    portraitCaption: `Designer and owner of ${brand.name}`,
    purpose: {
      kicker: `Why ${brand.name} exists`,
      title: "Your website is the front door to your business.",
      paragraphs: [
        "Before anyone calls, books or walks in, they have usually seen your website. It is the first impression, and it should be as good as the business behind it.",
        `That is why it's called ${brand.name}. My job is to build that door: a fast, clear website that gets people in touch, at a price you know up front and with no lock-in.`,
      ],
    },
    story: {
      kicker: "Who's behind it",
      title: "Hi, I'm Senay.",
      paragraphs: [
        `I started ${brand.name} because [fyll inn: why you started, in English, for example something you saw at businesses around you].`,
        "[fyll inn: your background in English, for example education, work or how you learned to build websites.]",
        "I design and build every website myself, from the first sketch until it goes live. If you send a message, I'm the one who answers.",
      ],
      signature: "Senay",
    },
    factsTitle: "In short",
    facts: [
      { label: "Based in", value: "[fyll inn: town or place]" },
      { label: "Background", value: "[fyll inn: in short, for example education or trade]" },
      { label: "Started", value: "[fyll inn: year]" },
      { label: "Serves", value: `Businesses ${brand.area.en}` },
    ],
    emailLabel: "Email",
    paragraphs: [
      `${brand.name} builds websites for businesses ${brand.area.en}. A good website loads fast and says clearly what you offer. It rarely needs more.`,
      `Senay, who owns ${brand.name}, designs and builds every website. When you work with us, Senay is the person you talk to. When you ask something, the answer comes from the person doing the work.`,
    ],
    valuesHeading: "How we work",
    values: [
      { title: "One contact", text: "You talk to the same person from the first conversation to launch, and afterwards." },
      { title: "A known price", text: `${m.zero} to build your website, no lock-in and no hidden fees. ${domainNote}` },
      { title: "Measured quality", text: "We measure speed and accessibility on everything we build before it goes live." },
    ],
  },

  faqGeneral: [
    {
      q: "Isn't Facebook or Instagram enough?",
      a: "Social media works well alongside. But you don't own the profile, and the algorithm decides who sees your posts. Many people search on Google, not Facebook, and there it is your website they find.",
    },
    {
      q: "I'm not technical. Can I manage this?",
      a: "Yes. We handle the technical side. If you want something changed, we do it for you. It's included in the hosting. You can also get training and do it yourself.",
    },
    {
      q: "What do you need from me?",
      a: "A little about your business, what you offer, and your logo and images if you have them. We figure out the rest together in the first conversation.",
    },
    {
      q: "How do we get started?",
      a: `Send a message through the contact page or by email. We'll have a chat, and usually within ${draftDays} business days you'll get a free draft.`,
    },
  ],

  contact: {
    title: "Get in touch",
    lead: "Tell us briefly about your business and what you need, and we'll get in touch.",
    emailDirect: "You can also email us directly at",
    nextHeading: "What happens next?",
    nextSteps: [
      { title: "You send a message", text: "Through the form or by email. A couple of sentences is enough." },
      { title: "We get in touch", text: "We have a chat about what you need. It commits you to nothing." },
      { title: "You get a free draft", text: `Usually within ${draftDays} business days. You pay nothing until you want the site live.` },
    ],
    form: {
      company: "Company",
      contact: "Email or phone",
      name: "Name",
      optional: "(optional)",
      message: "What do you need help with?",
      submit: "Get a free draft",
      sending: "Sending …",
      contactInvalid: "Enter an email address (name@company.com) or a phone number with at least 8 digits.",
      // Takk-panelet når meldingen er sendt (ContactForm): {navn} er fornavnet fra skjemaet.
      thanks: "Thank you!",
      thanksName: "Thank you, {navn}!",
      thanksLabel: "What happens next",
      thanksSteps: [
        "Senay will usually contact you within 1 business day",
        `Free draft, usually within ${draftDays} business days`,
        "You decide whether the site goes live",
      ],
      sentMailto: "Your email app opens with the message ready. It is not sent until you press Send there.",
      error: "Something went wrong and the message was not sent. Try again, or send us an email.",
      fallback: "You can also send the message directly to",
      copy: "Copy email address",
      copied: "Copied!",
      subject: "Enquiry from the website",
      bodyCompany: "Company",
      bodyContact: "Email or phone",
      bodyName: "Name",
      bodyMessage: "Message",
    },
  },

  cta: {
    title: "Get a free draft of your website",
    lead: `${m.zero} to build it. ${m.website} when it goes live, and ${m.perMonth} for hosting. No lock-in. ${m.vat}`,
    primary: "Get a free draft",
    secondary: "See what's included",
  },

  chat: {
    open: "Ask us",
    openLabel: `Open chat with ${brand.name}'s assistant`,
    close: "Close chat",
    title: "Ask about websites",
    subtitle: "Assistant · replies instantly",
    welcome:
      `Hi! I'm ${brand.name}'s assistant. Ask about price, domains, Google or design, and I'll answer right away.`,
    suggestions: ["What does a website cost?", "How do I show up on Google?", "Do I need my own domain?"],
    placeholder: "Type your question …",
    send: "Send",
    inputLabel: "Your question",
    suggestionsLabel: "Suggested questions",
    thinking: "Typing …",
    disclaimer: "Automatic answers. For a specific quote, get in touch.",
    contact: "Contact a human",
    assistantLabel: "Assistant",
    youLabel: "You",
  },

  privacy: {
    title: "How we handle your data",
    sections: [
      {
        title: "Who is responsible",
        text: `${brand.name} is responsible for processing personal data on this website. You can reach us at the email address at the bottom of the page.`,
      },
      {
        title: "What we collect",
        text: "When you contact us, we receive your company name, your email address or phone number, and your name and message if you give them. We only use this to reply to your enquiry and to follow up on any assignment.",
      },
      {
        title: "How the form works",
        text: "Messages from the contact form reach us by email via the Formspree service, or through your own email app. The website does not store them.",
      },
      {
        title: "The chat assistant",
        text: "The chat assistant gives automatic answers and runs only in your browser. What you write is not sent to us or anyone else and is not stored. The conversation disappears when you close or reload the page.",
      },
      {
        title: "Cookies",
        text: "This website does not use cookies for tracking or advertising.",
      },
      {
        title: "How long we keep data",
        text: "We keep emails for as long as needed to reply to you and follow up on any assignment, and delete them when they are no longer needed.",
      },
      {
        title: "Your rights",
        text: "You can request access to, correction of or deletion of the data we hold about you. If you believe we process your data unlawfully, you can complain to the data protection authority in the country where you live, or to the Norwegian Data Protection Authority (Datatilsynet).",
      },
      {
        title: "The name in the preview",
        text: "If you type your business name in the preview on the home page, it is stored only in your browser until you close the tab, so we can show it again further down and fill in the contact form. It is not sent to us.",
      },
    ],
  },

  notFound: {
    title: "Page not found",
    text: "The link may be wrong, or the page has moved.",
    back: "Go to the homepage",
  },
};
