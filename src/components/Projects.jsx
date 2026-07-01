import { useState } from 'react'
import { projects } from '../data/projects'

function Projects() {
  const [showAll, setShowAll] = useState(false)
  const activeProjects = projects.filter((project) => !project.hidden)
  const visibleProjects = showAll ? activeProjects : activeProjects.slice(0, 3)
  const hasMoreProjects = activeProjects.length > 3

  return (
    <section id="projects" className="bg-[var(--color-warm-white)] pb-0 pt-8 text-[var(--color-charcoal)] sm:pb-0 sm:pt-10 lg:pb-0 lg:pt-0">
      <div className="site-container">
        <div className="projects-shell">
          <div className="projects-tag-row reveal-item">
            <span className="projects-tag">Project</span>
            <span className="projects-tag-line" />
          </div>

          <div className="projects-list">
            {visibleProjects.map((project, index) => {
              const sourceUrl = project.links?.github

              return (
                <article
                  key={project.title}
                  className={[
                    'project-card reveal-item',
                    showAll && index >= 3 ? 'is-revealed' : '',
                  ].join(' ')}
                >
                  <div className="project-preview">
                    <div className="project-preview-frame">
                      {project.images?.main ? (
                        <ProjectPreviewImages
                          images={project.images}
                          title={project.title}
                        />
                      ) : (
                        <div className="project-preview-empty">
                          <span>{project.accent}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="project-main">
                    <h3>{project.title}</h3>
                    <p>
                      {project.description}
                    </p>

                    <div className="project-footer">
                      <div className="project-stack">
                        {project.stack.map((item) => (
                          <span key={item}>
                            {item}
                          </span>
                        ))}
                      </div>

                      {sourceUrl ? (
                        <div className="project-actions">
                          <a
                            href={sourceUrl}
                            className="project-action"
                            target={sourceUrl === '#' ? undefined : '_blank'}
                            rel={sourceUrl === '#' ? undefined : 'noreferrer'}
                          >
                            Source Code
                            <svg
                              className="project-action-icon"
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                            >
                              <path
                                fill="currentColor"
                                d="M12 2C6.48 2 2 6.59 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.4 9.4 0 0 1 12 6.99c.85 0 1.7.12 2.5.34 1.9-1.33 2.74-1.05 2.74-1.05.55 1.41.21 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.07.36.32.68.95.68 1.92 0 1.38-.01 2.5-.01 2.84 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.25C22 6.59 17.52 2 12 2Z"
                              />
                            </svg>
                          </a>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>

          {hasMoreProjects ? (
            <div className="projects-more reveal-item">
              <button
                type="button"
                className="projects-more-button"
                onClick={() => setShowAll((current) => !current)}
              >
                {showAll ? 'Tampilkan Lebih Sedikit' : 'Lihat Semua Projek'}
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}

function ProjectPreviewImages({ images, title }) {
  const imageList = [images.main, images.hover].filter(Boolean)
  const [activeImage, setActiveImage] = useState(0)

  return (
    <div className="project-preview-images">
      {imageList.map((image, index) => (
        <img
          key={image}
          className={[
            'project-preview-image',
            index === 0 ? 'project-preview-image-main' : 'project-preview-image-hover',
            index === activeImage ? 'is-active' : '',
          ].join(' ')}
          src={image}
          alt={index === 0 ? title : ''}
          loading="lazy"
          aria-hidden={index === 0 ? undefined : 'true'}
        />
      ))}

      {imageList.length > 1 ? (
        <div className="project-preview-controls" aria-label="Project image controls">
          {imageList.map((image, index) => (
            <button
              key={image}
              type="button"
              className={index === activeImage ? 'is-active' : ''}
              aria-label={`Tampilkan gambar ${index + 1}`}
              aria-pressed={index === activeImage}
              onClick={() => setActiveImage(index)}
            />
          ))}
        </div>
      ) : null}
    </div>
  )
}

export default Projects

