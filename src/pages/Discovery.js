import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TablePagination,
  TextField,
  TableSortLabel,
} from "@mui/material";
import "./Discovery.css";

export default function Discovery() {
  const [apps, setApps] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(25);
  const [filterName, setFilterName] = useState("");
  const [categoryName, setCategoryName] = useState("");
  const [orderBy, setOrderBy] = useState("appName");
  const [order, setOrder] = useState("asc");

  const fetchApps = async () => {
    try {
      const res = await fetch("https://recotest.pythonanywhere.com/api/v1/app-service/get-apps", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          appName: filterName || "",
          category: categoryName || "",
          pageNumber: page,
          pageSize: rowsPerPage,
        }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
       const sortedData = sortByName(data.appRows, order)

      setApps(sortedData || []);
      setTotalCount(data.totalCount || 0);
    } catch (err) {
      console.error("Failed to fetch apps", err);
    }
  };

  useEffect(() => {
    fetchApps();
  }, [page, rowsPerPage, filterName, categoryName]);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(event.target.value);
    setPage(0);
  };

  const sortByName = (data, order = 'asc') => {
  return [...data].sort((a, b) => {
    const nameA = String(a.appName).toLowerCase();
    const nameB = String(b.appName).toLowerCase();

    if (nameA < nameB) return order === 'asc' ? -1 : 1;
    if (nameA > nameB) return order === 'asc' ? 1 : -1;
    return 0;
  });
}

const handleSort = (property, ord) => {
    const newOrder = ord === 'asc' ? 'desc' : 'asc';
    const sortedData = sortByName(apps, newOrder)

    setOrder(newOrder);
    setOrderBy(property);
    setApps(sortedData);
  };

  return (
    <Paper className="discovery-container">
      <div className="filters-container">
        <div className="filters-heading">Filters</div>
        <TextField
          label="Filter by Name"
          variant="outlined"
          size="small"
          value={filterName}
          onChange={(e) => {
            setPage(0);
            setFilterName(e.target.value);
          }}
          sx={{ mb: 2 }}
        />
        <TextField
          label="Filter by Category"
          variant="outlined"
          size="small"
          value={categoryName}
          onChange={(e) => {
            setPage(0);
            setCategoryName(e.target.value);
          }}
          sx={{ mb: 2 }}
        />
      </div>

      <TableContainer>
        <Table className="discovery-table" aria-label="apps table">
          <TableHead className="table-head" >
            <TableRow className="table-row">
              <TableCell key='appName'  sortDirection={order}>
                <TableSortLabel
                  active={orderBy === "appName"}
                  direction={order}
                  onClick={() => handleSort("appName", order)}
                >
                  Name
                </TableSortLabel>
              </TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Connection</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {apps.map((row) => (
              <TableRow key={row.appId}>
                <TableCell>{row.appName}</TableCell>
                <TableCell>{row.category}</TableCell>
                <TableCell>{row.appSources?.join(", ")}</TableCell>
              </TableRow>
            ))}
            {apps.length === 0 && (
              <TableRow>
                <TableCell colSpan={3} align="center">
                  No data found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={totalCount}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[25, 50]}
      />
    </Paper>
  );
}
