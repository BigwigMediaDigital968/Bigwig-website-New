import type { Metadata } from "next";
import {
  Building2,
  Facebook,
  Heart,
  Instagram,
  Linkedin,
  Megaphone,
  Mic,
  MousePointerClick,
  Package,
  Share2,
  Smartphone,
  UserRound,
  Youtube,
} from "lucide-react";
import heroImg from "../../../../Assets/Services hero/video_editing.jpg";
import ServiceHero from "../../../../components/service/ServiceHero";
import Testimonials from "../../../../components/home/Testimonials";
import { OtherServices, ServiceFaq, ServiceTimeline, type ServiceFaqItem } from "../../../../components/service/ServiceSections";
import {
  ClosingCta,
  IncludedList,
  PlatformGrid,
  PricingPlans,
  SpecServices,
  VideoProjects,
  WhyPanel,
  type Plan,
  type Platform,
  type SpecService,
  type VideoProject,
} from "../../../../components/services/creative/Sections";

const PATH = "/services/video-editing-services-in-delhi";
const URL = `https://www.bigwigmediadigital.com${PATH}`;
const title = "Video Editing Services in Delhi | Video Editing Agency";
const description =
  "Professional video editing services in Delhi for YouTube, Reels, ads, weddings and brands. Hire a video editor who fits your platform and goal.";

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
    images: [{ url: "https://www.bigwigmediadigital.com/og-bigwig.png" }],
  },
};

const WHATSAPP =
  "Hi BigWig Media Digital! I'm interested in your Video Editing services and would like to discuss more.";

const icon = "h-5 w-5";

const platforms: Platform[] = [
  {
    name: "YouTube",
    icon: <Youtube className={icon} />,
    desc: "Story, retention and clear audio.",
  },
  {
    name: "YouTube Shorts",
    icon: <Smartphone className={icon} />,
    desc: "A fast hook and loopable endings.",
  },
  {
    name: "Instagram",
    icon: <Instagram className={icon} />,
    desc: "Trend-aware Reels with bold captions.",
  },
  {
    name: "Facebook",
    icon: <Facebook className={icon} />,
    desc: "Sound-off friendly feed videos.",
  },
  {
    name: "LinkedIn",
    icon: <Linkedin className={icon} />,
    desc: "Clean, professional brand stories.",
  },
];

const projectFilters = ["YouTube", "Reels", "Ads", "Corporate", "Product", "Wedding", "Podcast"];

// TODO: add 6–9 project videos. The section stays hidden until this list has entries. Example:
// {
//   client: "D2C skincare brand",
//   category: "Reels",                       // one of projectFilters
//   goal: "Launch a new serum on Instagram",
//   edit: "Beat-synced cuts, animated captions and a 3-second hook.",
//   video: { mp4: "/videos/skincare-reel.mp4", poster: "/videos/skincare-reel.jpg" }, // or { youtube: "VIDEO_ID" }
//   vertical: true,
// },
const projects: VideoProject[] = [];

