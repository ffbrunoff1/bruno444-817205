import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Shield, Layers, Droplets, ArrowRight, CheckCircle, Star } from 'lucide-react'

export default function Services() {
  const [activeProduct, setActiveProduct] = useState(0)

  const products = [
    {
      id: 'geotextil',
      name: 'Geotêxtil',
      icon: Layers,
      image: 'https://qotdwocbcoirjlqjkjhq.supabase.co/storage/v1/object/public/user-files/ad5c31a2-f045-4f97-a0ab-2d4f0e6a69e7/1754853502580_mwm7wgw221p_geotextil_1.jpg',
      shortDescription: 'Materiais essenciais para reforço e estabilização de solos',
      fullDescription: 'Os geotêxteis são materiais essenciais em diversas aplicações de engenharia civil e ambiental que oferecem soluções eficazes e sustentáveis para problemas complexos de infraestrutura. Eles são projetados para reforçar e estabilizar o solo melhorias necessárias em projetos de construção como estradas fundações e sistemas de drenagem.',
      features: [
        'Controle de erosão eficiente',
        'Reforço de pavimentos',
        'Separação de materiais',
        'Filtração e drenagem',
        'Durabilidade comprovada',
        'Instalação rápida'
      ],
      benefits: [
        'Prolonga vida útil das estruturas',
        'Reduz custos de manutenção',
        'Sustentável e ecológico',
        'Versatilidade de aplicações'
      ]
    },
    {
      id: 'geogrelha',
      name: 'Geogrelha',
      icon: Shield,
      image: '/api/placeholder/600/400',
      shortDescription: 'Solução inovadora para estabilização de solo',
      fullDescription: 'A geogrelha é uma solução inovadora e versátil para estabilização de solo amplamente utilizada em projetos de engenharia civil e construção. Composta por polímeros de alta resistência essa estrutura em forma de malha tem a função de reforçar e estabilizar superfícies como estradas aterros e taludes.',
      features: [
        'Alta resistência mecânica',
        'Distribuição uniforme de cargas',
        'Redução de deformações',
        'Compatível com diversos solos',
        'Resistente a agentes químicos',
        'Fácil manuseio e instalação'
      ],
      benefits: [
        'Maior segurança estrutural',
        'Economia em materiais',
        'Instalação eficiente',
        'Sustentabilidade ambiental'
      ]
    },
    {
      id: 'tubo-dreno',
      name: 'Tubo Dreno',
      icon: Droplets,
      image: '/api/placeholder/600/400',
      shortDescription: 'Sistemas eficientes de drenagem subterrânea',
      fullDescription: 'Os tubos dreno são essenciais em sistemas de drenagem que visam a remoção eficaz de águas residuais ou de infiltração em terrenos e construções. Desenvolvidos com materiais de alta durabilidade, os tubos dreno possuem uma estrutura resistente e flexível, permitindo sua aplicação em diferentes tipos de solo e condições climáticas.',
      features: [
        'Material durável e flexível',
        'Resistência a intempéries',
        'Diferentes diâmetros disponíveis',
        'Perfurações precisas',
        'Conexões seguras',
        'Manutenção simplificada'
      ],
      benefits: [
        'Prevenção de alagamentos',
        'Proteção estrutural',
        'Ambiente mais saudável',
        'Economia a longo prazo'
      ]
    }
  ]

  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="services" className="section-padding bg-white">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Nossos <span className="text-gradient">Produtos</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
            Confira nossos produtos avançados em geossintéticos e tubos, 
            desenvolvidos para garantir eficiência e durabilidade em seus projetos.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {products.map((product, index) => {
              const IconComponent = product.icon
              return (
                <motion.button
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveProduct(index)}
                  className={`flex items-center px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                    activeProduct === index
                      ? 'bg-primary-gradient text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <IconComponent className="h-5 w-5 mr-2" />
                  {product.name}
                </motion.button>
              )
            })}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeProduct}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="grid lg:grid-cols-2 gap-12 items-center mb-16"
          >
            <div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="relative overflow-hidden rounded-2xl shadow-2xl"
              >
                <img
                  src={products[activeProduct].image}
                  alt={products[activeProduct].name}
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-primary-gradient opacity-20" />
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2"
                >
                  <Star className="h-6 w-6 text-primary-500" />
                </motion.div>
              </motion.div>
            </div>

            <div>
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
              >
                {products[activeProduct].name}
              </motion.h3>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-lg text-gray-600 mb-6"
              >
                {products[activeProduct].shortDescription}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-gray-700 mb-8 leading-relaxed"
              >
                {products[activeProduct].fullDescription}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mb-8"
              >
                <h4 className="text-xl font-semibold text-gray-900 mb-4">
                  Características Principais:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {products[activeProduct].features.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="flex items-center"
                    >
                      <CheckCircle className="h-5 w-5 text-primary-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={scrollToContact}
                className="btn-primary group"
              >
                Solicitar Orçamento
                <ArrowRight className="ml-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform duration-300" />
              </motion.button>
            </div>
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {products.map((product, index) => {
            const IconComponent = product.icon
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-xl shadow-lg card-hover border border-gray-100"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-primary-gradient rounded-full mb-6">
                  <IconComponent className="h-8 w-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {product.name}
                </h3>

                <p className="text-gray-600 mb-6">
                  {product.shortDescription}
                </p>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Benefícios:</h4>
                  <ul className="space-y-2">
                    {product.benefits.map((benefit, benefitIndex) => (
                      <li key={benefitIndex} className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-primary-500 mr-2 mt-1 flex-shrink-0" />
                        <span className="text-sm text-gray-600">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveProduct(index)}
                  className="w-full bg-white text-primary-600 border-2 border-primary-200 font-semibold py-3 px-6 rounded-lg hover:bg-primary-50 hover:border-primary-300 transition-all duration-300"
                >
                  Ver Detalhes
                </motion.button>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}