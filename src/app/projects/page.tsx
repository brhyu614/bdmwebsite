import type { Metadata } from 'next'
import { RESEARCH_QUESTIONS, type ResearchCase } from '@/lib/research-questions'

export const metadata: Metadata = {
  title: '연구 프로젝트 | 한양대학교 임보람 교수',
  description: '소비자가 어디서 무엇을 사고, 유통 방식이 달라질 때 매출이 어떻게 변하는지 살펴봅니다. 한양대학교 임보람 교수 연구실의 게재 연구와 현장 분석을 소개합니다.',
  alternates: { canonical: '/projects' },
}

const OTHER_PROJECTS: ResearchCase[] = [
  {
    category: 'AI 매출 예측',
    title: '셀프사진관 협업 상품의 매출은 어떻게 예측할까',
    description: '셀프사진관의 연예인 협업 상품을 대상으로 주간 매출을 예측했습니다. 상설 매장과 팝업 매장을 나누어 예측 결과를 비교하고, 실제 매출과 차이가 컸던 사례를 살펴봤습니다.',
    tags: ['XGBoost', 'LightGBM', 'Streamlit'],
    link: '/projects/photoism',
  },
  {
    category: 'AI 예측 · 인구',
    title: '5년 뒤 지역에 누가 살까: 행정동별 인구 예측',
    description: '전국 3,518개 행정동의 인구와 산업·주거 자료를 바탕으로 5년 뒤 인구를 예측했습니다. 전체 인구와 연령대별 인구를 나누어 비교해, 현재 인구가 비슷한 지역도 장기 수요가 달라질 수 있는지 살펴봤습니다.',
    tags: ['XGBoost', 'SHAP', '인구 감소', '상권 리스크'],
    link: '/projects/population',
  },
  {
    category: '플랫폼 전략',
    title: '같은 브랜드의 새 매장은 기존점 배달 매출과 어떤 관계가 있나',
    description: '치킨 매장 349곳의 판매 기록을 바탕으로 인근 점포와 기존점 매출의 관계를 살펴봤습니다. 같은 브랜드 매장과 경쟁 브랜드 매장을 구분해 비교했으며, 새 점포가 기존점과 주문을 나눠 가질 가능성도 출점 계획에서 살펴볼 필요가 있습니다.',
    tags: ['자기잠식', '배달 플랫폼', '출점 전략'],
    link: '/articles/2026-03-03-intra-brand-cannibalization',
  },
  {
    category: '소비자 행동 분석',
    title: '멤버십에 가입한 고객은 그전에도 많이 샀을까',
    description: '소비자 4,597명의 4년치 카드 결제 기록을 이용해 기존 지출과 멤버십 가입의 관계를 분석했습니다. 가입 전부터 플랫폼에서 지출이 많던 고객을 구분하면 어떤 고객이 멤버십에 가입하는지 더 잘 설명할 수 있습니다. 이 결과만으로 멤버십이 신규 고객을 늘리는지는 판단할 수 없습니다.',
    tags: ['로지스틱 회귀', '구독 모델', '결제 데이터'],
    link: '/articles/2026-02-25-commerce-membership',
  },
  {
    category: '디지털 마케팅',
    title: '소셜미디어 게시물에 어떤 이미지가 쓰이는가',
    description: '게시물에 나타나는 인물과 사물의 특성을 분류하고, 제품군에 따라 이용자 반응과 어떤 관계가 있는지 비교합니다.',
    link: '/digital-marketing',
  },
  {
    category: 'AI · LLM',
    title: '리뷰를 보여주는 순서가 가게 선택을 바꿀까',
    description: '공개 리뷰를 바탕으로 높은 평점부터 보여주는 경우와 무작위로 보여주는 경우를 모의실험에서 비교했습니다. 이는 노출 순서를 가정한 모의실험으로, 실제 플랫폼의 이용 행동이 바뀌었다는 결과는 아닙니다.',
    tags: ['LLM', '멀티에이전트', '시뮬레이션', '리뷰 정책'],
  },
]

