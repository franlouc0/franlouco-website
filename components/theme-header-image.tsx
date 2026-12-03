import Image from "next/image";

export function ThemeHeaderImage({
  alt,
  className = "object-cover",
}: {
  alt: string;
  className?: string;
}) {
  return (
    <>
      <Image
        src="/light-mode-header-image.jpg"
        alt={alt}
        fill
        priority
        className={`${className} dark:hidden`}
      />
      <Image
        src="/dark-mode-header-image.jpg"
        alt={alt}
        fill
        priority
        className={`${className} hidden dark:block`}
      />
    </>
  );
}
