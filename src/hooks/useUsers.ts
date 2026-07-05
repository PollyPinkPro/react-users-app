
import { useEffect, useState } from "react"
import { useLocalStorage } from "./useLocalStorage"
import type { User } from "../types/Users"
import type { ShowToast } from "../types/Toast"
import { fetchUsers } from "../api/users"

export function useUsers(
  showToast: ShowToast
) {
  const [users, setUsers] =
    useLocalStorage<User[]>("users", [])

  const [loading, setLoading] =
    useState(false)

  const [error, setError] =
    useState("")

  async function getUsers() {
    try {
      setLoading(true)

      // Fake delay för loading-test
      await new Promise((resolve) =>
        setTimeout(resolve, 2000)
      )

      const data = await fetchUsers()

      setUsers(data)
      setError("")

      showToast(
        "Users hämtade!",
        "success"
      )
    } catch (error) {
      console.error(error)

      setError("Kunde inte hämta users")

      showToast(
        "Kunde inte hämta users",
        "error"
      )
    } finally {
      setLoading(false)
    }
  }

  function deleteUser(id: number) {
    const confirmed = window.confirm(
      "Vill du verkligen ta bort denna user?"
    )

    if (!confirmed) return

    const updatedUsers = users.filter(
      (user) => user.id !== id
    )

    setUsers(updatedUsers)

    showToast(
      "User borttagen",
      "info"
    )
  }

  function deleteUsers(ids: number[]) {
  setUsers((prev) =>
    prev.filter(
      (user) => !ids.includes(user.id)
    )
  )

  showToast(
    `${ids.length} users deleted`,
    "success"
  )
 }

  function saveEdit(
    id: number,
    newName: string
  ) {
    if (!newName.trim()) return

    const userExists = users.some(
      (user) =>
        user.id !== id &&
        user.name.toLowerCase() ===
          newName.trim().toLowerCase()
    )

    if (userExists) {
      showToast(
        "User finns redan",
        "error"
      )
      return
    }

    const updatedUsers = users.map(
      (user) =>
        user.id === id
          ? {
              ...user,
              name: newName.trim()
            }
          : user
    )

    setUsers(updatedUsers)

    showToast(
      "User uppdaterad",
      "success"
    )
  }

  useEffect(() => {
    if (users.length === 0) {
      getUsers()
    }
  }, [])

  return {
    users,
    setUsers,
    loading,
    error,
    deleteUser,
    deleteUsers,
    saveEdit,
    getUsers
  }
}