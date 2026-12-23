import type { MetadataRoute } from "next";

const SITE = "https://www.stocktechinvestments.com";
const PAGES = [
  "",
  "/about",
  "/mutual-funds",
  "/mutual-fund-investment-varanasi",
  "/learn",
  "/blogs",
  "/blogs/how-to-choose-a-mutual-fund",
  "/blogs/how-sip-can-help-you-build-wealth-over-time",
  "/blogs/best-way-to-invest-in-mutual-funds",
  "/contact",
  "/policy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((path) => ({ url: `${SITE}${path}` }));
}
