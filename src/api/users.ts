import type { User } from "../types/Users"

const url = "https://jsonplaceholder.typicode.com/users"

export async function fetchUsers(): Promise<User[]> {
  const res = await fetch(url)

  if (!res.ok) {
    throw new Error("API error")
  }

  return res.json()
}