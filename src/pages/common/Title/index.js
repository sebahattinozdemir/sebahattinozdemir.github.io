import React from 'react';
import './index.scss';

const Title = ({children, icon}) => {
    return (
        <div className="title">
            {icon && <i className={icon} aria-hidden="true" />}
            <h2>
                {children}
            </h2>
        </div>
    );
};

export default Title;
