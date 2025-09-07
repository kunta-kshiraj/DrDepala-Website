import { useState, Fragment } from "react";
import { Link, NavLink } from "react-router-dom";

const linkBase =
  "text-sm text-slate-600 hover:text-slate-900 transition-colors";
const active =
  "text-slate-900 border-b-2 border-indigo-500 pb-1 -mb-[2px]";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPatientTypeModalOpen, setIsPatientTypeModalOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const openNewPatientForm = () => {
    setIsPatientTypeModalOpen(true);
    closeMobileMenu();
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
    <Fragment>
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700 font-semibold">DD</span>
          <span className="text-base md:text-lg font-semibold tracking-tight">V. Depala MD - Psychiatry (Board Certified Psychiatrist)</span>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
            <NavLink to="/home" className={({isActive}) => `${linkBase} ${isActive ? active : ""}`}>Home</NavLink>
          <NavLink to="/services" className={({isActive}) => `${linkBase} ${isActive ? active : ""}`}>Services</NavLink>
          <NavLink to="/insurance" className={({isActive}) => `${linkBase} ${isActive ? active : ""}`}>Insurance</NavLink>
          <NavLink to="/new-patient" className={({isActive}) => `${linkBase} ${isActive ? active : ""}`}>New Patients</NavLink>
          <NavLink to="/contact" className={({isActive}) => `${linkBase} ${isActive ? active : ""}`}>Contact</NavLink>
        </nav>
        
        {/* Desktop New Patient Form Button */}
        <div className="hidden sm:flex items-center">
          <button
            onClick={openNewPatientForm}
            className="rounded-xl bg-indigo-600 px-6 py-2 text-sm font-semibold text-white shadow hover:bg-indigo-500 transition-colors"
          >
            New Patient Form
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMobileMenu}
          className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
          aria-label="Toggle mobile menu"
        >
          <div className="w-6 h-6 flex flex-col justify-center items-center">
            <span className={`block w-5 h-0.5 bg-slate-600 transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
            <span className={`block w-5 h-0.5 bg-slate-600 transition-all duration-300 mt-1 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-5 h-0.5 bg-slate-600 transition-all duration-300 mt-1 ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
          </div>
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      <div className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <nav className="px-6 pb-4 bg-white/95 backdrop-blur border-t border-slate-200">
          <div className="flex flex-col space-y-4 pt-4">
            <NavLink 
              to="/home" 
              onClick={closeMobileMenu}
              className={({isActive}) => `py-2 px-3 rounded-lg text-base font-medium transition-colors ${isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'}`}
            >
              Home
            </NavLink>
            <NavLink 
              to="/services" 
              onClick={closeMobileMenu}
              className={({isActive}) => `py-2 px-3 rounded-lg text-base font-medium transition-colors ${isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'}`}
            >
              Services
            </NavLink>
            <NavLink 
              to="/insurance" 
              onClick={closeMobileMenu}
              className={({isActive}) => `py-2 px-3 rounded-lg text-base font-medium transition-colors ${isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'}`}
            >
              Insurance
            </NavLink>
            <NavLink 
              to="/new-patient" 
              onClick={closeMobileMenu}
              className={({isActive}) => `py-2 px-3 rounded-lg text-base font-medium transition-colors ${isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'}`}
            >
              New Patients
            </NavLink>
            <NavLink 
              to="/contact" 
              onClick={closeMobileMenu}
              className={({isActive}) => `py-2 px-3 rounded-lg text-base font-medium transition-colors ${isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'}`}
            >
              Contact
            </NavLink>
            
            {/* Mobile New Patient Form Button */}
            <div className="pt-4 border-t border-slate-200">
              <button
                onClick={openNewPatientForm}
                className="w-full rounded-xl bg-indigo-600 px-4 py-3 text-center text-sm font-semibold text-white shadow hover:bg-indigo-500 transition-colors"
              >
                New Patient Form
              </button>
            </div>
          </div>
        </nav>
      </div>

    </header>

    {/* Patient Type Selection Modal - Outside header for proper positioning */}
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
              Adult New Patient Packet
            </button>
            
            <button
              onClick={handleMinorPatient}
              className="w-full rounded-xl border border-indigo-200 bg-indigo-50 px-6 py-4 text-lg font-semibold text-indigo-700 hover:bg-indigo-100 transition-colors"
            >
              Minor New Patient Packet
            </button>
          </div>

          <div className="px-6 pb-6">
            <p className="text-xs text-slate-500 text-center">
              Forms will open in a new window. Please complete and submit the appropriate form.
            </p>
          </div>
        </div>
      </div>
    )}
    </Fragment>
  );
}
