import Image from "next/image";
import SitePage from "@/components/SitePage";

export const metadata = { title: "EBE — Projects" };

const projectImages = [
  {
    file: "building-cutaway.jpeg",
    width: 716,
    height: 893,
    alt: "Cutaway rendering of a multistorey building with solar panels across the roof",
  },
  {
    file: "aerial-site.png",
    width: 231,
    height: 819,
    alt: "Aerial view of a development site and the surrounding buildings",
  },
  {
    file: "facade-rendering.png",
    width: 454,
    height: 686,
    alt: "Street-level rendering of a building with a gold patterned façade",
  },
  {
    file: "urban-scale-model.jpeg",
    width: 764,
    height: 1141,
    alt: "Scale model of high-rise buildings surrounding a landscaped corridor",
  },
  {
    file: "construction-sequence.png",
    width: 295,
    height: 1132,
    alt: "Four stages of a building assembly, from the steel frame to the finished façade and rooftop solar panels",
  },
  {
    file: "cityscape.jpeg",
    width: 612,
    height: 921,
    alt: "City buildings at dusk with a curved glass tower in the centre",
  },
  {
    file: "building-rendering.png",
    width: 654,
    height: 625,
    alt: "Aerial rendering of a multistorey building with blue glazing",
  },
];

export default function ProjectsPage() {
  return (
    <SitePage title="Projects">
      <ul className="project-gallery" aria-label="Project images">
        {projectImages.map(({ file, width, height, alt }) => {
          const src = `/project-images/${file}`;
          return (
            <li key={file}>
              <a href={src} aria-label={`View full image: ${alt}`}>
                <Image src={src} width={width} height={height} alt={alt} />
              </a>
            </li>
          );
        })}
      </ul>
    </SitePage>
  );
}
