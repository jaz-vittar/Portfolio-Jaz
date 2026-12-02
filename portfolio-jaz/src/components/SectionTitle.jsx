export default function SectionTitle({ number, title, children }) {
  return (
    <div className="section-title">
      <span className="section-number">{number}.</span>
      <div className="section-title-text">
        <h2>{title}</h2>
        {children && <p>{children}</p>}
      </div>
    </div>
  );
}
