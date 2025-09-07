export default function Services() {
  const conditions = [
    "Anxiety",
    "Depression", 
    "Panic Disorder",
    "Bipolar Disorder",
    "Schizophrenia",
    "Dementia",
    "ADD/ADHD",
    "Autism/Pervasive Developmental Disorder/Asperger's disorder",
    "Oppositional Defiant Disorder",
    "Parenting Problems",
    "School Refusal",
    "Eating Disorders",
    "Obsessive Compulsive Disorder",
    "Trauma & Post Traumatic Stress Disorder (PTSD)",
    "Alcohol & Drug Dependence",
    "Chemical Dependency with dual diagnosis",
    "Marital & Relationship conflict"
  ];

  return (
    <div className="space-y-12">
      {/* Quality of Service */}
      <section className="bg-blue-50 rounded-2xl p-8">
        <h2 className="text-3xl font-semibold text-slate-900">Quality of Service</h2>
        <div className="mt-6 space-y-4 text-slate-600">
          <p>
            Dr. Depala is qualified to integrate knowledge about human behavior and development from biological, 
            psychological, familial, social, and cultural perspectives with scientific, humanistic, and collaborative 
            approaches to diagnosis, treatment and the promotion of mental health.
          </p>
          <p>
            Dr. Depala performs an extensive evaluation upon first meeting with a patient. He spends considerable 
            amount of time answering questions about the diagnosis, explaining how he arrived at his conclusions, 
            what the patient's prognosis is, and what treatment options exist. He discusses the different options 
            available with patients including the pros and cons of each option. Follow up appointments, though not 
            as long as the initial evaluation, are conducted carefully and thoroughly as well.
          </p>
        </div>
      </section>

      {/* Services Rendered */}
      <section>
        <h2 className="text-3xl font-semibold text-slate-900">Services Rendered</h2>
        <div className="mt-6 space-y-4 text-slate-600">
          <p>
            Dr. Depala provides psychiatric services including assessment, consultation, education and treatment 
            for children, adolescents, adults and geriatric age groups. Dr. Depala provides extensive evaluations 
            for a wide range of emotional problems and psychiatric conditions. He takes a thorough history, may 
            order lab tests and reviews previous testing and evaluations before arriving at a diagnosis.
          </p>
          <p>
            Dr. Depala provides treatment for a variety of psychiatric conditions and his expertise includes:
          </p>
        </div>

        {/* Conditions Grid */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
          {conditions.map((condition, index) => (
            <div
              key={index}
              className="rounded-lg border border-slate-200 bg-white p-2 text-center"
            >
              <div className="text-xs font-medium text-slate-900 leading-tight">{condition}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Medication */}
      <section>
        <h2 className="text-3xl font-semibold text-slate-900">Medication</h2>
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
          <p className="text-slate-600">
            Dr. Depala is a medical doctor and can prescribe his patients medications when needed. Medications 
            are not always appropriate for a patient. Dr. Depala is very conservative about using medications 
            and takes care to treat with medication only where it will be both beneficial and safe.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-semibold text-slate-900">Tele Health</h2>
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
          <p className="text-slate-600">
            Dr. Depala educates each patient with explanation of the diagnosis and the various treatment options 
            available. He explains through evaluation and therapy what patients need to know to understand about 
            their illness and discusses various options to reach their goals. He takes into account the various 
            biological, psychological and social factors that impact the patient's life.
          </p>
        </div>
      </section>

      {/* Patient Education */}
      <section>
        <h2 className="text-3xl font-semibold text-slate-900">Patient Education</h2>
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
          <p className="text-slate-600">
            Dr. Depala educates each patient with explanation of the diagnosis and the various treatment options 
            available. He explains through evaluation and therapy what patients need to know to understand about 
            their illness and discusses various options to reach their goals. He takes into account the various 
            biological, psychological and social factors that impact the patient's life.
          </p>
        </div>
      </section>

      {/* Supportive Psychotherapy */}
      <section>
        <h2 className="text-3xl font-semibold text-slate-900">Supportive Psychotherapy</h2>
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
          <p className="text-slate-600">
            Supportive Therapy, Marriage Counseling and Family Therapy. Dr. Depala provides supportive therapy 
            for individuals (both children and adults) couples, and families. He also coordinates patient care 
            with other mental health professionals the patient is seeing if any.
          </p>
        </div>
      </section>
    </div>
  );
}
