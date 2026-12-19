
import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  fetchUsers,
  createUser,
  editUser,
  removeUser,
} from './features/users/userSlice'

function App() {
  const dispatch = useDispatch()

  const { users, loading, error } = useSelector(
    (state) => state.users
  )

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('User')
  const [editingId, setEditingId] = useState(null)
  const [message, setMessage] = useState('')

  useEffect(() => {
    dispatch(fetchUsers())
  }, [dispatch])

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!name.trim() || !email.trim()) return

    try {
      if (editingId) {
        await dispatch(editUser({
          id: editingId,
          userData: { name, email, role },
        })).unwrap()

        setMessage('User updated successfully!')
      } else {
        await dispatch(createUser({ name, email, role })).unwrap()

        setMessage('User added successfully!')
      }

      setName('')
      setEmail('')
      setRole('User')
      setEditingId(null)
    } catch (err) {
      setMessage(typeof err === 'string' ? err : err.message || 'Something went wrong')
    }
  }

  const handleEdit = (user) => {
    setName(user.name)
    setEmail(user.email)
    setRole(user.role || 'User')
    setEditingId(user._id)
    setMessage('')
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return

    try {
      await dispatch(removeUser(id)).unwrap()
      setMessage('User deleted successfully!')
    } catch {
      setMessage('Unable to delete user.')
    }
  }

  const cancelEdit = () => {
    setName('')
    setEmail('')
    setRole('User')
    setEditingId(null)
    setMessage('')
  }

  return (
    <div className="min-h-screen bg-slate-50 md:flex">

      <aside className="w-full border-r border-slate-200 bg-white p-6 md:min-h-screen md:w-64">
        <h1 className="text-xl font-bold text-slate-800">
          User<span className="text-blue-600">Flow</span>
        </h1>
        <p className="mt-2 text-xs text-slate-400">
          MANAGEMENT SYSTEM
        </p>
        <div className="mt-10 rounded-lg bg-blue-50 px-4 py-3 font-medium text-blue-700">
          Dashboard
        </div>
      </aside>

      <main className="flex-1 p-6 md:p-10">

        <header>
          <h2 className="text-2xl font-bold text-slate-800">
            Dashboard
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Manage and monitor your users.
          </p>
        </header>

        <section className="mt-8 grid gap-5 sm:grid-cols-2">
          <div className="rounded-xl border bg-white p-6">
            <p className="text-sm text-slate-500">Total Users</p>
            <h3 className="mt-3 text-3xl font-bold">{users.length}</h3>
          </div>

          <div className="rounded-xl border bg-white p-6">
            <p className="text-sm text-slate-500">Active Users</p>
            <h3 className="mt-3 text-3xl font-bold">{users.length}</h3>
          </div>
        </section>

        <section className="mt-8 rounded-xl border bg-white p-6">
          <h3 className="text-lg font-semibold text-slate-800">
            {editingId ? 'Edit User' : 'Add New User'}
          </h3>

          <form onSubmit={handleSubmit} className="mt-5 grid gap-4 sm:grid-cols-2">

            <input
              type="text"
              placeholder="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
              required
            />

            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
              required
            />

            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 sm:col-span-2"
            >
              <option value="User">User</option>
              <option value="Admin">Admin</option>
              <option value="Developer">Developer</option>
            </select>

            <div className="flex gap-3 sm:col-span-2">
              <button
                type="submit"
                disabled={loading}
                className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {editingId ? 'Update User' : '+ Add User'}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="rounded-lg border border-slate-300 px-5 py-3 font-medium text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          {message && (
            <p className="mt-4 text-sm text-blue-600">{message}</p>
          )}
        </section>

        <section className="mt-8 rounded-xl border bg-white p-6">
          <h3 className="mb-5 text-lg font-semibold text-slate-800">
            All Users
          </h3>

          {error && (
            <p className="mb-4 text-sm text-red-600">{error}</p>
          )}

          {loading && (
            <p className="mb-4 text-sm text-slate-500">Loading users...</p>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b text-slate-500">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {users.map((user) => (
                  <tr key={user._id}>
                    <td className="px-4 py-4 font-medium">{user.name}</td>
                    <td className="px-4 py-4 text-slate-500">{user.email}</td>
                    <td className="px-4 py-4">{user.role}</td>
                    <td className="px-4 py-4">
                      <div className="flex gap-3">
                        <button
                          onClick={() => handleEdit(user)}
                          className="font-medium text-blue-600 hover:text-blue-800"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(user._id)}
                          className="font-medium text-red-600 hover:text-red-800"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {!loading && users.length === 0 && (
                  <tr>
                    <td colSpan="4" className="px-4 py-8 text-center text-slate-400">
                      No users added yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

      </main>
    </div>
  )
}

export default App
