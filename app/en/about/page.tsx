import AboutMain from "../../_views/about";
import { meta } from "../../_content/meta";

export const metadata = meta("en", "/about");

export default function Page() {
  return <AboutMain lang="en" />;
}