function ResearchCard({ project }: { project: ResearchCase }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-surface p-6">
      <p className="font-mono text-xs font-medium tracking-wider text-accent">{project.category}</p>
      <h3 className="mt-2 text-lg font-bold text-text">{project.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-subtext">{project.description}</p>
      {project.tags && (
        <div className="mt-3 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-surface-alt px-2.5 py-0.5 font-mono text-[10px] text-muted">{tag}</span>
          ))}
        </div>
      )}
      {(project.link || project.source) && (
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-accent">
          {project.link && <a href={project.link} className="hover:underline">연구 상세 보기 →</a>}
          {project.source && <a href={project.source} className="hover:underline">게재 논문 원문 →</a>}
        </div>
      )}
    </article>
  )
}

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">

      {/* Hero */}
      <section className="mx-auto max-w-[720px]">
        <p className="font-mono text-sm uppercase tracking-widest text-accent">Projects</p>
        <h1 className="mt-3 text-3xl font-bold leading-tight text-text sm:text-4xl">
          소비자 행동과 유통 데이터 연구
        </h1>
        <p className="mt-4 text-base leading-relaxed text-subtext">
          장보기 방식이 달라질 때 고객의 구매가 어떻게 바뀌는지, 과거 구매 기록이 얼마나 좋은 예측 근거가 되는지 실제 데이터로 살펴봅니다.
        </p>
      </section>

      {RESEARCH_QUESTIONS.map((question) => (
        <section key={question.id} id={question.id} className="mx-auto mt-12 max-w-[720px] scroll-mt-24">
          <h2 className="text-xl font-bold text-text">{question.title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-subtext">{question.summary}</p>
          <div className="mt-6 space-y-6">
            {question.studies.map((project) => <ResearchCard key={project.title} project={project} />)}
          </div>
        </section>
      ))}

      <section id="other-projects" className="mx-auto mt-16 max-w-[720px] scroll-mt-24 border-t border-border pt-10">
        <h2 className="mb-6 text-xl font-bold text-text">그 밖의 연구</h2>
        <div className="space-y-6">
          {OTHER_PROJECTS.map((project) => <ResearchCard key={project.title} project={project} />)}
        </div>
      </section>

      {/* 수행 과제 전체 목록 */}
      <section id="partner-projects" className="mx-auto mt-12 max-w-[720px]">
        <h2 className="text-xl font-bold text-text">기업·기관과 진행한 과제</h2>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2.5 pr-4 font-bold text-text">의뢰처</th>
                <th className="py-2.5 pr-4 font-bold text-text">과제</th>
                <th className="py-2.5 font-bold text-text">방법</th>
              </tr>
            </thead>
            <tbody className="text-subtext">
              {[
                ['국내 슈퍼마켓 체인', '매장 최적 입지 선정 모형 개발', '계량경제 모형, 상권 특성 반영'],
                ['국내 치킨 프랜차이즈', '349개 매장의 채널별 매출 예측 시스템', 'XGBoost, 지리정보 결합'],
                ['국내 셀프사진관', '연예인 IP별 매출 예측과 인기 변동 요인 분해', 'XGBoost, LightGBM'],
                ['국내 슈퍼마켓 체인', '284개 매장의 품목별·채널별 수요 예측', 'XGBoost, SHAP 설명'],
                ['유통 업계', '새벽배송 확산이 오프라인 업태에 미친 영향 분석', '이중차분법'],
                ['국내 슈퍼마켓 체인', '새벽배송 진입의 수익성과 사업 타당성 분석', '비용·수익 구조 분석'],
                ['건설 기업', 'LLM 에이전트를 이용한 가상 공간 설계', 'LLM 멀티에이전트'],
                ['스타트업', '인터뷰·설문 조사와 보고서 작성 자동화', 'LLM 파이프라인'],
                ['한국은행 경기본부', '경기 지역 자영업의 회복 격차 분석', '업종·상권별 요인 분해'],
              ].map(([who, what, how]) => (
                <tr key={what} className="border-b border-border last:border-0">
                  <td className="py-2.5 pr-4 font-medium text-text">{who}</td>
                  <td className="py-2.5 pr-4">{what}</td>
                  <td className="py-2.5 font-mono text-xs text-muted">{how}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Contact */}
      <section className="mx-auto mt-14 max-w-[720px] border-t border-border pt-10">
        <p className="text-sm text-muted">brlim@hanyang.ac.kr</p>
      </section>

    </div>
  )
}
