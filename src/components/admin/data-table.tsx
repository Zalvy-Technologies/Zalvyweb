"use client";

import React, { useState } from "react";
import {
  Search,
  Download,
  Filter,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Check,
} from "lucide-react";

export interface Column<T> {
  header: string;
  accessorKey?: keyof T;
  cell?: (row: T) => React.ReactNode;
  sortable?: boolean;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  searchPlaceholder?: string;
  filterOptions?: { label: string; value: string }[];
  onFilterChange?: (value: string) => void;
  exportFilename?: string;
}

export function DataTable<T extends object>({
  data,
  columns,
  searchPlaceholder = "Search records...",
  filterOptions,
  onFilterChange,
  exportFilename = "shribhuti-export",
}: DataTableProps<T>) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("ALL");
  const [sortColumn, setSortColumn] = useState<keyof T | null>(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const pageSize = 8;

  // Filter Data
  const filteredData = data.filter((row) => {
    const matchesSearch = Object.values(row as Record<string, unknown>).some((val) => {
      if (val === null || val === undefined) return false;
      let strVal = "";
      if (typeof val === "string" || typeof val === "number" || typeof val === "boolean") {
        strVal = String(val);
      } else if (typeof val === "object") {
        strVal = JSON.stringify(val);
      }
      return strVal.toLowerCase().includes(searchTerm.toLowerCase());
    });
    return matchesSearch;
  });

  // Sort Data
  if (sortColumn) {
    filteredData.sort((a, b) => {
      const valA = (a as Record<string, unknown>)[String(sortColumn)];
      const valB = (b as Record<string, unknown>)[String(sortColumn)];
      if (valA === valB) return 0;
      if (valA === null || valA === undefined) return 1;
      if (valB === null || valB === undefined) return -1;
      if (valA < valB) return sortDirection === "asc" ? -1 : 1;
      if (valA > valB) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });
  }

  // Pagination
  const totalPages = Math.ceil(filteredData.length / pageSize) || 1;
  const paginatedData = filteredData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleSort = (colKey?: keyof T) => {
    if (!colKey) return;
    if (sortColumn === colKey) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortColumn(colKey);
      setSortDirection("asc");
    }
  };

  const toggleSelectAll = () => {
    if (selectedRows.size === paginatedData.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(paginatedData.map((_, idx) => idx)));
    }
  };

  const toggleSelectRow = (idx: number) => {
    const next = new Set(selectedRows);
    if (next.has(idx)) {
      next.delete(idx);
    } else {
      next.add(idx);
    }
    setSelectedRows(next);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const exportCSV = () => {
    if (filteredData.length === 0) return;
    const headers = columns.map((c) => c.header).join(",");
    const rows = filteredData.map((row) =>
      columns
        .map((c) => (c.accessorKey ? JSON.stringify(row[c.accessorKey] ?? "") : '""'))
        .join(","),
    );
    const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${exportFilename}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(`Exported ${String(filteredData.length)} records to CSV!`);
  };

  const exportJSON = () => {
    if (filteredData.length === 0) return;
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(JSON.stringify(filteredData, null, 2))}`;
    const link = document.createElement("a");
    link.setAttribute("href", jsonString);
    link.setAttribute("download", `${exportFilename}.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(`Exported ${String(filteredData.length)} records to JSON!`);
  };

  return (
    <div className="space-y-4 rounded-2xl border border-border bg-surface p-5 shadow-sm">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="animate-in fade-in slide-in-from-bottom-3 fixed right-6 bottom-6 z-50 flex items-center gap-2 rounded-xl bg-foreground px-4 py-2.5 text-xs font-semibold text-canvas shadow-xl">
          <Check className="h-4 w-4 text-success" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Controls Bar */}
      <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search className="text-foreground-decorative absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
          <input
            type="text"
            aria-label={searchPlaceholder || "Search records"}
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
            }}
            placeholder={searchPlaceholder}
            className="w-full rounded-xl border border-border bg-surface-overlay py-2 pr-4 pl-9 text-xs text-foreground placeholder:text-foreground-subtle focus:ring-2 focus:ring-accent/40 focus:outline-none"
          />
        </div>

        {/* Filter & Exports */}
        <div className="flex w-full items-center justify-end gap-2 sm:w-auto">
          {filterOptions && (
            <div className="relative flex items-center gap-1 rounded-xl border border-border bg-surface-overlay px-3 py-1.5">
              <Filter className="text-foreground-decorative h-3.5 w-3.5" />
              <select
                aria-label="Filter records"
                value={selectedFilter}
                onChange={(e) => {
                  setSelectedFilter(e.target.value);
                  onFilterChange?.(e.target.value);
                }}
                className="cursor-pointer bg-transparent text-xs font-medium text-foreground-muted focus:outline-none"
              >
                {filterOptions.map((opt) => (
                  <option key={opt.value} value={opt.value} className="bg-surface">
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="flex items-center gap-1">
            <button
              onClick={exportCSV}
              className="flex items-center gap-1.5 rounded-xl bg-surface-overlay px-3 py-2 text-xs font-semibold text-foreground-muted transition-colors hover:bg-border"
            >
              <Download className="h-3.5 w-3.5" />
              <span>CSV</span>
            </button>
            <button
              onClick={exportJSON}
              className="flex items-center gap-1.5 rounded-xl bg-surface-overlay px-3 py-2 text-xs font-semibold text-foreground-muted transition-colors hover:bg-border"
            >
              <Download className="h-3.5 w-3.5" />
              <span>JSON</span>
            </button>
          </div>
        </div>
      </div>

      {/* Table Element */}
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-border bg-surface-overlay font-semibold tracking-wider text-foreground-subtle uppercase">
            <tr>
              <th className="w-10 p-3 text-center">
                <input
                  type="checkbox"
                  aria-label="Select all rows"
                  checked={selectedRows.size === paginatedData.length && paginatedData.length > 0}
                  onChange={toggleSelectAll}
                  className="cursor-pointer rounded border-border-strong text-iris focus:ring-accent"
                />
              </th>
              {columns.map((col, idx) => (
                <th key={idx} className="p-3">
                  <div
                    onClick={() => {
                      if (col.sortable) handleSort(col.accessorKey);
                    }}
                    className={`flex items-center gap-1.5 ${col.sortable ? "cursor-pointer hover:text-foreground" : ""}`}
                  >
                    <span>{col.header}</span>
                    {col.sortable && <ArrowUpDown className="h-3 w-3 opacity-60" />}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border font-medium text-foreground-muted">
            {paginatedData.length > 0 ? (
              paginatedData.map((row, rowIdx) => (
                <tr
                  key={rowIdx}
                  className={`transition-colors hover:bg-surface-overlay/80 hover:bg-surface-raised/40 ${
                    selectedRows.has(rowIdx) ? "bg-iris/10" : ""
                  }`}
                >
                  <td className="p-3 text-center">
                    <input
                      type="checkbox"
                      aria-label={`Select row ${String(rowIdx + 1)}`}
                      checked={selectedRows.has(rowIdx)}
                      onChange={() => {
                        toggleSelectRow(rowIdx);
                      }}
                      className="cursor-pointer rounded border-border-strong text-iris focus:ring-accent"
                    />
                  </td>
                  {columns.map((col, colIdx) => (
                    <td key={colIdx} className="p-3">
                      {col.cell
                        ? col.cell(row)
                        : col.accessorKey
                          ? String(row[col.accessorKey] ?? "")
                          : ""}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length + 1} className="p-8 text-center text-foreground-subtle">
                  No records matching search or filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="flex items-center justify-between pt-2 text-xs text-foreground-subtle">
        <span>
          Showing {filteredData.length > 0 ? (currentPage - 1) * pageSize + 1 : 0} to{" "}
          {Math.min(currentPage * pageSize, filteredData.length)} of {filteredData.length} records
        </span>
        <div className="flex items-center gap-1.5">
          <button
            aria-label="Previous page"
            disabled={currentPage === 1}
            onClick={() => {
              setCurrentPage(currentPage - 1);
            }}
            className="rounded-lg border border-border p-1.5 transition-colors hover:bg-surface-overlay disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="px-3 font-semibold text-foreground">
            Page {currentPage} of {totalPages}
          </span>
          <button
            aria-label="Next page"
            disabled={currentPage === totalPages}
            onClick={() => {
              setCurrentPage(currentPage + 1);
            }}
            className="rounded-lg border border-border p-1.5 transition-colors hover:bg-surface-overlay disabled:opacity-40"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
