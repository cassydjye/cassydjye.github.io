import type { PortfolioProject } from '@/lib/projects/starter';

export function ProjectVisual({ project }: { project: PortfolioProject }) {
  return (
    <img
      src={'/images/' + project.slug + '.webp'}
      alt=""
      width="600"
      height="600"
      loading="lazy"
      onError={event => {
        const image = event.currentTarget;
        if (!image.src.endsWith('/images/fougeres.webp')) image.src = '/images/fougeres.webp';
      }}
    />
  );
}
