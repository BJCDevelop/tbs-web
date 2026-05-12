'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { OrangeDot } from '@/components/ui/OrangeDot';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import { CalcStep } from '@/components/calculator/CalcStep';
import { CalcResult } from '@/components/calculator/CalcResult';
import { teamSizes, painOptions, hoursOptions, calculateImpact } from '@/content/calculator';

type AnswerKey = 'teamSize' | 'pain' | 'hours';

interface Answers {
  teamSize: string;
  pain:     string;
  hours:    string;
}

const steps: { question: string; options: { value: string; label: string }[]; key: AnswerKey }[] = [
  { question: '¿Cuántas personas tiene tu equipo?',                         options: teamSizes,    key: 'teamSize' },
  { question: '¿Qué te quita más el sueño?',                                options: painOptions,  key: 'pain'     },
  { question: '¿Cuántas horas al día dedicas a resolver problemas de equipo?', options: hoursOptions, key: 'hours'  },
];

export function CostCalculator() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({ teamSize: '', pain: '', hours: '' });
  const [showResult, setShowResult] = useState(false);

  const step = steps[currentStep];

  const handleSelect = (value: string) => {
    const newAnswers = { ...answers, [step.key]: value };
    setAnswers(newAnswers);
    setTimeout(() => {
      if (currentStep < steps.length - 1) {
        setCurrentStep((s) => s + 1);
      } else {
        setShowResult(true);
      }
    }, 280);
  };

  const handleReset = () => {
    setCurrentStep(0);
    setAnswers({ teamSize: '', pain: '', hours: '' });
    setShowResult(false);
  };

  const result = showResult ? calculateImpact(answers.teamSize, answers.pain, answers.hours) : null;

  return (
    <section id="calculadora" className="bg-tbs-cream py-32 md:py-48">
      <div className="mx-auto max-w-5xl px-6 md:px-10 lg:px-16">
        <RevealOnScroll>
          <SectionLabel label="03 / EL COSTO DE NO VER" />
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <h2 className="font-display font-black text-display-xl text-tbs-navy mb-4 leading-tight">
            ¿Cuánto te cuestan tus{' '}
            <span className="font-black">puntos ciegos</span>
            <OrangeDot size="sm" inline className="ml-2 mb-1" />
          </h2>
        </RevealOnScroll>

        <RevealOnScroll delay={0.15}>
          <p className="font-editorial italic text-body-lg text-tbs-navy/60 mb-16 max-w-xl">
            Responde 3 preguntas. Te mostramos lo que probablemente ya intuyes.
          </p>
        </RevealOnScroll>

        {/* Progress bar */}
        {!showResult && (
          <div className="flex gap-2 justify-center mb-14">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`h-1 rounded-full transition-all duration-400 ${
                  i === currentStep
                    ? 'w-10 bg-tbs-orange'
                    : i < currentStep
                    ? 'w-5 bg-tbs-navy/40'
                    : 'w-5 bg-tbs-navy/15'
                }`}
              />
            ))}
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={showResult ? 'result' : currentStep}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
          >
            {showResult && result ? (
              <CalcResult {...result} onReset={handleReset} />
            ) : (
              <CalcStep
                question={step.question}
                options={step.options}
                selected={answers[step.key]}
                onSelect={handleSelect}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
