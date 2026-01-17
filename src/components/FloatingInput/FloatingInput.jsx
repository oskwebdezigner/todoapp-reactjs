import React from 'react'
import { FloatingLabel, Form } from 'react-bootstrap'


const FloatingInput = ({label, type, value, onchange}) => {
  return (
    <FloatingLabel controlId="floatingInput" label={label} className="">
        <Form.Control type={type} value={value} className='border-0' onChange={onchange} placeholder="name@example.com" />
    </FloatingLabel>
  )
}

export default FloatingInput
