import { notFound } from "next/navigation";
import WatchPageView from "@/src/components/videos/WatchPageView";
import { VIDEOS_DATA, getVideoBySlug } from "@/src/data/videosData";

export function generateStaticParams() {
  return VIDEOS_DATA.map((video) => ({ slug: video.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const video = getVideoBySlug(slug);
  if (!video) return {};

  const url = `https://www.garagesaarthi.com/videos/${video.slug}/`;
  const thumb = `https://i.ytimg.com/vi/${video.en.id}/maxresdefault.jpg`;

  return {
    title: video.metaTitle,
    description: video.metaDescription,
    keywords: video.keywords,
    alternates: {
      canonical: url,
    },
    robots: process.env.NEXT_PUBLIC_NO_INDEX === "true" ? "noindex, nofollow" : "index, follow",
    openGraph: {
      type: "video.other",
      title: video.metaTitle,
      description: video.metaDescription,
      url,
      siteName: "GarageSaarthi",
      images: [
        {
          url: thumb,
          width: 1280,
          height: 720,
          alt: video.heading,
        },
      ],
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title: video.metaTitle,
      description: video.metaDescription,
      images: [thumb],
    },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const video = getVideoBySlug(slug);
  if (!video) notFound();

  const url = `https://www.garagesaarthi.com/videos/${video.slug}/`;
  const relatedVideos = VIDEOS_DATA.filter((item) => item.slug !== video.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        name: video.metaTitle,
        description: video.metaDescription,
        url,
        isPartOf: { "@id": "https://www.garagesaarthi.com/#website" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.garagesaarthi.com/" },
          { "@type": "ListItem", position: 2, name: "Videos", item: "https://www.garagesaarthi.com/videos/" },
          { "@type": "ListItem", position: 3, name: video.topic, item: url },
        ],
      },
      {
        "@type": "VideoObject",
        "@id": `${url}#video`,
        name: video.en.title,
        description: video.metaDescription,
        thumbnailUrl: `https://i.ytimg.com/vi/${video.en.id}/maxresdefault.jpg`,
        uploadDate: video.en.uploadDate,
        embedUrl: `https://www.youtube.com/embed/${video.en.id}`,
        inLanguage: "en",
        publisher: {
          "@id": "https://www.garagesaarthi.com/#organization",
        },
        about: {
          "@id": "https://www.garagesaarthi.com/#software",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <WatchPageView video={video} relatedVideos={relatedVideos} />
    </>
  );
}
