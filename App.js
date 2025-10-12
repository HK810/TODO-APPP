const { useState } = React;

function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const addTodo = () => {
    if (inputValue.trim() !== '') {
      setTodos([...todos, { id: Date.now(), text: inputValue, completed: false }]);
      setInputValue('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const completedCount = todos.filter(todo => todo.completed).length;
  const totalCount = todos.length;

  return (
    <div className="container">
      <h1>Todo List</h1>
      <div className="input-section">
        <input 
          type="text" 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="What needs to be done?"
        />
        <button onClick={addTodo}>Add Task</button>
      </div>
      
      {todos.length === 0 ? (
        <div className="empty-state">
          No tasks yet. Add one above to get started!
        </div>
      ) : (
        <>
          <ul>
            {todos.map(todo => (
              <li key={todo.id}>
                <span 
                  className={`todo-text ${todo.completed ? 'completed' : ''}`}
                  onClick={() => toggleTodo(todo.id)}
                >
                  {todo.text}
                </span>
                <button 
                  className="delete-btn" 
                  onClick={() => deleteTodo(todo.id)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
          <div className="todo-count">
            {completedCount} of {totalCount} tasks completed
          </div>
        </>
      )}
    </div>
  );
}
