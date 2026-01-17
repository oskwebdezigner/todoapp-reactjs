import React from 'react'
import style from './Header.module.css'
import { Colors } from '../../Colors'

const Header = ({heading}) => {
  return (
    <header style={{backgroundColor:Colors.primary.black}}>
        <div className='container'>
            <h1 style={{color:Colors.primary.white}}>{heading}</h1>
        </div>
    </header>
  )
}

export default Header
