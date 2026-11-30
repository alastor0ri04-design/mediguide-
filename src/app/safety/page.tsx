export default function SafetyPage() {
  const sections = [
    {
      icon: "💊",
      title: "Safe Medicine Use",
      description: "Simple habits that help reduce medication mistakes.",
      points: [
        "Use medicines only as prescribed or according to their official label.",
        "Read the medicine name, strength, instructions and expiry date.",
        "Never share prescription medicines with another person.",
        "Do not change or stop a prescribed treatment without consulting your healthcare professional.",
        "Keep medicines in their original labelled packaging whenever possible.",
      ],
    },
    {
      icon: "⚠️",
      title: "Side Effects & Warning Signs",
      description: "Understand what to watch for when using medicines.",
      points: [
        "Some medicines can cause unwanted effects such as nausea, dizziness or a rash.",
        "Read the patient information leaflet and ask a pharmacist about possible side effects.",
        "Seek medical advice if a new or worrying symptom develops after taking medicine.",
        "Do not ignore severe or rapidly worsening symptoms.",
      ],
    },
    {
      icon: "🔄",
      title: "Medicine Interactions",
      description: "Different medicines and supplements can affect one another.",
      points: [
        "Tell your doctor or pharmacist about all medicines you take.",
        "Include vitamins, supplements, herbal products and non-prescription medicines.",
        "Ask before combining a new medicine with your existing treatment.",
        "Food and alcohol can also affect some medicines.",
        "Never assume that two medicines are safe to combine just because they are commonly used.",
      ],
    },
    {
      icon: "🛡️",
      title: "Allergies & Precautions",
      description: "Make sure your healthcare professional knows your medical history.",
      points: [
        "Tell your doctor and pharmacist about any known medicine allergies.",
        "Describe previous allergic reactions and the medicine involved, if known.",
        "Mention pregnancy, breastfeeding and important health conditions before starting a medicine.",
        "Check ingredients and warnings before using a new product.",
        "Never deliberately take a medicine again to test whether you are allergic to it.",
      ],
    },
    {
      icon: "🌡️",
      title: "Medicine Storage & Expiry",
      description: "Poor storage can affect medicine quality.",
      points: [
        "Follow the storage instructions printed on the medicine packaging.",
        "Keep medicines away from excessive heat, moisture and direct sunlight unless the label says otherwise.",
        "Some medicines require refrigeration. Follow their specific instructions.",
        "Keep medicines away from children and pets.",
        "Do not use medicines after their expiry date.",
        "Ask a pharmacist if a medicine has been stored incorrectly or its packaging looks damaged.",
      ],
    },
    {
      icon: "♻️",
      title: "Safe Medicine Disposal",
      description: "Unused and expired medicines should be handled responsibly.",
      points: [
        "Do not keep medicines you no longer need without a reason.",
        "Ask a pharmacist about a medicine take-back or collection facility in your area.",
        "Follow official disposal guidance for the particular medicine.",
        "Do not flush medicines down a toilet or sink unless official guidance specifically instructs you to do so.",
        "Never burn medicines in an open fire.",
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10">
      <div className="mx-auto max-w-6xl">
        <a
          href="/"
          className="text-sm font-semibold text-teal-700 hover:underline"
        >
          ← Back to Home
        </a>

        <section className="mt-7 rounded-3xl bg-gradient-to-br from-teal-800 to-cyan-700 px-6 py-12 text-white shadow-sm sm:px-10">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-white/15 px-4 py-2 text-sm font-medium">
              🛡️ MediGuide Safety Center
            </span>

            <h1 className="mt-5 text-3xl font-bold sm:text-5xl">
              Your Medicine Safety Guide
            </h1>

            <p className="mt-5 text-base leading-7 text-teal-50 sm:text-lg">
              Learn important medicine safety practices, understand
              possible risks and make more informed conversations
              with your doctor or pharmacist.
            </p>

            <a
              href="#safety-topics"
              className="mt-7 inline-block rounded-xl bg-white px-6 py-3 font-semibold text-teal-800 transition hover:bg-teal-50"
            >
              Explore Safety Topics ↓
            </a>
          </div>
        </section>

        <section className="mt-10">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-900">
              Essential Safety Topics
            </h2>

            <p className="mt-2 text-slate-600">
              Important information to help you use medicines more
              responsibly.
            </p>
          </div>

          <div
            id="safety-topics"
            className="grid gap-5 md:grid-cols-2"
          >
            {sections.map((section) => (
              <article
                key={section.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{section.icon}</span>

                  <h3 className="text-xl font-bold text-slate-900">
                    {section.title}
                  </h3>
                </div>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {section.description}
                </p>

                <ul className="mt-5 space-y-3">
                  {section.points.map((point, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-sm leading-6 text-slate-700"
                    >
                      <span className="mt-1 font-bold text-teal-700">
                        ✓
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10 rounded-2xl border border-red-200 bg-red-50 p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🚨</span>
            <h2 className="text-2xl font-bold text-red-900">
              When to Seek Immediate Medical Help
            </h2>
          </div>

          <p className="mt-4 leading-7 text-red-900">
            Some medicine reactions can be medical emergencies.
            Get emergency medical help immediately if someone
            experiences:
          </p>

          <ul className="mt-4 space-y-2 text-sm leading-6 text-red-900">
            <li>• Difficulty breathing or severe wheezing.</li>
            <li>• Sudden swelling of the face, lips, tongue or throat.</li>
            <li>• Fainting, collapse or severe confusion.</li>
            <li>• A rapidly worsening reaction after taking a medicine.</li>
          </ul>

          <p className="mt-4 font-semibold text-red-900">
            Do not wait for symptoms to disappear. Contact local
            emergency medical services immediately.
          </p>
        </section>

        <section className="mt-10 rounded-2xl border border-teal-100 bg-white p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-slate-900">
            Trusted Health Resources
          </h2>

          <p className="mt-2 text-slate-600">
            Explore official resources for more detailed information.
          </p>

          <div className="mt-6 space-y-4">
            <a
              href="https://www.who.int/initiatives/medication-without-harm/"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-xl border border-slate-200 p-4 transition hover:border-teal-500"
            >
              <span className="font-semibold text-teal-800">
                World Health Organization (WHO) →
              </span>
              <p className="mt-1 text-sm text-slate-600">
                Medication safety and preventing medicine-related harm.
              </p>
            </a>

            <a
              href="https://www.cdsco.gov.in/opencms/opencms/en/Home/"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-xl border border-slate-200 p-4 transition hover:border-teal-500"
            >
              <span className="font-semibold text-teal-800">
                CDSCO — Government of India →
              </span>
              <p className="mt-1 text-sm text-slate-600">
                India's Central Drugs Standard Control Organisation.
              </p>
            </a>

            <a
              href="https://cdsco.gov.in/opencms/resources/UploadCDSCOWeb/2018/UploadPublic_NoticesFiles/Guidance%20document%20on%20disposal.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-xl border border-slate-200 p-4 transition hover:border-teal-500"
            >
              <span className="font-semibold text-teal-800">
                CDSCO Medicine Disposal Guidelines →
              </span>
              <p className="mt-1 text-sm text-slate-600">
                Government of India guidance on expired and unused
                medicine disposal.
              </p>
            </a>

            <a
              href="https://www.cdc.gov/medication-safety/about/"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-xl border border-slate-200 p-4 transition hover:border-teal-500"
            >
              <span className="font-semibold text-teal-800">
                CDC Medication Safety →
              </span>
              <p className="mt-1 text-sm text-slate-600">
                Medication safety information and practical advice.
              </p>
            </a>
          </div>
        </section>

        <section className="mt-8 rounded-2xl bg-amber-50 p-6 text-sm leading-6 text-amber-900">
          <h2 className="font-bold">Important Disclaimer</h2>

          <p className="mt-2">
            MediGuide is an educational information platform, not
            a medical service. This information does not replace
            professional medical advice, diagnosis or treatment.
            Always consult a qualified healthcare professional
            about your medicines and personal health needs.
          </p>
        </section>

       <footer className="py-8 text-center text-sm text-slate-500">
  © MediGuide — Your Medicine Information Companion.
</footer>
      </div>
    </main>
  );
}