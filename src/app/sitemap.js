export const dynamic = "force-static";

const siteUrl = "https://www.openesquire.com";

export default function sitemap() {
  return [
    {
      url: `${siteUrl}/`,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/bio/`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/blog/`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
