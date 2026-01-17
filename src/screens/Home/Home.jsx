import React, { useState } from 'react'
import Header from '../../components/Header/Header'
import { Button, Col, Form, Row } from 'react-bootstrap'
import FloatingInput from '../../components/FloatingInput/FloatingInput'
import TodoList from '../../components/TodoList/TodoList'
import { Colors } from '../../Colors'
import Swal from 'sweetalert2'
import { Link } from 'react-router-dom'




const Home = () => {
    const [todo, setTodo] = useState('')
    const [showTodo, setShowTodo] = useState([])
    const [editTodo, setEditTodo] = useState(null)
    // console.log(todo)

    const handleEdit =(item) => {
        setTodo(item.todoItem)
        setEditTodo(item._id)
    }

    const submitHandler = (e) => {
        e.preventDefault();

        if(todo === '') return;

        if(editTodo){
            setShowTodo(showTodo.map(item => item._id === editTodo ? {...item, todoItem:todo} : item ))
            setTodo('')
        } else {

        const newTodo = {_id:showTodo.length + 1, todoItem: todo};
        setShowTodo([newTodo, ...showTodo])
        setTodo('')
        }
    }

    const handleDelete = (item) => {

        Swal.fire({
            title: "Are you sure you want to delete?",
            // text: "Are you sure you want to delete?",
            icon: "success",
            showCancelButton: true,
            confirmButtonText: "Yes",
            confirmButtonColor:Colors.primary.golden,
            }).then((result) => {
            if (result.isConfirmed) {
                setShowTodo(showTodo.filter(todo => todo._id !== item._id ))
            }
        });
        
    }

    console.log(showTodo)

    const btnStyle = {
        backgroundColor:Colors.primary.golden, 
        color:Colors.primary.white, 
        border:Colors.primary.golden,
        fontSize:24
    }
  return (
    <>
        <Header heading={'Todo App'} />
        <main>
            <div className='container'>
                <div className='todo-form'>
                    <div className='auth-links' style={{display:'flex', alignItems:'center', justifyContent:'center'}}>
                        <Link to={'/login'}>Login</Link>
                        <Link to={'/signup'}>Signup</Link>
                    </div>
                    <h2 style={{color:Colors.primary.blue}}>Add Item</h2>
                    <Form onSubmit={submitHandler}>
                        <Form.Group controlId="formGridState" className='border rounded'>
                            <Row>
                                <Col sm={10}>
                                    <FloatingInput type={'text'} value={todo} label={'Enter a Todo Item'} onchange={(e)=> { setTodo(e.target.value)}} />
                                </Col>
                                <Col sm={2} >
                                    <Button variant="primary" type="submit" className={'w-100 h-100'} style={btnStyle}>Submit</Button>
                                </Col>
                            </Row>
                        </Form.Group>
                    </Form>
                </div>
                <Row>
                    <Col sm={12} >
                    <h2 style={{color:Colors.primary.blue}}>Todo List</h2>
                    
                    {showTodo.length > 0 ? 
                    <div className='todo-list'>
                        {showTodo.map((item,index) => {
                            return(
                                <TodoList key={index} counter={index + 1} item={item} onEdit={()=> {handleEdit(item)}} onDelete={()=> {handleDelete(item)}} />
                            )
                        })}
                    </div> : <div className='no-data'>
                        <h4>Your Item List is empty</h4>
                        </div>
                       
                }
                
                </Col>
                </Row>
                
                
            </div>
        </main>
    </>
  )
}

export default Home
