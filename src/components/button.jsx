import './button.css'

const Button = (props) =>{
    return (
        <button className="button">{props.labelBtn}</button>
    );
};

export default Button;