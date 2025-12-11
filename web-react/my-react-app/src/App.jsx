import React, { useState, useEffect} from "react";
import './App.css';

function App(){
  const [todos, setTodos] = useState([]);
  const [inputDegeri, setInputDegeri] = useState("");
  
  useEffect(() => {
    const veriGetir = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5');
        const data = await response.json();
        const ilkBesVeri = data.slice(0,5);
        setTodos(ilkBesVeri);

      } catch (error) {
        console.error("Veri getirme hatası:", error);

      }
    };
    veriGetir();
  }, []);
  const gorevEkle = () => {
    if (inputDegeri === "") return;
    const yeniGorev = {
      id: Date.now(),
      title: inputDegeri,
      completed: false,
    };
    setTodos([...todos, yeniGorev]);
    setInputDegeri("");
  };
  const gorevSil = (silinecekId) => {
    const kalanlar = todos.filter(t => t.id !== silinecekId);
    setTodos(kalanlar);
  };









  return (
    <div className="App">
      <h1>Yapılacaklar Listesi</h1>
      <div className="input-group"><input
      type="text"
      value={inputDegeri}
      onChange={(e) => setInputDegeri(e.target.value)}

      placeholder="Yeni görev ..."
      />
      <button onClick = {gorevEkle}>Ekle</button>
      </div>
      <ul>
        {todos.map((gorev) => (
          <li key={gorev.id} className="liste-elemani">
            <span>{gorev.title}</span>
            <button onClick={() => gorevSil(gorev.id)} className="sil-btn">X</button>
          </li>
        ))}
      </ul>
    </div>
  
  );
}
export default App;