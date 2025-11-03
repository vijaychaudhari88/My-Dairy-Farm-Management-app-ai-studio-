import React from 'react';
import PageLayout from '../../components/layout/PageLayout';
import { useTranslation } from '../../hooks/useTranslation';

export default function Help() {
  const { t } = useTranslation();
  return (
    // FIX: Moved paragraph inside PageLayout to provide the required 'children' prop.
    <PageLayout title={t('helpSupport')}>
      <p className="mt-2 text-gray-600">Find help, tutorials, and support information here.</p>
    </PageLayout>
  );
}