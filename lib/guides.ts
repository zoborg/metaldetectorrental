import fs from "fs";
import path from "path";
import matter from "gray-matter";

const guidesDirectory = path.join(process.cwd(), "content/guides");

export type Guide = {
  slug: string;
  title: string;
  description: string;
  date: string;
  readingTime: number;
  content: string;
  image?: string;
};

function calculateReadingTime(content: string): number {
  const words = content.trim().split(/\s+/).length;
  return Math.ceil(words / 230);
}

export function getAllGuides(): Guide[] {
  const files = fs.readdirSync(guidesDirectory).filter((f) => f.endsWith(".mdx"));

  const guides = files.map((filename) => {
    const slug = filename.replace(/\.mdx$/, "");
    const fullPath = path.join(guidesDirectory, filename);
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(fileContents);

    return {
      slug,
      title: data.title,
      description: data.description,
      date: data.date,
      readingTime: calculateReadingTime(content),
      content,
      image: data.image || undefined,
    };
  });

  return guides.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getGuideBySlug(slug: string): Guide | undefined {
  const fullPath = path.join(guidesDirectory, `${slug}.mdx`);

  if (!fs.existsSync(fullPath)) return undefined;

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  return {
    slug,
    title: data.title,
    description: data.description,
    date: data.date,
    readingTime: calculateReadingTime(content),
    content,
    image: data.image || undefined,
  };
}
