"use client";

import { useState } from "react";
import Link from "next/link";
import { medicines } from "../data/medicines";

export default function ComparePage() {
  const [medicineOne, setMedicineOne] = useState(
    medicines[0]?.id || ""
  );

  const [medicineTwo, setMedicineTwo] = useState(
    medicines[1]?.id || ""
  );

  const firstMedicine = medicines.find(
    (medicine) => medicine.id === medicineOne
  );

  const secondMedicine = medicines.find(
    (medicine) => medicine.id === medicineTwo
  );

  const comparisonRows = [
    { label: "Generic Name", key: "genericName" },
    { label: "Category", key: "category" },
    { label: "Uses", key: "uses" },
    { label: "Possible Side Effects", key: "sideEffects" },
    { label: "Precautions", key: "precautions" },
  ] as const;

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/"
          className="mb-7 inline-block font-medium text-teal-700 hover:underline"
        >
          ← Back to Home
        </Link>

        <div className="mb-9 text-center">
          <p className="mb-2 font-semibold text-teal-700">
            MEDIGUIDE TOOL
          </p>

          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Medicine Comparison
          </h1>

          <p className="mt-3 text-slate-600">
            Select two medicines to compare their information.
          </p>
        </div>

        <div className="grid gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:grid-cols-2">
          <div>
            <label className="mb-2 block font-semibold text-slate-800">
              Select First Medicine
            </label>

            <select
              value={medicineOne}
              onChange={(event) =>
                setMedicineOne(event.target.value)
              }
              className="w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-800 outline-none focus:border-teal-600"
            >
              {medicines.map((medicine) => (
                <option key={medicine.id} value={medicine.id}>
                  {medicine.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block font-semibold text-slate-800">
              Select Second Medicine
            </label>

            <select
              value={medicineTwo}
              onChange={(event) =>
                setMedicineTwo(event.target.value)
              }
              className="w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-800 outline-none focus:border-teal-600"
            >
              {medicines.map((medicine) => (
                <option key={medicine.id} value={medicine.id}>
                  {medicine.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {firstMedicine && secondMedicine ? (
          medicineOne === medicineTwo ? (
            <div className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-5 text-center text-amber-800">
              Please select two different medicines to compare.
            </div>
          ) : (
            <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
              <table className="w-full min-w-[650px] border-collapse text-left">
                <thead>
                  <tr className="bg-teal-50">
                    <th className="w-1/4 p-4 font-semibold text-slate-700">
                      Comparison
                    </th>
                    <th className="w-[37.5%] p-4 font-bold text-teal-800">
                      {firstMedicine.name}
                    </th>
                    <th className="w-[37.5%] p-4 font-bold text-teal-800">
                      {secondMedicine.name}
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {comparisonRows.map((row) => (
                    <tr
                      key={row.key}
                      className="border-t border-slate-200"
                    >
                      <td className="p-4 align-top font-semibold text-slate-700">
                        {row.label}
                      </td>

                      <td className="p-4 align-top text-sm leading-7 text-slate-600">
                        {firstMedicine[row.key] || "Information unavailable"}
                      </td>

                      <td className="p-4 align-top text-sm leading-7 text-slate-600">
                        {secondMedicine[row.key] || "Information unavailable"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        ) : (
          <p className="mt-8 text-center text-red-600">
            Medicine information could not be found.
          </p>
        )}

        <div className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-5">
          <h2 className="mb-2 font-bold text-amber-900">
            Important Medical Disclaimer
          </h2>

          <p className="text-sm leading-6 text-amber-800">
            This comparison is for educational purposes only.
            Comparing medicines does not mean they are interchangeable.
            Never start, stop, or substitute medicines without consulting
            a qualified healthcare professional.
          </p>
        </div>
      </div>
    </main>
  );
}