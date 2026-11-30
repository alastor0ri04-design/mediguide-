"use client";

import { useState } from "react";

type Medicine = {
  id: string;
  name: string;
  genericName: string;
  category: string;
  uses: string[];
  sideEffects: string[];
  precautions: string[];
  source: string;
  sourceUrl: string;
  verified: boolean;
};

type Translation = {
  category: string;
  uses: string[];
  sideEffects: string[];
  precautions: string[];
};

type Props = {
  medicine: Medicine;
  hindi: Translation | undefined;
};

export default function MedicineDetailsClient({
  medicine,
  hindi,
}: Props) {
  const [language, setLanguage] = useState<"en" | "hi">("en");

  const isHindi = language === "hi" && !!hindi;

  const sections = [
    {
      title: isHindi ? "उपयोग" : "Uses",
      items: isHindi ? hindi.uses : medicine.uses,
    },
    {
      title: isHindi ? "संभावित दुष्प्रभाव" : "Possible side effects",
      items: isHindi ? hindi.sideEffects : medicine.sideEffects,
    },
    {
      title: isHindi ? "सावधानियां" : "Precautions",
      items: isHindi ? hindi.precautions : medicine.precautions,
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-3xl">
        <a
          href="/medicines"
          className="mb-8 inline-block rounded-lg bg-teal-700 px-5 py-2 text-white hover:bg-teal-800"
        >
          {isHindi ? "← सभी दवाइयां" : "← All Medicines"}
        </a>

        <div className="rounded-2xl bg-white p-6 shadow-md md:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-3xl font-bold text-teal-700">
              {medicine.name}
            </h1>

            <div className="flex gap-2">
              <button
                onClick={() => setLanguage("en")}
                className={`rounded-lg px-4 py-2 text-sm font-semibold ${
                  language === "en"
                    ? "bg-teal-700 text-white"
                    : "bg-slate-100 text-slate-700"
                }`}
              >
                English
              </button>

              <button
                onClick={() => setLanguage("hi")}
                disabled={!hindi}
                className={`rounded-lg px-4 py-2 text-sm font-semibold ${
                  language === "hi"
                    ? "bg-teal-700 text-white"
                    : "bg-slate-100 text-slate-700"
                } disabled:cursor-not-allowed disabled:opacity-50`}
              >
                हिंदी
              </button>
            </div>
          </div>

          <p className="mt-3 text-slate-600">
            {isHindi ? "सामान्य नाम" : "Generic name"}: {medicine.genericName}
          </p>

          <p className="mt-2 text-slate-600">
            {isHindi ? "श्रेणी" : "Category"}:{" "}
            {isHindi ? hindi.category : medicine.category}
          </p>

          <div className="mt-6 rounded-xl bg-amber-50 p-4 text-amber-800">
            <strong>
              {medicine.verified
                ? isHindi
                  ? "स्रोत-समीक्षित शैक्षिक जानकारी"
                  : "Source-reviewed educational information"
                : isHindi
                  ? "जानकारी का सत्यापन बाकी है"
                  : "Information awaiting verification"}
            </strong>

            <p className="mt-1 text-sm">
              {isHindi
                ? "यह जानकारी केवल शैक्षिक उद्देश्य के लिए है। यह डॉक्टर की सलाह का विकल्प नहीं है।"
                : "Educational information only. Not a substitute for professional medical advice."}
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
                  {isHindi
                    ? "जानकारी अभी उपलब्ध नहीं है।"
                    : "Information not available yet."}
                </p>
              )}
            </section>
          ))}

          <div className="mt-8 border-t pt-4 text-sm text-slate-500">
            <p>
              {isHindi ? "स्रोत" : "Source"}: {medicine.source}
            </p>

            <a
              href={medicine.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-teal-700 underline"
            >
              {isHindi ? "चिकित्सा संदर्भ देखें" : "View medical reference"}
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}