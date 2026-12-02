import { Metadata } from "next";

import { DocLinkBanner } from "./components/DocLinkBanner";
import { Header } from "./components/Header";
import { LinkGrid } from "./components/LinkGrid";
import { LinkGridItem } from "./components/LinkGridItem";
import { Main } from "./components/Main";
import { Typography } from "./components/Typography";
import { allPages } from ".contentlayer/generated";

export const metadata: Metadata = {
  title: "Nöroçeşitlilik Rehberi: Nörolojik ve nörogelişimsel durumları tanıyın",
  description:
    "Otizm, DEHB, OKB, bipolar, disleksi, diskalkuli, kaygı ve daha fazlası hakkında sade ve erişilebilir Türkçe bilgi rehberi.",
  openGraph: {
    title: "Nöroçeşitlilik Rehberi",
    description:
      "Otizm, DEHB, OKB, bipolar, disleksi ve daha fazlası hakkında sade ve erişilebilir Türkçe bilgi rehberi.",
    images: `https://${
      process.env.NEXT_PUBLIC_VERCEL_URL
    }/api/og/start?title=${encodeURIComponent(
      "Nöroçeşitlilik Rehberi",
    )}&description=${encodeURIComponent(
      "Otizm, DEHB, OKB, bipolar, disleksi ve daha fazlası hakkında sade Türkçe bilgi rehberi.",
    )}`,
  },
};

export default async function IndexPage() {
  return (
    <>
      <Header>
        <Typography.Subtitle as="h1">
          Nöroçeşitlilik, beyinlerin birbirinden farklı çalışma biçimlerini
          anlatan bir kavramdır. Bu farklılıklar çeşitli durumlar altında
          sınıflandırılır. Bu site, sık karşılaşılan nörogelişimsel ve ruhsal
          durumları sade bir dille anlamanıza yardımcı olur.
        </Typography.Subtitle>
      </Header>

      <Main>
        <section>
          <LinkGrid>
            {allPages.map(({ slug, name, explaination }) => {
              return (
                <LinkGridItem
                  key={slug}
                  href={`/${slug}`}
                  title={name}
                  description={explaination}
                />
              );
            })}
          </LinkGrid>
        </section>

        <section>
          <Typography.Heading>Neden bu rehber?</Typography.Heading>
          <Typography.Body>
            Nöroçeşitlilik Rehberi, nörolojik ve nörogelişimsel durumlar
            hakkında farkındalık oluşturmayı amaçlayan açık kaynaklı
            Neurodiversity Wiki projesinin Türkçe uyarlamasıdır. Nöroçeşitliliği,
            beyinlerimizin farklı çalışma biçimlerinin tümü olarak tanımlıyoruz.
          </Typography.Body>
          <Typography.Body>
            Dünyada milyonlarca nöroçeşitli birey yaşamaktadır. Buna karşın bu
            durumların çoğu hakkında toplumda doğru bilgi hâlâ oldukça sınırlıdır.
            Bilgi eksikliği damgalamaya, kırıcı şakalara, yanlış inanışlara ve
            ayrımcılığa yol açar. Anlayış arttıkça bu önyargıların azalması ve
            insanların kendilerini ifade edip destek istemesinin kolaylaşması
            mümkündür.
          </Typography.Body>
          <Typography.Body>
            Bu site, kısa ve kolay okunur açıklamalar sunarak bilgi açığını
            kapatmayı hedefler. İçeriklerin gereksiz tıbbi jargondan arındırılmış,
            öz ve doğrudan olmasına özen gösterilmiştir. Sayfalar bilgilendirme ve
            psikoeğitim amaçlıdır; klinik değerlendirme veya tanı yerine geçmez.
          </Typography.Body>
        </section>
        <section>
          <Typography.Heading>Uyarlama hakkında</Typography.Heading>
          <Typography.Body>
            Özgün içerik, nöroçeşitli bireylerin ve gönüllülerin katkılarıyla
            oluşturulan Neurodiversity Wiki (Alvar Lagerlöf ve katkıda bulunanlar)
            projesinden gelmektedir. Türkçe uyarlama Doç. Dr. Miraç Barış Usta
            (Ondokuz Mayıs Üniversitesi Tıp Fakültesi, Çocuk ve Ergen Ruh Sağlığı
            ve Hastalıkları Anabilim Dalı) tarafından aileler, gençler ve
            eğitimciler için hazırlanmıştır.
          </Typography.Body>
        </section>

        <DocLinkBanner url="https://github.com/hypothermia15/neurodiversity/blob/main/UYARLAMA.md" />
      </Main>
    </>
  );
}
