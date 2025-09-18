import React from 'react'

const Menuitems = (props) => {
  return (
    <li className='flex'>
                <span>{props.itemIcon}</span>
                <a href="">{props.itemLabel}</a>
            </li>
  )
}

export default Menuitems