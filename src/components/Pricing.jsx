import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

const Pricing = () => {
  const plans = [
    {
      name: 'Básico',
      price: '$99.000',
      period: '/mes',
      description: 'Perfecto para contadores independientes',
      features: [
        'Hasta 100 facturas/mes',
        'Exportación a texto plano',
        'Conexión DIAN',
        'Soporte por email',
        '1 usuario',
      ],
      highlighted: false,
    },
    {
      name: 'Profesional',
      price: '$249.000',
      period: '/mes',
      description: 'Ideal para firmas contables pequeñas',
      features: [
        'Hasta 500 facturas/mes',
        'Exportación universal',
        'Conexión DIAN',
        'Soporte prioritario',
        'Hasta 5 usuarios',
        'API Access',
        'Reportes avanzados',
      ],
      highlighted: true,
    },
    {
      name: 'Empresarial',
      price: 'Personalizado',
      period: '',
      description: 'Para grandes firmas contables',
      features: [
        'Facturas ilimitadas',
        'Exportación multi-software',
        'Conexión DIAN',
        'Soporte 24/7',
        'Usuarios ilimitados',
        'API Access',
        'Reportes personalizados',
        'Onboarding dedicado',
      ],
      highlighted: false,
    },
  ]

  return (
    <section id="precios" className="py-24 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-dark mb-4">
            Precios Transparentes
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Elige el plan que mejor se adapte a tu volumen de trabajo
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className={`relative rounded-2xl p-8 ${
                plan.highlighted
                  ? 'bg-gradient-to-br from-primary to-secondary text-white shadow-2xl scale-105'
                  : 'bg-white text-dark shadow-lg'
              } transition-all`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-primary px-4 py-1 rounded-full text-sm font-semibold">
                  Más Popular
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className={`text-sm ${plan.highlighted ? 'text-white/80' : 'text-gray-600'}`}>
                  {plan.description}
                </p>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className={`ml-2 ${plan.highlighted ? 'text-white/80' : 'text-gray-600'}`}>
                    {plan.period}
                  </span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start space-x-3">
                    <Check className={`w-5 h-5 flex-shrink-0 ${
                      plan.highlighted ? 'text-white' : 'text-primary'
                    }`} />
                    <span className={plan.highlighted ? 'text-white/90' : 'text-gray-600'}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                  plan.highlighted
                    ? 'bg-white text-primary hover:bg-gray-100'
                    : 'bg-primary text-white hover:bg-secondary'
                }`}
              >
                {plan.price === 'Personalizado' ? 'Contactar' : 'Comenzar Ahora'}
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* Money-back guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600">
            🛡️ Garantía de devolución de 30 días • Sin contratos a largo plazo • Cancela cuando quieras
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default Pricing
