import Image from "next/image";

export function ThemeCoverImage({
  light,
  dark,
  alt,
  className = "object-cover",
  sizes,
  priority = false,
  loading,
}: {
  light: string;
  dark?: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  loading?: "eager" | "lazy";
}) {
  if (!dark || dark === light) {
    return (
      <Image
        src={light}
        alt={alt}
        fill
        priority={priority}
        loading={loading}
        sizes={sizes}
        className={className}
      />
    );
  }

  return (
    <>
      <Image
        src={light}
        alt={alt}
        fill
        priority={priority}
        loading={loading}
        sizes={sizes}
        className={`${className} dark:hidden`}
      />
      <Image
        src={dark}
        alt={alt}
        fill
        priority={priority}
        loading={loading}
        sizes={sizes}
        className={`${className} hidden dark:block`}
      />
    </>
  );
}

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
