import { useEffect, useState } from "react";
import type { User, UserFormInput } from "../types/user";

interface Props {
  initialData: User | null;
  onSubmit: (data: UserFormInput) => void;
  onCancel: () => void;
}

export default function UserForm({ initialData, onSubmit, onCancel }: Props) {
  const [form, setForm] = useState<UserFormInput>({
    Name: "",
    email: "",
    phone: 0,
    is_active: true,
  });

  useEffect(() => {
    if (initialData) {
      setForm({
        Name: initialData.Name,
        email: initialData.email,
        phone: initialData.phone,
        is_active: initialData.is_active,
      });
    }
  }, [initialData]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
    setForm({
      Name: "",
      email: "",
      phone: 0,
      is_active: true,
    });
  };

  return (
    <form
      onSubmit={submit}
      className="bg-white p-4 rounded-lg shadow mb-6 grid gap-4 md:grid-cols-5"
    >
      <input
        className="border p-2 rounded"
        placeholder="Name"
        value={form.Name}
        onChange={(e) => setForm({ ...form, Name: e.target.value })}
        required
      />

      <input
        className="border p-2 rounded"
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        required
      />

      <input
        className="border p-2 rounded"
        placeholder="Phone"
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: Number(e.target.value) })}
      />

      <select
        className="border p-2 rounded"
        value={String(form.is_active)}
        onChange={(e) =>
          setForm({
            ...form,
            is_active: e.target.value === "true",
          })
        }
      >
        <option value="true">Active</option>
        <option value="false">Inactive</option>
      </select>

      <div className="flex gap-2">
        <button type="submit" className="bg-black text-white px-4 py-2 rounded">
          {initialData ? "Update" : "Create"}
        </button>

        {initialData && (
          <button
            type="button"
            onClick={onCancel}
            className="border px-4 py-2 rounded"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
