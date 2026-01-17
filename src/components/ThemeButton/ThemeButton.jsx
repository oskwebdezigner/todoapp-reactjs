import React from 'react'
import style from './ThemeButton.module.css'

const Button = ({title, primary, onClick}) => {
  return (
    <div>
        <button onClick={onClick} className={primary || primary === undefined ? style.primarybtn : style.secondarybtn}>{title}</button>
    </div>
  )
}

export default Button