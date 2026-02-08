import { useState } from "react";
import { processParcels } from "./services/api";
import { ParcelTable } from "./components/ParcelTable";

function App() {
  const [parcels, setParcels] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const handleProcess = async () => {
    setLoading(true);
    try {
      const data = await processParcels();
      setParcels(data);
    } catch (err) {
      console.error("Failed to process parcels:", err);
      alert("Failed to process parcels. Check backend logs.");
    } finally {
      setLoading(false);
    }
  };


  return (
    <div style={{ padding: "20px" }}>
      <h2>Parcel Processing System</h2>

      <button onClick={handleProcess} disabled={loading}>
        {loading ? "Processing..." : "Process Parcels"}
      </button>

      {parcels.length > 0 && <ParcelTable parcels={parcels} />}
    </div>
  );
}

export default App;
