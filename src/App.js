import React, { useState } from "react";

const students = Array.from({ length: 100 }, (_, i) => `Student ${i + 1}`);

export default function App() {
  const [page, setPage] = useState(1);
  const perPage = 10;

  const start = (page - 1) * perPage;
  const current = students.slice(start, start + perPage);

  return (
    <div>
      <h2>Student Records</h2>

      {current.map((s, i) => (
        <p key={i}>{s}</p>
      ))}

      <button onClick={() => setPage(p => p - 1)} disabled={page === 1}>
        Prev
      </button>

      <span> Page {page} </span>

      <button
        onClick={() => setPage(p => p + 1)}
        disabled={start + perPage >= students.length}
      >
        Next
      </button>
    </div>
  );
}
