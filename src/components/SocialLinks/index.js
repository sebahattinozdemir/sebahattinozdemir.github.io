import React from 'react';
import './index.scss';

const SocialLinks = () => {
    return (
        <div className="social">
            <SocialLinks.Link
                url={'https://github.com/sebahattinozdemir'}
                type={'github'}
                label="GitHub profile"
            />
            <SocialLinks.Link
                url={'https://www.linkedin.com/in/sebahattinozdemir'}
                type={'linkedin'}
                label="LinkedIn profile"
            />
        </div>
    );
};

SocialLinks.Link = ({url, type, label}) => <a href={url} target="_blank" rel="noreferrer" aria-label={label}><span className={`fab fa-${type}`} /></a>;

export default SocialLinks;
