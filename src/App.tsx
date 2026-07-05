import {
  useCallback,
  useEffect,
  useMemo,
  useState
} from "react"

import "./App.css"

import UserCard from "./components/UserCard"
import Toast from "./components/Toast"
import AddUser from "./components/AddUser"
import FilterBar from "./components/FilterBar"
import ThemeToggle from "./components/ThemeToggle"
import LoadingSpinner from "./components/LoadingSpinner"
import EmptyState from "./components/EmptyState"
import ErrorState from "./components/ErrorState"

import type { User } from "./types/Users"

import { useUsers } from "./hooks/useUsers"
import { useTheme } from "./hooks/useTheme"
import { useToast } from "./context/ToastContext"
import { useLocalStorage } from "./hooks/useLocalStorage"
import ConfirmModal from "./components/ConfirmModal"

export default function App() {
  const { toast, showToast } = useToast()

  const {
    users,
    setUsers,
    loading,
    error,
    saveEdit: saveUserEdit
  } = useUsers(showToast)

  const { theme, toggleTheme } = useTheme()

  // =========================
  // EDIT STATE
  // =========================
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editValue, setEditValue] = useState("")

  // =========================
  // SEARCH
  // =========================
  const [search, setSearch] = useState("")

  // =========================
  // BULK SELECTION
  // =========================
  const [selectedUsers, setSelectedUsers] = useState<number[]>([])

  const [deleteMode, setDeleteMode] = useState<"single" | "bulk" | null>(null)
  const [userToDelete, setUserToDelete] = useState<number | null>(null)

  const [showConfirmModal, setShowConfirmModal] =
  useState(false)

  function toggleSelect(id: number) {
  setSelectedUsers((prev) =>
    prev.includes(id)
      ? prev.filter((x) => x !== id)
      : [...prev, id]
  )
 }
  
  // =========================
  // PAGINATION (LOCAL STORAGE)
  // =========================
  const [currentPage, setCurrentPage] =
    useLocalStorage<number>("currentPage", 1)

  const [rowsPerPage, setRowsPerPage] =
    useLocalStorage<number>("rowsPerPage", 25)

  // =========================
  // SORT (LOCAL STORAGE)
  // =========================
  const [sortBy, setSortBy] =
    useLocalStorage<"id" | "name">("sortBy", "id")

  const [sortOrder, setSortOrder] =
    useLocalStorage<"asc" | "desc">("sortOrder", "asc")

  // =========================
  // RESET PAGE
  // =========================
  useEffect(() => {
    setCurrentPage(1)
  }, [search, rowsPerPage])

  useEffect(() => {
  setSelectedUsers([])
 }, [search, currentPage, rowsPerPage])

  // =========================
  // EDIT
  // =========================
  const startEdit = useCallback((user: User) => {
    setEditingId(user.id)
    setEditValue(user.name)
  }, [])

  function saveEdit(id: number) {
    saveUserEdit(id, editValue)
    setEditingId(null)
    setEditValue("")
  }

  function cancelEdit() {
    setEditingId(null)
    setEditValue("")
  }

  // =========================
  // SORT
  // =========================
  function handleSort(column: "id" | "name") {
    if (sortBy === column) {
      setSortOrder((prev) =>
        prev === "asc" ? "desc" : "asc"
      )
    } else {
      setSortBy(column)
      setSortOrder("asc")
    }
  }

  // =========================
  // FILTER + SORT
  // =========================
  const filteredUsers = useMemo(() => {
    const filtered = users.filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase())
    )

    return [...filtered].sort((a, b) => {
      let result = 0

      if (sortBy === "id") result = a.id - b.id
      if (sortBy === "name") result = a.name.localeCompare(b.name)

      return sortOrder === "asc" ? result : -result
    })
  }, [users, search, sortBy, sortOrder])

  // =========================
  // PAGINATION
  // =========================
  const totalPages =
    rowsPerPage === -1
      ? 1
      : Math.ceil(filteredUsers.length / rowsPerPage)

  const startIndex = rowsPerPage === -1 ? 0 : (currentPage - 1) * rowsPerPage

  const endIndex = startIndex + rowsPerPage

  const paginatedUsers =
    rowsPerPage === -1
      ? filteredUsers
      : filteredUsers.slice(startIndex, endIndex)

  // =========================
  // BULK SELECT LOGIC
  // =========================
  const isAllSelected =
    paginatedUsers.length > 0 &&
    paginatedUsers.every((u) => selectedUsers.includes(u.id))

  function toggleSelectAll() {
    if (isAllSelected) {
      setSelectedUsers((prev) =>
        prev.filter((id) => !paginatedUsers.some((u) => u.id === id))
      )
    } else {
      const ids = paginatedUsers.map((u) => u.id)
      setSelectedUsers((prev) => [...new Set([...prev, ...ids])])
    }
  }

  const pageNumbers = useMemo(
  () =>
    Array.from(
      { length: totalPages },
      (_, i) => i + 1
    ),
  [totalPages]
 )

  function handleBulkDelete() {
  setDeleteMode("bulk")
  setShowConfirmModal(true)
  }

  function handleDeleteClick(id: number) {
  setDeleteMode("single")
  setUserToDelete(id)
  setShowConfirmModal(true)
 }

 function confirmDelete() {
  if (deleteMode === "bulk") {
    const count = selectedUsers.length

    setUsers((prev) =>
      prev.filter(
        (user) => !selectedUsers.includes(user.id)
      )
    )

    showToast(
     `${count} user${count !== 1 ? "s" : ""} deleted`,
     "success"
    )

    setSelectedUsers([])
  }

  if (deleteMode === "single" && userToDelete !== null) {
    setUsers((prev) =>
      prev.filter((u) => u.id !== userToDelete)
    )

    showToast("User deleted", "success")
  }

  setDeleteMode(null)
  setUserToDelete(null)
  setShowConfirmModal(false)
 }

 function closeModal() {
  setShowConfirmModal(false)
  setDeleteMode(null)
  setUserToDelete(null)
 }

  return (
    <div className={`app ${theme}`}>
      <h1>Users App</h1>

      {/* TOOLBAR */}
      <div className="toolbar">
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        <AddUser users={users} setUsers={setUsers} />
        <FilterBar search={search} setSearch={setSearch} />
      </div>

      {/* STATES */}
      {loading && <LoadingSpinner />}

      {error && (
        <ErrorState
          message={error}
          onRetry={() => window.location.reload()}
        />
      )}

      {!loading && !error && filteredUsers.length === 0 && (
        <EmptyState message="Inga users hittades" />
      )}

      {/* TABLE */}
      {!loading && !error && filteredUsers.length > 0 && (
        <>
          {/* BULK BAR */}
          <div className="table-controls">
            <button onClick={toggleSelectAll}>
              {isAllSelected ? "Unselect all" : "Select current page"}
            </button>
          
            <span>{selectedUsers.length} selected</span>

            {selectedUsers.length > 0 && (
             <button
              className="delete-btn"
              disabled={showConfirmModal}
             onClick={handleBulkDelete}
             > 
             Delete Selected ({selectedUsers.length})
             </button>
            )}

            <span>
              Visar {startIndex + 1} -{" "}
              {Math.min(endIndex, filteredUsers.length)} av{" "}
              {filteredUsers.length}
            </span>

            <select
              value={rowsPerPage}
              onChange={(e) =>
                setRowsPerPage(Number(e.target.value))
              }
            >
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={-1}>Alla</option>
            </select>
          </div>

          {/* TABLE */}
          <div className="table-container">
            <table className="users-table">
              <thead>
                <tr>
                  <th>
                    <input
                      type="checkbox"
                      checked={isAllSelected}
                      onChange={toggleSelectAll}
                    />
                  </th>

                  <th 
                   className="sortable"
                   onClick={() => handleSort("id")}>
                    ID {sortBy === "id" && (sortOrder === "asc" ? "↑" : "↓")}
                  </th>

                  <th 
                    className="sortable"
                    onClick={() => handleSort("name")}>
                    Namn {sortBy === "name" && (sortOrder === "asc" ? "↑" : "↓")}
                  </th>

                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {paginatedUsers.map((user) => (
                  <UserCard
                    key={user.id}
                    user={user}
                    editingId={editingId}
                    editValue={editValue}
                    setEditValue={setEditValue}
                    startEdit={startEdit}
                    saveEdit={saveEdit}
                    deleteUser={handleDeleteClick}
                    cancelEdit={cancelEdit}
                    selectedUsers={selectedUsers}
                    toggleSelect={toggleSelect}
                  />
                ))}
              </tbody>
            </table>
          </div>

          {/* PAGINATION */}
          {rowsPerPage !== -1 && (
            <div className="pagination">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
              >
                ←
              </button>

              {pageNumbers.map((page) => (
                <button
                  key={page}
                  className={currentPage === page ? "active-page" : ""}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              ))}

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
              >
                →
              </button>
            </div>
          )}
        </>
      )}

      <Toast toast={toast} />
      <ConfirmModal
       isOpen={showConfirmModal}
       title={
       deleteMode === "bulk"
       ? "Delete users"
       : "Delete user"
       }
       message={
       deleteMode === "bulk"
        ? `Delete ${selectedUsers.length} selected users?`
        : "Delete this user?"
       }
       confirmText="Delete"
       cancelText="Cancel"
       onConfirm={confirmDelete}
       onCancel={closeModal}
     />
    </div>
  )
}