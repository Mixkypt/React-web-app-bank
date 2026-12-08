import React, { Children } from "react";
import './Buttonpage.css';
import { Link } from 'react-router-dom';

const STYLE = ['btn--primary', 'btn--outline']

const SIZES = ['btn--medium','btn--large'];

export const Buttonpage = ({ 
    children, 
    type, 
    onclick, 
    buttonStyle, 
    buttonSize ,
    to
}) => {
    const checkButtonStyle = STYLE.includes(buttonStyle) ? buttonStyle : STYLE[0]

    const checkButtonSize = SIZES.includes(buttonSize) ? buttonSize : SIZES[0]

    return(
        <Link to={to} className='btn-mobile'>
            <button className={`btn ${checkButtonStyle} ${checkButtonSize}`} 
            onClick={onclick}
            type={type}>
                {children}
            </button>
        </Link>
    )
};
