import './App.css';
import React, {useState} from 'react';
import TodoBoard from './components/TodoBoard';

function App() {
  const [inputValue, setInputValue] = useState('');
  const [todoList, setTodoList] = useState([]);

  const addItem = (event) => {
    event.preventDefault();
    console.log("추가되는 값 : ", inputValue)
    setTodoList([...todoList, inputValue]); //기존값을 유지하고 inputValue값을 추가한다.
    console.log("누적되는 값", todoList) //배열로 console에 나온다.
  }
  
  return (
    <>
      <div className='container w-50'>
        <h1 className='mt-5'>오늘의 할일 : TodoList</h1>
        <form className='mt-5'>
          <div className='d-flex justify-content-center'>
            <input type="text" class="form-control" id="todo" placeholder='오늘의 할일을 적어보세요' onChange={(event) => setInputValue(event.target.value)}></input>
            <div className='w-25 ms-3'>
              <button className='btn btn-primary' onClick={addItem}>추가</button>
            </div>
          </div>
          <div className='form-text my-3'>오늘의 할일을 적고 버튼을 누르면 리스트에 추가됩니다.</div>
          <TodoBoard todoList={todoList} />
        </form>
      </div>
    </>
  );
}

export default App;
