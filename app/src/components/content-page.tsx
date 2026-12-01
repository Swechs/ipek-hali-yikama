import type { ReactNode } from 'react'
import { serializeJsonLd } from '../lib/seo'
import { ContactBand, FaqRows, PageHero, RelatedServices, SectionHead } from './site-ui'

export type Faq = [string, string]

export function FaqSchema({ items }: { items: Faq[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
}

export function ArticleSection({ title, children }: { title: string; children: ReactNode }) {
  return <section className="article-section"><h2>{title}</h2>{children}</section>
}

// Soru-cevap sayfaları: ilk paragraf soruyu doğrudan cevaplar, ayrıntılar ardından gelir.
export function ContentPage({ eyebrow, crumbs, title, lead, updated, faqs, related, children, contactTitle }: {
  eyebrow: string
  crumbs: string[]
  title: ReactNode
  lead: string
  updated: string
  faqs: Faq[]
  related: string
  children: ReactNode
  contactTitle: string
}) {
  return <>
    <FaqSchema items={faqs} />
    <PageHero eyebrow={eyebrow} crumbs={crumbs} title={title} lead={lead} />
    <section className="section"><div className="container article-body">
      {children}
      <p className="article-updated">Son güncelleme: <time dateTime="2026-12-02">{updated}</time></p>
    </div></section>
    <section className="section section-paper"><div className="container faq-layout">
      <SectionHead eyebrow="SIK SORULANLAR" title="Kısa cevaplar." />
      <FaqRows items={faqs} />
    </div></section>
    <RelatedServices current={related} />
    <ContactBand title={contactTitle} />
  </>
}
