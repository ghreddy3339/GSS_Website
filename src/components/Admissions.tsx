'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { MotionReveal } from './MotionReveal';
import { HeritageDivider } from './Ornament';

export interface AdmissionEnquiryPayload {
  parentName: string;
  childName: string;
  currentClass: string;
  age: string;
  mobileNumber: string;
  email: string;
  message: string;
  submittedAt: string;
  referenceId?: string;
}

interface FormErrors {
  parentName?: string;
  childName?: string;
  currentClass?: string;
  age?: string;
  mobileNumber?: string;
  email?: string;
  server?: string;
}

interface AdmissionsProps {
  prefillMessage?: string;
  onClearPrefill?: () => void;
}

async function submitAdmissionEnquiry(
  payload: AdmissionEnquiryPayload
): Promise<{ referenceId?: string }> {
  const endpoint = process.env.NEXT_PUBLIC_ENQUIRY_API_URL;
  if (endpoint) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = (await response.json()) as {
      ok?: boolean;
      referenceId?: string;
      error?: string;
    };
    if (!response.ok || !data.ok) {
      throw new Error(data.error || 'Unable to submit enquiry. Please try again.');
    }
    return { referenceId: data.referenceId };
  }

  await new Promise((resolve) => setTimeout(resolve, 380));
  return { referenceId: `GSS-${Date.now().toString(36).toUpperCase()}` };
}