const services: SpecService[] = [
  {
    icon: <Youtube className={icon} />,
    title: "YouTube Video Editing",
    desc: "Long-form edits that keep viewers watching, with tight pacing, B-roll, chapters, graphics and clean sound.",
    focus: "The first 30 seconds, where we set up the promise of the video",
    goodFor: ["Creators", "Coaches", "Brand channels"],
  },
  {
    icon: <Instagram className={icon} />,
    title: "Instagram Reel Editing",
    desc: "Scroll-stopping Reels with beat-synced cuts, animated captions and smooth transitions.",
    focus: "A hook in the first 3 seconds, with text kept clear of on-screen buttons",
    goodFor: ["Influencers", "Boutiques", "Cafés", "Local brands"],
  },
  {
    icon: <Smartphone className={icon} />,
    title: "Shorts Video Editing",
    desc: "Sharp vertical clips cut from new footage or your existing long videos.",
    focus: "One idea per Short, with an ending that invites a replay",
    goodFor: ["Growing a YouTube channel"],
  },
  {
    icon: <Building2 className={icon} />,
    title: "Corporate Video Editing",
    desc: "Company profiles, training videos, interviews and event recaps that look consistent and on brand.",
    focus: "Clear messaging, brand colours, lower thirds and subtitles",
    goodFor: ["Companies", "Institutes", "Startups"],
  },
  {
    icon: <Megaphone className={icon} />,
    title: "Promotional Video Editing",
    desc: "Energetic edits for launches, offers, events and new services.",
    focus: "The offer, the date and the next step, shown clearly",
    goodFor: ["Sales", "Openings", "Campaigns"],
  },
  {
    icon: <Share2 className={icon} />,
    title: "Social Media Video Editing",
    desc: "A steady flow of videos for your content calendar, adapted to each platform.",
    focus: "A consistent look across all your pages",
    goodFor: ["Businesses posting every week"],
  },
  {
    icon: <Package className={icon} />,
    title: "Product Video Editing",
    desc: "Edits that put your product at the centre and help buyers understand it.",
    focus: "Close-ups, true-to-life colour, texture and key features",
    goodFor: ["E-commerce", "Jewellery", "Fashion", "Electronics"],
  },
  {
    icon: <MousePointerClick className={icon} />,
    title: "Video Ad Editing",
    desc: "Short ads built for Meta, Google and YouTube campaigns.",
    focus: "Testing different hooks and calls to action",
    goodFor: ["Lead generation", "Online sales"],
  },
  {
    icon: <Mic className={icon} />,
    title: "Podcast Video Editing",
    desc: "Multi-camera switching, audio clean-up and highlight clips from every episode.",
    focus: "Balanced voices and removing long pauses and filler",
    goodFor: ["Hosts", "Founders", "Experts"],
  },
  {
    icon: <Heart className={icon} />,
    title: "Wedding & Event Video Editing",
    desc: "Highlight films, teasers and full-length edits that bring back the feeling of the day.",
    focus: "The couple, family emotions, rituals, music and warm colour",
    goodFor: ["Weddings", "Engagements", "Birthdays", "Corporate events"],
  },
  {
    icon: <UserRound className={icon} />,
    title: "UGC Video Editing",
    desc: "Natural, creator-style videos that feel like a real recommendation.",
    focus: "An honest, phone-shot feel with quick captions and product moments",
    goodFor: ["D2C brands running social ads"],
  },
];

// Plan details are drafted from the pricing copy; prices stay on request.
const plans: Plan[] = [
  {
    name: "Single Video",
    summary: "One edit, from raw footage to final file.",
    bestFor: "A launch, an event, one ad or a one-off YouTube video.",
    points: [
      "Priced by length, footage and style",
      "Delivery date confirmed before we start",
      "Exported in the sizes you need",
    ],
  },
  {
    name: "Monthly Package",
    summary: "A set number of videos every month.",
    bestFor: "Creators and brands that post regularly.",
    points: ["A fixed monthly volume", "A consistent look across your pages", "One team that knows your brand"],
    featured: true,
  },
  {
    name: "Custom Project",
    summary: "A plan built around a bigger or mixed brief.",
    bestFor: "Wedding films, podcasts, campaigns and large volumes.",
    points: [
      "Scoped around your footage and deadline",
      "Mixed formats in one plan",
      "A clear quote before work begins",
    ],
  },
];

const whyUs = [
  { title: "Platform-first editing", desc: "Every video is cut for where it will be watched." },
  { title: "One team, many formats", desc: "Ads, Reels, podcasts and wedding films under one roof." },
  { title: "Clear timelines", desc: "You know the delivery date before we start." },
  { title: "Local and remote", desc: "Work with us from Delhi NCR or send your files online." },
  { title: "Flexible hiring", desc: "Hire a video editor for one project or ongoing monthly work." },
];

const process = [
  { title: "Share your idea", desc: "Tell us your goal, platform and reference videos." },
  { title: "Send your footage", desc: "Upload raw files, logos and brand guidelines." },
  { title: "First edit", desc: "We cut, arrange and style your video." },
  { title: "Feedback", desc: "You review it and request changes." },
  { title: "Final delivery", desc: "You receive files in the sizes you need." },
];

