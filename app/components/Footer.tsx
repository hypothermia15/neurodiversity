"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import logomarkSecondary from "../../public/logos/logomark-secondary.svg";
import { Button } from "./Button";
import { ContentInset } from "./ContentInset";
import { Typography } from "./Typography";

export function Footer() {
  const pathname = usePathname();

  return (
    <footer className="w-full">
      {pathname != "/join" && <JoinBanner />}
      <Bottom />
    </footer>
  );
}

function JoinBanner() {
  const [rehberHref, setRehberHref] = useState(
    "https://miracbarisusta.com/rehberler/",
  );

  useEffect(() => {
    if (
      window.location.hostname.endsWith("github.io") &&
      Date.now() < Date.parse("2026-12-12T00:00:00+03:00")
    ) {
      setRehberHref("https://github.com/hypothermia15#rehberler");
    }
  }, []);

  return (
    <section className="w-full bg-primary bg-join-mobile sm:bg-join bg-cover bg-center py-16 sm:py-28 ">
      <ContentInset size="wide">
        <div className="flex flex-col items-center">
          <Typography.Title as="h2" className="text-center text-white">
            Diğer etkileşimli rehberler
          </Typography.Title>
          <Typography.Body
            as="h2"
            className="text-center max-w-xl text-white! mb-8"
          >
            Aileler, gençler ve klinisyenler için hazırlanan diğer ücretsiz
            Türkçe rehberlere göz atabilir veya özgün Neurodiversity Wiki
            topluluğuna katılabilirsiniz.
          </Typography.Body>
          <div className="flex flex-col items-center space-y-6 md:flex-row md:space-y-0 md:space-x-4">
            <Button
              as={Link}
              href={rehberHref}
              variant="secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Tüm rehberler
            </Button>
            <Button as={Link} href="/join" variant="secondary">
              Katkı ve kaynaklar
            </Button>
          </div>
        </div>
      </ContentInset>
    </section>
  );
}

function SocialIcon({ name, link, icon }) {
  return (
    <li>
      <Link href={link} target="_blank" rel="noopener noreferrer">
        <Image
          aria-hidden
          tabIndex={-1}
          src={icon}
          alt=""
          width={24}
          height={24}
        />
        <span className="sr-only">{name}</span>
      </Link>
    </li>
  );
}

function Bottom() {
  return (
    <section className="w-full bg-black text-white flex flex-col items-center py-16">
      <ContentInset size="wide">
        <section className="space-y-4">
          <Link href="/">
            <Image
              className="h-6 sm:h-8 max-w-[80%] w-auto"
              src={logomarkSecondary}
              alt="Neurodiversity Wiki Logo"
            />
          </Link>
          <Typography.Heading as="h2" className="max-w-[14ch]">
            Daha iyi anlamak için
          </Typography.Heading>
        </section>

        <hr className="border-divider-light dark:border-divider-dark mt-16 mb-2 border-dashed" />

        <section className="flex flex-col mb-4 space-y-4 sm:space-y-0 sm:flex-row justify-between text-neutral-400">
          <div className="space-y-4">
            <p>
              Özgün proje:{" "}
              <a
                href="https://github.com/alvarlagerlof/neurodiversity"
                target="_blank"
                rel="noreferrer"
                className="text-secondary hover:underline"
              >
                Alvar Lagerlöf
              </a>{" "}
              ve Neurodiversity Wiki katkıcıları (MIT Lisansı). Türkçe uyarlama:{" "}
              <a
                href="https://miracbarisusta.com/"
                target="_blank"
                rel="noreferrer"
                className="text-secondary hover:underline"
              >
                Doç. Dr. Miraç Barış Usta
              </a>{" "}
              (2026) ·{" "}
              <a
                href="https://github.com/hypothermia15/neurodiversity/blob/main/UYARLAMA.md"
                target="_blank"
                rel="noreferrer"
                className="text-secondary hover:underline"
              >
                Uyarlama notları
              </a>
              .
            </p>
            <p className="text-sm text-neutral-500">
              Bilgilendirme amaçlıdır; klinik değerlendirme veya tanı yerine
              geçmez.
            </p>

            <ul className="flex flex-row space-x-4">
              <SocialIcon
                name="Türkçe uyarlama deposu (GitHub)"
                link="https://github.com/hypothermia15/neurodiversity"
                icon="/icons/github.svg"
              />

              <SocialIcon
                name="Özgün topluluk (Discord)"
                link="https://discord.gg/48kqk6KcZ8"
                icon="/icons/discord.svg"
              />
            </ul>
          </div>

          {/* <ul className="flex flex-row">
            <li>
              <Link href="#" passHref>
                <a className="hover:underline">Terms & Conditions</a>
              </Link>
            </li>
            <span className="px-1" aria-hidden>
              •
            </span>
            <li>
              <Link href="#" passHref>
                <a className="hover:underline">Privacy Policy</a>
              </Link>
            </li>
          </ul> */}
        </section>
      </ContentInset>
    </section>
  );
}
