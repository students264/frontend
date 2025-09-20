import React, { useEffect, useState } from "react";
function App() {
  const [data, setData] = useState(null);
  useEffect(() => {
    fetch("http://backend-app:8000/api/data")
      .then((res) => res.json())
      .then((result) => setData(result))
      .catch((err) => console.error("Error fetching data:", err));
  }, []);
  return (
    <div className="App">
      <h1>React + Node.js Example</h1>
      {data ? <p>{data.message}</p> : <p>Loading...</p>}
    </div>
  );
}
export default App;
