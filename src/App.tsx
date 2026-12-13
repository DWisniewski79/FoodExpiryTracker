import { useState } from 'react'
import {Form} from './Form'
import './App.css'

export interface FoodItem {
    id: string;
    name: string;
    expiryDate: string;
    isUsed: boolean;
  }

  let nextId = 0;
function App() {

  const [items, setItems] = useState<FoodItem[]>([])
  const [itemName, setName] = useState('')
  const [expiry, setExpiryDate] = useState('');
  function handleClick() {
    setItems(
      [...items,
      {
        id: crypto.randomUUID(),
        name: itemName,
        expiryDate: expiry,
        isUsed: false
      }]);
  }
  const listItems = items.map(item =>
    <div>
      <li>{item.name} </br>
      {item.expiryDate}</li></div>
    
  );

  return(
    <div>
    <form>
      <label for="name">Grocery Name:</label><br />
      <input
        value={itemName}
        onChange={e => setName(e.target.value)}
      /><br />
      <label for="expiry">Expiry Date:</label><br />
      <input
        id="expiryDate"
        name="expiryDate"
        type="date"
        value={expiry}
        onChange={e => setExpiryDate(e.target.value)}
        /><br/>
      <button 
      type="button"
      onClick={(handleClick)}
      title="Add Item"
      color="#841584">
        Add Item</button>
    </form>


  <ul>{listItems}</ul>
  </div>
  );

}

export default App
