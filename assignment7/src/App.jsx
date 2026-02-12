import { useState, useEffect } from "react"

const App = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://my-json-server.typicode.com/FreSauce/json-ipl/data");
        if(!response.ok) {
          throw new Error("Failed to fetch data");
        }
        const result = await response.json();

        const sortedData = result.sort((a,b) => a.NRR - b.NRR);
        setData(sortedData);
      } catch (err) {
        throw new Error(err.message);
      }
    };
    fetchData();
  }, [])


  return (
    <div>
      <h1>IPL Points Table</h1>
      <table border="1" style={{ width: '100%', marginTop: '20px', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>No</th>
            <th>Team</th>
            <th>Matches</th>
            <th>Won</th>
            <th>Lost</th>
            <th>Tied</th>
            <th>NRR</th>
            <th>Points</th>
          </tr>
        </thead>
        <tbody>
          {data.map((team) => (
            <tr key={team.No}>
              <td>{team.No}</td>
              <td>{team.Team}</td>
              <td>{team.Matches}</td>
              <td>{team.Won}</td>
              <td>{team.Lost}</td>
              <td>{team.Tied}</td>
              <td>{team.NRR}</td>
              <td>{team.Points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default App