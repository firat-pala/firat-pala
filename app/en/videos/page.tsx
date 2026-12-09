import VideosPage, { videosMeta } from "../../_views/videos";

export const metadata = videosMeta("en");

export default function Page() {
  return <VideosPage lang="en" />;
}
