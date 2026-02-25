
import { useEffect, useState } from "react";
import "./style.css";

export default function App() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(0);
  const itemsPerPage = 4;

  useEffect(() => {
    fetch(
      "https://hn.algolia.com/api/v1/search?query=MIT"
    )
      .then((res) => res.json())
      .then((result) => {
        setData(result.hits);
      });
  }, []);

  const startIndex = page * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = data.slice(startIndex, endIndex);

  return (
    <div className="container">
      <h2>React - Get Data</h2>

      <ul>
        {currentItems.map((item, index) => (
          <li key={index}>
            <a href={item.url} target="_blank" rel="noreferrer">
              {item.title}
            </a>
          </li>
        ))}
      </ul>

      <div className="pagination">
        <button onClick={() => setPage(0)}>1</button>
        <button onClick={() => setPage(1)}>2</button>
        <button onClick={() => setPage(2)}>3</button>
      </div>
    </div>
  );
}