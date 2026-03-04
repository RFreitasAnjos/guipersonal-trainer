'use client';

import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Simples',
    price: 'R$ 99',
    period: '/mês',
    description: 'Perfeito para começar sua jornada fitness',
    features: [
      'Acesso ao app mobile',
      '2 sessões por semana',
      'Suporte por email',
      'Acompanhamento básico',
    ],
    cta: 'Começar Agora',
    popular: false,
    bgColor: 'bg-zinc-800/30',
    borderColor: 'border-zinc-700',
  },
  {
    name: 'Ouro',
    price: 'R$ 199',
    period: '/mês',
    description: 'Ideal para resultados consistentes',
    features: [
      'Tudo do plano Simples',
      '4 sessões por semana',
      'Suporte prioritário',
      'Plano de treino personalizado',
      'Análise de progresso mensal',
      'Acesso a comunidade',
    ],
    cta: 'Escolher Plano',
    popular: true,
    bgColor: 'bg-gradient-to-b from-yellow-500/10 to-yellow-600/5',
    borderColor: 'border-yellow-500/50',
  },
  {
    name: 'Platinum',
    price: 'R$ 299',
    period: '/mês',
    description: 'Programa completo com máxima dedicação',
    features: [
      'Tudo do plano Ouro',
      'Sessões ilimitadas',
      'Suporte 24/7',
      'Consultoria nutricional',
      'Avaliação física mensal',
      'Acesso a webinars exclusivos',
      'Plano de nutrição personalizado',
    ],
    cta: 'Contrate Agora',
    popular: false,
    bgColor: 'bg-zinc-800/40',
    borderColor: 'border-zinc-600',
  },
];

export default function ServicesPlans() {
  return (
    <section id="info" className="relative py-20 sm:py-24 lg:py-32 bg-zinc-950">
      {/* Glow Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03),transparent_70%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
            Planos de Treinamento
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-zinc-400 max-w-2xl mx-auto">
            Escolha o plano perfeito para seus objetivos de fitness e transformação corporal
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative group rounded-2xl border transition-all duration-300 hover:shadow-2xl ${
                plan.borderColor
              } ${plan.bgColor} backdrop-blur-sm overflow-hidden ${
                plan.popular ? 'md:scale-105 lg:scale-110' : ''
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-3 -right-3 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black px-4 py-1 rounded-full text-xs sm:text-sm font-bold transform rotate-12">
                  Mais Popular
                </div>
              )}

              <div className="p-6 sm:p-8 h-full flex flex-col">
                {/* Plan Name */}
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  {plan.name}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 mb-6">
                  {plan.description}
                </p>

                {/* Price */}
                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl sm:text-4xl font-bold text-white">
                      {plan.price}
                    </span>
                    <span className="text-sm text-zinc-400">
                      {plan.period}
                    </span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3 sm:space-y-4 mb-8 flex-grow">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-zinc-300">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button
                  className={`w-full py-3 sm:py-4 rounded-lg font-semibold transition-all duration-300 text-sm sm:text-base ${
                    plan.popular
                      ? 'bg-yellow-500 hover:bg-yellow-600 text-black shadow-lg hover:shadow-xl'
                      : 'bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700 hover:border-zinc-600'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>

              {/* Glow effect on popular */}
              {plan.popular && (
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-yellow-500/20 to-transparent transition-opacity duration-300 pointer-events-none" />
              )}
            </div>
          ))}
        </div>

        {/* Footer Note */}
        <div className="mt-12 sm:mt-16 text-center">
          <p className="text-xs sm:text-sm text-zinc-400">
            Todos os planos incluem acesso ao dashboard de progresso e suporte especializado
          </p>
        </div>
      </div>
    </section>
  );
}