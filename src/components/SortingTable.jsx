import React from "react";
import { useMemo } from "react";
import { useSortBy, useTable } from "react-table";
import MOCK_DATA from "./MOCK_DATA.json";
import { COLUMNS } from "./column";
import Table from "react-bootstrap/Table";

function SortingTable() {
  const columns = useMemo(() => COLUMNS, []);
  const data = useMemo(() => MOCK_DATA, []);

  const tableInstance = useTable(
    {
      columns,
      data,
    },
    useSortBy
  );

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    footerGroups,
    rows,
    prepareRow,
  } = tableInstance;

  return (
    <div>
      <Table striped bordered hover {...getTableProps()}>
        <thead>
          {headerGroups.map((headerGroup) => {
            const { key, ...rest } = headerGroup.getHeaderGroupProps();
            return (
              <tr key={key} {...rest}>
                {headerGroup.headers.map((column) => {
                  const sortByProps = column.getSortByToggleProps();
                  const headerProps = column.getHeaderProps(sortByProps);
                  const { key: colKey, ...colRest } = headerProps;
                  return (
                    <th key={colKey} {...colRest}>
                      {column.render("Header")}
                      <span>
                        {column.isSorted
                          ? column.isSortedDesc
                            ? " 🔽"
                            : " 🔼"
                          : ""}
                      </span>
                    </th>
                  );
                })}
              </tr>
            );
          })}
        </thead>

        <tbody {...getTableBodyProps()}>
          {rows.map((row) => {
            prepareRow(row);
            const { key, ...rowProps } = row.getRowProps();
            return (
              <tr key={key} {...rowProps}>
                {row.cells.map((cell) => {
                  const { key: cellKey, ...cellProps } = cell.getCellProps();
                  return (
                    <td key={cellKey} {...cellProps}>
                      {cell.render("Cell")}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>

        <tfoot>
          {footerGroups.map((footerGroup) => {
            const { key, ...rest } = footerGroup.getFooterGroupProps();
            return (
              <tr key={key} {...rest}>
                {footerGroup.headers.map((column) => {
                  const { key: footKey, ...footProps } = column.getFooterProps();
                  return (
                    <td key={footKey} {...footProps}>
                      {column.render("Header")}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tfoot>
      </Table>
    </div>
  );
}

export default SortingTable;