import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Button } from "../../components/Button";
import { Header } from "../../components/Header";
import { Main } from "../../components/Main";
import { Typography } from "../../components/Typography";
import { allEvents, allPages, Event } from ".contentlayer/generated";

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const params = await props.params;
  const event = allEvents.find((event) => event.slug == params.slug);

  if (!event) return notFound();

  const monthAndDay = new Intl.DateTimeFormat("tr-TR", {
    month: "long",
    day: "numeric",
  }).format(new Date(event.startDate));

  return {
    title: `${event.name} ne zaman? - Nöroçeşitlilik Rehberi`,
    description: `${event.name}, ${monthAndDay} tarihinde başlar. Ayrıntılı bilgi burada.`,
    openGraph: {
      title: `${event.name} ne zaman?`,
      description: `${monthAndDay} tarihinde başlar.`,
      images: `https://${
        process.env.NEXT_PUBLIC_VERCEL_URL
      }/api/og/default?title=${encodeURIComponent(
        `${event.name}`,
      )}&description=${encodeURIComponent(
        `${monthAndDay} tarihinde başlar.`,
      )}`,
    },
  };
}

export default async function CalendarEvent(props) {
  const params = await props.params;
  const event = allEvents.find((event) => event.slug === params.slug);

  if (!event) notFound();

  return (
    <>
      <Header>
        <Typography.Title>{event.name}</Typography.Title>
        <Subtitle event={event} />
      </Header>

      <Main>
        <Organization event={event} />
        <About event={event} />
        {/* Not Google doc currently */}
        {/* <DocLinkBanner url="https://docs.google.com/document/d/1hKr_t99hzFR3Foj1SLzUSLy6NbOYDJ2Es18DwZdUm0Q/edit?usp=sharing" /> */}
      </Main>
    </>
  );
}

function Subtitle({ event }: { event: Event }) {
  const date = new Date(event.startDate);
  const rawMonth = new Intl.DateTimeFormat("tr-TR", { month: "long" }).format(
    date,
  );
  const monthName =
    rawMonth.charAt(0).toLocaleUpperCase("tr-TR") + rawMonth.slice(1);
  const monthAndDay = new Intl.DateTimeFormat("tr-TR", {
    month: "long",
    day: "numeric",
  }).format(date);

  switch (event.length) {
    case "day":
      return <Typography.Subtitle>{monthAndDay}</Typography.Subtitle>;
    case "week":
      return (
        <Typography.Subtitle>
          {monthAndDay} tarihinde başlayan hafta
        </Typography.Subtitle>
      );
    case "month":
      return <Typography.Subtitle>{monthName} ayı boyunca</Typography.Subtitle>;
  }

  return null;
}

function Organization({ event }: { event: Event }) {
  return (
    <section>
      <div className="flex flex-col sm:flex-row-reverse justify-between">
        {event.organization && event.organization.logo && (
          <Image
            className="object-contain bg-white mb-4 sm:mb-0 sm:ml-8"
            src={event.organization.logo}
            width={200}
            height={200}
            alt={`${event.organization.name} logosu`}
            unoptimized
          />
        )}
        <div>
          {event.organization ? (
            <>
              <Typography.Heading>{event.organization.name}</Typography.Heading>
              <Typography.Body>
                {event.name}, {event.organization.name} tarafından başlatılmıştır.
              </Typography.Body>
              <Button
                as={Link}
                href={event.organization.website}
                target="_blank"
                rel="noreferrer"
              >
                Resmî siteyi ziyaret et
              </Button>
            </>
          ) : (
            <>
              <Typography.Heading>Düzenleyen kuruluş</Typography.Heading>
              <Typography.Body>
                Bu farkındalık gününü düzenleyen kuruluş hakkında henüz ayrıntılı
                bilgi eklenmemiştir.
              </Typography.Body>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

function About({ event }: { event: Event }) {
  const page = allPages.find(
    (page) => page.slug === event.condition?.linkedPage,
  );

  if (event.condition) {
    return (
      <section>
        <Typography.Heading>{event.condition.name} hakkında</Typography.Heading>
        {page && page.meta ? (
          <>
            <Typography.Body>{page.meta.description}</Typography.Body>
            <Button as={Link} href={`/${event.condition.linkedPage}`}>
              Ayrıntılı bilgi
            </Button>
          </>
        ) : (
          <>
            <Typography.Body>
              Nöroçeşitlilik Rehberi’nde {event.condition.name} için henüz ayrı
              bir sayfa bulunmamaktadır.
            </Typography.Body>
          </>
        )}
      </section>
    );
  }

  return null;
}

export function generateStaticParams() {
  return allEvents.map((event) => ({
    slug: event.slug,
  }));
}
