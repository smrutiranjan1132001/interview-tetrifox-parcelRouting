export async function processParcels() {
  const response = await fetch("http://localhost:3000/process-parcels", {
    method: "POST"
  });

  if (!response.ok) {
    throw new Error("Failed to process parcels");
  }

  return response.json();
}
