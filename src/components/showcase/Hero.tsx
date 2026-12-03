import { getProjectBySlug, projects } from "@/lib/data";
import { hostOf } from "./BrowserFrame";
import { SiteView } from "./SiteView";

/** Opening picture: the newest site in a browser, with one screen each from 24Tabib and SayHello in front */
const HERO_SITE = "afghanistan-statistics";
const HERO_PHONES: { slug: string; screen: number }[] = [
  { slug: "24tabib", screen: 2 },
  { slug: "sayhello", screen: 1 },
];
const HERO_SIZES = "(max-width: 1024px) 100vw, 600px";

const NUMBER_WORDS = ["None", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];

function inWords(count: number): string {
  return NUMBER_WORDS[count] ?? String(count);
}

function heroPhones() {
  return HERO_PHONES.flatMap(({ slug, screen }) => {
    const project = getProjectBySlug(slug);
    const shot = project?.screens?.[screen];
    return project && shot ? [{ screen: shot, alt: `${project.name}: ${shot.alt}`, name: project.name }] : [];
  });
}

/** "Three are live on the web and two you can download today." from the projects themselves */
function availability(): string {
  const live = projects.filter((project) => project.liveUrl && !project.contribution).length;
  const downloads = projects.filter((project) => project.downloadUrl).length;
  return `${inWords(live)} are live on the web and ${inWords(downloads).toLowerCase()} you can download today.`;
}

export function Hero() {
  const site = getProjectBySlug(HERO_SITE);
  const phones = heroPhones();
  const shown = [site?.name, ...phones.map((phone) => phone.name)].filter(Boolean).join(", ");

  return (
    <section
      aria-labelledby="hero-title"
      className="wrap grid grid-cols-[repeat(auto-fit,minmax(min(100%,460px),1fr))] items-center gap-12 pt-10 pb-14"
    >
      <div>
        {/* The name sits inside the main heading so search engines tie the page to it */}
        <h1 id="hero-title">
          <span className="label mb-6 block text-[13px] font-normal">Saeed Ahmad Malakzai · Kabul</span>
          <span className="block text-[clamp(44px,6.4vw,96px)] font-black leading-[0.9] tracking-[-0.05em]">
            I build apps people in Afghanistan use every day.
          </span>
        </h1>
        <p className="mt-7 max-w-[40ch] text-[19px] leading-[1.55] text-[var(--ink-3)]">
          Native Android and iOS apps, public data sites and small tools. {availability()}
        </p>
        <div className="mt-[26px] flex flex-wrap items-center gap-5">
          <a className="btn" href="#mobile">
            See the apps ↓
          </a>
          <a className="lnk" href="#contact">
            Work with me →
          </a>
        </div>
      </div>
      {site?.image && (
        <SiteView
          address={hostOf(site.liveUrl, site.name)}
          src={site.image}
          alt={`${site.name}: population by province on the map`}
          sizes={HERO_SIZES}
          phones={phones}
          label={`Screens from ${shown}`}
          priority
        />
      )}
    </section>
  );
}
