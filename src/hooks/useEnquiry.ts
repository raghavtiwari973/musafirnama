'use client';

import { useState } from 'react';

export type EnquiryType =
  | 'flights'
  | 'trains'
  | 'buses'
  | 'hotels'
  | 'custom-tour'
  | 'contact';

interface UseEnquiryReturn {
  openEnquiry: (type: EnquiryType, initialData?: Record<string, any>) => void;
  openCustomTour: (initialData?: Record<string, any>) => void;
  closeEnquiry: () => void;
  activeEnquiry: EnquiryType | null;
  enquiryData: Record<string, any>;
  isOpen: boolean;
}

export function useEnquiry(): UseEnquiryReturn {
  const [activeEnquiry, setActiveEnquiry] = useState<EnquiryType | null>(null);
  const [enquiryData, setEnquiryData] = useState<Record<string, any>>({});

  const openEnquiry = (type: EnquiryType, initialData: Record<string, any> = {}) => {
    setActiveEnquiry(type);
    setEnquiryData(initialData);
  };

  const openCustomTour = (initialData: Record<string, any> = {}) => {
    setActiveEnquiry('custom-tour');
    setEnquiryData(initialData);
  };

  const closeEnquiry = () => {
    setActiveEnquiry(null);
    setEnquiryData({});
  };

  return {
    openEnquiry,
    openCustomTour,
    closeEnquiry,
    activeEnquiry,
    enquiryData,
    isOpen: activeEnquiry !== null,
  };
}
