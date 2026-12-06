import Image from "next/image";
import { Icon } from "@/components/app/Icon";
import { Avatar } from "@/components/ui/Avatar";
import type { Post } from "@/lib/rutivaData";

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="overflow-hidden rounded-3xl border border-outline-variant/70 bg-white shadow-sm">
      <header className="flex items-start gap-3 p-4">
        <Avatar
          name={post.author}
          tone={post.avatarTone}
          className="h-11 w-11 text-xs"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <p className="text-label-sm text-on-surface">{post.author}</p>
            <span className="text-label-sm text-on-surface-variant">
              {post.handle} · {post.time}
            </span>
          </div>
          {post.location ? (
            <p className="mt-0.5 inline-flex items-center gap-1 text-label-sm text-on-surface-variant">
              <Icon name="pin" className="h-3.5 w-3.5" />
              {post.location}
            </p>
          ) : null}
        </div>
        <button
          type="button"
          aria-label="Más opciones"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container-low"
        >
          <Icon name="more" className="h-5 w-5" />
        </button>
      </header>

      {post.image ? (
        <div className="relative aspect-[4/3] overflow-hidden bg-surface-container-low">
          <Image
            src={post.image}
            alt={post.imageAlt ?? post.text}
            fill
            sizes="(min-width:1024px) 60vw, 100vw"
            className="object-cover"
          />
        </div>
      ) : null}

      <div className="p-4">
        <p className="whitespace-pre-line text-body-md leading-6 text-on-surface">
          {post.text}
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-surface-container-low px-2 py-0.5 text-label-sm text-tertiary"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      <footer className="flex items-center justify-between border-t border-outline-variant/60 px-4 py-2">
        <button
          type="button"
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-2 text-label-sm text-on-surface-variant hover:bg-surface-container-low hover:text-amber-vivid"
        >
          <Icon name="heart" className="h-4 w-4" />
          {post.likes}
        </button>
        <button
          type="button"
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-2 text-label-sm text-on-surface-variant hover:bg-surface-container-low"
        >
          <Icon name="comment" className="h-4 w-4" />
          {post.comments}
        </button>
        <button
          type="button"
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-2 text-label-sm text-on-surface-variant hover:bg-surface-container-low"
        >
          <Icon name="share" className="h-4 w-4" />
          {post.shares}
        </button>
        <button
          type="button"
          aria-label="Guardar publicación"
          className="flex h-10 w-10 items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container-low hover:text-amber-vivid"
        >
          <Icon name="bookmark" className="h-4 w-4" />
        </button>
      </footer>
    </article>
  );
}