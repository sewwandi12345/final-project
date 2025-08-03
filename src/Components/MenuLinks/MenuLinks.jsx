import React from 'react';
import'./MenuLinks.css';

function MenuLinks(props) {
  return (
    
    <a href={props.url} className='link'>
        {props.linkname}
        </a>
    
  );
}
export function Menu({ linkname, url }) {
    return <a href={url}>{linkname}</a>;
  }

export default MenuLinks;
