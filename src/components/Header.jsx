function Header({ onAdd, search, setSearch, dark, setDark }) {
    return (
      <header className="header">
        <h1 className="logo">Todo List</h1>
        
        <input
          type="text"
          className="search"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
  
        <button className="theme" onClick={() => setDark(!dark)}>
          {dark ? "☀️" : "🌙"}
        </button>
  
        <button className="add-btn" onClick={onAdd}>+ Add</button>
      </header>
    );
  }
  
  export default Header;
  