export const brands = [
  {
    id: 1,
    name: '나이키',
    type: '스포츠 브랜드',
    description: 'Just Do It의 정신을 현대적으로 재해석',
    imageUrl: 'https://logos-world.net/wp-content/uploads/2020/04/Nike-Logo.png',
    imageType: 'logo',
    detail: {
      concept: '미래지향적 스포츠 에너지',
      colorPalette: ['#000000', '#FFFFFF', '#FF6B35'],
      typography: 'Bold Sans-serif',
      keyElements: [
        '동적 움직임을 표현하는 그래픽 요소',
        '미니멀하면서도 강렬한 시각적 언어',
        '젊은 세대와의 연결고리 강화'
      ],
      redesign: '나이키의 상징적인 스우시 로고를 3D 입체감과 그라데이션으로 재해석하여, 디지털 시대의 역동성을 강조합니다. 색상 팔레트는 클래식한 블랙&화이트에 에너지 넘치는 오렌지 레드를 추가하여 젊은 감성을 더했습니다.'
    }
  },
  {
    id: 2,
    name: '고야드',
    type: '럭셔리 브랜드',
    description: '프랑스 전통의 우아함을 미니멀하게 재구성',
    imageUrl: 'https://logos-world.net/wp-content/uploads/2020/05/Goyard-Logo.png',
    imageType: 'logo',
    detail: {
      concept: '모던 럭셔리 미니멀리즘',
      colorPalette: ['#1A1A1A', '#F5F5F5', '#D4AF37'],
      typography: 'Elegant Serif',
      keyElements: [
        '전통적인 체크 패턴의 현대적 재해석',
        '금색 악센트로 고급스러움 강조',
        '깔끔한 타이포그래피와 여백 활용'
      ],
      redesign: '고야드의 시그니처 체크 패턴을 더욱 미니멀하게 단순화하고, 금색 악센트를 통해 럭셔리함을 강조했습니다. 전통적인 프랑스 우아함을 유지하면서도 현대적인 감각을 더해 젊은 럭셔리 소비자층에게도 어필할 수 있도록 재구성했습니다.'
    }
  },
  {
    id: 3,
    name: 'BTS 뷔',
    type: '아티스트 브랜드',
    description: '음악과 패션의 크로스오버를 시각화',
    imageType: 'bts',
    detail: {
      concept: '아티스트의 다면적 정체성',
      colorPalette: ['#FF6B9D', '#C44569', '#000000', '#FFFFFF'],
      typography: 'Modern Sans-serif',
      keyElements: [
        '음악과 패션의 융합을 표현하는 그래픽',
        '대담한 색상 조합',
        '아티스트의 개성과 창의성 강조'
      ],
      redesign: 'BTS 뷔의 음악적 감성과 패션 감각을 시각적으로 표현했습니다. 그라데이션과 대담한 색상 조합을 통해 아티스트의 다면적 정체성을 보여주며, 음악과 패션이 만나는 크로스오버 컬처를 브랜드 아이덴티티로 구축했습니다.'
    }
  }
]

export const getBrandById = (id) => {
  return brands.find(brand => brand.id === parseInt(id))
}

