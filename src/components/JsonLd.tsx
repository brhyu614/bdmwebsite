import { SITE_NAME, SITE_URL, SITE_DESCRIPTION, AUTHOR_NAME, INSTAGRAM_URL, CONTACT_EMAIL } from '@/lib/constants'

interface JsonLdProps {
  type: 'website' | 'article' | 'person' | 'organization' | 'breadcrumb' | 'faq' | 'dbr-collection'
  data?: Record<string, unknown>
}

function generateSchema(type: string, data?: Record<string, unknown>) {
  switch (type) {
    case 'website':
      return {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_NAME,
        alternateName: 'Big Data Marketing Lab',
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        inLanguage: 'ko',
        publisher: {
          '@type': 'Organization',
          name: SITE_NAME,
          url: SITE_URL,
        },
      }
    case 'article':
      return {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: data?.title,
        description: data?.excerpt,
        datePublished: data?.date,
        image: data?.coverImage ?? undefined,
        keywords: data?.tags ? (data.tags as string[]).join(', ') : undefined,
        author: {
          '@type': 'Person',
          name: AUTHOR_NAME,
          url: `${SITE_URL}/about`,
          '@id': `${SITE_URL}/about#boram-lim`,
          affiliation: {
            '@type': 'CollegeOrUniversity',
            name: '한양대학교',
            alternateName: 'Hanyang University',
          },
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_NAME,
          alternateName: 'Big Data Marketing Lab',
          url: SITE_URL,
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `${SITE_URL}/articles/${data?.slug}`,
        },
      }
    case 'person':
      return {
        '@context': 'https://schema.org',
        '@type': 'Person',
        '@id': `${SITE_URL}/about#boram-lim`,
        name: AUTHOR_NAME,
        alternateName: 'Boram Lim',
        jobTitle: '교수',
        affiliation: {
          '@type': 'CollegeOrUniversity',
          name: '한양대학교',
          alternateName: 'Hanyang University',
          department: {
            '@type': 'Organization',
            name: '빅데이터마케팅 랩',
            alternateName: 'Big Data Marketing Lab',
          },
        },
        worksFor: {
          '@type': 'Organization',
          name: SITE_NAME,
          alternateName: 'Big Data Marketing Lab',
          url: SITE_URL,
        },
        url: `${SITE_URL}/about`,
      }
    case 'organization':
      return {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: SITE_NAME,
        alternateName: 'Big Data Marketing Lab',
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        email: CONTACT_EMAIL,
        parentOrganization: {
          '@type': 'CollegeOrUniversity',
          name: '한양대학교',
          alternateName: 'Hanyang University',
        },
        sameAs: [INSTAGRAM_URL],
      }
    case 'dbr-collection':
      return {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: '임보람 교수의 동아비즈니스리뷰 기고',
        itemListElement: (data?.items as Array<{ title: string; summary: string; url: string; date?: string }> ?? []).map(
          (entry, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
              '@type': 'Article',
              headline: entry.title,
              description: entry.summary,
              url: entry.url,
              datePublished: entry.date,
              author: { '@type': 'Person', '@id': `${SITE_URL}/about#boram-lim`, name: AUTHOR_NAME },
              publisher: { '@type': 'Organization', name: '동아비즈니스리뷰' },
            },
          }),
        ),
      }
    case 'faq':
      return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: (data?.items as Array<{ q: string; a: string }> ?? []).map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      }
    case 'breadcrumb':
      return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: (data?.items as Array<{ name: string; url: string }> ?? []).map(
          (item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            item: item.url,
          })
        ),
      }
    default:
      return {}
  }
}

export default function JsonLd({ type, data }: JsonLdProps) {
  const schema = generateSchema(type, data)

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
