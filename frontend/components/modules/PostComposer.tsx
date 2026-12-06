"use client";

import { useState } from "react";
import { Icon } from "@/components/app/Icon";
import { Avatar } from "@/components/ui/Avatar";

export function PostComposer() {
  const [text, setText] = useState("");
  const [published, setPublished] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!text.trim()) return;
    setPublished(true);
    setText("");
    window.setTimeout(() => setPublished(false), 2600);
  }

  return (
    <div className="rounded-3xl border border-outline-variant/70 bg-white p-4 shadow-sm">
      <form onSubmit={handleSubmit}>
        <div className="flex items-start gap-3">
          <Avatar name="Junior" tone={0} className="h-11 w-11 shrink-0 text-xs" />
          <div className="min-w-0 flex-1">
            <label htmlFor="post-composer" className="sr-only">
              Escribe una publicación
            </label>
            <textarea
              id="post-composer"
              value={text}
              onChange={(event) => setText(event.target.value)}
              rows={2}
              placeholder="¿Qué descubres en Piura?"
              className="w-full resize-none bg-transparent text-body-md leading-6 text-on-surface placeholder:text-on-surface-variant focus:outline-none"
            />
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-outline-variant/60 pt-3">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  aria-label="Agregar foto"
                  className="flex h-10 w-10 items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container-low hover:text-amber-vivid"
                >
                  <Icon name="camera" className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Agregar ubicación"
                  className="flex h-10 w-10 items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container-low hover:text-amber-vivid"
                >
                  <Icon name="pin" className="h-5 w-5" />
                </button>
              </div>
              <button
                type="submit"
                disabled={!text.trim()}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-amber-vivid px-4 text-sm font-semibold text-forest-deep transition hover:bg-amber-gold disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Icon name="send" className="h-4 w-4" />
                Publicar
              </button>
            </div>
            {published ? (
              <p className="mt-2 text-label-sm text-tertiary">
                ¡Gracias! Tu publicación se agregará cuando el backend esté listo.
              </p>
            ) : null}
          </div>
        </div>
      </form>
    </div>
  );
}