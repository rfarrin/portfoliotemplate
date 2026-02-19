const config = {
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "cjkesy1b",
  dataset: "production",
  apiVersion: "2023-06-19",
  token: process.env.SANITY_API_KEY || "",
  useCdn: false,
};

export default config;

