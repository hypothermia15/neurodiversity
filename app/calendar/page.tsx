import { Metadata } from "next";
import Image from "next/image";

import { DocLinkBanner } from "../components/DocLinkBanner";
import { Header } from "../components/Header";
import { Main } from "../components/Main";
import { Typography } from "../components/Typography";
import { EventItem } from "./components/EventItem";
import newIcon from "./icons/new.svg";
import { allEvents, Event } from ".contentlayer/generated";

export const metadata: Metadata = {
  title: "Farkındalık Takvimi - Nöroçeşitlilik Rehberi",
  description:
    "Yıl boyunca çeşitli nörogelişimsel ve ruhsal durumlara dikkat çekmek için düzenlenen farkındalık gün, hafta ve ayları takvimi.",
  openGraph: {
    title: "Farkındalık Takvimi",
    description: "Nöroçeşitlilik Rehberi",
    images: `https://${
      process.env.NEXT_PUBLIC_VERCEL_URL
    }/api/og/default?title=${encodeURIComponent(
      "Farkındalık Takvimi",
    )}&description=${encodeURIComponent("Nöroçeşitlilik Rehberi")}`,
  },
};

export default function CalendarPage() {
  const sectionedEvents = allEvents.reduce((accumulator, current: Event) => {
    // JS month starts at index 0
    const month = new Date(current.startDate).getMonth() + 1;

    return {
      ...accumulator,
      [month]: accumulator[month]
        ? [...accumulator[month], current]
        : [current],
    };
  }, {}) as Record<string, Event[]>;

  return (
    <>
      <Header>
        <div className="w-full flex flex-row justify-end h-14 sm:h-0 sm:relative">
          <Image
            src={newIcon}
            alt="Yeni etiketi"
            className="absolute sm:-top-6 sm:right-0 rotate-[15deg]"
          />
        </div>
        <Typography.Title>
          <span className="italic font-medium text-xl">
            Nöroçeşitlilik Rehberi
          </span>
          <br />
          Farkındalık Takvimi
        </Typography.Title>
        <Typography.Subtitle>
          Yıl boyunca çeşitli nörolojik ve nörogelişimsel durumlara dikkat
          çekmek için düzenlenen farkındalık gün, hafta ve ayları bulunur. Bu
          sitede yer alan başlıca tarihleri aşağıda görebilirsiniz.
        </Typography.Subtitle>
      </Header>

      <Main>
        <ul className="space-y-8">
          {Object.entries(sectionedEvents)
            // @ts-expect-error TODO
            .sort((a: unknown, b: unknown) => a[0] - b[0])
            .map(([month, events]) => {
              return <Month key={month} month={month} events={events} />;
            })}
        </ul>

        <DocLinkBanner url="https://github.com/hypothermia15/neurodiversity/blob/main/UYARLAMA.md" />
      </Main>
    </>
  );
}

function Month({ month, events }: { month: string; events: Event[] }) {
  const date = new Date(2000, parseInt(month), 0); // 2009-11-10
  const rawMonth = date.toLocaleString("tr-TR", { month: "long" });
  const monthName = rawMonth.charAt(0).toLocaleUpperCase("tr-TR") + rawMonth.slice(1);

  return (
    <li>
      <Typography.Title as="h2">{monthName}</Typography.Title>
      <ul className="space-y-4 md:-mx-4">
        {events.map((event) => {
          return <EventItem key={event._id} event={event} />;
        })}
      </ul>
    </li>
  );
}
