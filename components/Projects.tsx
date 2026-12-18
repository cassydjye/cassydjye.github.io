'use client';

import { useRef, useState } from 'react';
import { projects, selection } from '@/lib/projects/starter';
import { ArrowUpRight } from './Icons';
import { ProjectVisual } from './ProjectVisual';
import { NextStop } from './Transitions';

const number = (value: number) => String(value).padStart(2, '0');

export function Projects() {
  const [all, setAll] = useState(false);
  const [selected, setSelected] = useState(0);
  const [expanded, setExpanded] = useState(true);
  const list = useRef<HTMLDivElement>(null);

  const visible = all ? projects : selection;
  const index = Math.min(selected, visible.length - 1);

  function choose(i: number) {
    const opening = index !== i || !expanded;
    setSelected(i);
    setExpanded(opening);
    if (!opening) return;

    // Desktop waits for the accordion transition before measuring the selected row.
    const row = list.current?.children[i];
    if (row && window.matchMedia('(max-width: 760px), (prefers-reduced-motion: reduce)').matches) {
      requestAnimationFrame(() => row.scrollIntoView({ block: 'nearest' }));
    }
  }

  return (
    <section className="projects" id="projects" aria-labelledby="projects-title" tabIndex={-1}>
      <div className="shell section-inner">
        <div className="project-heading" data-reveal>
          <h1 className="section-title" id="projects-title">Mes <em>projets</em></h1>
          {projects.length > selection.length && (
            <div className="project-filters" role="group" aria-label="Projets à afficher">
              {[false, true].map(showAll => (
                <button key={String(showAll)} type="button" aria-pressed={all === showAll} onClick={() => {
                  setAll(showAll);
                  if (!showAll && index >= selection.length) setSelected(0);
                  setExpanded(true);
                }}>
                  {showAll ? 'Tous' : 'Sélection'} <sup>{number(showAll ? projects.length : selection.length)}</sup>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="project-layout" data-reveal>
          <div className="project-stage">
            <div className="project-pictures">
              {visible.map((project, i) => (
                <div key={project.slug} aria-hidden={i !== index} className={index === i ? 'showing' : ''}>
                  <ProjectVisual project={project} />
                </div>
              ))}
            </div>
          </div>
          <div className="project-list" ref={list}>
            {visible.map((project, i) => {
              const open = expanded && index === i;
              const panel = 'project-' + project.slug;
              return (
                <article key={project.slug} className={open ? 'expanded' : ''}>
                  <h2>
                    <button type="button" aria-expanded={open} aria-controls={panel} onClick={() => choose(i)}>
                      <span className="index">{number(i + 1)}</span>
                      {project.title}
                      <span className="plus" aria-hidden="true" />
                    </button>
                  </h2>
                  <div
                    className="project-panel"
                    id={panel}
                    inert={!open}
                    onTransitionEnd={event => {
                      if (open && event.propertyName === 'grid-template-rows') {
                        event.currentTarget.parentElement?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
                      }
                    }}
                  >
                    <div>
                      <div className="project-details">
                        <div className="inline-cover"><ProjectVisual project={project} /></div>
                        <p>{project.description}</p>
                        {project.technologies.length > 0 && (
                          <ul>{project.technologies.map(tag => <li key={tag}>{tag}</li>)}</ul>
                        )}
                        {project.demoUrl && (
                          <div className="project-links">
                            <a href={project.demoUrl} target="_blank" rel="noreferrer">Voir le projet <ArrowUpRight /></a>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
      <NextStop to="experience" />
    </section>
  );
}
