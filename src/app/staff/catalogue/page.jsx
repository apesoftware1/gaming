'use client';

import { Package } from 'lucide-react';
import { useStaffAccess } from '../../../lib/staff/useStaffAccess';
import { StaffAreaDenied } from '../../../components/staff/StaffAreaDenied';
import { StaffPageHeader } from '../../../components/staff/StaffPageHeader';
import { StaffCatalogueManager } from '../../../components/staff/catalogue/StaffCatalogueManager';

export default function StaffCataloguePage() {
  const { access } = useStaffAccess('catalogue');

  return (
    <div className="space-y-8">
      <StaffPageHeader
        icon={Package}
        eyebrow="Administration"
        title="Catalogue"
        description="Manage product categories and the menu, including publication, availability and stock. New products start unpublished, unavailable and untracked, and stock only ever moves through a signed adjustment recorded in an append-only ledger."
      />
      {access === 'granted' ? (
        <StaffCatalogueManager />
      ) : (
        <StaffAreaDenied area="catalogue administration" />
      )}
    </div>
  );
}
