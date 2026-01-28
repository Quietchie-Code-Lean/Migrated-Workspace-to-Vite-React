import Button from './button.jsx'
import './DevCard.css'

const DevCard = () => {
    return (
        <div className="DevCard">
            <div className="code-block">
                <span className="code-title"><h3>Create component.jsx</h3></span>
            </div>
            <h2>title code-card</h2>
            <h3>Description:</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Obcaecati culpa eius nam beatae iure ex commodi veniam est repellat corporis itaque consectetur officia possimus error quos maxime, id quisquam ab odit nesciunt molestias recusandae numquam? Commodi molestias excepturi maxime quisquam libero impedit molestiae voluptate eaque delectus vel! Commodi, repudiandae tempore!</p>
            <Button labelBtn="Submit Button"/>
            

        </div>
    )
};

export default DevCard;