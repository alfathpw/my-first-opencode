export default function KineticText({ text, by = 'word', className = '', start = 0 }) {
  if (by === 'char') {
    let index = start
    const words = text.split(' ')
    return (
      <span className={className} aria-label={text}>
        {words.map((word, w) => (
          <span key={w} aria-hidden="true">
            <span className="kinetic-word-group">
              {Array.from(word).map((ch, i) => (
                <span className="kinetic-char" style={{ '--k-delay': index++ }} key={i}>
                  {ch}
                </span>
              ))}
            </span>
            {w < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </span>
    )
  }
  return (
    <span className={className}>
      {text.split(' ').map((word, i) => (
        <span className="kinetic-word" style={{ '--k-delay': start + i }} key={i}>
          <span>{word}</span>
          {i < text.split(' ').length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </span>
  )
}
