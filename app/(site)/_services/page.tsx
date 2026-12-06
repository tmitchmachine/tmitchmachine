import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services · T Mitch Machine",
  description:
    "Fixed-price app builds by Travis Mitchell: launch an MVP in two weeks, add Stripe payments or AI to your app, or get Shopify store tools run for you.",
};

const EMAIL = "contact@tmitchmachine.com";
const PHONE_DISPLAY = "+1 (650) 382-2478";
const PHONE_HREF = "tel:+16503822478";
// Paste a Cal.com or Calendly link here to show a "Book a call" button.
const BOOKING_URL = "";

const mailto = (subject: string) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    "What I want to build:\n\nWho it's for:\n\nWhen I'd like it live:\n",
  )}`;

type Offer = {
  name: string;
  price: string;
  timeline: string;
  summary: string;
  includes: string[];
  note?: string;
  subject: string;
};

const OFFERS: Offer[] = [
  {
    name: "Launch your MVP",
    price: "$2,500 fixed",
    timeline: "2 weeks",
    summary: "A working web app on your domain that real users can sign up for.",
    includes: [
      "Sign-in, database and the core screens of your product",
      "Stripe payments if you charge from day one",
      "Deployed on your domain, and you own the code",
      "Two rounds of changes, then 30 days of fixes after launch",
    ],
    note: "Founding rate: $1,500 for my next two clients, in exchange for an honest testimonial.",
    subject: "MVP build",
  },
  {
    name: "Add payments or AI",
    price: "From $750",
    timeline: "About 1 week",
    summary: "One focused feature added to the app you already have.",
    includes: [
      "Stripe checkout, subscriptions or paid placements, with webhooks",
      "AI features with Claude, Gemini, or image and video models",
      "Usage limits so AI costs can't run away",
      "Tested and shipped to your live app",
    ],
    subject: "Payments or AI feature",
  },
  {
    name: "Shopify store tools",
    price: "$500 setup + $200/mo",
    timeline: "Live in about 1 week",
    summary: "The tools I built for New Living Style, set up and run for your store.",
    includes: [
      "Supplier product import",
      "Prices that follow your competitors, within limits you set",
      "AI product videos from your product photos",
      "A weekly profit view: sales, costs and channel fees",
    ],
    subject: "Shopify store tools",
  },
];

type Work = { name: string; what: string; links: { label: string; url: string }[] };

const WORK: Work[] = [
  {
    name: "Heavenya",
    what: "Christian fellowship app with group chat, a prayer wall and church events. Live on iOS and Android, with a web app where every event has its own search-ready page.",
    links: [
      { label: "iOS", url: "https://apps.apple.com/us/app/heavenya-christian-fellowship/id1498340882" },
      { label: "Android", url: "https://play.google.com/store/apps/details?id=com.faithful.heavenya" },
      { label: "Web", url: "https://heavenya.com" },
    ],
  },
  {
    name: "Pinmia",
    what: "Map-first AI day planner. You chat, it picks real places, draws the route and lets friends RSVP and vote. Local businesses buy sponsored stops through Stripe.",
    links: [{ label: "pinmia.com", url: "https://www.pinmia.com" }],
  },
  {
    name: "Reimagine",
    what: "Photograph a building, a piece of furniture or an app screen, and it renders what it could become, then writes the budget, timeline and who to hire.",
    links: [{ label: "Try it", url: "https://reimagine.returnstate.com" }],
  },
  {
    name: "New Living Style admin",
    what: "Internal tools for a live Shopify store: supplier import, competitor-based pricing, AI product videos and a profit dashboard.",
    links: [{ label: "Store", url: "https://newlivingstyle.com" }],
  },
  {
    name: "Teywin",
    what: "Custom storefront for a golf glove brand, built on Shopify's checkout.",
    links: [{ label: "teywin.com", url: "https://teywin.com" }],
  },
  {
    name: "GenPlan",
    what: "Personalized activity plans with scheduled notifications. Live on iOS and Android.",
    links: [
      { label: "iOS", url: "https://apps.apple.com/us/app/genplan/id6739147626" },
      { label: "Android", url: "https://play.google.com/store/apps/details?id=org.heavenya.genplan" },
    ],
  },
];

const STEPS = [
  ["A 20-minute call", "What it does, who uses it, and what launch day looks like."],
  ["A fixed quote within a day", "Scope and price in writing. Half up front, half at launch."],
  ["Progress you can click", "A live preview link that updates every few days."],
  ["Launch on your domain", "You own the code and the accounts. I stay on for fixes."],
];

const FAQ = [
  ["Who owns the code?", "You do, from the first commit. It lives in your GitHub and deploys to your accounts."],
  ["What do you build with?", "Next.js and React for the web, Flutter for iOS and Android, Firebase or Postgres for data, Stripe for payments, and Claude or Gemini for AI."],
  ["What if the scope changes?", "We agree on the change and its price before I build it. No surprise invoices."],
];

const CSS = `
  .svc { font-size: 15px; line-height: 1.65; }
  .svc h1 { margin-bottom: 14px; }
  .svc .svc-lede { font-size: 17px; max-width: 640px; margin: 0 auto 22px; }
  .svc .svc-cta { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; margin-bottom: 8px; }
  .svc .svc-btn { display: inline-block; min-height: 44px; padding: 11px 20px; border: 1px solid #001aff; color: #001aff; font-weight: 700; }
  .svc .svc-btn:hover, .svc .svc-btn:focus { background: #001aff; color: #fff; }
  .svc .svc-btn.solid { background: #001aff; color: #fff; }
  .svc .svc-btn.solid:hover, .svc .svc-btn.solid:focus { background: #0012b3; }
  .svc .svc-small { font-size: 13px; color: #555; }
  .svc h2 { font-size: 20px; margin: 48px 0 18px; }
  .svc .svc-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; }
  .svc .svc-card { border: 1px solid #000; padding: 20px; display: flex; flex-direction: column; }
  .svc .svc-card h3 { font-size: 17px; margin: 0 0 6px; }
  .svc .svc-price { font-size: 20px; line-height: 1.3; font-weight: 700; color: #001aff; }
  .svc .svc-time { font-size: 13px; color: #555; margin-bottom: 10px; }
  .svc .svc-card ul { padding-left: 18px; margin: 10px 0 14px; }
  .svc .svc-card li { margin-bottom: 4px; }
  .svc .svc-note { font-size: 13px; border-left: 3px solid #001aff; padding-left: 10px; margin-bottom: 14px; }
  .svc .svc-card .svc-btn { margin-top: auto; text-align: center; }
  .svc .svc-work { list-style: none; padding: 0; margin: 0; }
  .svc .svc-work li { border-top: 1px solid #ddd; padding: 14px 0; }
  .svc .svc-work strong { display: block; }
  .svc .svc-links a { margin-right: 14px; font-weight: 700; }
  .svc .svc-steps { list-style: none; padding: 0; counter-reset: step; }
  .svc .svc-steps li { counter-increment: step; padding: 10px 0 10px 44px; position: relative; border-top: 1px solid #ddd; }
  .svc .svc-steps li::before { content: counter(step); position: absolute; left: 0; top: 10px; width: 30px; height: 30px; border: 1px solid #001aff; color: #001aff; text-align: center; line-height: 28px; font-weight: 700; }
  .svc dt { font-weight: 700; margin-top: 14px; }
  .svc dd { margin: 4px 0 0; }
  .svc .svc-end { text-align: center; border: 1px solid #000; padding: 28px 20px; margin: 48px 0 24px; }
`;

export default function ServicesPage() {
  return (
    <>
      <div className="section-container svc">
        <div className="container">
          <div className="row">
            <div className="col-md-10 col-md-offset-1">
              <div className="section-container-spacer text-center">
                <h1 className="h2">I build and launch your app in two weeks, for a fixed price.</h1>
                <p className="svc-lede">
                  Web apps, iOS and Android apps, payments, AI features and Shopify tools. You get a working product on
                  your domain, not a prototype.
                </p>
                <div className="svc-cta">
                  {BOOKING_URL ? (
                    <a className="svc-btn solid" href={BOOKING_URL} target="_blank" rel="noopener">
                      Book a 20-minute call
                    </a>
                  ) : null}
                  <a className={BOOKING_URL ? "svc-btn" : "svc-btn solid"} href={mailto("Project inquiry")}>
                    Tell me what you want to build
                  </a>
                </div>
                <p className="svc-small">
                  Or email {EMAIL} · call or text <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
                </p>
              </div>

              <h2>Packages</h2>
              <div className="svc-grid">
                {OFFERS.map((offer) => (
                  <div className="svc-card" key={offer.name}>
                    <h3>{offer.name}</h3>
                    <div className="svc-price">{offer.price}</div>
                    <div className="svc-time">{offer.timeline}</div>
                    <p>{offer.summary}</p>
                    <ul>
                      {offer.includes.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    {offer.note ? <p className="svc-note">{offer.note}</p> : null}
                    <a className="svc-btn" href={mailto(offer.subject)}>
                      Ask about this
                    </a>
                  </div>
                ))}
              </div>

              <h2>Things I&apos;ve built and shipped</h2>
              <ul className="svc-work">
                {WORK.map((work) => (
                  <li key={work.name}>
                    <strong>{work.name}</strong>
                    <span>{work.what}</span>
                    <div className="svc-links">
                      {work.links.map((link) => (
                        <a key={link.url} href={link.url} target="_blank" rel="noopener">
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
              <p className="svc-small">
                More on the <a href="./projects">projects page</a>.
              </p>

              <h2>How it works</h2>
              <ol className="svc-steps">
                {STEPS.map(([title, text]) => (
                  <li key={title}>
                    <strong>{title}.</strong> {text}
                  </li>
                ))}
              </ol>

              <h2>Questions</h2>
              <dl>
                {FAQ.map(([q, a]) => (
                  <div key={q}>
                    <dt>{q}</dt>
                    <dd>{a}</dd>
                  </div>
                ))}
              </dl>

              <div className="svc-end">
                <h2 style={{ marginTop: 0 }}>Have an idea you want live this month?</h2>
                <p>Send two sentences about it. I reply within a day with whether I can build it, and for how much.</p>
                <div className="svc-cta">
                  <a className="svc-btn solid" href={mailto("Project inquiry")}>
                    Email me about your project
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
    </>
  );
}
