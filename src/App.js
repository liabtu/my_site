import { useState } from 'react';
import Header from './components/Header';
import TodoList from './components/TodoList';
import Modal from './components/Modal';
import Empty from './components/Empty';

function App() {
  const [todos, setTodos] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editTodo, setEditTodo] = useState(null);
  const [search, setSearch] = useState("");
  const [dark, setDark] = useState(false);

  const filtered = todos.filter(t => t.text.toLowerCase().includes(search.toLowerCase()));

  const addTodo = (text) => {
    if (!text.trim()) return;
    setTodos(prev => [...prev, { id: Date.now(), text }]);
  };

  const updateTodo = (id, newText) => {
    setTodos(prev => prev.map(t => (t.id === id ? { ...t, text: newText } : t)));
  };

  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  };

  const openAddModal = () => {
    setEditTodo(null);
    setModalOpen(true);
  };

  const openEditModal = (todo) => {
    setEditTodo(todo);
    setModalOpen(true);
  };

  return (
    <div className={dark ? "app dark" : "app"}>
      <Header
        onAdd={openAddModal}
        search={search}
        setSearch={setSearch}
        dark={dark}
        setDark={setDark}
      />

      {filtered.length > 0 ? (
        <TodoList
          todos={filtered}
          onDelete={deleteTodo}
          onEdit={openEditModal}
        />
      ) : (
        <Empty />
      )}

      {modalOpen && (
        <Modal
          close={() => setModalOpen(false)}
          onAdd={addTodo}
          onUpdate={updateTodo}
          editTodo={editTodo}
        />
      )}
    </div>
  );
}

export default App;
