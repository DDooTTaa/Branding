function BrandCard({ brand }) {
  return (
    <div className="card">
      <div className={`card-image ${brand.imageType === 'bts' ? 'bts-image' : ''}`}>
        {brand.imageType === 'bts' ? (
          <>
            <div className="bts-logo">BTS</div>
            <div className="bts-name">V</div>
          </>
        ) : (
          <img src={brand.imageUrl} alt={`${brand.name} Logo`} />
        )}
      </div>
      <div className="card-content">
        <h2>{brand.name}</h2>
        <p className="brand-type">{brand.type}</p>
        <p className="description">{brand.description}</p>
      </div>
    </div>
  )
}

export default BrandCard

