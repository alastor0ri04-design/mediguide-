"use client";

import { useState } from "react";
import { medicines } from "../data/medicines";

export default function MedicinesPage() {
  const [search, setSearch] = useState("");

  const filteredMedicines = medicines.filter((medicine) => {
    const term = search.trim().toLowerCase();

    return (
      medicine.name.toLowerCase().includes(term) ||
      medicine.genericName.toLowerCase().includes(term) ||
      (medicine.aliases || []).some((alias) =>
        alias.toLowerCase().includes(term)
      )
    );
  });

  return (
    <main className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-5xl">

        <a
          href="/"
          className="mb-8 inline-block rounded-lg bg-teal-700 px-5 py-2 text-white hover:bg-teal-800"
        >
          ← Back to Home
        </a>

        <h1 className="text-3xl font-bold text-teal-700">
          All Medicines
        </h1>

        <p className="mt-3 text-slate-600">
          Explore our educational medicine information database.
        </p>

        <input
          type="text"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search medicines or brand names..."
          className="mt-8 w-full rounded-xl border border-slate-200 bg-white px-5 py-4 outline-none focus:border-teal-600"
        />

        <p className="mt-3 text-sm text-slate-500">
          Showing {filteredMedicines.length} of {medicines.length} medicines
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredMedicines.map((medicine) => (
            <a
              key={medicine.id}
              href={`/medicines/${medicine.id}`}
              className="rounded-xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <h2 className="text-xl font-bold text-teal-700">
                {medicine.name}
              </h2>

              <p className="mt-2 text-sm text-slate-600">
                {medicine.category}
              </p>

              <p className="mt-4 text-sm font-medium text-teal-700">
                View information →
              </p>
            </a>
          ))}
        </div>

        {filteredMedicines.length === 0 && (
          <p className="mt-8 text-center text-slate-500">
            No matching medicines found.
          </p>
        )}

        <p className="mt-10 text-center text-sm text-slate-500">
          Educational information only. Always consult a qualified healthcare professional.
        </p>

      </div>
    </main>
  );
}