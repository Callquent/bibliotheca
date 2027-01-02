import Link from "next/link";
import { prisma } from "@/lib/db";
import { TYPES, type Slug } from "@/lib/config";
import Poster from "@/components/media/Poster";

export const dynamic = "force-dynamic";

export default async function Accueil() {
  const sections = await Promise.all(
    (Object.keys(TYPES) as Slug[]).map(async (slug) => {
      const cfg = TYPES[slug];
      const [aFaire, fait, prochains, termines] = await Promise.all([
        prisma.media.count({ where: { type: cfg.type, statut: "A_FAIRE" } }),
        prisma.media.count({ where: { type: cfg.type, statut: "FAIT" } }),
        prisma.media.findMany({
          where: { type: cfg.type, statut: "A_FAIRE" },
          orderBy: { createdAt: "desc" },
          take: 6,
        }),
        prisma.media.findMany({
          where: { type: cfg.type, statut: "FAIT" },
          orderBy: { termineLe: "desc" },
          take: 6,
        }),
      ]);
      return { slug, cfg, aFaire, fait, prochains, termines };
    })
  );

  return (
    <>
      <h1 className="page-title mb-4">Ma médiathèque</h1>

      <div className="row g-4">
        {sections.map(({ slug, cfg, aFaire, fait, prochains, termines }) => (
          <div className="col-lg-6" key={slug}>
            <section className="panel" data-section={slug}>
              <div className="panel-head">
                <h2 className="panel-title">
                  <Link href={`/${slug}`}>{cfg.titre}</Link>
                </h2>
                <Link className="btn btn-accent btn-sm" href={`/${slug}`}>
                  + Ajouter {cfg.un}
                </Link>
              </div>

              <div className="stats">
                <Link href={`/${slug}`} className="stat">
                  <strong>{aFaire}</strong>
                  <span>{cfg.aFaire}</span>
                </Link>
                <Link href={`/${slug}?tab=fait`} className="stat">
                  <strong>{fait}</strong>
                  <span>{cfg.fait}</span>
                </Link>
              </div>

              {[
                { titre: cfg.aFaire, liste: prochains, href: `/${slug}` },
                { titre: "Terminés récemment", liste: termines, href: `/${slug}?tab=fait` },
              ].map(
                (bloc) =>
                  bloc.liste.length > 0 && (
                    <div key={bloc.href} className="mt-3">
                      <h3 className="strip-title">{bloc.titre}</h3>
                      <div className="strip">
                        {bloc.liste.map((m) => (
                          <Link key={m.id} href={bloc.href} title={m.titre} className="strip-item">
                            <Poster titre={m.titre} image={m.image} section={slug} />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )
              )}

              {aFaire + fait === 0 && <p className="empty">Ta liste est vide. Ajoute {cfg.un} pour commencer.</p>}
            </section>
          </div>
        ))}
      </div>
    </>
  );
}
