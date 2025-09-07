import { Link } from "react-router-dom";
import { useState } from "react";

export default function NewPatient() {
  const [isPatientTypeModalOpen, setIsPatientTypeModalOpen] = useState(false);

  const openPatientTypeModal = () => {
    setIsPatientTypeModalOpen(true);
  };

  const closePatientTypeModal = () => {
    setIsPatientTypeModalOpen(false);
  };

  const handleAdultPatient = () => {
    window.open('https://cloud.zentake.com/f/5f20b48d-a685-4aa8-a128-83de6d790ff7-', '_blank');
    closePatientTypeModal();
  };

  const handleMinorPatient = () => {
    window.open('https://cloud.zentake.com/f/7eb33a7c-1733-48c1-a324-026caaf1efda-', '_blank');
    closePatientTypeModal();
  };

  return (
    <div>
      <section>
        <h2 className="text-3xl font-semibold text-slate-900">New Patient Registration</h2>
        <p className="mt-3 text-slate-600">
          Complete our intake form before your first appointment so we can make the most of your visit.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button 
            onClick={openPatientTypeModal}
            className="inline-flex rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            New Patient Form
          </button>
          <Link to="/contact" className="inline-flex rounded-xl border border-slate-200 px-5 py-3 text-sm hover:bg-slate-50">Call to Schedule</Link>
        </div>

        <p className="mt-4 text-xs text-slate-500">
          By submitting, you agree to our privacy practices. This site does not provide medical advice; for emergencies call 911.
        </p>
      </section>

      {/* Patient Type Selection Modal */}
      {isPatientTypeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full">
            <div className="p-6 border-b border-slate-200">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold text-slate-900">New Patient Forms</h2>
                <button
                  onClick={closePatientTypeModal}
                  className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
                  aria-label="Close modal"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <p className="mt-2 text-sm text-slate-600">
                Please select the appropriate form based on the patient's age.
              </p>
            </div>

            <div className="p-6 space-y-4">
              <button
                onClick={handleAdultPatient}
                className="w-full rounded-xl bg-indigo-600 px-6 py-4 text-lg font-semibold text-white shadow hover:bg-indigo-500 transition-colors"
              >
                Adult New Patient Form
              </button>
              
              <button
                onClick={handleMinorPatient}
                className="w-full rounded-xl border border-indigo-200 bg-indigo-50 px-6 py-4 text-lg font-semibold text-indigo-700 hover:bg-indigo-100 transition-colors"
              >
                Minor New Patient Form
              </button>
            </div>

            <div className="px-6 pb-6">
              <p className="text-xs text-slate-500 text-center">
                Forms will open in a new window. Please click on the appropriate form.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
