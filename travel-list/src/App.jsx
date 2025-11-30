import { useState } from "react";
import { Logo } from "./components/Logo";
import { Form } from "./components/Form";
import { PackingList } from "./components/PackingList";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import { Stats } from "./components/Stats";
// const initialItems = [
//   { id: 1, description: "Passports", quantity: 2, packed: false },
//   { id: 2, description: "Socks", quantity: 12, packed: false },
//   { id: 3, description: "Shirts", quantity: 12, packed: true },
// ];

function App() {
  const [items, setItems] = useState([]);
  function handleClearList() {
    const confirm = window.confirm("Do you want to delete all items?");
    if (confirm) setItems([]);
  }
  function handleAdditems(item) {
    setItems((items) => [...items, item]);
  }
  function handleDeleteItems(id) {
    setItems((items) => items.filter((item) => item.id !== id));
  }
  function handleToggleItems(id) {
    setItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item
      )
    );
  }
  return (
    <div className="app">
      <Logo />
      <Form handleAdditems={handleAdditems} />
      <PackingList
        items={items}
        onDeleteItems={handleDeleteItems}
        onToggleItems={handleToggleItems}
        onClearList={handleClearList}
      />

      <Stats items={items} />
    </div>
  );
}
export default App;
