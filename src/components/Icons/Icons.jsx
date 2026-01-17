import React from 'react'
import { IconContext } from "react-icons";




const Icons = ({color, style, children}) => {
  return (
    <IconContext.Provider value={{ color: color, style:style,  className: "global-class-name" }}>
  <div>
    {children}
  </div>
</IconContext.Provider>
  )
}

export default Icons
