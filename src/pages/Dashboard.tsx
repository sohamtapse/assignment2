import { useState } from "react";
import { useQuery, useMutation } from "@apollo/client/react";

import { GET_USERS } from "../graphql/queries";
import { CREATE_USER, UPDATE_USER, DELETE_USER } from "../graphql/mutations";

import UserForm from "../components/UserForm";
import UserTable from "../components/UserTable";

import type { User, GetUsersResponse, UserFormInput } from "../types/user";

export default function Dashboard() {
  const { data, loading, error, refetch } =
    useQuery<GetUsersResponse>(GET_USERS);

  const [createUser] = useMutation(CREATE_USER);
  const [updateUser] = useMutation(UPDATE_USER);
  const [deleteUser] = useMutation(DELETE_USER);

  const [editingUser, setEditingUser] = useState<User | null>(null);

  const handleSubmit = async (form: UserFormInput) => {
    if (editingUser) {
      await updateUser({
        variables: {
          documentId: editingUser.documentId,
          data: form,
        },
      });
      setEditingUser(null);
    } else {
      await createUser({
        variables: {
          data: form,
        },
      });
    }
    refetch();
  };

  const handleDelete = async (documentId: string) => {
    await deleteUser({
      variables: { documentId },
    });
    refetch();
  };

  if (loading) return <div className="p-6 text-gray-600">Loading users...</div>;

  if (error)
    return <div className="p-6 text-red-600">Failed to load users</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">User Dashboard</h1>

        <UserForm
          initialData={editingUser}
          onSubmit={handleSubmit}
          onCancel={() => setEditingUser(null)}
        />

        <UserTable
          users={data?.userDbs ?? []}
          onEdit={setEditingUser}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}
