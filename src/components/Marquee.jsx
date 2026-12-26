export default function Marquee({ items, tone = 'lime', reverse = false, small = false }) {
  return (
    <div
      className={`section-marquee section-marquee--${tone} ${reverse ? 'section-marquee--reverse' : ''}`}
      aria-hidden="true"
    >
      <div className="marquee-track">
        {Array.from({ length: 2 }).map((_, g) => (
          items.map((item, i) => (
            <span key={`${g}-${i}`} className="marquee-item">
              <span className="marquee-text" style={small ? { fontFamily: 'var(--display)', fontSize: '12px', letterSpacing: '0.2em', fontWeight: 700 } : undefined}>
                {item}
              </span>
              <span className="marquee-star">✳</span>
            </span>
          ))
        ))}
      </div>
    </div>
  )
}