export const Admissions: React.FC<AdmissionsProps> = ({ prefillMessage, onClearPrefill }) => {
  const parentNameInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    parentName: '',
    childName: '',
    currentClass: '',
    age: '',
    mobileNumber: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<AdmissionEnquiryPayload | null>(null);

  useEffect(() => {
    if (prefillMessage) {
      setSubmittedRecord(null);
      setFormData((prev) => ({ ...prev, message: prefillMessage }));
      if (onClearPrefill) onClearPrefill();
    }
  }, [prefillMessage, onClearPrefill]);

  const handleFocusForm = () => {
    setSubmittedRecord(null);
    setTimeout(() => {
      parentNameInputRef.current?.focus();
    }, 80);
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!formData.parentName.trim() || formData.parentName.trim().length < 2) {
      nextErrors.parentName = 'Please enter the parent or guardian name.';
    }
    if (!formData.childName.trim() || formData.childName.trim().length < 2) {
      nextErrors.childName = 'Please enter the child’s name.';
    }
    if (!formData.currentClass.trim()) {
      nextErrors.currentClass = 'Please specify the child’s current class or grade.';
    }
    const parsedAge = Number(formData.age);
    if (!formData.age.trim() || Number.isNaN(parsedAge) || parsedAge < 4 || parsedAge > 19) {
      nextErrors.age = 'Please enter a valid age between 4 and 19 years.';
    }
    const digitsOnly = formData.mobileNumber.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.mobileNumber = 'Please enter a valid 10-digit mobile number.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    return nextErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors] || errors.server) {
      setErrors((prev) => ({ ...prev, [name]: undefined, server: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    const payload: AdmissionEnquiryPayload = {
      parentName: formData.parentName.trim(),
      childName: formData.childName.trim(),
      currentClass: formData.currentClass.trim(),
      age: formData.age.trim(),
      mobileNumber: formData.mobileNumber.trim(),
      email: formData.email.trim(),
      message: formData.message.trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      const result = await submitAdmissionEnquiry(payload);
      setSubmittedRecord({ ...payload, referenceId: result.referenceId });
      setFormData({
        parentName: '',
        childName: '',
        currentClass: '',
        age: '',
        mobileNumber: '',
        email: '',
        message: '',
      });
      setErrors({});
    } catch (err) {
      setErrors({
        server:
          err instanceof Error
            ? err.message
            : 'Unable to submit enquiry at this moment. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBaseClass =
    'w-full px-4 py-3 text-sm font-sans bg-[#2C1C16] text-[#FFFDF8] placeholder:text-[#D7C2A5]/50 border rounded-sm transition-colors focus:outline-none focus:border-[#B08A55]';

  return (
    <section
      id="admissions"
      className="relative bg-[#38251D] dark-grain text-[#E9DCC8] py-20 sm:py-24 lg:py-28 border-b border-[#B08A55]/25"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Admissions Call to Action */}
          <MotionReveal className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="text-xs font-sans font-bold tracking-[0.24em] uppercase text-[#B08A55]">
              GURUKULA SAMSKRITI SHIBIR
            </p>

            <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold text-[#FFFDF8] leading-[1.14]">
              Give Your Child an Experience Beyond the Ordinary.
            </h2>

            <HeritageDivider align="left" tone="dark" className="my-6" />

            <p className="text-base sm:text-lg leading-[1.8] text-[#E9DCC8]/90 font-sans font-light">
              Let them experience the wisdom of tradition, the joy of discovery and the strength of
              discipline.
            </p>

            <p className="mt-5 text-sm leading-relaxed text-[#D7C2A5]/85 font-sans">
              Share your details through the admissions enquiry form. Our admissions office will
              personally respond with programme guidance and upcoming batch information.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={handleFocusForm}
                className="inline-flex items-center justify-center px-7 py-4 text-xs font-sans font-bold tracking-[0.16em] uppercase bg-[#B08A55] text-[#241610] rounded-sm hover:bg-[#C39C66] transition-colors duration-150 cursor-pointer"
              >
                ENQUIRE FOR ADMISSIONS
              </button>
            </div>

            <div className="mt-10 pt-7 border-t border-[#D7C2A5]/20 space-y-2 text-xs font-sans tracking-[0.14em] uppercase text-[#D7C2A5]/80">
              <p>Ekacharya Foundation · Admissions Desk</p>
              <p className="normal-case tracking-normal text-[#E9DCC8]/75">
                All programme dates, schedules, and admission formalities are communicated directly
                upon enquiry.
              </p>
            </div>
          </MotionReveal>

          {/* Right Column: Validated Admissions Enquiry Form */}
          <MotionReveal delay={0.08} className="lg:col-span-7">
            <div className="bg-[#4A3025]/75 border border-[#B08A55]/35 p-6 sm:p-9 lg:p-10 rounded-sm">
              {submittedRecord ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="py-6 text-center sm:text-left"
                >
                  <div className="inline-flex items-center gap-2.5 text-[#E9DCC8] mb-4">
                    <CheckCircle2 className="w-6 h-6 text-[#B08A55]" aria-hidden="true" />
                    <span className="text-xs font-sans font-bold tracking-[0.2em] uppercase text-[#D7C2A5]">
                      Enquiry Received
                    </span>
                  </div>

                  <h3 className="font-serif text-3xl font-semibold text-[#FFFDF8]">
                    Thank You, {submittedRecord.parentName}
                  </h3>

                  <p className="mt-3 text-base leading-relaxed text-[#E9DCC8]/90 font-sans">
                    Your admissions enquiry for{' '}
                    <span className="font-semibold text-[#FFFDF8]">
                      {submittedRecord.childName}
                    </span>{' '}
                    (Class {submittedRecord.currentClass}, Age {submittedRecord.age}) has been
                    recorded. Our team at Ekacharya Foundation will reach out to you via{' '}
                    <span className="text-[#FFFDF8]">{submittedRecord.email}</span> or{' '}
                    <span className="text-[#FFFDF8]">{submittedRecord.mobileNumber}</span> with
                    further details.
                  </p>

                  <div className="mt-7 pt-6 border-t border-[#D7C2A5]/20 flex flex-col sm:flex-row gap-3">
                    <button
                      type="button"
                      onClick={() => setSubmittedRecord(null)}
                      className="px-6 py-3 text-xs font-sans font-bold tracking-[0.16em] uppercase bg-[#B08A55] text-[#241610] rounded-sm hover:bg-[#C39C66] transition-colors cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="mb-7 pb-5 border-b border-[#D7C2A5]/20">
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FFFDF8]">
                      Admissions Enquiry Form
                    </h3>
                    <p className="mt-1.5 text-sm text-[#D7C2A5]/85 font-sans">
                      Please complete the parent and student details below. Fields marked with *
                      are required.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Parent Name */}
                    <div>
                      <label
                        htmlFor="parentName"
                        className="block text-xs font-sans font-bold tracking-[0.14em] uppercase text-[#E9DCC8] mb-2"
                      >
                        Parent Name *
                      </label>
                      <input
                        ref={parentNameInputRef}
                        id="parentName"
                        name="parentName"
                        type="text"
                        autoComplete="name"
                        value={formData.parentName}
                        onChange={handleChange}
                        placeholder="Full name of parent / guardian"
                        aria-invalid={Boolean(errors.parentName)}
                        className={`${inputBaseClass} ${
                          errors.parentName ? 'border-[#E6A48C]' : 'border-[#D7C2A5]/30'
                        }`}
                      />
                      {errors.parentName && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F5C2AF]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.parentName}</span>
                        </p>
                      )}
                    </div>

                    {/* Child Name */}
                    <div>
                      <label
                        htmlFor="childName"
                        className="block text-xs font-sans font-bold tracking-[0.14em] uppercase text-[#E9DCC8] mb-2"
                      >
                        Child Name *
                      </label>
                      <input
                        id="childName"
                        name="childName"
                        type="text"
                        value={formData.childName}
                        onChange={handleChange}
                        placeholder="Full name of the child"
                        aria-invalid={Boolean(errors.childName)}
                        className={`${inputBaseClass} ${
                          errors.childName ? 'border-[#E6A48C]' : 'border-[#D7C2A5]/30'
                        }`}
                      />
                      {errors.childName && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F5C2AF]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.childName}</span>
                        </p>
                      )}
                    </div>

                    {/* Current Class */}
                    <div>
                      <label
                        htmlFor="currentClass"
                        className="block text-xs font-sans font-bold tracking-[0.14em] uppercase text-[#E9DCC8] mb-2"
                      >
                        Current Class *
                      </label>
                      <input
                        id="currentClass"
                        name="currentClass"
                        type="text"
                        value={formData.currentClass}
                        onChange={handleChange}
                        placeholder="e.g., Grade 5 / Class VII"
                        aria-invalid={Boolean(errors.currentClass)}
                        className={`${inputBaseClass} ${
                          errors.currentClass ? 'border-[#E6A48C]' : 'border-[#D7C2A5]/30'
                        }`}
                      />
                      {errors.currentClass && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F5C2AF]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.currentClass}</span>
                        </p>
                      )}
                    </div>

                    {/* Age */}
                    <div>
                      <label
                        htmlFor="age"
                        className="block text-xs font-sans font-bold tracking-[0.14em] uppercase text-[#E9DCC8] mb-2"
                      >
                        Age (Years) *
                      </label>
                      <input
                        id="age"
                        name="age"
                        type="number"
                        min={4}
                        max={19}
                        value={formData.age}
                        onChange={handleChange}
                        placeholder="e.g., 11"
                        aria-invalid={Boolean(errors.age)}
                        className={`${inputBaseClass} tabular-nums ${
                          errors.age ? 'border-[#E6A48C]' : 'border-[#D7C2A5]/30'
                        }`}
                      />
                      {errors.age && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F5C2AF]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.age}</span>
                        </p>
                      )}
                    </div>

                    {/* Mobile Number */}
                    <div>
                      <label
                        htmlFor="mobileNumber"
                        className="block text-xs font-sans font-bold tracking-[0.14em] uppercase text-[#E9DCC8] mb-2"
                      >
                        Mobile Number *
                      </label>
                      <input
                        id="mobileNumber"
                        name="mobileNumber"
                        type="tel"
                        autoComplete="tel"
                        value={formData.mobileNumber}
                        onChange={handleChange}
                        placeholder="Parent contact number"
                        aria-invalid={Boolean(errors.mobileNumber)}
                        className={`${inputBaseClass} tabular-nums ${
                          errors.mobileNumber ? 'border-[#E6A48C]' : 'border-[#D7C2A5]/30'
                        }`}
                      />
                      {errors.mobileNumber && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F5C2AF]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.mobileNumber}</span>
                        </p>
                      )}
                    </div>

                    {/* Email Address */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-sans font-bold tracking-[0.14em] uppercase text-[#E9DCC8] mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="parent@example.com"
                        aria-invalid={Boolean(errors.email)}
                        className={`${inputBaseClass} ${
                          errors.email ? 'border-[#E6A48C]' : 'border-[#D7C2A5]/30'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F5C2AF]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    {/* Message */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="message"
                        className="block text-xs font-sans font-bold tracking-[0.14em] uppercase text-[#E9DCC8] mb-2"
                      >
                        Message (Optional)
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Share your child’s interests or any questions for our admissions team..."
                        className={`${inputBaseClass} border-[#D7C2A5]/30 resize-y`}
                      />
                    </div>
                  </div>

                  <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[#D7C2A5]/75 font-sans">
                      Your enquiry is handled confidentially by Ekacharya Foundation.
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-xs font-sans font-bold tracking-[0.16em] uppercase bg-[#E9DCC8] text-[#38251D] rounded-sm hover:bg-[#FFFDF8] disabled:opacity-65 transition-colors duration-150 whitespace-nowrap cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isSubmitting ? 'Submitting...' : 'Submit Enquiry'}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
};
