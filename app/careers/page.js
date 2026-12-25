import SitePage from "@/components/SitePage";

export const metadata = { title: "EBE — Careers" };

const sampleRoles = [
  {
    title: "Architectural Designer",
    discipline: "Design",
    responsibilities: [
      "Develop architectural concepts and test spatial options.",
      "Prepare drawings, models, and design presentations.",
      "Coordinate design information with project consultants.",
    ],
    experience: "An architecture portfolio showing concept development and clear technical drawings.",
  },
  {
    title: "Development Analyst",
    discipline: "Development",
    responsibilities: [
      "Assess sites and research local market conditions.",
      "Compare development options using feasibility models.",
      "Summarize assumptions, risks, and findings for project teams.",
    ],
    experience: "Experience with spreadsheet modelling, market research, or real estate feasibility studies.",
  },
  {
    title: "Project Advisory Coordinator",
    discipline: "Project Advisory",
    responsibilities: [
      "Track milestones, decisions, and actions across consultant teams.",
      "Prepare progress reports and raise schedule or delivery risks.",
      "Support procurement, construction monitoring, and handover.",
    ],
    experience: "Experience coordinating design or construction projects and maintaining clear project records.",
  },
];

export default function CareersPage() {
  return (
    <SitePage title="Careers">
      <p className="content-panel__lead">
        These sample roles illustrate the work across our practice. They are templates for future listings.
      </p>
      <div className="content-panel__grid content-tiles">
        {sampleRoles.map(({ title, discipline, responsibilities, experience }) => (
          <article className="content-tile career-tile" key={title}>
            <p className="career-tile__discipline">{discipline}</p>
            <h2>{title}</h2>
            <h3>Responsibilities</h3>
            <ul>
              {responsibilities.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <h3>Relevant experience</h3>
            <p>{experience}</p>
          </article>
        ))}
      </div>
    </SitePage>
  );
}
