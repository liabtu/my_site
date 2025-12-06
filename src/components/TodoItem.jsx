function TodoItem({ todo, onDelete, onEdit }) {
    return (
    <div className="todo-item">
    <p>{todo.text}</p>
    
    
    <div className="actions">
    <button className="edit" onClick={() => onEdit(todo)}>Edit</button>
    <button className="delete" onClick={() => onDelete(todo.id)}>Delete</button>
    </div>
    </div>
    );
    }
    
    
    export default TodoItem;