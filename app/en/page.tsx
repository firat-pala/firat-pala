import HomeMain from "../_views/home";
import { meta } from "../_content/meta";

export const metadata = meta("en", "/");

export default function Page() {
  return <HomeMain lang="en" />;
}
