import React, {useState, useEffect} from 'react'
import './App.css'


//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'


function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      console.log(`Fetching items from backend...:  + ${import.meta.env.VITE_APP_BACKEND_URL}`);
      const response = await fetch(`${import.meta.env.VITE_APP_BACKEND_URL}/api/items`);
      const data = await response.json();
      setItems(data);
    } catch (error) {
      console.error('Error fetching items:', error);
    }
  };

  const addItem = async () => {

    if(!name.trim()) {
      setMessage('Item name cannot be empty.');
      return;
    }

    const item = { name: name };

      const response = await fetch(`${import.meta.env.VITE_APP_BACKEND_URL}/api/items`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify( item ),
      });

      console.log('Adding item:', item);
      console.log('Response:', response);
      if (response.ok) {
        setMessage('Item added successfully!');
        setName('');
        fetchItems();
      } else {
        setMessage('Failed to add item.');
      }

  };

  return (
    <div className="App">
      <h1>Item List</h1>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter item name"
      />
      <button onClick={addItem}>Add Item</button>
      {message && <p>{message}</p>}
      <ul>
        {items.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}




  /*
  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}*/

export default App
