import Image from "next/image";
import Link from "next/link";

const tones = [
  "bg-tertiary",
  "bg-amber-vivid",
  "bg-sky-accent",
  "bg-purple-accent",
  "bg-emerald-vivid",
];

export function Avatar({
  name,
  image,
  href,
  className = "h-10 w-10 text-xs",
  tone = 0,
}: {
  name: string;
  image?: string;
  href?: string;
  className?: string;
  tone?: number;
}) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
  const content = image ? (
    <Image
      src={image}
      alt={name}
      fill
      sizes="40px"
      className="object-cover"
    />
  ) : (
    initials
  );
  const classNameWithTone = `${className} relative flex items-center justify-center overflow-hidden rounded-full font-bold text-white ${tones[tone % tones.length]}`;

  if (href) {
    return (
      <Link href={href} aria-label={name} className={classNameWithTone}>
        {content}
      </Link>
    );
  }

  return <div className={classNameWithTone}>{content}</div>;
}