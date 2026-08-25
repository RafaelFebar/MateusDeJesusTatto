const SectionLabel = ({ text }) => {
  return (
    <div className="section-label">
      <span className="section-label__mark">✱</span>
      <span className="section-label__text">{text}</span>
      <div className="section-label__line" />
    </div>
  )
}

export default SectionLabel
