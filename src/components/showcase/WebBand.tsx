import Link from "next/link";
import type { Project } from "@/types";
import { BreakableName, LONG_NAME } from "./BreakableName";
import { hostOf } from "./BrowserFrame";
import { SiteView } from "./SiteView";
import { StatusPill } from "./StatusPill";
import { OutLink, primaryLink } from "./links";

const BAND_SIZES = "(max-width: 1024px) 100vw, 600px";

type Props = {
  project: Project;
  /** Position on the shelf, from 1 */
  position: number;
  /** Put the site on the left on wide screens */
  flip?: boolean;
};

/** A website on the home page: words on one side, the site in a browser frame on the other */
export function WebBand({ project, position, flip = false }: Props) {
  if (!project.image) return null;
  const headingId = `band-${project.slug}`;
  const action = primaryLink(project);
  const caseHref = `/projects/${project.slug}`;
  const number = String(position).padStart(2, "0");
  const nameSize = project.name.length > LONG_NAME ? "text-[clamp(30px,3.5vw,46px)]" : "text-[clamp(40px,5vw,64px)]";

  return (
    <article
      aria-labelledby={headingId}
      className="grid items-center gap-12 border-b border-[var(--rule-soft)] py-16 lg:grid-cols-2 lg:py-[72px]"
    >
      <div className={flip ? "lg:order-2" : undefined}>
        <p className="label mb-[18px]">
          {number} · {project.kicker}
        </p>
        <h3 id={headingId} className={`mb-3 font-black leading-[0.98] tracking-[-0.045em] ${nameSize}`}>
          <Link href={caseHref} className="focus-ring hover:text-[var(--muted)]">
            <BreakableName name={project.name} />
          </Link>
        </h3>
        <StatusPill status={project.status} />
        <p className="mt-[18px] max-w-[42ch] text-lg leading-[1.55] text-[var(--ink-2)]">{project.summary}</p>
        <p className="mt-[14px] font-mono text-xs leading-[1.5] text-[var(--muted)]">{project.tags.join(" · ")}</p>
        <div className="mt-[26px] flex flex-wrap items-center gap-5">
          {action && <OutLink link={action} className="btn" context={project.name} />}
          <Link href={caseHref} className="lnk">
            Case study →<span className="sr-only"> {project.name}</span>
          </Link>
        </div>
      </div>
      <SiteView
        address={hostOf(project.liveUrl, project.name)}
        src={project.image}
        alt={`${project.name} in a browser`}
        sizes={BAND_SIZES}
        phones={project.phone ? [{ screen: project.phone }] : []}
        label={`${project.name} on a computer and on a phone`}
      />
    </article>
  );
}
