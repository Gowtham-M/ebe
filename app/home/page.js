import SitePage from "@/components/SitePage";
import VideoHome from "@/components/VideoHome";

export const metadata = {
  title: "EBE — Home",
  description:
    "Elegant Built Environment is an independent professional practice offering design, development and project advisory.",
};

export default function HomePage() {
  return (
    <SitePage active="Home">
      <VideoHome />
    </SitePage>
  );
}
