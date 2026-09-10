import { projects } from "@cv";

type Project = (typeof projects)[number];

export function projectSlug(project: Pick<Project, "name" | "slug">): string {
  return (
    project.slug ??
    project.name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
  );
}

export function projectPath(project: Pick<Project, "name" | "slug">): string {
  return `/projects/${projectSlug(project)}`;
}

export function findProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => projectSlug(project) === slug);
}

export function formatProjectDate(date?: string): string | undefined {
  if (!date) return undefined;
  const [year, month] = date.split("-");
  if (!year || !month) return date;
  return `${year}-${month}`;
}
