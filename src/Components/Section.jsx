const Section = ({ titre, children }) => {
  return (
    <section className="section">
      <h2>{titre}</h2>
      {children}
    </section>
  );
};

export default Section;
