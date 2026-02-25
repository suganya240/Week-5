// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;



import { useState } from "react";
import ATMDeposite from "./form.js";   // ✔ correct import

export default function App() {
  const [deposite, setDeposite] = useState(0);
  const [totalState, setTotalState] = useState(0);
  const [isDeposite, setIsDeposite] = useState(true); // ✔ variable name fixed

  const handleChange = (event) => {
    setDeposite(Number(event.target.value));
  };

  const handleSubmit = (event) => {
    event.preventDefault(); // ✔ correct method name

    const newTotal = isDeposite
      ? totalState + deposite
      : totalState - deposite;

    setTotalState(newTotal);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Account Balance: ${totalState}</h2>

      <button type="button" onClick={() => setIsDeposite(true)}>
      cash back
      </button>

      <button type="button" onClick={() => setIsDeposite(false)}>
        deposite
      </button>

      <ATMDeposite
        onChange={handleChange}
        isDeposite={isDeposite}
      />
    </form>
  );
}


// import {useState,useEffect} from "react";
// import axios from "axios";
// import {Container} from"react-bootstrap";

// export default function App(){
//     const[qurey,setQuery]=useState("Hello");
//     const[url,setUrl]=useState("https://hn.algolia.com/api/v1/search?query=Hello");
//     const[data,setData]=useState({hits:[]});

//     useEffect(()=>{
//         const fetchData=async()=>{
//         console.log("Fetching data from API...");
//         const result=await axios(url);
//         setData(result.data);
//         };
//         fetchData();
//     },[url]);
//     function handleSubmit(e){
//       e.preventDefault();
//       setUrl(`https://hn.algolia.com/api/v1/search?query=${qurey}`);
//     }
//     return(
//       <Container>
//         <h2>Hacker News Search</h2>
//         <form onSubmit={handleSubmit}>
//           <input type="text" 
//           value={qurey} 
//           onChange={(e)=>setQuery(e.target.value)}
//           />
//           <button type="submit">Search</button> 
//       </form>
//       <ul>
//         {data.hits.map((item,index)=>(
//       <li key={index}>{item.title}</li>
//         ))}
//       </ul>
//       </Container>
//     );
//     }