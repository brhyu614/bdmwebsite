import type { Metadata } from 'next'
export const metadata: Metadata = {
  title: '온라인과 매장에서는 어떤 구매 기록이 매출 예측에 유용할까',
  description: '국내 슈퍼마켓의 구매 기록으로 온라인·오프라인 주간 매출 예측을 비교한 게재 논문을 소개합니다.',
  alternates: { canonical: '/projects/grocery' },
}

export default function GroceryPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">

      {/* 연구 제목 */}
      <section className="mx-auto max-w-[900px]">
        <p className="font-mono text-sm uppercase tracking-widest text-accent">Project — AI 수요 예측</p>
        <h1 className="mt-3 text-3xl font-bold leading-tight text-text sm:text-4xl">
          온라인과 매장에서는 어떤 구매 기록이 매출 예측에 유용할까
        </h1>
        <p className="mt-3 text-base text-subtext">
          국내 슈퍼마켓 구매 자료 · 2014년의 별도 14주로 평가
        </p>
      </section>

      {/* 스토리 */}
      <section className="mx-auto mt-12 max-w-[720px]">
        <div className="font-serif text-base leading-[1.9] text-subtext space-y-5">
          <p>온라인 주문과 매장 판매의 주간 매출을 각각 예측했습니다. 온라인에서는 유제품 같은 넓은 상품군의 구매 기록이, 오프라인에서는 크림치즈 같은 세분된 상품군의 기록이 예측에 유용했습니다.</p>
          <p>모형을 만드는 데 쓰지 않은 2014년 14주를 따로 평가했습니다. 온라인 매출의 결정계수(R²)는 직전 매출만 사용했을 때 0.805, 고객 구매 기록을 추가했을 때 0.822였습니다. 이는 매출의 82.2%를 맞혔다는 뜻이 아닙니다.</p>
          <p>이 결과는 이 슈퍼마켓 자료의 매장별 주간 매출 예측에 해당합니다. 개별 상품의 판매량이나 소비자 한 사람의 구매를 같은 수준으로 예측한다는 뜻은 아닙니다.</p>
        </div>
      </section>

      <section className="mx-auto mt-10 max-w-[720px] border-t border-border pt-10">
        <p className="text-sm text-subtext">
          출처: Lim, Cavieres, Han &amp; Lee (2026), Journal of Retailing and Consumer Services, 표 3.
          {' '}<a href="https://doi.org/10.1016/j.jretconser.2026.104853" className="text-accent underline">게재 논문 보기</a>
        </p>
        <p className="mt-4 text-sm text-muted">brlim@hanyang.ac.kr</p>
      </section>

    </div>
  )
}
