'use client';

import { X } from 'lucide-react';

interface PackageDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  slug?: string;
}

export function PackageDetailModal({ isOpen, onClose, slug }: PackageDetailModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-3xl mx-4 md:mx-0 bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden max-h-[90vh] flex flex-col">
        <div className="px-8 pt-8 pb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-brand-deep">Package Details</h2>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-brand-deep transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>
        <div className="px-8 pb-12 overflow-y-auto">
          <p className="text-slate-600">
            Package detail content for <strong>{slug || 'package'}</strong> is loaded from the CMS.
            This modal opens when a visitor selects a package. All content — itinerary, inclusions,
            exclusions, price type and enquiry CTA — comes from Google Sheets via FastAPI.
          </p>
          <div className="mt-8 p-6 rounded-2xl bg-slate-50 border border-slate-100">
            <h3 className="font-bold text-brand-deep mb-2">Enquire about this package</h3>
            <p className="text-sm text-slate-600 mb-4">
              Submit your details and we’ll prepare a personalized quotation based on live availability.
            </p>
            <button
              onClick={onClose}
              className="btn-secondary w-full"
            >
              Request Quotation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
