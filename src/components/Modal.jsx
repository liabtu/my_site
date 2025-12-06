import { useState, useEffect } from 'react';


function Modal({ close, onAdd, onUpdate, editTodo }) {
const [text, setText] = useState("");


useEffect(() => {
if (editTodo) setText(editTodo.text);
}, [editTodo]);


const handleSubmit = () => {
if (editTodo) onUpdate(editTodo.id, text);
else onAdd(text);
close();
};


return (
<div className="modal-bg">
<div className="modal">
<h2>{editTodo ? "Edit Todo" : "Add Todo"}</h2>


<input
type="text"
value={text}
onChange={(e) => setText(e.target.value)}
/>


<div className="modal-actions">
<button className="cancel" onClick={close}>Cancel</button>
<button className="save" onClick={handleSubmit}>
{editTodo ? "Update" : "Add"}
</button>
</div>
</div>
</div>
);
}


export default Modal;