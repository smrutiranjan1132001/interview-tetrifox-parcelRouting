type Parcel = {
  recipient: {
    name: string;
    city: string;
  };
  weight: number;
  value: number;
  routing: {
    department: string;
    approvals: string[];
  };
};

export function ParcelTable({ parcels }: { parcels: Parcel[] }) {
  return (
    <table border={1} cellPadding={8} style={{ marginTop: "20px" }}>
      <thead>
        <tr>
          <th>Name</th>
          <th>City</th>
          <th>Weight</th>
          <th>Value</th>
          <th>Department</th>
          <th>Approvals</th>
        </tr>
      </thead>
      <tbody>
        {parcels.map((p, idx) => (
          <tr key={idx}>
            <td>{p.recipient.name}</td>
            <td>{p.recipient.city}</td>
            <td>{p.weight}</td>
            <td>{p.value}</td>
            <td>{p.routing.department}</td>
            <td>
              {p.routing.approvals.length > 0
                ? p.routing.approvals.join(", ")
                : "—"}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
