import AboutPage, { aboutMeta } from "../../_views/about";

export const metadata = aboutMeta("en");

export default function Page() {
  return <AboutPage lang="en" />;
}
