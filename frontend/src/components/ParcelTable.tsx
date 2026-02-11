import { useState } from "react";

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
  const [showDepartment, setShowDepartment] = useState<Set<number>>(new Set());

  const toggleDepartment = (idx: number) => {
    setShowDepartment((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(idx)) {
        newSet.delete(idx);
      } else {
        newSet.add(idx);
      }
      return newSet;
    });
  };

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
        {parcels.map((p, idx) => {
          const hasInsurance = p.routing.approvals.includes("Insurance");
          const shouldShowDept = !hasInsurance || showDepartment.has(idx);

          return (
            <tr key={idx}>
              <td>{p.recipient.name}</td>
              <td>{p.recipient.city}</td>
              <td>{p.weight}</td>
              <td>{p.value}</td>
              <td>{shouldShowDept ? p.routing.department : "—"}</td>
              <td
                style={{
                  backgroundColor: hasInsurance ? "lightgreen" : "transparent"
                }}
              >
                {hasInsurance ? (
                  <button onClick={() => toggleDepartment(idx)}>
                    {showDepartment.has(idx) ? "Remove Insurance Approval" : "Approve Insurance"}
                  </button>
                ) : (
                  <>
                    {p.routing.approvals.length > 0
                      ? p.routing.approvals.join(", ")
                      : "—"}
                  </>
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}