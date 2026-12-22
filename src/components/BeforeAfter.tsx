interface Props {
  name: "quarter" | "half" | "full";
  alt: string;
  caption: string;
}

export function BeforeAfter({ name, alt, caption }: Props) {
  return (
    <figure className="ba">
      <div>
        <span><img src={`/images/photos/${name}-before.webp`} alt={`Before: ${alt}`} width={640} height={480} loading="lazy" /><b aria-hidden="true">Before</b></span>
        <span><img src={`/images/photos/${name}-after.webp`} alt="After: the same spot, cleared" width={640} height={480} loading="lazy" /><b aria-hidden="true">After</b></span>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
