export const instant = false;

import { medicines } from "../../data/medicines";
import { medicineTranslations } from "../../medicinesTranslations";
import MedicineDetailsClient from "./MedicineDetailsClient";

type PageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return medicines.map((medicine) => ({
    id: medicine.id,
  }));
}

export default async function MedicineDetails({ params }: PageProps) {
  const { id } = await params;

  const medicine = medicines.find((item) => item.id === id);

  if (!medicine) {
    return (
      <main className="min-h-screen bg-slate-50 p-10">
        <h1 className="text-2xl font-bold text-teal-700">
          Medicine not found
        </h1>
        <a
          href="/medicines"
          className="mt-4 inline-block text-teal-700 underline"
        >
          View all medicines
        </a>
      </main>
    );
  }

  const hindi =
    medicineTranslations[id as keyof typeof medicineTranslations];

  return (
    <MedicineDetailsClient medicine={medicine} hindi={hindi} />
  );
}