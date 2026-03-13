import logo from './logo.png';
import './App.css';
import { useState } from 'react';



function App() {
  const [number1, setNumber1] = useState("0")
const [name1, setName1] = useState("BXU")
const [rang, setrang] = useState("")
const [text,setText] = useState("")




  function changeName(){
  
    setName1("Buxoro Xalqaro Universiteti")
      let random =Math.floor(Math.random() * 10+1)
    setNumber1(random)
    
  if (random >=1 && random<=3){
    setText("past bal")
    setrang("text-red")
  }
    
  
  if (random >=4 && random<=7){
    setText("ortacha bal")
        setrang("text-yellow")

  }

  if (random >=8 && random<=10){
    setText("yuqori bal")
        setrang("text-green")

  }
 setNumber1(random)
  }
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <h1> {number1}</h1>
         <h1 className={rang}>{text}</h1>
        <p>
          {name1} <code> 1-24 ATT</code> 
          
                  </p>
      <button className="btn" onClick={changeName}> change name</button>
      </header>
    </div>
  );
}

export default App;