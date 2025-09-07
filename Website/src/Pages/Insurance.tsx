export default function Insurance() {
  return (
    <section>
      <h2 className="text-3xl font-semibold text-slate-900">Insurance & Billing</h2>
      
      {/* Participating Insurance Carriers */}
      <div className="mt-8 bg-blue-50 rounded-2xl p-6">
        <h3 className="text-xl font-semibold text-slate-900 mb-4">Participating Insurance Carriers</h3>
        <p className="text-slate-600 mb-6">
          Dr. V. Depala is a Participating Provider for the following Insurance Carriers:
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
            <div className="text-lg font-semibold text-slate-900">Aetna</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
            <div className="text-lg font-semibold text-slate-900">Anthem Blue Cross</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
            <div className="text-lg font-semibold text-slate-900">Blue Shield of California</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
            <div className="text-lg font-semibold text-slate-900">Magellan</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
            <div className="text-lg font-semibold text-slate-900">MHN</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
            <div className="text-lg font-semibold text-slate-900">Health Net</div>
          </div>
        </div>
      </div>

      {/* Billing Information */}
      <div className="mt-12">
        <h3 className="text-xl font-semibold text-slate-900 mb-4">Billing Information</h3>
        <div className="space-y-4 text-slate-600">
          <p>
            Our office will verify insurance benefits for you before your appointment, however it is beneficial 
            for you to be aware of your mental health benefits. Payment of copay or deductible is due at the time of appointment.
          </p>
          <p>
            We will bill your insurance company and make all attempts to get paid by your insurance company. 
            However, any balance not paid by your insurance is your responsibility.
          </p>
          <p>
            Please notify our clinic of any changes to your insurance coverage.
          </p>
        </div>
      </div>

      {/* Emergency Information */}
      <div className="mt-12">
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
          <h3 className="text-lg font-semibold text-red-900 mb-2">Emergencies</h3>
          <p className="text-red-800">
            Please call <span className="font-bold">911</span> or go to the nearest Emergency Room in case of an emergency.
          </p>
        </div>
      </div>
    </section>
  );
}
