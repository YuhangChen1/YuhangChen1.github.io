import fs from "node:fs";
import path from "node:path";

type LinkItem = {
  label: string;
  href?: string;
  icon: string;
  active: boolean;
};

type PublicationLink = {
  label: string;
  href: string;
};

type Publication = {
  title: string;
  meta: string;
  authors: string;
  note: string;
  image?: string;
  imageLabel?: string;
  imageFit?: "cover" | "contain";
  links: PublicationLink[];
  citation?: PublicationLink;
};

type Experience = {
  date: string;
  title: string;
  text: string;
};

function readContent(file: string) {
  return fs.readFileSync(path.join(process.cwd(), "content", file), "utf8");
}

const homeMarkdown = readContent("home.md");
const newsMarkdown = readContent("news.md");
const experienceMarkdown = readContent("experience.md");

function getSection(markdown: string, title: string) {
  const escaped = title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const heading = markdown.match(new RegExp(`^## ${escaped}\\s*\\n`, "m"));

  if (!heading || heading.index === undefined) {
    return "";
  }

  const sectionStart = heading.index + heading[0].length;
  const remaining = markdown.slice(sectionStart);
  const nextHeadingIndex = remaining.search(/^##\s+/m);
  const sectionEnd = nextHeadingIndex === -1 ? markdown.length : sectionStart + nextHeadingIndex;

  return markdown.slice(sectionStart, sectionEnd).trim();
}

function parseFields(block: string) {
  return Object.fromEntries(
    block
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.includes(":"))
      .map((line) => {
        const [key, ...rest] = line.split(":");
        return [key.trim(), rest.join(":").trim()];
      }),
  );
}

function parsePipeList(block: string) {
  return block
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith("- "))
    .map((line) => line.slice(2).split("|").map((part) => part.trim()));
}

function parseSimpleList(block: string) {
  return block
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith("- "))
    .map((line) => line.slice(2).trim());
}

function parseLinks(value = "") {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item) => {
      const [label, href] = item.split("|").map((part) => part.trim());
      return { label, href };
    })
    .filter((item): item is PublicationLink => Boolean(item.label && item.href));
}

function parseEntries(markdown: string) {
  return markdown
    .split(/^## /m)
    .slice(1)
    .map((block) => {
      const [title = "", ...body] = block.trim().split("\n");
      return { title: title.trim(), fields: parseFields(body.join("\n")) };
    });
}

const profileFields = parseFields(homeMarkdown.split(/^## /m)[0]);
export const navigation = [
  { label: "About", href: "#about" },
  { label: "News", href: "#news" },
  { label: "Projects", href: "#projects" },
  { label: "Publications", href: "#publications" },
  { label: "Experience", href: "#experience" },
  { label: "Japan", href: "#japan" },
  { label: "Blog", href: "/blog/", highlight: true },
];

export const profile = {
  name: homeMarkdown.match(/^# (.+)$/m)?.[1] ?? "Yuhang Chen",
  affiliation: profileFields.affiliation ?? "",
  role: profileFields.role ?? "",
  line: profileFields.line ?? "",
  note: profileFields.note ?? "",
  cvNote: profileFields.cvNote ?? "",
  cvNoteZh: profileFields.cvNoteZh ?? "",
};

// The note is「quote」followed by its source. The homepage sets the quote vertically,
// one column per clause; clauses with fewer than four characters (like「又、」) join the next one.
function parseMotto(note: string) {
  const close = note.lastIndexOf("」");
  const text = close === -1 ? note.trim() : note.slice(0, close + 1).trim();
  const source = close === -1 ? "" : note.slice(close + 1).trim();
  const columns: string[] = [];
  let pending = "";

  const isShort = (value: string) => value.replace(/[「」『』、。]/g, "").length < 4;

  for (const clause of text.split(/(?<=[、。])/)) {
    pending += clause;
    if (!isShort(pending)) {
      columns.push(pending);
      pending = "";
    }
  }
  // A trailing fragment such as the closing bracket stays with the last column.
  if (pending && columns.length && isShort(pending)) columns[columns.length - 1] += pending;
  else if (pending) columns.push(pending);

  return { text, source, columns };
}

export const motto = {
  ...parseMotto(profileFields.note ?? ""),
  emphasis: Array.from(profileFields.noteEmphasis ?? ""),
  translation: profileFields.noteTranslation ?? "",
  sourceEn: profileFields.noteSourceEn ?? "",
};

export const profileLinks: LinkItem[] = parsePipeList(getSection(homeMarkdown, "Links")).map(([label, href, icon, state]) => ({
  label,
  href,
  icon,
  active: state === "active" && Boolean(href),
}));

export const intro = getSection(homeMarkdown, "About");

export const phdOpportunities = getSection(homeMarkdown, "PhD Opportunities");

export const interests = parseSimpleList(getSection(homeMarkdown, "Research Interests"));

export const news = parsePipeList(newsMarkdown).map(([date, text]) => ({ date, text }));

export const projects = parseEntries(readContent("projects.md")).map(({ title, fields }) => ({
  title,
  description: fields.description,
  image: fields.image,
  imageAlt: fields.imageAlt,
  website: fields.website,
  github: fields.github,
}));

export function getPublications(): Publication[] {
  return parseEntries(readContent("publications.md")).map(({ title, fields }) => ({
    title,
    meta: fields.meta ?? "",
    authors: fields.authors ?? "",
    note: fields.note ?? "",
    image: fields.image,
    imageLabel: fields.imageLabel,
    imageFit: fields.imageFit === "cover" ? "cover" : "contain",
    links: parseLinks(fields.links),
    citation: fields.citation && fields.citationUrl
      ? { label: fields.citation, href: fields.citationUrl }
      : undefined,
  }));
}

export const experience: Experience[] = parsePipeList(experienceMarkdown).map(([date, title, text]) => ({
  date,
  title,
  text,
}));
