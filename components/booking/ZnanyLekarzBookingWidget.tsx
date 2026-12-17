'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import BookingForm from '@/components/booking/BookingForm';
import {
  normalizeSpecialtyServiceId,
  resolveSpecialtyFromServiceId,
  type SpecialtySlug,
} from '@/lib/specialtyBookingConfig';

interface ServiceItem {
  id: string;
  name: string;
  durationMin: number;
  categorySlug: string;
  priceGrosze: number;
}

interface DoctorItem {
  id: string;
  name: string;
  specialization: string;
}

export default function BookingChannelSwitcher({
  services,
  doctors,
  specialty,
  zlEnabled,
  zlProfileUrl,
  zlDoctorSlug,
}: {
  services: ServiceItem[];
  doctors: DoctorItem[];
  specialty?: SpecialtySlug;
  zlEnabled?: boolean;
  zlProfileUrl?: string;
  zlDoctorSlug?: string;
}) {
  void zlEnabled;
  void zlProfileUrl;
  void zlDoctorSlug;

  const searchParams = useSearchParams();
  const rawServiceId = searchParams.get('serviceId') || '';
  const activeSpecialty: SpecialtySlug =
    specialty ?? resolveSpecialtyFromServiceId(rawServiceId);

  const initialServiceId = normalizeSpecialtyServiceId(activeSpecialty, rawServiceId);
  const [selectedServiceId, setSelectedServiceId] = useState(initialServiceId);

  const terminHref = `/rezerwacja/${activeSpecialty}/termin?serviceId=${encodeURIComponent(selectedServiceId)}`;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-center rounded-2xl bg-black/35 p-2.5 border border-white/12">
        <Link href={terminHref} className="bm-consultation-btn w-full justify-center">
          <span>Umów wizytę</span>
          <span aria-hidden="true">↗</span>
        </Link>
      </div>

      <BookingForm
        services={services}
        doctors={doctors}
        specialty={activeSpecialty}
        mode="service"
        controlledServiceId={selectedServiceId}
        onServiceChange={setSelectedServiceId}
      />
    </div>
  );
}
