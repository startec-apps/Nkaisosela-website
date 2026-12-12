import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Send, ExternalLink, CheckCircle2 } from 'lucide-react';
import ContactInfoItem from './contact/ContactInfoItem';

const ContactView: React.FC = () => {
  const [searchParams] = useSearchParams();
  const serviceParam = searchParams.get('service') || '';

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    company: '',
    subject: serviceParam ? 'Request a Quotation' : 'General Inquiry',
    message: serviceParam ? `Hello, I would like to request information or a quotation regarding: ${serviceParam}.` : '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (serviceParam) {
      setFormData((prev) => ({
        ...prev,
        subject: 'Request a Quotation',
        message: `Hello, I would like to request information or a quotation regarding: ${serviceParam}.`,
      }));
    }
  }, [serviceParam]);

  const latitude = -13.967971;
  const longitude = 28.677111;
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
  const embedUrl = `https://maps.google.com/maps?q=${latitude},${longitude}&z=16&output=embed`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }
    setSubmitted(true);
  };

  const mailtoFallbackHref = `mailto:info@nkaisoselasuppliers.com?subject=${encodeURIComponent(
    `[${formData.subject}] Website Inquiry from ${formData.name}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}${formData.phone ? `\nPhone: ${formData.phone}` : ''}${
      formData.company ? `\nCompany: ${formData.company}` : ''
    }\n\n${formData.message}`
  )}`;

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      phone: '',
      email: '',
      company: '',
      subject: 'General Inquiry',
      message: '',
    });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 page-enter">
      {/* Classic Editorial Header */}
      <header className="border-b border-slate-200 pb-8 pt-2">
        <div className="max-w-2xl space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
            Contact Us
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Get in Touch With Nkaisosela
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Reach our Kapiri Mposhi office for quotations, general supply inquiries, or support. We respond within one business day.
          </p>
        </div>
      </header>

      {/* Main Two-Column Contact Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Direct Contact Details */}
        <aside className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-slate-900">Office &amp; Direct Contacts</h2>
            <p className="text-sm text-slate-600">
              Speak directly with our team or visit our head office.
            </p>
          </div>

          <div className="divide-y divide-slate-200">
            <ContactInfoItem
              icon={<MapPin size={19} />}
              title="Head Office"
              line1="Chanika Lodge, Shop #3"
              line2="Kapiri Mposhi, Central Province, Zambia"
            />
            <ContactInfoItem
              icon={<Phone size={19} />}
              title="Telephone"
              line1="+260 970 426 228"
              href1="tel:+260970426228"
              line2="Available during business hours"
            />
            <ContactInfoItem
              icon={<Mail size={19} />}
              title="Email"
              line1="info@nkaisoselasuppliers.com"
              href1="mailto:info@nkaisoselasuppliers.com"
              line2="Inquiries, quotations & support"
            />
            <ContactInfoItem
              icon={<Clock size={19} />}
              title="Business Hours"
              line1="Mon – Fri: 08:00 – 17:00"
              line2="Saturday: 08:30 – 13:00"
            />
          </div>

          <div className="pt-4 border-t border-slate-200 text-xs text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>PACRA No. 120220042415</span>
            <span aria-hidden="true">·</span>
            <span>ZRA TPIN 2000795009</span>
          </div>
        </aside>

        {/* Right Column: Classic Contact Form */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          {submitted ? (
            <div className="py-10 text-center max-w-md mx-auto space-y-5">
              <div className="h-12 w-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 size={26} />
              </div>
              <div className="space-y-2">
                <h2 className="text-xl font-bold text-slate-900">Inquiry Ready to Send</h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Thank you, <span className="font-semibold text-slate-900">{formData.name}</span>. Click below to send your message directly through your email app, or reach us by phone at +260 970 426 228.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <a
                  href={mailtoFallbackHref}
                  className="w-full sm:w-auto px-6 py-3 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition-colors inline-flex items-center justify-center gap-2"
                >
                  <Mail size={16} /> Open Email Client
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full sm:w-auto px-6 py-3 bg-white border border-slate-300 text-slate-700 text-sm font-semibold rounded-lg hover:bg-slate-50 transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1 pb-2 border-b border-slate-100">
                <h2 className="text-lg font-bold text-slate-900">Send Us a Message</h2>
                <p className="text-sm text-slate-500">
                  Fields marked with * are required.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="block text-sm font-medium text-slate-700">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15 transition-all"
                    placeholder="Your full name"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="block text-sm font-medium text-slate-700">
                    Email Address <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15 transition-all"
                    placeholder="name@company.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-phone" className="block text-sm font-medium text-slate-700">
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15 transition-all"
                    placeholder="+260 ..."
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="contact-company" className="block text-sm font-medium text-slate-700">
                    Company / Organization
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15 transition-all"
                    placeholder="Optional"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-subject" className="block text-sm font-medium text-slate-700">
                  Subject
                </label>
                <select
                  id="contact-subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15 transition-all"
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Request a Quotation">Request a Quotation</option>
                  <option value="Service Request">Service Request</option>
                  <option value="Partnership">Partnership</option>
                  <option value="Support">Support</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="block text-sm font-medium text-slate-700">
                  Message <span className="text-rose-500">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15 transition-all resize-y"
                  placeholder="How can we help you?"
                />
              </div>

              <div className="pt-1">
                <button
                  type="submit"
                  className="w-full sm:w-auto px-7 py-3 bg-indigo-600 text-white font-semibold text-sm rounded-lg hover:bg-indigo-700 active:scale-[0.99] transition-all inline-flex items-center justify-center gap-2"
                >
                  <Send size={16} />
                  Send Message
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* Classic Map Section */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Our Location</h2>
            <p className="text-sm text-slate-600">Chanika Lodge, Shop #3, Kapiri Mposhi, Central Province, Zambia</p>
          </div>
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors shrink-0"
          >
            Open in Google Maps <ExternalLink size={15} />
          </a>
        </div>

        <div className="h-[360px] w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
          <iframe
            src={embedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Nkaisosela Office Map"
          />
        </div>
      </section>
    </div>
  );
};

export default ContactView;
