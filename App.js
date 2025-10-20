const { useEffect, useMemo, useState } = React;

function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const raw = localStorage.getItem('todos');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all'); // all | active | completed
  const [priority, setPriority] = useState('medium'); // low | medium | high
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (inputValue.trim() !== '') {
      setTodos([
        ...todos,
        { id: Date.now(), text: inputValue.trim(), completed: false, priority }
      ]);
      setInputValue('');
      setPriority('medium');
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

  const startEdit = (id, text) => {
    setEditingId(id);
    setEditingText(text);
  };

  const saveEdit = (id) => {
    const t = editingText.trim();
    if (t) {
      setTodos(todos.map(todo => todo.id === id ? { ...todo, text: t } : todo));
    }
    setEditingId(null);
    setEditingText('');
  };

  const setTodoPriority = (id, prio) => {
    setTodos(todos.map(todo => todo.id === id ? { ...todo, priority: prio } : todo));
  };

  const clearCompleted = () => {
    setTodos(todos.filter(t => !t.completed));
  };

  const filteredTodos = useMemo(() => {
    if (filter === 'active') return todos.filter(t => !t.completed);
    if (filter === 'completed') return todos.filter(t => t.completed);
    return todos;
  }, [todos, filter]);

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
        <select value={priority} onChange={(e) => setPriority(e.target.value)} aria-label="Priority">
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button onClick={addTodo}>Add Task</button>
      </div>
      
      {todos.length === 0 ? (
        <div className="empty-state">
          No tasks yet. Add one above to get started!
        </div>
      ) : (
        <>
          <div className="toolbar">
            <div className="filters">
              <button className={`filter-btn ${filter==='all'?'active':''}`} onClick={() => setFilter('all')}>All</button>
              <button className={`filter-btn ${filter==='active'?'active':''}`} onClick={() => setFilter('active')}>Active</button>
              <button className={`filter-btn ${filter==='completed'?'active':''}`} onClick={() => setFilter('completed')}>Completed</button>
            </div>
            <button className="secondary-btn" onClick={clearCompleted}>Clear Completed</button>
          </div>

          <ul>
            {filteredTodos.map(todo => (
              <li key={todo.id}>
                {editingId === todo.id ? (
                  <input
                    className="edit-input"
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    onBlur={() => saveEdit(todo.id)}
                    onKeyDown={(e) => e.key==='Enter' && saveEdit(todo.id)}
                    autoFocus
                  />
                ) : (
                  <span 
                    className={`todo-text ${todo.completed ? 'completed' : ''}`}
                    onClick={() => toggleTodo(todo.id)}
                    title="Toggle complete"
                  >
                    {todo.text}
                  </span>
                )}
                <div className="todo-meta">
                  <span className={`badge ${todo.priority}`}>{todo.priority}</span>
                </div>
                <div className="todo-actions">
                  <button className="secondary-btn" onClick={() => startEdit(todo.id, todo.text)}>Edit</button>
                  <select value={todo.priority} onChange={(e)=> setTodoPriority(todo.id, e.target.value)}>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                  <button 
                    className="delete-btn" 
                    onClick={() => deleteTodo(todo.id)}
                  >
                    Delete
                  </button>
                </div>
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
