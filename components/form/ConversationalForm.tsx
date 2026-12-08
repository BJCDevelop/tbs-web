'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import { site } from '@/content/site';
import { contactSchema, type ContactFormData } from '@/lib/schemas';
import { StepPainPoint } from './StepPainPoint';
import { StepContext } from './StepContext';
import { StepContact } from './StepContact';
import { StepConfirmation } from './StepConfirmation';

const TOTAL_STEPS = 3;

const stepVariants = {
  enter: (dir: number) => ({ x: dir * 50, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir * -50, opacity: 0 }),
};

export function ConversationalForm() {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [sendError, setSendError] = useState('');

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      painPoint: undefined,
      companySize: undefined,
      urgency: undefined,
      name: '',
      role: '',
      company: '',
      email: '',
      phone: '',
    },
  });

  const painPoint   = watch('painPoint');
  const companySize = watch('companySize');
  const urgency     = watch('urgency');

  const canAdvance = () => {
    if (step === 0) return !!painPoint;
    if (step === 1) return !!companySize && !!urgency;
    return true;
  };

  const goNext = () => {
    setDir(1);
    setStep((s) => s + 1);
  };

  const goBack = () => {
    setDir(-1);
    setStep((s) => s - 1);
  };

  const onSubmit = async (data: ContactFormData) => {
    setSendError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        setSendError(typeof body?.error === 'string' ? body.error : 'No pudimos enviar tu mensaje.');
        return;
      }
      setSubmitted(true);
    } catch {
      setSendError('No pudimos enviar tu mensaje.');
    }
  };

  if (submitted) return <StepConfirmation />;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      {/* Progress bar */}
      <div className="mb-10 h-0.5 bg-tbs-navy/20 relative overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 bg-tbs-navy"
          animate={{ width: `${((step + 1) / (TOTAL_STEPS + 1)) * 100}%` }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
        />
      </div>

      {/* Step content */}
      <AnimatePresence mode="wait" custom={dir}>
        <motion.div
          key={step}
          custom={dir}
          variants={stepVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="min-h-[300px]"
        >
          {step === 0 && (
            <StepPainPoint
              value={painPoint ?? ''}
              onChange={(v) => setValue('painPoint', v as ContactFormData['painPoint'])}
            />
          )}
          {step === 1 && (
            <StepContext
              companySize={companySize ?? ''}
              urgency={urgency ?? ''}
              onChangeSize={(v) => setValue('companySize', v as ContactFormData['companySize'])}
              onChangeUrgency={(v) => setValue('urgency', v as ContactFormData['urgency'])}
            />
          )}
          {step === 2 && (
            <StepContact register={register} errors={errors} />
          )}
        </motion.div>
      </AnimatePresence>

      {sendError && (
        <p className="mt-8 text-red-600 text-body" role="alert">
          {sendError} También puedes escribirnos a{' '}
          <a href={`mailto:${site.contact.email}`} className="underline">{site.contact.email}</a>.
        </p>
      )}

      {/* Navigation */}
      <div className="mt-10 flex items-center justify-between">
        {step > 0 ? (
          <button
            type="button"
            onClick={goBack}
            className="text-tbs-navy/60 hover:text-tbs-navy font-display font-700 text-body transition-colors duration-200 flex items-center gap-1"
          >
            <span aria-hidden="true">←</span> Atrás
          </button>
        ) : (
          <div />
        )}

        {step < TOTAL_STEPS - 1 ? (
          // Las key evitan que React reutilice el botón: el clic en «Siguiente» enviaba el formulario.
          <button
            key="next"
            type="button"
            onClick={goNext}
            disabled={!canAdvance()}
            className="px-8 py-4 bg-tbs-navy text-tbs-cream font-display font-800 text-body-lg hover:bg-tbs-slate transition-colors duration-200 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tbs-navy"
          >
            Siguiente <span aria-hidden="true">→</span>
          </button>
        ) : (
          <button
            key="submit"
            type="submit"
            disabled={isSubmitting}
            className="px-8 py-4 bg-tbs-navy text-tbs-cream font-display font-800 text-body-lg hover:bg-tbs-slate transition-colors duration-200 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tbs-navy"
          >
            {isSubmitting ? 'Enviando...' : 'Enviar →'}
          </button>
        )}
      </div>
    </form>
  );
}
