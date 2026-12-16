export type ResearchCase = {
  category: string
  title: string
  description: string
  link?: string
  source?: string
  tags?: string[]
}

export const RESEARCH_QUESTIONS: {
  id: string
  title: string
  summary: string
  studies: ResearchCase[]
}[] = [
  {
    id: 'shopping-behavior',
    title: '온라인·매장·배송 환경이 바뀌면 소비자는 어떻게 다르게 사는가',
    summary: '새벽배송을 시작하거나 반품을 한 뒤, 고객이 얼마나 자주 장을 보고 얼마나 지출하는지 실제 구매 기록으로 살펴봅니다.',
    studies: [
      {
        category: 'Journal of Retailing',
        title: '식료품을 반품한 뒤 같은 곳에서 더 많이 살까',
        description: '국내 식료품 소매업체에서 첫 반품을 한 고객은 비슷한 구매 이력을 가진 미반품 고객보다 이후 같은 업체에서 지출이 더 많이 늘었습니다. 반품이 반복될 때는 같은 패턴이 이어지지 않았습니다.',
        source: 'https://doi.org/10.1016/j.jretai.2026.08.008',
      },
      {
        category: '유통연구',
        title: '새벽배송을 이용하기 시작하면 얼마나 자주 장을 볼까',
        description: '국내 한 식료품 소매업체의 고객은 새벽배송을 이용한 뒤 해당 업체에서 지출과 쇼핑 빈도가 늘었습니다. 주변에 같은 업체의 오프라인 매장이 있는 고객에게서 변화가 더 컸습니다.',
        source: 'https://www.e-jcr.org/archive/view_article?pid=jcr-29-2-1',
      },
      {
        category: 'Journal of Retailing',
        title: '장보기 앱을 쓰기 시작하면 매장과 PC 주문은 어떻게 달라질까',
        description: '국내 식료품 체인의 구매 기록을 이용해, 모바일 앱을 쓰기 시작한 고객의 매장 구매와 PC 주문이 어떻게 달라졌는지 비교했습니다.',
        source: 'https://doi.org/10.1016/j.jretai.2021.10.001',
      },
    ],
  },
  {
    id: 'purchase-prediction',
    title: '실제 구매 기록으로 다음 선택을 어디까지 예측할 수 있는가',
    summary: '예측에 쓰지 않은 실제 구매·매출 기록과 비교합니다. 지금 공개한 결과는 상품군과 매장 수준의 매출 예측이며, 개인의 다음 구매를 맞혔다는 뜻은 아닙니다.',
    studies: [
      {
        category: 'Journal of Retailing and Consumer Services',
        title: '온라인과 매장에서는 어떤 구매 기록이 매출 예측에 유용할까',
        description: '국내 슈퍼마켓의 이후 주간 매출과 예측을 대조했습니다. 온라인에서는 유제품처럼 넓은 상품군의 기록이, 매장에서는 크림치즈처럼 더 세분된 상품군의 기록이 유용했습니다.',
        link: '/projects/grocery',
        source: 'https://doi.org/10.1016/j.jretconser.2026.104853',
      },
      {
        category: 'Journal of Retailing and Consumer Services',
        title: '배달 매출을 예측할 때 리뷰가 더 유용했다',
        description: '국내 외식 프랜차이즈 349개 매장의 매장식사·배달·포장 매출을 비교했습니다. 고객과 매장의 거리는 세 채널 모두에서 주요 예측 변수였고, 리뷰를 추가했을 때 예측이 가장 많이 개선된 채널은 배달이었습니다.',
        source: 'https://doi.org/10.1016/j.jretconser.2026.104817',
      },
    ],
  },
]
