import VideoMain from "../../_views/video";
import { meta } from "../../_content/meta";

export const metadata = meta("en", "/video");

export default function Page() {
  return <VideoMain lang="en" />;
}
