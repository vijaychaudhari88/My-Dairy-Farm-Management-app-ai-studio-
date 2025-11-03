import React from 'react';
import PageLayout from '../../components/layout/PageLayout';
import { useTranslation } from '../../hooks/useTranslation';

export default function Settings() {
  const { t } = useTranslation();
  return (
    // FIX: Moved paragraph inside PageLayout to provide the required 'children' prop.
    <PageLayout title={t('settings')}>
      <p className="mt-2 text-gray-600">Manage application settings, language, and data backup here.</p>
    </PageLayout>
  );
}