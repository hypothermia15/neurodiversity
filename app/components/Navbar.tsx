"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import logoPrimary from "../../public/logos/logo-primary.svg";
import logoSecondary from "../../public/logos/logo-secondary.svg";
import logoMarkPrimary from "../../public/logos/logomark-primary.svg";
import logoMarkSecondary from "../../public/logos/logomark-secondary.svg";
import { Button } from "./Button";
import { ContentInset } from "./ContentInset";
import { IconButton } from "./IconButton";
import { ReadingControls } from "./ReadingControls";

export function Navbar() {
  const pathname = usePathname();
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
    <ContentInset size="wide">
      <nav className="mt-8 w-full flex flex-wrap gap-3 justify-between items-center">
        <div className="flex items-center gap-3">
          <a
            href={rehberHref}
            className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:border-purple-600 transition-colors whitespace-nowrap"
          >
            ← Rehberler
          </a>
          <ClickableLogo />
        </div>

        {/* <DonateDropdown /> */}

        <div className="flex flex-row flex-wrap gap-2 sm:gap-3 items-center">
          <ReadingControls />
          {pathname !== "/calendar" && (
            <Link href="/calendar">
              <IconButton
                variant="secondary"
                src="/icons/calendar-light.svg"
                alt="Farkındalık takvimi"
                badge="true"
                className="dark:hidden"
              />
              <IconButton
                variant="secondary"
                src="/icons/calendar-light.svg"
                alt="Farkındalık takvimi"
                badge="true"
                className="hidden dark:block"
              />
            </Link>
          )}

          {pathname !== "/join" && (
            <Button as={Link} href="/join" variant="primary">
              Katkıda bulun
            </Button>
          )}
        </div>
      </nav>
    </ContentInset>
  );
}

function ClickableLogo() {
  return (
    <Link href="/">
      <div className="cursor-pointer">
        <div className="sm:hidden">
          <Image
            src={logoPrimary}
            alt="Neurodiversity Wiki logo"
            width={24}
            height={24}
            className="dark:hidden h-6 w-auto"
          />
          <Image
            src={logoSecondary}
            alt="Neurodiversity Wiki logo"
            width={24}
            height={24}
            className="hidden dark:block h-6 w-auto"
          />
        </div>
        <div className="hidden sm:block">
          <Image
            src={logoMarkPrimary}
            alt="Neurodiversity Wiki logo"
            width={200}
            height={24}
            className="h-6 dark:hidden w-auto"
          />
          <Image
            src={logoMarkSecondary}
            alt="Neurodiversity Wiki logo"
            width={200}
            height={24}
            className="h-6 hidden dark:block w-auto"
          />
        </div>
      </div>
    </Link>
  );
}
