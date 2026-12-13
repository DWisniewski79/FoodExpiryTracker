import { useState, useEffect } from 'react'
import {Form} from './Form'
import './App.css'

let nextId = 0;
function App() {


  const [items, setItems] = useState<FoodItem[]>([])
  const [itemName, setName] = useState('')
  const [expiry, setExpiryDate] = useState('');
//   useEffect(() => {
//   console.table(items);
// }, [items]);
  function handleClick() {
    setItems(
      [...items,
      {
        id: Date.now().toString(), //crypto.randomUUID(),
        name: itemName,
        expiryDate: expiry,
        isUsed: false
      }]);
  }

  function toggleUsed(id: string) {

    const itemUsed = items.map(item => {
      if(item.id !== id)
      {
        return item;
      }
      else{
        return {
          ...item,
          isUsed: !item.isUsed,
        };
      }
    })
    
    setItems(itemUsed);
  }
  const listItems = items.map(item =>
    <div key={item.id}>
      <li>{item.name} <br />
      {item.expiryDate}
      <div><input type="checkbox" checked={item.isUsed} onChange={
        () => {toggleUsed(item.id); }}/></div></li>
    </div>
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
