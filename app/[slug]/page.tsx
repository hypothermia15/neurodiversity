import { allPages } from "contentlayer/generated";
import { Metadata } from "next";
import { notFound } from "next/navigation";

import { MDX } from "./components/Mdx";

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const params = await props.params;
  const page = allPages.find((page) => page.slug === params.slug);

  if (!page || !page.meta) notFound();

  return {
    title: `${page.meta.title} - Nöroçeşitlilik Rehberi`,
    description: `${page.meta.description} Ayrıntılı bilgi için okuyun.`,
    openGraph: {
      title: `${page.meta.title} - Nöroçeşitlilik Rehberi`,
      description: `${page.meta.description} Ayrıntılı bilgi için okuyun.`,
      images: `https://${
        process.env.NEXT_PUBLIC_VERCEL_URL
      }/api/og/default?title=${encodeURIComponent(
        `${page.meta.title}`,
      )}&description=${encodeURIComponent(
        `${page.meta.description} Ayrıntılı bilgi için okuyun.`,
      )}`,
    },
  };
}

export default async function Page(props: {
  params: Promise<{ slug: string }>;
}) {
  const params = await props.params;
  const page = allPages.find((page) => page.slug === params.slug);

  if (!page) notFound();

  return <MDX source={page.body.raw} />;
}

export async function generateStaticParams() {
  return allPages.map((page) => ({
    slug: page.slug,
  }));
}
