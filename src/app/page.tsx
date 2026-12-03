import Link from "next/link";
import type { Metadata } from "next";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { AppBand } from "@/components/showcase/AppBand";
import { Hero } from "@/components/showcase/Hero";
import { TileGrid } from "@/components/showcase/ProjectTile";
import { ShelfHead } from "@/components/showcase/ShelfHead";
import { WebBand } from "@/components/showcase/WebBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { getShelf, projects } from "@/lib/data";
import { SITE_DESCRIPTION, SITE_TITLE, pageMetadata } from "@/lib/site";
import { graph, homeNodes } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({ title: SITE_TITLE, description: SITE_DESCRIPTION, path: "/" });

export default function Home() {
  const mobile = getShelf("mobile");
  const web = getShelf("web");
  // The last shelf holds the small tools and the work done on other people's products
  const more = [...getShelf("tools"), ...projects.filter((project) => project.contribution)];

  return (
    <main id="main">
      <JsonLd data={graph(...homeNodes())} />
      <Hero />

      <section id="mobile" aria-labelledby="mobile-title" className="wrap">
        <ShelfHead id="mobile-title" title="Mobile apps" note="Android · iOS" count={mobile.length} />
        {mobile.map((project, index) => (
          <AppBand key={project.slug} project={project} position={index + 1} flip={index % 2 === 1} />
        ))}
      </section>

      <section id="web" aria-labelledby="web-title" className="wrap">
        <ShelfHead id="web-title" title="Web platforms" note="Live sites" count={web.length} />
        {web.map((project, index) => (
          <WebBand key={project.slug} project={project} position={index + 1} flip={index % 2 === 1} />
        ))}
      </section>

      <section id="more" aria-labelledby="more-title" className="wrap pb-24">
        <ShelfHead id="more-title" title="More work" note="Tools · contribution" count={more.length} />
        <TileGrid projects={more} />
        <p className="mt-16">
          <Link href="/projects" className="lnk">
            All {projects.length} projects →
          </Link>
        </p>
      </section>

      <About />
      <Contact />
    </main>
  );
}
