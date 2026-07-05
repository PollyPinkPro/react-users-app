import { useState } from "react"
import type { User } from "../types/Users"
import { useToast } from "../context/ToastContext"

type AddUserProps = {
  users: User[]
  setUsers: React.Dispatch<
    React.SetStateAction<User[]>
  >
}

export default function AddUser({
  users,
  setUsers
}: AddUserProps) {
  const [newUser, setNewUser] =
    useState("")

  const [error, setError] =
    useState("")

  const { showToast } = useToast()

  function handleAddUser() {
    const trimmedName =
      newUser.trim()

    // Empty validation
    if (!trimmedName) {
      setError("Namn krävs")
      return
    }

    // Min length validation
    if (trimmedName.length < 3) {
      setError("Minst 3 bokstäver")
      return
    }

    // Duplicate validation
    const userExists = users.some(
      (user) =>
        user.name.toLowerCase() ===
        trimmedName.toLowerCase()
    )

    if (userExists) {
      setError("User finns redan")
      return
    }

    const nextId =
   Math.max(0, ...users.map((u) => u.id)) + 1

   const newUserObject: User = {
   id: nextId,
   name: trimmedName
   }

    // Add user
    setUsers((prevUsers) => [
      ...prevUsers,
      newUserObject
    ])

    // Show toast
    showToast(
      "User tillagd!",
      "success"
    )

    // Reset form
    setNewUser("")
    setError("")
  }

  return (
    <div className="add-user">
      <input
        type="text"
        placeholder="Skriv namn..."
        value={newUser}
        onChange={(e) => {
          setNewUser(e.target.value)
          setError("")
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleAddUser()
          }
        }}
      />

      <button onClick={handleAddUser}>
        Lägg till
      </button>

      {error && (
        <p className="error">
          {error}
        </p>
      )}
    </div>
  )
}