const PracticeItem = ({title, children}) => {
  return (

    <div className="practice-item">

        <h3>{title}</h3>

        <div className="practice-body">
            {children}
        </div>

    </div>
  );
};

export default PracticeItem;