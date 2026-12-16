import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import HeroAnimation from '@/components/home/HeroAnimation'
import HeroRotator from '@/components/home/HeroRotator'
import { DBR_ARTICLES, LATEST_DBR } from '@/lib/media'
import { RESEARCH_QUESTIONS } from '@/lib/research-questions'

export const metadata: Metadata = {
  title: 'AI 소비자 행동 연구 | 한양대학교 임보람 교수',
  description: '한양대학교 임보람 교수 연구실. 장보기·새벽배송·반품이 구매 행동과 어떤 관계가 있는지, 실제 구매 기록으로 매출을 어디까지 예측할 수 있는지 연구합니다.',
  alternates: { canonical: '/' },
}

const wrap = 'mx-auto max-w-6xl px-5 sm:px-8'
const heading = 'text-3xl font-bold tracking-tight sm:text-4xl'
const detail = 'mt-4 leading-8 text-slate-600'
const jump = 'mt-5 inline-block font-semibold text-teal-800 underline decoration-teal-800/30 underline-offset-4 hover:decoration-current'

export default function HomePage() {
  return (
    <div className="bg-[#fafaf7] text-[#142d3a] [word-break:keep-all]">
      <section className="relative flex min-h-[85vh] items-center bg-bg overflow-hidden">
        <HeroAnimation />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-bg)]/30 via-transparent to-[var(--color-bg)]" />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-sm uppercase tracking-[0.2em] text-accent">
            Big Data Marketing Lab
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-[1.15] text-text sm:text-5xl lg:text-6xl">
            <span className="block">데이터로</span>
            <HeroRotator />
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-subtext">
            소비자 디지털 트윈은 개인의 구매 이력과 설문 응답으로 그 사람의 판단을 모형화합니다.
            연구실은 대규모 언어모형이 예측한 선택을 실제 응답과 대조하고, 머신러닝으로 점포별 매출과 수요를 예측합니다.
          </p>
          <p className="mt-3 max-w-xl font-mono text-sm text-muted">
            한양대학교 경영대학 임보람 교수 연구실
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="#research"
              className="rounded-lg bg-accent px-5 py-2.5 text-sm font-bold text-[#0B0F14] transition-opacity hover:opacity-90"
            >
              연구 프로젝트
            </Link>
            <Link
              href="/about"
              className="rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-subtext transition-colors hover:border-accent hover:text-accent"
            >
              연구책임자
            </Link>
          </div>
        </div>
      </section>
      <section id="research" className={wrap + ' scroll-mt-24 py-16'}>
        <h2 className={heading}>주요 연구 프로젝트</h2>
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {RESEARCH_QUESTIONS.map((question) => (
            <article key={question.id} className="border-t-2 border-teal-800 pt-5">
              <h3 className="text-2xl font-bold">{question.title}</h3>
              <p className={detail}>{question.summary}</p>
              <Link className={jump} href={`/projects#${question.id}`}>관련 연구와 논문 보기 →</Link>
            </article>
          ))}
        </div>
        <Link className={jump} href="/projects#other-projects">다른 연구와 기업·기관 과제 보기 →</Link>
      </section>
      <section className="border-t border-border bg-bg">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex items-baseline justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                Dong-A Business Review
              </p>
              <h2 className="mt-1 text-2xl font-bold text-text">동아비즈니스리뷰 기고</h2>
            </div>
            <Link href="/press" className="text-sm text-accent hover:underline">
              전체 보기 →
            </Link>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-subtext">
            <span className="mr-2 font-mono text-xs text-muted">DBR 454호</span>
            <a href={LATEST_DBR.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent hover:underline">
              {LATEST_DBR.title} ↗
            </a>
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {DBR_ARTICLES.map((a) => (
              <a
                key={a.href}
                href={a.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all hover:border-accent/40 hover:bg-surface-alt sm:flex-row">
                  <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden sm:aspect-auto sm:w-40">
                    <Image
                      src={a.image}
                      alt={a.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, 160px"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-accent">
                      {a.issue}
                    </span>
                    <h3 className="mt-1 text-sm font-bold leading-snug text-text group-hover:text-accent transition-colors">
                      {a.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted">
                      {a.summary}
                    </p>
                    <span className="mt-auto pt-3 font-mono text-[11px] text-accent group-hover:underline">
                      DBR에서 읽기 ↗
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

          </div>
  )
}
