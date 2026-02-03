import React, { useMemo, useState } from "react";
import "./styles.css";

const COLUM_HEADERS = ["id", "name", "age"];
const ROWS_PER_PAGE = [
  { label: "5", value: 5 },
  { label: "10", value: 10 },
  { label: "15", value: 15 },
  { label: "20", value: 20 },
];

function DataTable({ data }) {
  const [pagination, setPagination] = useState({
    currentPage: 1,
    rowsPerPage: 5,
  });

  // derive rows directly from pagination + data
  const rows = useMemo(() => {
    const start = (pagination.currentPage - 1) * pagination.rowsPerPage;
    const end = pagination.currentPage * pagination.rowsPerPage;
    return data.slice(start, end);
  }, [data, pagination]);

  const totalPages = Math.ceil(data.length / pagination.rowsPerPage);

  const handlePagination = (direction) => {
    setPagination((prev) => {
      if (direction === "next" && prev.currentPage < totalPages) {
        return { ...prev, currentPage: prev.currentPage + 1 };
      }
      if (direction === "previous" && prev.currentPage > 1) {
        return { ...prev, currentPage: prev.currentPage - 1 };
      }
      return prev;
    });
  };

  const handleRowsPerPageChange = (e) => {
    const newRowsPerPage = Number(e.target.value);
    setPagination({
      currentPage: 1,
      rowsPerPage: newRowsPerPage,
    });
  };

  return (
    <div>
      <section id="head">
        <h1>Data Table</h1>
      </section>

      <section id="body">
        <table>
          <thead>
            <tr>
              {COLUM_HEADERS.map((val) => (
                <th key={val} scope="col">
                  {val}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((val) => (
              <tr key={val.id}>
                <td>{val.id}</td>
                <td>{val.name}</td>
                <td>{val.age}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section id="footer">
        <div>
          <button
            disabled={pagination.currentPage === 1}
            onClick={() => handlePagination("previous")}
          >
            Previous
          </button>

          <p>
            Page {pagination.currentPage} of {totalPages}
          </p>

          <button
            disabled={pagination.currentPage === totalPages}
            onClick={() => handlePagination("next")}
          >
            Next
          </button>
        </div>

        <div>
          <p>Rows Per Page:</p>
          <select
            name="row"
            id="row-select"
            value={pagination.rowsPerPage}
            onChange={handleRowsPerPageChange}
          >
            {ROWS_PER_PAGE.map((val) => (
              <option key={val.value} value={val.value}>
                {val.label}
              </option>
            ))}
          </select>
        </div>
      </section>
    </div>
  );
}

export default DataTable;
