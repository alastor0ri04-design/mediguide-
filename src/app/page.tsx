"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { medicines } from "./data/medicines";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const router = useRouter();

  const filteredMedicines = medicines.filter((medicine) => {
    const search = searchTerm.trim().toLowerCase();

    if (!search) return false;

    return (
      medicine.name.toLowerCase().includes(search) ||
      medicine.genericName.toLowerCase().includes(search) ||
      (medicine.aliases || []).some((alias) =>
        alias.toLowerCase().includes(search)
      )
    );
  });

  function openMedicine(id: string) {
    router.push(`/medicines/${id}`);
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">

      {/* Navigation */}
      <nav className="flex flex-wrap items-center justify-between gap-4 border-b bg-white px-6 py-5 md:px-16">
        <Link href="/" className="text-2xl font-bold text-teal-700">
          MediGuide<span className="text-slate-800">.</span>
        </Link>

        <div className="flex flex-wrap items-center gap-4 text-sm font-medium md:gap-7">
          <Link href="/medicines" className="hover:text-teal-700">
            All Medicines
          </Link>

          <Link href="/compare" className="hover:text-teal-700">
            Compare Medicines
          </Link>

          <a href="#identify" className="hover:text-teal-700">
            Identify Medicine
          </a>

          <a href="#about" className="hover:text-teal-700">
            About
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-teal-50 to-white px-6 py-20 text-center md:px-16 md:py-28">

        <p className="mb-5 inline-block rounded-full bg-teal-100 px-4 py-2 text-sm font-medium text-teal-800">
          Your medicine information companion
        </p>

        <h2 className="mx-auto max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
          Understand your medicines.
          <span className="text-teal-700">
            {" "}Make informed choices.
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-slate-600 md:text-lg">
          Explore medicine information, understand ingredients and learn
          about medicine safety in simple language.
        </p>

        {/* Medicine Search */}
        <div className="mx-auto mt-10 max-w-2xl">
          <div className="flex flex-col gap-3 rounded-2xl bg-white p-3 shadow-lg sm:flex-row">

            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && filteredMedicines.length === 1) {
                  openMedicine(filteredMedicines[0].id);
                }
              }}
              placeholder="Search medicine, brand or ingredient..."
              className="min-w-0 flex-1 rounded-xl border border-slate-200 px-4 py-4 outline-none focus:border-teal-600"
            />

            <button
              onClick={() => {
                if (filteredMedicines.length === 1) {
                  openMedicine(filteredMedicines[0].id);
                }
              }}
              disabled={filteredMedicines.length !== 1}
              className="rounded-xl bg-teal-700 px-8 py-4 font-semibold text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Search
            </button>
          </div>

          {/* Search Results */}
          {searchTerm.trim() !== "" && (
            <div className="mt-3 max-h-72 overflow-y-auto rounded-xl border border-slate-100 bg-white p-2 text-left shadow-lg">

              {filteredMedicines.length > 0 ? (
                filteredMedicines.map((medicine) => (
                  <button
                    key={medicine.id}
                    onClick={() => openMedicine(medicine.id)}
                    className="block w-full rounded-lg px-4 py-3 text-left hover:bg-teal-50"
                  >
                    <span className="font-semibold text-teal-700">
                      {medicine.name}
                    </span>

                    <span className="block text-sm text-slate-500">
                      {medicine.category}
                    </span>

                    <span className="mt-1 block text-xs text-slate-400">
                      View medicine information →
                    </span>
                  </button>
                ))
              ) : (
                <p className="p-3 text-slate-500">
                  No matching medicines found.
                </p>
              )}
            </div>
          )}
        </div>

        <p className="mt-4 text-sm text-slate-500">
          Search by medicine name, brand or generic ingredient
        </p>

      </section>

      {/* Features */}
      <section id="medicines" className="px-6 py-20 md:px-16">

        <div className="text-center">
          <p className="font-semibold text-teal-700">
            EXPLORE MEDIGUIDE
          </p>

          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Everything you need to know
          </h2>

          <p className="mt-4 text-slate-600">
            Simple tools to help you understand medicine information.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-3">

          <Link href="/medicines">
            <Feature
              icon="🔎"
              title="All Medicines"
              description="Browse all 50 medicine entries and explore their information."
            />
          </Link>

          <Link href="/compare">
            <Feature
              icon="⚖️"
              title="Compare Medicines"
              description="Compare two medicines side by side, including uses and precautions."
            />
          </Link>

          <a href="/identify" className="block">
  <Feature
    icon="📷"
    title="Identify Medicine"
    description="Upload a medicine package photo to find possible matching products."
  />
</a>

          <Feature
            icon="📋"
            title="Prescription Reader"
            description="Explore prescription text with OCR and review unclear information carefully."
          />

         <a href="/safety" className="block">
  <Feature
    icon="🛡️"
    title="Safety Information"
    description="Learn about side effects, warnings and possible medicine interactions."
  />
</a>

          <Feature
            icon="🌐"
            title="English & Hindi"
            description="Understand medicine information in simple English and Hindi."
          />

        </div>
      </section>

      {/* Identification Banner */}
      <section id="identify" className="px-6 pb-20 md:px-16">

        <div className="mx-auto max-w-6xl rounded-3xl bg-teal-800 p-10 text-white md:p-16">

          <p className="font-semibold text-teal-200">
            PHOTO-BASED IDENTIFICATION
          </p>

          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            Have a medicine package?
          </h2>

          <p className="mt-4 max-w-xl text-teal-50">
            Our planned identification tool will help you explore possible
            medicine matches from a clear package photograph.
          </p>

          <p className="mt-6 text-sm text-teal-200">
            Identification results will require confirmation. Never rely on
            a photo alone to decide which medicine to take.
          </p>

        </div>
      </section>

      {/* Disclaimer */}
      <section id="about" className="border-t bg-white px-6 py-10 text-center">

        <h3 className="font-bold">
          Important Health Notice
        </h3>

        <p className="mx-auto mt-3 max-w-3xl text-sm text-slate-500">
          MediGuide is an educational medicine information project.
          It does not diagnose diseases, prescribe medicines or replace
          advice from a qualified healthcare professional.
        </p>

        <p className="mt-8 text-sm text-slate-400">
          © 2026 MediGuide. Built for learning and awareness.
        </p>

      </section>

    </main>
  );
}

function Feature({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="h-full rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">

      <div className="text-4xl">
        {icon}
      </div>

      <h3 className="mt-5 text-xl font-bold">
        {title}
      </h3>

      <p className="mt-3 leading-7 text-slate-600">
        {description}
      </p>

    </div>
  );
}