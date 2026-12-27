import { config } from "@/data/config";
import { JOURNEY } from "@/data/constants";
import projects from "@/data/projects";

export function GET() {
  const projectLines = projects.map((p) => {
    const links = [
      p.live ? `live: ${p.live}` : null,
      p.github ? `source: ${p.github}` : null,
    ]
      .filter(Boolean)
      .join(", ");
    const suffix = links ? ` (${links})` : "";
    return `- ${p.title}: ${p.category}${suffix}`;
  });

  const journeyLines = JOURNEY.map(
    (j) => `- ${j.project} (${j.platform}): ${j.problem}`
  );

  const body = [
    `# ${config.author}`,
    "",
    `> ${config.tagline} · ${config.location}`,
    "",
    config.bio,
    "",
    "## Journey",
    "",
    ...journeyLines,
    "",
    "## Projects",
    "",
    ...projectLines,
    "",
    "## Contact",
    "",
    `- Email: ${config.email}`,
    `- GitHub: ${config.social.github}`,
    `- X: ${config.social.twitter}`,
    `- Instagram: ${config.social.instagram}`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
