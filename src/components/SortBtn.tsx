import type { User } from "../types/Users"
import { useToast } from "../context/ToastContext"

type SortBtnProps = {
  users: User[]
  setUsers: React.Dispatch<React.SetStateAction<User[]>>
}

export default function SortBtn({
  users,
  setUsers
}: SortBtnProps) {
  const { showToast } = useToast()

  function sortUsers() {
    const sortedUsers = [...users].sort((a, b) =>
      a.name.localeCompare(b.name)
    )

    setUsers(sortedUsers)

    showToast("Sorterade A-Ö", "info")
  }

  return (
    <button onClick={sortUsers}>
      Sortera A-Ö
    </button>
  )
}