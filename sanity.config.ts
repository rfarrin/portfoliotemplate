import schemas from "@/sanity/schemas";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "default";
const title = process.env.NEXT_PUBLIC_SANITY_PROJECT_TITLE || "Sanity Studio";

const config = defineConfig({
  projectId,
  dataset: "production",
  title,
  apiVersion: "2023-03-09",
  basePath: "/admin",
  plugins: [structureTool()],
  schema: { types: schemas },
});

export default config;
