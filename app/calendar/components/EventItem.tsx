"use client";

import { Bounce } from "app/components/Bounce";
import { Typography } from "app/components/Typography";
import { allPages, Event } from "contentlayer/generated";
import Link from "next/link";
import { useRef } from "react";

import { Tag } from "../Tag";

export function EventItem({ event }: { event: Event }) {
  const page = allPages.find(
    (page) => page.slug === event.condition?.linkedPage,
  );

  const link = useRef<HTMLAnchorElement | null>(null);

  const day = new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "long",
  }).format(new Date(event.startDate));

  const description = () => {
    if (page && page.meta) {
      return page.meta.description;
    }

    if (event.condition && event.condition.name) {
      return `${event.condition.name} için henüz kısa açıklama eklenmedi.`;
    }

    return `Henüz açıklama eklenmedi.`;
  };

  return (
    <Bounce amount={1.04} className="w-full">
      <li
        onClick={(e) => {
          if (link.current && link.current !== e.target) {
            link.current.click();
          }
        }}
        className={`
                rounded-xl p-4 bg-white dark:bg-card-dark ring-primary transition
                shadow
                space-y-2
                hover:shadow-md
                outline-hidden focus-visible:ring-3 cursor-pointer`}
      >
        <div className="flex flex-row justify-between">
          {/* <Typography.Heading>{event.frontMatter.name}</Typography.Heading> */}
          <Typography.Heading>
            <Link href={`/calendar/${event.slug}`} ref={link}>
              {event.name}
            </Link>
          </Typography.Heading>
          <div>
            {event.length == "week" && <Tag>{day} haftası</Tag>}
            {event.length == "day" && <Tag>{day}</Tag>}
            {event.length == "month" && <Tag>Tüm ay</Tag>}
          </div>
        </div>

        <p>{description()}</p>
      </li>
    </Bounce>
  );
}
