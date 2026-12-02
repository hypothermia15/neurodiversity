import { LinkGridItem } from "app/components/LinkGridItem";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import discordLogotype from "../../public/icons/discord-logotype.svg";
import { Button } from "../components/Button";
import { DocLinkBanner } from "../components/DocLinkBanner";
import { Header } from "../components/Header";
import { LinkGrid } from "../components/LinkGrid";
import { Main } from "../components/Main";
import { Typography } from "../components/Typography";

export const metadata: Metadata = {
  title: "Katkıda bulun - Nöroçeşitlilik Rehberi",
  description:
    "Nöroçeşitlilik Rehberi Türkçe uyarlaması ve özgün Neurodiversity Wiki topluluğu hakkında bilgi ve katkı bağlantıları.",
  openGraph: {
    title: "Katkıda bulun - Nöroçeşitlilik Rehberi",
    description:
      "Nöroçeşitlilik Rehberi Türkçe uyarlaması ve özgün Neurodiversity Wiki topluluğu hakkında bilgi.",
    images: `https://${process.env.NEXT_PUBLIC_VERCEL_URL}/api/og/join`,
  },
};

export default function JoinPage() {
  return (
    <>
      <Header>
        <Typography.Title>Katkıda bulun</Typography.Title>
        <Typography.Subtitle>
          İlginiz için teşekkür ederiz! Bu Türkçe uyarlama, açık kaynaklı
          Neurodiversity Wiki projesine dayanmaktadır.
        </Typography.Subtitle>
      </Header>

      <Main>
        <section>
          <Typography.Body>
            Özgün Neurodiversity Wiki, nöroçeşitlilik konusunda farkındalığı
            artırmak isteyen gönüllü geliştiriciler, yazarlar, tasarımcılar ve
            nöroçeşitli bireyler tarafından oluşturulmuştur. Türkçe uyarlama ise
            Doç. Dr. Miraç Barış Usta (OMÜ Tıp Fakültesi ÇRS AD) tarafından
            aileler, gençler ve eğitimciler için hazırlanmıştır.
          </Typography.Body>
          <Typography.Body>
            Türkçe çeviriyle ilgili düzeltme önerilerinizi GitHub deposundan
            iletebilir ya da özgün uluslararası topluluğa Discord üzerinden
            katılabilirsiniz.
          </Typography.Body>
        </section>
        <section>
          <div className="bg-primary-light dark:bg-primary-dark p-8 lg:-mx-4 mb-8 rounded-xl md:bg-discord bg-right bg-no-repeat bg-contain	">
            <Image
              className="h-10 mb-2 w-auto"
              src={discordLogotype}
              alt="Discord logosu"
            />
            <Typography.Body className="text-white! mb-8! md:max-w-[35ch] lg:max-w-[52ch]">
              Özgün Neurodiversity Wiki topluluğu çalışmalarını Discord sunucusu
              üzerinden yürütmektedir (İngilizce).
            </Typography.Body>
            <Button
              as={Link}
              href="https://discord.gg/48kqk6KcZ8"
              variant="secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Discord sunucusuna katıl
            </Button>
          </div>

          <Typography.Body>
            Türkçe uyarlama ve diğer etkileşimli eğitim rehberleri için
            aşağıdaki bağlantıları kullanabilirsiniz:
          </Typography.Body>
          <LinkGrid>
            <LinkGridItem
              href="https://github.com/hypothermia15/neurodiversity"
              title="GitHub (Türkçe)"
              description="Kaynak kod ve düzeltme önerileri"
            />
            <LinkGridItem
              href="https://miracbarisusta.com/rehberler/"
              title="Diğer Rehberler"
              description="miracbarisusta.com etkileşimli araçları"
            />
          </LinkGrid>
        </section>

        <DocLinkBanner url="https://github.com/hypothermia15/neurodiversity/blob/main/UYARLAMA.md" />
      </Main>
    </>
  );
}
