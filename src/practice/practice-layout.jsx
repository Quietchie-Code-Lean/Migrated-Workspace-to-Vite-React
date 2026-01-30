
const PracticeLayout = ({title, description}) => {
    return(
    
    <section className="practice-area">

      <header className="practice-header">
        <h1>{title}</h1>
        <p>{description}</p>
      </header>

      <div className="practice-content">
        {/* Practices here*/}
      </div>
    </section>
  );
};

export default PracticeLayout;