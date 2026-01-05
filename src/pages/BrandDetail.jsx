import { useParams, useNavigate } from 'react-router-dom'
import { getBrandById } from '../data/brands'
import './BrandDetail.css'

function BrandDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const brand = getBrandById(id)

  if (!brand) {
    return (
      <div className="container">
        <div className="error-message">
          <h2>브랜드를 찾을 수 없습니다</h2>
          <button onClick={() => navigate('/')} className="back-button">
            홈으로 돌아가기
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="detail-container">
      <button onClick={() => navigate('/')} className="back-button">
        ← 뒤로가기
      </button>

      <div className="detail-header">
        <div className={`detail-image ${brand.imageType === 'bts' ? 'bts-image' : ''}`}>
          {brand.imageType === 'bts' ? (
            <>
              <div className="bts-logo">BTS</div>
              <div className="bts-name">V</div>
            </>
          ) : (
            <img src={brand.imageUrl} alt={`${brand.name} Logo`} />
          )}
        </div>
        <div className="detail-title-section">
          <h1>{brand.name}</h1>
          <p className="detail-type">{brand.type}</p>
        </div>
      </div>

      <div className="detail-content">
        <section className="detail-section">
          <h2>브랜드 컨셉</h2>
          <p className="concept-text">{brand.detail.concept}</p>
        </section>

        <section className="detail-section">
          <h2>리디자인 컨셉</h2>
          <p className="redesign-text">{brand.detail.redesign}</p>
        </section>

        <section className="detail-section">
          <h2>컬러 팔레트</h2>
          <div className="color-palette">
            {brand.detail.colorPalette.map((color, index) => (
              <div key={index} className="color-item">
                <div className="color-box" style={{ backgroundColor: color }}></div>
                <span className="color-code">{color}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="detail-section">
          <h2>타이포그래피</h2>
          <p className="typography-text">{brand.detail.typography}</p>
        </section>

        <section className="detail-section">
          <h2>주요 요소</h2>
          <ul className="key-elements">
            {brand.detail.keyElements.map((element, index) => (
              <li key={index}>{element}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}

export default BrandDetail

