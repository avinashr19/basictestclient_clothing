import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";
import { Website } from "./Website";
import { sampleWebsiteData } from "./sample-data";
import type { WebsiteData } from "./types";
import "./styles.css";

declare global {
  interface Window {
    __SPARK_MAGIC_DATA__?: WebsiteData;
  }
}

async function loadWebsiteData(): Promise<WebsiteData> {
  try {
    const response = await fetch("/config.json", { cache: "no-store" });
    if (response.ok)
      return mergeWebsiteData((await response.json()) as Partial<WebsiteData>);
  } catch {
    /* Local previews intentionally fall back to sample data. */
  }
  return window.__SPARK_MAGIC_DATA__ ?? sampleWebsiteData;
}

function mergeWebsiteData(partial: Partial<WebsiteData>): WebsiteData {
  return {
    ...sampleWebsiteData,
    ...partial,
    business: { ...sampleWebsiteData.business, ...partial.business },
    settings: { ...sampleWebsiteData.settings, ...partial.settings },
    about: {
      ...sampleWebsiteData.about,
      ...partial.about,
      statistics:
        partial.about?.statistics ?? sampleWebsiteData.about.statistics,
    },
    hero:
      partial.hero?.map((slide, index) => ({
        ...sampleWebsiteData.hero[index % sampleWebsiteData.hero.length],
        ...slide,
      })) ?? sampleWebsiteData.hero,
    products:
      partial.products?.map((product, index) => ({
        ...sampleWebsiteData.products[
          index % sampleWebsiteData.products.length
        ],
        ...product,
        imageUrl:
          product.imageUrl ||
          sampleWebsiteData.products[index % sampleWebsiteData.products.length]
            .imageUrl,
        galleryUrls:
          product.galleryUrls?.length
            ? product.galleryUrls
            : [product.imageUrl || sampleWebsiteData.products[index % sampleWebsiteData.products.length].imageUrl],
      })) ?? sampleWebsiteData.products,
    categories: partial.categories ?? sampleWebsiteData.categories,
    trustPoints: partial.trustPoints ?? sampleWebsiteData.trustPoints,
    lookbook: partial.lookbook ?? sampleWebsiteData.lookbook,
    testimonials: partial.testimonials ?? sampleWebsiteData.testimonials,
    locations: partial.locations ?? sampleWebsiteData.locations,
    contact: { ...sampleWebsiteData.contact, ...partial.contact },
    footer: { ...sampleWebsiteData.footer, ...partial.footer },
    pages: { ...sampleWebsiteData.pages, ...partial.pages },
  };
}

function TemplateApp() {
  const [data, setData] = useState<WebsiteData>(sampleWebsiteData);

  useEffect(() => {
    let active = true;
    const refresh = () => {
      loadWebsiteData().then((latest) => {
        if (active) setData(latest);
      });
    };
    refresh();
    const interval = window.setInterval(refresh, 2000);
    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    document.title = data.business.name;
  }, [data.business.name]);

  return <Website data={data} />;
}

createRoot(document.getElementById("root")!).render(<TemplateApp />);
