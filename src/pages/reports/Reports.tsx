import React from 'react';
import PageLayout from '../../components/layout/PageLayout';
import { useTranslation } from '../../hooks/useTranslation';

export default function Reports() {
  const { t } = useTranslation();
  return (
    // FIX: Moved paragraph inside PageLayout to provide the required 'children' prop.
    <PageLayout title={t('reportsAnalytics')}>
      <p className="mt-2 text-gray-600">View and generate farm reports and analytics here.</p>
    </PageLayout>
  );
}