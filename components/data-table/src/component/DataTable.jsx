import React, { useEffect, useState } from 'react';
import './styles.css'

const COLUM_HEADERS = ["id", 'name', 'age'];
const ROWS_PER_PAGE = [{ label: "5", value: 5 }, { label: "10", value: 10 }, { label: "15", value: 15 }, { label: "20", value: 20 }];

function DataTable({ data }) {
    const [rows, setRows] = useState(data.slice(0, 5)); // No need of rows in state
                                                        // it could have derevied from
                                                        // data and pagination values
    const [pagination, setPagination] = useState({
        currentPage: 1,
        rowsPerPage: 5
    });

    useEffect(() => {
        setRows(data.slice(
            (pagination.currentPage - 1) * pagination.rowsPerPage,
            pagination.currentPage * pagination.rowsPerPage
        ));
    }, [pagination.currentPage]); // Insted of this a useMemo could be used to calculate the rows data 

    const handlePagination = (key) => {
        switch (key) {
            case "next": {
                if (pagination.currentPage < data.length / pagination.rowsPerPage)
                    setPagination((prev) => ({
                        ...prev,
                        currentPage: prev.currentPage + 1
                    }))
            }
                break;
            case "previous": {
                if (pagination.currentPage > 1)
                    setPagination((prev) => ({
                        ...prev,
                        currentPage: prev.currentPage - 1
                    }))
            }
                break;
            default: {

            }
        }
    }
    return (
        <div>
            <section id="head">
                <h1>Data Table</h1>
            </section>
            <section id="body">
                <table>
                    <thead>
                        <tr>
                            {
                                COLUM_HEADERS.map((val) => <th scope="col">{val}</th>)
                            }
                        </tr>
                    </thead>
                    <tbody>
                        {
                            rows.map((val) => <tr key={val.id}>
                                <td>{val.id}</td>
                                <td>{val.name}</td>
                                <td>{val.age}</td>
                            </tr>)
                        }
                    </tbody>
                </table>
            </section>
            <section id="footer">
                <div>
                    <button disabled={pagination.currentPage === 1} onClick={() => handlePagination("previous")}>Previous</button>

                    <p>{`Page ${pagination.currentPage} of 
                    ${Math.ceil(data.length / pagination.rowsPerPage)}`}</p>

                    <button
                        disabled={pagination.currentPage === Math.ceil(data.length / pagination.rowsPerPage)}
                        onClick={() => handlePagination("next")}
                    >Next</button>
                </div>
                <div>
                    <p>Rows Per Page:</p>
                    <select name="row" id="row-select" onChange={(e) => {
                        setPagination((prev) => ({
                            currentPage: 1,
                            rowsPerPage: e.target.value
                        }))
                        setRows(data.slice(
                            (pagination.currentPage - 1) * e.target.value,
                            pagination.currentPage * e.target.value
                        ));
                    }}>
                        {
                            ROWS_PER_PAGE.map((val) =>
                                <option key={val.value} value={val.value}>{val.label}
                                </option>)
                        }
                    </select>
                </div>
            </section>
        </div>
    );
}

export default DataTable;
