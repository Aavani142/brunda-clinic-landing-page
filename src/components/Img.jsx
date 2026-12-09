/** Responsive <img> with intrinsic size to avoid layout shift. */
export default function Img({ image, alt, sizes = '100vw', priority = false, className = '', ...rest }) {
  return (
    <img
      src={image.src}
      srcSet={image.srcSet}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={className}
      {...rest}
    />
  )
}
