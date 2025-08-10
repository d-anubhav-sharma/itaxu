// src/common/itable/ITable.tsx
import React, { useState } from "react";
import { FaPlus, FaMinus, FaEllipsisV } from "react-icons/fa";
import { FaFilter, FaFilterCircleXmark } from "react-icons/fa6";
import { ColumnsContextMenu } from "./ColumnsContextMenu";
import { v4 as uuid } from "uuid";
import { unique } from "../utils/ArrayUtils";

export type Column<T> = {
  key: keyof T;
  label: string;
  filterType?: "text" | "dropdown";
  getValue?: (value: any, row: T) => string;
  render?: (value: any, row: T) => React.ReactNode;
};

export type ITableProps<T> = {
  shortTitle?: string | number;
  title?: string;
  subtitle?: string;
  columns: Column<T>[];
  rows: T[];
  collapsible?: boolean;
  rowCollapsible?: boolean;
  columnSelectable?: boolean;
  filterable?: boolean;
  getRowDetails?: (row: T) => React.ReactNode;
};

function validateUniqueIds<T extends { id: number | string }>(rows: T[]): void {
  const seen = new Set<number | string>();
  for (const row of rows) {
    if (seen.has(row.id)) {
      throw new Error(`ITable: Duplicate id found in rows: ${row.id}`);
    }
    seen.add(row.id);
  }
}

export function ITable<T extends { id: number | string }>(props: Readonly<ITableProps<T>>) {
  const {
    columns,
    rows,
    collapsible = false,
    rowCollapsible = false,
    columnSelectable = false,
    filterable = false,
    getRowDetails,
  } = props;

  // Validate unique ids
  validateUniqueIds(rows);

  const [tableOpen, setTableOpen] = useState(true);
  const [expandedRows, setExpandedRows] = useState<(number | string)[]>([]);
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [filterEnabled, setFilterEnabled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [visibleCols, setVisibleCols] = useState(columns.map((col) => col.key));

  // Filtered rows

  const getValue = (row: T, col: Column<T>): string => {
    if (col.render && !col.getValue) {
      throw Error("For filter to work, implement getValue whenever you implement render");
    }
    const value = col.getValue ? col.getValue(row[col.key], row) : row[col.key];
    if (typeof value === "object" && value !== null) {
      return JSON.stringify(value);
    }
    return value !== undefined && value !== null ? String(value) : "";
  };

  const filteredRows = rows.filter((row) => {
    return columns.every((col) => {
      if (!filters[col.key as string]) return true;
      if (col.filterType === "dropdown") {
        return String(row[col.key]) === filters[col.key as string];
      }
      return getValue(row, col)
        .toLowerCase()
        .includes(filters[col.key as string].toLowerCase());
    });
  });

  // Theme from LoginPage
  const theme = {
    bg: "bg-white",
    gradient: "bg-gradient-to-r from-blue-500 to-purple-500",
    rounded: "rounded-2xl",
    shadow: "shadow-xl",
    header: "text-gray-800 font-bold",
    subheader: "text-gray-500 text-sm",
    border: "border border-gray-300",
    rowHover: "hover:bg-blue-50",
    expand: "bg-blue-50 text-gray-600",
    button: "text-blue-500 hover:underline",
  };

  const handleExpandRowsClicked = (row: T) => [
    setExpandedRows((rows) => (rows.includes(row.id) ? rows.filter((id) => id !== row.id) : [...rows, row.id])),
  ];

  const filterInputField = (col: Column<T>): React.ReactNode => {
    if (!filterable || !filterEnabled) return null;
    if (col.filterType === "dropdown") {
      const dropdownOptions = rows
        .map((row) => row[col.key])
        .filter(unique)
        .map((row) => (
          <option key={uuid()} value={String(row)}>
            {String(row)}
          </option>
        ));
      dropdownOptions.splice(0, 0, <option value={""}>--Select--</option>);
      return (
        <select
          className="ml-2 px-2 py-1 border rounded text-xs"
          value={filters[col.key as string] || ""}
          onChange={(e) =>
            setFilters((f) => ({
              ...f,
              [col.key as string]: e.target.value,
            }))
          }
        >
          {dropdownOptions}
        </select>
      );
    }
    return (
      <input
        type="text"
        placeholder="Filter"
        className="ml-2 px-2 py-1 border rounded text-xs"
        value={filters[col.key as string] || ""}
        onChange={(e) =>
          setFilters((f) => ({
            ...f,
            [col.key as string]: e.target.value,
          }))
        }
      />
    );
  };

  return (
    <div className={`w-full max-w-3xl ${theme.bg} ${theme.rounded} ${theme.shadow} p-6`}>
      {/* Collapsible Table Header */}
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 ${theme.gradient} ${theme.rounded} flex items-center justify-center shadow-lg`}>
          <span className="text-white text-xl font-bold">{props.shortTitle}</span>
        </div>
        <div className="ml-6">
          <div>
            <h1 className={theme.header}>{props.title}</h1>
            <h3 className={theme.subheader}>{props.subtitle}</h3>
          </div>
        </div>
        {collapsible && (
          <button
            className="ml-auto px-2 py-1 text-xs border rounded hover:bg-blue-100"
            onClick={() => setTableOpen((open) => !open)}
          >
            {tableOpen ? <FaMinus /> : <FaPlus />}
          </button>
        )}
        <button
          className={"ml-2 px-2 py-1 text-xs border rounded hover:bg-blue-100 " + (filterEnabled ? "bg-blue-200" : "")}
          onClick={() => setFilterEnabled(!filterEnabled)}
        >
          {filterEnabled ? <FaFilter /> : <FaFilterCircleXmark />}
        </button>
        {columnSelectable && (
          <div className="relative ml-2">
            <button
              className="px-2 py-1 text-xs border rounded hover:bg-blue-100"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <FaEllipsisV />
            </button>
            <ColumnsContextMenu
              menuOpen={menuOpen}
              options={columns}
              visibleColumns={visibleCols}
              setVisibleColumns={setVisibleCols}
            />
          </div>
        )}
      </div>
      {/* Table */}
      {(!collapsible || tableOpen) && (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-blue-100 text-blue-700">
                {rowCollapsible && getRowDetails && <th className="py-2 px-3"></th>}
                {columns.map((col) =>
                  visibleCols.includes(col.key) ? (
                    <th key={String(col.key)} className="py-2 px-3 text-left">
                      {col.label}<br/>
                      {filterInputField(col)}
                    </th>
                  ) : null
                )}
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((row) => (
                <React.Fragment key={row.id}>
                  <tr className={`${theme.border} ${theme.rowHover} transition`}>
                    {rowCollapsible && getRowDetails && (
                      <td className="py-2 px-3">
                        <button className={`text-sm ${theme.button}`} onClick={() => handleExpandRowsClicked(row)}>
                          {expandedRows.includes(row.id) ? <FaMinus /> : <FaPlus />}
                        </button>
                      </td>
                    )}
                    {columns.map((col) =>
                      visibleCols.includes(col.key) ? (
                        <td key={String(col.key)} className="py-2 px-3">
                          {col.render ? col.render(row[col.key], row) : String(row[col.key])}
                        </td>
                      ) : null
                    )}
                  </tr>
                  {rowCollapsible && getRowDetails && expandedRows.includes(row.id) && (
                    <tr className={theme.expand}>
                      <td colSpan={columns.length + 1} className="py-2 px-3">
                        {getRowDetails ? getRowDetails(row) : "Details..."}
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
