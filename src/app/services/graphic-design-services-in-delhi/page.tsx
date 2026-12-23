import type { Metadata } from "next";
import {
  Clapperboard,
  Facebook,
  FileText,
  Instagram,
  LayoutGrid,
  Linkedin,
  Mail,
  Megaphone,
  MonitorSmartphone,
  MousePointerClick,
  Youtube,
} from "lucide-react";
import heroImg from "../../../../Assets/Services hero/Graphic_Design.jpg";
import ServiceHero from "../../../../components/service/ServiceHero";
import Testimonials from "../../../../components/home/Testimonials";
import { OtherServices, ServiceFaq, ServiceTimeline, type ServiceFaqItem } from "../../../../components/service/ServiceSections";
import {
  ClosingCta,
  IncludedList,
  PlatformGrid,
  PricingNote,
  SpecServices,
  WhyPanel,
  type Platform,
  type SpecService,
} from "../../../../components/services/creative/Sections";
import StaticWorkGallery, {
  type GalleryPosts,
} from "../../../../components/services/social-media-optimization/StaticWorkGallery";

const PATH = "/services/graphic-design-services-in-delhi";
const URL = `https://www.bigwigmediadigital.com${PATH}`;
const title = "Graphic Design Services in Delhi | Creative Design Agency";
const description =
  "Graphic design services in Delhi for social media, ads, motion, email, websites and campaigns. Talk to our creative team today.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: URL },
  openGraph: {
    title,
    description,
    url: URL,
    siteName: "Bigwig Media Digital",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/og-images/graphic.jpg" }],
  },
};

const WHATSAPP =
  "Hi BigWig Media Digital! I'm interested in your Graphic Design services and would like to discuss more.";

const icon = "h-5 w-5";

const platforms: Platform[] = [
  {
    name: "Instagram",
    icon: <Instagram className={icon} />,
    desc: "Posts, carousels, stories and reel covers that keep your grid consistent.",
  },
  {
    name: "Facebook",
    icon: <Facebook className={icon} />,
    desc: "Feed creatives, cover banners, event graphics and ads.",
  },
  {
    name: "YouTube",
    icon: <Youtube className={icon} />,
    desc: "Thumbnails, channel art and end screens built to earn the click.",
  },
  {
    name: "LinkedIn",
    icon: <Linkedin className={icon} />,
    desc: "Carousels, company banners and thought-leadership posts for business audiences.",
  },
];

// Real Bigwig designs: two 4:5 portraits, then four squares.
// TODO: add project write-ups ([project name] · [industry]: what the client needed, what we designed, the result).
const designWork: GalleryPosts = [
  {
    image: "/assets/graphic/1.jpg",
    alt: "Creative digital marketing poster featuring a relaxed golden retriever on a yellow background with branding and marketing elements",
  },
  {
    image: "/assets/graphic/2.jpg",
    alt: "Luxury jewellery promotional design showcasing an emerald green necklace display and limited edition collection",
  },
  {
    image: "/assets/graphic/3.jpg",
    alt: "Luxury jewellery brand creatives featuring gold rings, artisan craftsmanship, premium packaging, and elegant product photography",
  },
  {
    image: "/assets/graphic/4.jpg",
    alt: "Digital marketing agency promotional poster featuring a woman holding a newspaper with a best digital marketing agency headline",
  },
  {
    image: "/assets/graphic/5.jpg",
    alt: "Premium jewellery catalogue design featuring a model wearing a necklace alongside elegant jewellery product layouts",
  },
  {
    image: "/assets/graphic/6.jpg",
    alt: "Luxury jewellery promotional artwork featuring diamond rings and earrings arranged on a rich burgundy textured background",
  },
];

const services: SpecService[] = [
  {
    icon: <LayoutGrid className={icon} />,
    title: "Social Media Graphics",
    desc: "Posts, carousels and stories that give your brand a recognisable look, planned around your content calendar, launches and festivals.",
    focus: "The hero of your business. Products and texture for jewellery or fashion brands, couples and emotion for wedding businesses, food close-ups for restaurants.",
  },
  {
    icon: <MousePointerClick className={icon} />,
    title: "Paid Ad Creatives",
    desc: "Static and carousel ads for Meta, Google and LinkedIn, designed to get noticed and clicked.",
    focus: "One message, one offer and one clear button per creative, with variations so you can test what works.",
  },
  {
    icon: <Clapperboard className={icon} />,
    title: "Short-Form Video & Motion Assets",
    desc: "Reels, Shorts, animated posts and motion graphics that bring your brand to life.",
    focus: "A strong hook in the first 3 seconds, readable captions for silent viewing and text kept clear of app buttons.",
  },
  {
    icon: <Mail className={icon} />,
    title: "Email Marketing Visuals",
    desc: "Headers, banners and product blocks that make your emails easy to scan.",
    focus: "Mobile-first layouts, light file sizes and a call to action visible early.",
  },
  {
    icon: <MonitorSmartphone className={icon} />,
    title: "Website & Landing Page Graphics",
    desc: "Hero banners, icons, illustrations and section visuals that match your brand and guide visitors.",
    focus: "Designs that lead the eye to your enquiry or buy button, compressed so pages stay fast.",
  },
  {
    icon: <FileText className={icon} />,
    title: "Lead Magnets & Content Assets",
    desc: "E-books, brochures, checklists, guides and infographics that people want to save.",
    focus: "Turning heavy information into clean, skimmable pages that build trust.",
  },
  {
    icon: <Megaphone className={icon} />,
    title: "Campaign Branding",
    desc: "A complete visual identity for a launch, sale, event or festive season.",
    focus: "One big idea, with the same colours, type and style across every touchpoint.",
  },
];

