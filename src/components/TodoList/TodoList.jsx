import React from 'react'
import Icons from '../Icons/Icons'
import { FaRegEdit, FaTrashAlt  } from "react-icons/fa";
import { Colors } from '../../Colors';
import style from './TodoList.module.css'

const TodoList = ({index, item, counter, onEdit, onDelete}) => {
  return (
    <div key={index} className={style.singleItem} style={{backgroundColor:Colors.primary.F6F6F6}}>
        <span>{counter}</span>
        <h4 style={{color:Colors.primary.golden}}>{item.todoItem}</h4>
        <div className='actionBtns'>
            <button onClick={onEdit}><Icons children={<FaRegEdit />} color={Colors.primary.blue} style={{fontSize:24}} /></button>
            <button onClick={onDelete}><Icons children={<FaTrashAlt />} color={Colors.primary.red} style={{fontSize:24}} /></button>
        </div>
    </div> 
  )
}

export default TodoList
