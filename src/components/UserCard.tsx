
import { memo } from "react"
import type { User } from "../types/Users"

type UserCardProps = {
  user: User
  editingId: number | null
  editValue: string
  setEditValue: React.Dispatch<React.SetStateAction<string>>
  startEdit: (user: User) => void
  saveEdit: (id: number, newName: string) => void
  cancelEdit: () => void
  deleteUser: (id: number) => void

  // BULK SELECT
  selectedUsers: number[]
  toggleSelect: (id: number) => void
}

function UserCard({
  user,
  editingId,
  editValue,
  setEditValue,
  startEdit,
  saveEdit,
  cancelEdit,
  deleteUser,
  selectedUsers,
  toggleSelect
}: UserCardProps) {

  const isEditing = editingId === user.id
  const isSelected = selectedUsers.includes(user.id)

  function handleSave() {
    saveEdit(user.id, editValue)
  }

  function handleDelete() {
    deleteUser(user.id)
  }

  function handleKeyDown(
    e: React.KeyboardEvent<HTMLInputElement>
  ) {
    if (e.key === "Enter") {
      handleSave()
    }

    if (e.key === "Escape") {
      cancelEdit()
    }
  }

  return (
    <tr className={isSelected ? "row-selected" : ""}>

      {/* CHECKBOX */}
      <td>
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => toggleSelect(user.id)}
        />
      </td>

      {/* ID */}
      <td>{user.id}</td>

      {/* NAME */}
      <td>
        {isEditing ? (
          <input
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        ) : (
          user.name
        )}
      </td>

      {/* ACTIONS */}
      <td>
        <div className="actions">
          {isEditing ? (
            <>
              <button className="save-btn" onClick={handleSave}>
                Spara
              </button>

              <button className="cancel-btn" onClick={cancelEdit}>
                Avbryt
              </button>
            </>
          ) : (
            <button className="edit-btn" onClick={() => startEdit(user)}>
              Edit
            </button>
          )}

          <button className="delete-btn" onClick={handleDelete}>
            Ta bort
          </button>
        </div>
      </td>
    </tr>
  )
}

export default memo(UserCard)