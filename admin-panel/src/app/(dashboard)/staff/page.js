"use client";

import { useEffect, useState } from "react";
import {
  createStaff,
  getStaff,
  setStaffStatus,
} from "../../../services/staff.service";

const inputClass = "rounded border border-slate-300 px-3 py-2 text-sm";

export default function StaffPage() {
  const [staff, setStaff] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getStaff()
      .then((res) => setStaff(res.data))
      .catch((err) => setError(err.message));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const formElement = e.currentTarget;
    const form = Object.fromEntries(new FormData(formElement));

    try {
      const res = await createStaff(form);
      setStaff((list) => [res.data, ...list]);
      formElement.reset();
    } catch (err) {
      setError(err.message);
    }
  }

  async function toggleStatus(member) {
    setError("");

    try {
      const res = await setStaffStatus(member._id, !member.isActive);
      setStaff((list) =>
        list.map((s) => (s._id === member._id ? res.data : s)),
      );
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="max-w-3xl p-8">
      <h1 className="mb-6 text-2xl font-medium">Staff</h1>

      <form onSubmit={handleSubmit} className="mb-4 flex flex-wrap gap-2">
        <input
          className={inputClass}
          name="name"
          placeholder="Name"
          minLength={2}
          required
        />
        <input
          className={inputClass}
          type="email"
          name="email"
          placeholder="Email"
          required
        />
        <input
          className={inputClass}
          type="password"
          name="password"
          placeholder="Password (min 8)"
          minLength={8}
          required
        />
        <button
          type="submit"
          className="rounded bg-indigo-950 px-4 py-2 text-sm text-white"
        >
          Add staff
        </button>
      </form>

      {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

      <ul className="divide-y">
        {staff.map((member) => (
          <li
            key={member._id}
            className="flex items-center justify-between py-3"
          >
            <div>
              <p>{member.name}</p>
              <p className="text-sm text-slate-500">{member.email}</p>
            </div>
            <button
              onClick={() => toggleStatus(member)}
              className="text-sm underline"
            >
              {member.isActive ? "Deactivate" : "Activate"}
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
