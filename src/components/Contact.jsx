import { useState } from 'react'
import { links } from '../data/content.js'
import { Copy, Check, ArrowUpRight, Download } from './Icons.jsx'
import Doodle from './Doodles.jsx'

// Cierre de las notas del parche: lo que busco y cómo encontrarme, en filas como las de una nota.
export default function Contact({ t, lang }) {
  const c = t.contact
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${links.email}`
    }
  }

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="closing">
          <p className="eyebrow mono">
            <span className="accent">07</span> / {c.eyebrow}
          </p>
          <h2 className="closing__title">
            {c.title}
          </h2>
          <p className="closing__text">{c.text}</p>

          <ul className="closing__rows">
            <li className="closing__row">
              <span className="closing__label mono">{c.rows.email}</span>
              <span className="closing__value">
                <a href={`mailto:${links.email}`}>{links.email}</a>
                <button className="icon-btn" onClick={copy} aria-label={c.copy} title={c.copy}>
                  {copied ? <Check /> : <Copy />}
                </button>
                <span className="closing__copied mono" aria-live="polite">
                  {copied ? c.copied : ''}
                </span>
              </span>
            </li>
            <li className="closing__row">
              <span className="closing__label mono">{c.rows.whatsapp}</span>
              <span className="closing__value">
                <a href={links.whatsapp} target="_blank" rel="noreferrer">
                  +57 314 572 7863 <ArrowUpRight width={15} height={15} />
                </a>
              </span>
            </li>
            <li className="closing__row">
              <span className="closing__label mono">{c.rows.linkedin}</span>
              <span className="closing__value">
                <a href={links.linkedin} target="_blank" rel="noreferrer">
                  Jose David Rodríguez Pinilla <ArrowUpRight width={15} height={15} />
                </a>
              </span>
            </li>
            <li className="closing__row">
              <span className="closing__label mono">{c.rows.github}</span>
              <span className="closing__value">
                <a href={links.github} target="_blank" rel="noreferrer">
                  JOSED235 <ArrowUpRight width={15} height={15} />
                </a>
              </span>
            </li>
            <li className="closing__row">
              <span className="closing__label mono">{c.rows.web}</span>
              <span className="closing__value">
                <a href={links.webDemo} target="_blank" rel="noreferrer">
                  {c.web} <ArrowUpRight width={15} height={15} />
                </a>
              </span>
            </li>
            <li className="closing__row">
              <span className="closing__label mono">{c.rows.cv}</span>
              <span className="closing__value">
                {Object.keys(links.cvRoles).map((r) => (
                  <a key={r} href={links.cvRoles[r][lang]} download>
                    {c.cvRoles[r]} <Download width={15} height={15} />
                  </a>
                ))}
              </span>
            </li>
          </ul>

          <p className="closing__signature">
            Jose David
            <Doodle n={0} place="closing" />
          </p>
        </div>
      </div>
    </section>
  )
}
