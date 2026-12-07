export default function DishImage({ src, alt, className, sizes = "100vw", 
  loading = "lazy", fetchPriority, width, height,}) {

  const imageBase = src.replace(/\.[^/.]+$/, "");

  const widths = [400, 800, 1200];

  const createSrcSet = (format) =>
    widths
      .map((size) => `${imageBase}-${size}.${format} ${size}w`)
      .join(", ");

  return (

    <picture>

      <source
        type="image/avif"
        srcSet={createSrcSet("avif")}
        sizes={sizes}
      />

      <source
        type="image/webp"
        srcSet={createSrcSet("webp")}
        sizes={sizes}
      />

      <img
        src={src}
        alt={alt}
        className={className}
        sizes={sizes}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
        width={width}
        height={height}
      />

    </picture>

  );
  
}