const included = [
  "Cutting, trimming and story structure",
  "Colour correction and grading",
  "Audio clean-up and sound mixing",
  "Captions and subtitles",
  "Licensed background music and sound effects",
  "Motion graphics, titles and transitions",
  // TODO: confirm before showing
  // "Thumbnail design",
  // "[number] rounds of revisions",
];

const faqs: ServiceFaqItem[] = [
  {
    q: "How much do video editing services in Delhi cost?",
    a: "The cost depends on length, footage, editing style and deadline. Send us the details for a quote.",
  },
  {
    q: "How long does it take to edit a video?",
    a: "Short videos are usually quicker than long-form or wedding films. We confirm the delivery date before starting.",
  },
  {
    q: "Can I hire a video editor on a monthly basis?",
    a: "Yes. Monthly packages suit creators and brands that post regularly.",
  },
  {
    q: "I am looking for a video editor near me. Can we work online?",
    a: "Yes. If you searched for a video editor near me in Delhi NCR, you can work with us fully online by sharing files through a cloud link.",
  },
  {
    q: "Are you a freelance video editor or an agency?",
    a: "We are a video editing agency. If you are comparing us with a freelance video editor near you, a team can handle more formats and larger volumes.",
  },
  {
    q: "Which files should I send?",
    a: "Send the original footage, your logo, brand colours, script if any and a few reference videos.",
  },
  {
    q: "Can you resize one video for different platforms?",
    a: "Yes. We can adapt one edit into 16:9, 9:16, 4:5 and 1:1 versions.",
  },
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

export default function VideoEditingPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <ServiceHero
        image={heroImg}
        title="Video Editing Services in Delhi for Brands and Creators"
        intro={
          <p>
            <span className="text-white">
              We are a video editing agency in Delhi that turns raw footage into videos people want to watch.
            </span>{" "}
            Whether you run a business, build a channel or are planning to relive a wedding, our editors shape every
            cut around your goal.
          </p>
        }
        cta="Get a Free Quote"
        secondaryCta={{ label: "See Our Work", href: projects.length > 0 ? "#our-work" : "/portfolio" }}
        formSource="video-editing-hero"
        // the lead system has no separate video editing service yet
        formServices={["Graphic Designing"]}
      />

      <PlatformGrid
        title="Video Editing for Every Platform: YouTube, Instagram, Facebook and LinkedIn"
        intro="We do video editing for whatever platform you are on. Each one gets the right size, pace and style."
        items={platforms}
      />

      <VideoProjects
        id="our-work"
        title="Our Video Editing Projects"
        intro="See how we edit for different industries, formats and audiences. Press play and judge the work for yourself."
        filters={projectFilters}
        projects={projects}
      />

      <SpecServices
        id="video-services"
        title="Our Video Editing Services in Delhi"
        intro="From a 15-second ad to a full wedding film, our professional video editing services cover every format."
        items={services}
        cta="Get a Free Quote"
        source="video-editing-services"
      />

      <PricingPlans
        title="Video Editing Pricing Plans for Every Budget"
        intro="Our pricing depends on video length, footage volume, style and turnaround time. Choose a single video, a monthly package or a custom plan. Share your requirement and we will send a clear quote before work begins."
        plans={plans}
        cta="Get a Free Quote"
        source="video-editing-pricing"
      />

      <WhyPanel
        title="Why Choose Us as Your Video Editing Company in Delhi"
        items={whyUs}
        cta="Get a Free Quote"
        source="video-editing-why-us"
      />

      <ServiceTimeline heading="Our Video Editing Process" steps={process} cta="Start your edit" source="video-editing-process" />

      <IncludedList title="What's Included in Our Video Editing Service" items={included} />

      <Testimonials title="What Our Clients Say About Us" source="video-editing-testimonials" />

      <ServiceFaq title="FAQs" faqs={faqs} source="video-editing-faq" />

      <ClosingCta
        title="Ready to Edit Your Next Video?"
        text="Talk to professional video editors in Delhi about your project. Share your footage and goal, and we will suggest the right approach."
        cta="Get a Free Quote"
        source="video-editing-cta"
        whatsappMessage={WHATSAPP}
      />

      <OtherServices current={PATH} />
    </main>
  );
}
