import { useEffect, useState } from "react";
import { ErrorBoundary } from "react-error-boundary";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUsers() {
      try {
        // ✅ Working URL
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        setUsers(data);
      } catch (error) {
        // Throw error to be caught by ErrorBoundary
        throw error;
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  if (loading) {
    return <p className="text-gray-600">Loading users...</p>;
  }

  return (
    <ul className="space-y-2">
      {users.map((user) => (
        <li key={user.id} className="p-3 border rounded-lg shadow-sm">
          <h3 className="font-bold">{user.name}</h3>
          <p className="text-sm text-gray-600">{user.email}</p>
        </li>
      ))}
    </ul>
  );
}

function FallbackUI({ error, resetErrorBoundary }) {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h2 className="text-2xl font-bold text-red-600 mb-4">
        Failed to load data.
      </h2>
      <p className="mb-4 text-gray-700">{error.message}</p>
      <button
        onClick={resetErrorBoundary}
        className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow"
      >
        Retry
      </button>
    </div>
  );
}

export default function App() {
  return (
    <div className="flex items-center justify-center min-h-screen py-3">
      <ErrorBoundary
        FallbackComponent={FallbackUI}
        onReset={() => {
          window.location.reload();
        }}
      >
        <UserList />
      </ErrorBoundary>
    </div>
  );
}
