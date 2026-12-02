import { ExternalLink } from "./ExternalLink";
import { Typography } from "./Typography";

export function DocLinkBanner({ url }: { url: string }) {
  return (
    <>
      <hr
        aria-hidden
        className="border-divider-light dark:border-divider-dark border-dashed"
      />
      <section>
        <Typography.Body>
          Bu sayfanın içeriği açık kaynaklı Neurodiversity Wiki projesinden
          uyarlanmıştır.{" "}
          <ExternalLink href={url}>Kaynak belgeye veya uyarlama notlarına bakın.</ExternalLink>
        </Typography.Body>
      </section>
    </>
  );
}
