import React from 'react'
import TodoItem from './TodoItem'

const TodoBoard = (props) => {
  return (
    <div>
        <h1 className='mt-5 text-success-emphasis'>TodoList</h1>
        {props.todoList.map((item) => <TodoItem item={item} />)}
    </div>
  )
}

export default TodoBoard