import type { Screenshot } from "@/types";
import { BrowserFrame, BrowserShot } from "./BrowserFrame";
import { Phone } from "./Phone";

/** The phones in front are about a quarter of the frame's width */
const FRONT_PHONE_SIZES = "(max-width: 640px) 25vw, 150px";

type FrontPhone = {
  screen: Screenshot;
  /** Alt text override, e.g. to name the app */
  alt?: string;
};

type Props = {
  /** What the address bar shows */
  address: string;
  src: string;
  alt: string;
  sizes: string;
  /** One or two phones stood in front of the frame's lower left corner */
  phones?: FrontPhone[];
  label?: string;
  priority?: boolean;
};

/** A site in its browser frame, with phones standing in front of its lower left corner */
export function SiteView({ address, src, alt, sizes, phones = [], label, priority = false }: Props) {
  const className = phones.length > 0 ? "site-view has-phones" : "site-view";
  return (
    <div className={className} role={label ? "group" : undefined} aria-label={label}>
      <BrowserFrame address={address}>
        <BrowserShot src={src} alt={alt} sizes={sizes} priority={priority} />
      </BrowserFrame>
      {phones.length > 0 && (
        <div className="site-view-phones">
          {phones.map(({ screen, alt: phoneAlt }) => (
            <Phone key={screen.src} screen={screen} alt={phoneAlt} sizes={FRONT_PHONE_SIZES} priority={priority} />
          ))}
        </div>
      )}
    </div>
  );
}
