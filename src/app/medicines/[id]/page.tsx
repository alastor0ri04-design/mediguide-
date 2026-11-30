export const instant = false;
import { medicines } from "../../data/medicines";

type PageProps = {
  params: Promise<{ id: string }>;
};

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

  const sections = [
    { title: "Uses", items: medicine.uses },
    { title: "Possible side effects", items: medicine.sideEffects },
    { title: "Precautions", items: medicine.precautions },
  ];

  return (
    <main className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-3xl">

        <a
          href="/medicines"
          className="mb-8 inline-block rounded-lg bg-teal-700 px-5 py-2 text-white hover:bg-teal-800"
        >
          ← All Medicines
        </a>

        <div className="rounded-2xl bg-white p-6 shadow-md md:p-8">

          <h1 className="text-3xl font-bold text-teal-700">
            {medicine.name}
          </h1>

          <p className="mt-3 text-slate-600">
            Generic name: {medicine.genericName}
          </p>

          <p className="mt-2 text-slate-600">
            Category: {medicine.category}
          </p>

          <div className="mt-6 rounded-xl bg-amber-50 p-4 text-amber-800">
            <strong>
              {medicine.verified
                ? "Source-reviewed educational information"
                : "Information awaiting verification"}
            </strong>

            <p className="mt-1 text-sm">
              Educational information only. Not a substitute for professional medical advice.
            </p>
          </div>

          {sections.map((section) => (
            <section key={section.title} className="mt-7">

              <h2 className="text-xl font-bold text-slate-800">
                {section.title}
              </h2>

              {section.items?.length ? (
                <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-600">
                  {section.items.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-slate-500">
                  Information not available yet.
                </p>
              )}

            </section>
          ))}

          <div className="mt-8 border-t pt-4 text-sm text-slate-500">
            <p>Source: {medicine.source}</p>

            <a
              href={medicine.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-teal-700 underline"
            >
              View medical reference
            </a>
          </div>

        </div>
      </div>
    </main>
  );
}