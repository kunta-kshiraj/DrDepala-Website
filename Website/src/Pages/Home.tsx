import { Link } from "react-router-dom";
import logo from "/logo.png";

export default function Home() {
  return (
    <div className="space-y-16">
      {/* Welcome Section */}
      <section aria-label="Welcome" className="bg-blue-50 rounded-2xl p-8">
        <div className="flex flex-col lg:flex-row items-center gap-8">
        <div className="flex-shrink-0">
            <div className="w-48 h-60 mx-auto lg:mx-0">
              <img 
                src={logo}
                alt="Dr. Depala's Clinic Emblem" 
                className="w-full h-full object-cover rounded-2xl shadow-lg"
              />
            </div>
          </div>
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Welcome to Dr. Depala's Clinic
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600 sm:text-xl lg:mx-0">
              Thank you for visiting our website. We are here to provide you with compassionate, comprehensive mental health care.
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 sm:text-lg lg:mx-0">
              Personalized evaluations and thoughtful, conservative treatment plans for children, adolescents, adults, and older adults.
            </p>
          </div>
         
        </div>
      </section>

      {/* Hero Section */}
      <section aria-label="Hero">
        <div className="text-center">
          {/* <p className="mx-auto w-fit rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs text-indigo-700">
            Board-Certified Psychiatrist • Temecula & Corona locations
          </p> */}
          <div className="mt-8 flex items-center justify-center gap-3">
            <Link to="/new-patient" className="inline-flex rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow hover:bg-indigo-500">
              Start New Patient Forms
            </Link>
            <Link to="/services" className="inline-flex rounded-xl border border-slate-200 px-5 py-3 text-sm hover:bg-slate-50">
              Explore Services
            </Link>
          </div>
        </div>
      </section>

      {/* About Dr. V. Depala Section */}
      <section className="bg-slate-50 rounded-2xl p-8">
        <h2 className="text-3xl font-semibold text-slate-900">About Dr. V. Depala</h2>
        
        <div className="mt-6 space-y-4 text-slate-600">
          <p>
            Dr. Depala, M.D. is a Board Certified Psychiatrist who treats children, adolescents, adults and geriatric age groups. 
            He is the attending physician for Southwest Health Care, Kindred Hospital, Tri-City Medical Center. He has been a faculty 
            of the American Physician Institute teaching Board Review Courses for Psychiatrists for over ten years throughout the country.
          </p>
          
          <p>
            Dr. Depala has been the overall Chief Resident for the Chicago Medical School program which included Mount Sinai Hospital, 
            Elgin State Hospital, North Chicago V.A. Hospital and Alexian Brothers Hospital.
          </p>
          
          <p>
            Dr. Depala believes just as physical health is important, so is good mental health. Healthy Mind leads to a Healthy Body.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-center">
            <div className="text-lg font-semibold text-slate-900">All Ages</div>
            <div className="text-slate-500">Children to Geriatric</div>
          </div>
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-center">
            <div className="text-lg font-semibold text-slate-900">Board Certified</div>
            <div className="text-slate-500">Psychiatrist</div>
          </div>
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-center">
            <div className="text-lg font-semibold text-slate-900">Faculty</div>
            <div className="text-slate-500">10+ Years Teaching</div>
          </div>
        </div>
      </section>
    </div>
  );
}
