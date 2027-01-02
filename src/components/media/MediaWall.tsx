"use client";

import { useEffect, useState, useTransition } from "react";
import { changerStatut } from "@/lib/actions/media";
import type { Slug } from "@/lib/config";
import type { Item, Labels } from "@/types/index";
import DetailDialog from "./DetailDialog";
import Poster from "./Poster";

export default function MediaWall({
  items,
  slug,
  labels,
  vide,
}: {
  items: Item[];
  slug: Slug;
  labels: Labels;
  vide: string;
}) {
  const [ouvertId, setOuvertId] = useState<number | null>(null);
  const [annulable, setAnnulable] = useState<{ id: number; titre: string } | null>(null);
  const [enCours, startTransition] = useTransition();
  const selection = items.find((i) => i.id === ouvertId) ?? null;

  useEffect(() => {
    if (!annulable) return;
    const t = setTimeout(() => setAnnulable(null), 6000);
    return () => clearTimeout(t);
  }, [annulable]);

  function terminer(m: Item) {
    startTransition(async () => {
      await changerStatut(slug, m.id, true);
      setAnnulable({ id: m.id, titre: m.titre });
    });
  }

  function annuler(id: number) {
    setAnnulable(null);
    startTransition(() => changerStatut(slug, id, false));
  }

  return (
    <>
      {items.length === 0 ? (
        <div className="empty-box">
          <p>{vide}</p>
        </div>
      ) : (
        <div className="wall">
          {items.map((m) => (
            <div key={m.id} className="card-media">
              <button type="button" className="tile" onClick={() => setOuvertId(m.id)}>
                <Poster titre={m.titre} image={m.image} section={slug} />
                <span className="tile-title">{m.titre}</span>
                {m.auteur && <span className="tile-sub">{m.auteur}</span>}
                {m.note ? (
                  <span className="stars-sm" aria-label={`Note : ${m.note} sur 5`}>
                    {"★".repeat(m.note)}
                    {"☆".repeat(5 - m.note)}
                  </span>
                ) : null}
              </button>
              {m.statut === "A_FAIRE" && (
                <button type="button" className="quick-done" disabled={enCours} onClick={() => terminer(m)}>
                  ✓ {labels.marquerFait}
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      <div aria-live="polite">
        {annulable && (
          <div className="toast-msg toast-action">
            <span>« {annulable.titre} » est terminé.</span>
            <button type="button" onClick={() => annuler(annulable.id)}>
              Annuler
            </button>
          </div>
        )}
      </div>

      {selection && (
        <DetailDialog
          key={selection.id}
          item={selection}
          slug={slug}
          labels={labels}
          onClose={() => setOuvertId(null)}
        />
      )}
    </>
  );
}
