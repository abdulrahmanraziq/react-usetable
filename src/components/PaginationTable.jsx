import React from "react";
import { useMemo } from "react";
import { useTable, usePagination } from "react-table";
import MOCK_DATA from "./MOCK_DATA.json";
import { COLUMNS } from "./column";
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";

function PaginationTable() {
  const columns = useMemo(() => COLUMNS, []);
  //const columns = useMemo(() => GROUPED_COLUMNS, []);
  const data = useMemo(() => MOCK_DATA, []);
  const tableInstances = useTable(
    {
      columns,
      data
    },
    usePagination
  );

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    page,
    nextPage,
    previousPage,
    canNextPage,
    canPreviousPage,
    pageOptions,
    gotoPage,
    pageCount,
    setPageSize,
    state,
    prepareRow,
  } = tableInstances;

  const { pageIndex, pageSize } = state;
  return (
    <div>
      <Table striped bordered hover {...getTableProps()}>
        <thead>
          {headerGroups.map((headerGroup) => (
            <tr {...headerGroup.getHeaderGroupProps()}>
              {headerGroup.headers.map((column) => (
                <th {...column.getHeaderProps()}>{column.render("Header")}</th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody {...getTableBodyProps()}>
          {page.map((row) => {
            prepareRow(row);
            return (
              <tr {...row.getRowProps()}>
                {row.cells.map((cell) => {
                  return (
                    <td {...cell.getCellProps()}>{cell.render("Cell")}</td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </Table>
      <div className="text-center">
        <span>
          Page{" "}
          <strong>
            {pageIndex + 1} of {pageOptions.length}
          </strong>{" "}
        </span>
        <span>
            <select value={pageSize} onChange={(e) => setPageSize(Number(e.target.value))}>
                {
                    [5, 10, 25, 50].map((item, index) => {
                       return(
                            <option key={index} value={item}>show {item}</option>
                       ) 
                    })
                }
            </select>
        </span> 
        {' '}
        <span>
            | Go to page : {' '}
            <input type="number" defaultValue={pageIndex + 1} onChange={(e) => {
                const pageNumber = e.target.value ? Number(e.target.value) - 1 : 0
                gotoPage(pageNumber)
            }}  style={{width:'50px'}}/>
        </span>
        {' '}
        <Button onClick={() => gotoPage(0)} disabled={!canPreviousPage}>
          {"<<"}
        </Button>
        {' '}
        <Button
          variant="primary"
          onClick={() => previousPage()}
          disabled={!canPreviousPage}
        >
          Primary
        </Button>{" "}
        <Button
          variant="primary"
          onClick={() => nextPage()}
          disabled={!canNextPage}
        >
          Secondary
        </Button>
        {' '}
        <Button onClick={() => gotoPage(pageCount - 1)} disabled={!canNextPage}>
          {">>"}
        </Button>
      </div>
    </div>
  );
}

export default PaginationTable;
