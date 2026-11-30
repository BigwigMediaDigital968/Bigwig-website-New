import type { Metadata } from "next";
import DehradunPage from "../../../components/dehradun/DehradunPage";

const title = "Digital Marketing Agency in Dehradun | Bigwig Media Digital";
const description =
  "Looking for a digital marketing company in Dehradun? Boost online visibility with SEO, social media Optimization, Google Ads, and PPC services.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical:
      "https://www.bigwigmediadigital.com/digital-marketing-agency-dehradun",
  },
  openGraph: { title, description },
};

export default function Page() {
  return <DehradunPage />;
}
