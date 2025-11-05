import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const base = "https://agentic-480c6c3d.vercel.app";
  return {
    rules: {
      userAgent: '*',
      allow: '/'
    },
    sitemap: `${base}/sitemap.xml`
  };
}
