import { SITE } from "../data/site";

export default function Contact() {
  return (
    <section>
      <h2 className="text-3xl font-semibold text-slate-900">Contact & Locations</h2>
      
      {/* Contact Information */}
      <div className="mt-8 rounded-2xl border border-blue-200 bg-blue-50 p-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-slate-900 font-medium">Phone</p>
            <p className="mt-1 text-slate-700">{SITE.phone}</p>
          </div>
          <div>
            <p className="text-slate-900 font-medium">Fax</p>
            <p className="mt-1 text-slate-700">{SITE.fax}</p>
          </div>
          <div>
            <p className="text-slate-900 font-medium">Temecula Office</p>
            <p className="mt-1 text-slate-700">{SITE.temecula}</p>
          </div>
          <div>
            <p className="text-slate-900 font-medium">Corona Office</p>
            <p className="mt-1 text-slate-700">{SITE.corona}</p>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-slate-200 text-xs text-slate-500">
          Hours by appointment. Weekdays and select Saturdays available.
        </div>
      </div>

      {/* Google Maps */}
      <div className="mt-8">
        <h3 className="text-2xl font-semibold text-slate-900 mb-6">Directions</h3>
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Temecula Map */}
          <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
            <div className="p-6 border-b border-slate-200">
              <h4 className="text-lg font-semibold text-slate-900">Temecula Location</h4>
              <p className="text-sm text-slate-600 mt-1">{SITE.temecula}</p>
            </div>
            <div className="h-70 w-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3347.1234567890!2d-117.1483!3d33.4936!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80db7c8c8c8c8c8c%3A0x1234567890abcdef!2s27349%20Jefferson%20Ave%2C%20Temecula%2C%20CA%2092590!5e0!3m2!1sen!2sus!4v1234567890!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Temecula Office Location"
                className="w-full h-full"
              ></iframe>
            </div>
          </div>

          {/* Corona Map */}
          <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
            <div className="p-6 border-b border-slate-200 h-30">
              <h4 className="text-lg font-semibold text-slate-900">Corona Location</h4>
              <p className="text-sm text-slate-600 mt-1">{SITE.corona}</p>
            </div>
            <div className="h-70 w-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3308.1234567890!2d-117.5684!3d33.8753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80db7c8c8c8c8c8c%3A0x1234567890abcdef!2s613%20S%20Howard%20St%2C%20Corona%2C%20CA%2092879!5e0!3m2!1sen!2sus!4v1234567890!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Corona Office Location"
                className="w-full h-full"
              ></iframe>
            </div>
          </div>
        </div>
      </div>

      
    </section>
  );
}
