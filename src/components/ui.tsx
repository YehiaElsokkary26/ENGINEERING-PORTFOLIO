import type { ReactNode } from 'react'
import type { Picture } from '@/data/content'
import { accent } from '@/components/accent'

export function Chips({ items }: { items: string[] }) {
  return (
    <ul className="chips">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export function Photo({ picture, className, eager }: { picture: Picture; className?: string; eager?: boolean }) {
  const { src, alt, position, zoom } = picture
  return (
    <img
      className={className}
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      style={{
        objectPosition: position,
        ...(zoom ? { transform: `scale(${zoom})`, transformOrigin: position } : null),
      }}
    />
  )
}

/** A project screenshot in its 16:10 frame. */
export function Shot({ picture, className = '' }: { picture: Picture; className?: string }) {
  return (
    <div className={`shot ${className}`}>
      <Photo picture={picture} />
    </div>
  )
}

/** A link that leaves the site, and says so to screen readers. */
export function ExternalLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

export function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="block">
      <p className="block-title">{title}</p>
      <p>{children}</p>
    </div>
  )
}

export function Section({
  id,
  tag,
  title,
  intro,
  color,
  children,
}: {
  id: string
  tag: string
  title: string
  intro: string
  color: string
  children: ReactNode
}) {
  return (
    <section id={id} className={`section section-${id}`} style={accent(color)}>
      <div className="wrap">
        <header className="section-head rise">
          <p className="label counted">{tag}</p>
          <h2>{title}</h2>
          <p>{intro}</p>
        </header>
        {children}
      </div>
    </section>
  )
}