const whyUs = [
  { title: "Strategy first", desc: "We understand your audience before we open a design file." },
  { title: "Original work", desc: "Designs made for your brand, not recycled templates." },
  { title: "Platform ready", desc: "Correct sizes and formats for every channel." },
  { title: "Clear timelines", desc: "You know what is coming and when." },
  { title: "One team", desc: "Static, motion, web and campaign design under one roof." },
];

const process = [
  { title: "Discovery", desc: "We learn about your brand, audience and goals." },
  { title: "Research and concept", desc: "We study your market and set the creative direction." },
  { title: "Design", desc: "Our designers build the first drafts." },
  { title: "Feedback and revisions", desc: "You review and we refine." },
  { title: "Delivery", desc: "You receive final files in the formats you need." },
  { title: "Improve", desc: "For ongoing work, we use performance insights to shape the next designs." },
];

const included = [
  "Creative brief and consultation",
  "Custom designs matched to your brand guidelines",
  "Platform-specific resizing",
  "Final files in PNG, JPG, PDF or MP4",
  "A dedicated point of contact",
  // TODO: confirm before showing
  // "[number] rounds of revisions",
  // "Editable source files [included / on request]",
];

const faqs: ServiceFaqItem[] = [
  {
    q: "What graphic design services do you offer in Delhi?",
    a: "We offer social media graphics, paid ad creatives, short-form video and motion assets, email visuals, website and landing page graphics, lead magnets and campaign branding.",
  },
  {
    q: "How much do graphic design services in Delhi cost?",
    a: "The cost depends on the type of design, the quantity and the deadline. Share your requirements for a custom quote.",
  },
  // TODO: add once the timelines are confirmed
  // {
  //   q: "How long does a design project take?",
  //   a: "Single creatives usually take [number] working days. Campaigns and larger projects take [timeline].",
  // },
  {
    q: "I searched for a “graphic design agency near me”. Can you work with my business?",
    a: "Yes. We work with businesses across Delhi, and we can also manage projects online through calls, email and shared files.",
  },
  {
    q: "Do you offer monthly design packages?",
    a: "Yes. A monthly retainer suits brands that need regular social media, ad and marketing creatives.",
  },
  // TODO: add once the source-file policy is confirmed
  // {
  //   q: "Will I get the source files?",
  //   a: "[Yes, on final delivery / Available on request.] We confirm this in your quote.",
  // },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function GraphicDesignPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <ServiceHero
        image={heroImg}
        title="Graphic Design Services in Delhi That Make Your Brand Stand Out"
        intro={
          <p>
            <span className="text-white">People judge your brand in seconds.</span> We are a graphic design agency in
            Delhi creating clear, on-brand visuals that stop the scroll, explain your offer and give customers a
            reason to act.
          </p>
        }
        cta="Get a Free Quote"
        secondaryCta={{ label: "View Our Work", href: "#our-work" }}
        formSource="graphic-design-hero"
        formServices={["Graphic Designing"]}
      />

      <PlatformGrid
        title="Graphic Design for Every Platform Your Audience Uses"
        intro="We do graphic designing for whatever platform you are on. Each design is sized and styled for where it will be seen."
        items={platforms}
      />

      <div id="our-work" className="scroll-mt-24">
        <StaticWorkGallery
          lead=""
          title="Our Graphic Design Projects"
          intro="A look at how we have helped brands show up better."
          posts={designWork}
          more={{ label: "See More Projects", href: "/portfolio" }}
        />
      </div>

      <SpecServices
        id="design-services"
        title="Our Graphic Design Services in Delhi"
        intro="As a creative graphic design company, we plan every design around one question: what should the viewer do next?"
        items={services}
        cta="Get a Free Quote"
        source="graphic-design-services"
      />

      <PricingNote
        title="Graphic Design Pricing Plans That Fit Your Business"
        text="Every brand needs something different, so our pricing depends on the type, volume and timeline of your designs. Choose a one-time project or a monthly design retainer. Share your requirements and we will send a clear quote with no hidden charges."
        cta="Request Pricing"
        source="graphic-design-pricing"
      />

      <WhyPanel
        title="Why Choose Us as Your Graphic Design Company in Delhi?"
        intro="Looking for the best graphic designing agency in Delhi? Choose a team that cares about your goals as much as your colours."
        items={whyUs}
        cta="Get a Free Quote"
        source="graphic-design-why-us"
      />

      <ServiceTimeline
        heading="Our Graphic Designing Process"
        steps={process}
        cta="Start your project"
        source="graphic-design-process"
      />

      <IncludedList title="What's Included in Our Graphic Designing Service" items={included} />

      <Testimonials title="What Our Clients Say About Us" source="graphic-design-testimonials" />

      <ServiceFaq title="Frequently Asked Questions" faqs={faqs} source="graphic-design-faq" />

      <ClosingCta
        title="Ready to Give Your Brand a Better Look?"
        text="Tell us what you are planning, and our creative graphic design agency in Delhi will help you shape it."
        cta="Start Your Project"
        source="graphic-design-cta"
        whatsappMessage={WHATSAPP}
      />

      <OtherServices current={PATH} />
    </main>
  );
}
