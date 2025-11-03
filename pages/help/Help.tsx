import React from 'react';
import PageLayout from '../../components/layout/PageLayout';
import { useTranslation } from '../../hooks/useTranslation';
import Accordion from '../../components/common/Accordion';

export default function Help() {
  const { t } = useTranslation();

  const faqs = [
    { q: 'faqQ1', a: 'faqA1' },
    { q: 'faqQ2', a: 'faqA2' },
    { q: 'faqQ3', a: 'faqA3' },
    { q: 'faqQ4', a: 'faqA4' },
    { q: 'faqQ5', a: 'faqA5' },
  ];

  return (
    <PageLayout title={t('helpSupport')}>
      <div className="mt-4">
        <h2 className="text-xl font-bold text-foreground mb-4">{t('faqTitle')}</h2>
        <div className="space-y-2">
          {faqs.map((faq, index) => (
            <Accordion key={index} title={t(faq.q as any)}>
              <p className="text-muted-foreground pb-2">{t(faq.a as any)}</p>
            </Accordion>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
