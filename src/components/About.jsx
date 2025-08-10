import React from 'react'
import { motion } from 'framer-motion'
import { Target, Award, Users, Lightbulb, CheckCircle, TrendingUp } from 'lucide-react'

export default function About() {
  const values = [
    {
      icon: Target,
      title: 'Missão',
      description: 'Fornecer soluções inovadoras em materiais para construção civil, garantindo qualidade e durabilidade em cada projeto.'
    },
    {
      icon: Lightbulb,
      title: 'Visão',
      description: 'Ser referência nacional em geossintéticos e sistemas de drenagem, contribuindo para infraestruturas mais sustentáveis.'
    },
    {
      icon: Award,
      title: 'Valores',
      description: 'Compromisso com a excelência, inovação tecnológica, sustentabilidade e relacionamento duradouro com nossos clientes.'
    }
  ]

  const stats = [
    { number: '500+', label: 'Projetos Realizados' },
    { number: '15+', label: 'Anos de Experiência' },
    { number: '98%', label: 'Satisfação dos Clientes' },
    { number: '24h', label: 'Suporte Técnico' }
  ]

  const benefits = [
    'Produtos de alta qualidade certificados',
    'Equipe técnica especializada',
    'Atendimento personalizado',
    'Entrega rápida em todo o país',
    'Suporte técnico completo',
    'Preços competitivos'
  ]

  return (
    <section id="about" className="section-padding bg-gradient-to-b from-gray-50 to-white">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Sobre a <span className="text-gradient">Bruno444</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Somos especialistas em soluções avançadas para construção civil, 
            oferecendo produtos de alta qualidade em geossintéticos e sistemas de drenagem.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Tradição e Inovação na Construção Civil
            </h3>
            <p className="text-lg text-gray-600 mb-8">
              Com anos de experiência no mercado, a Bruno444 se consolidou como referência 
              em soluções técnicas para infraestrutura. Nosso compromisso é oferecer produtos 
              que garantem durabilidade, eficiência e sustentabilidade em seus projetos.
            </p>
            
            <div className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center"
                >
                  <CheckCircle className="h-6 w-6 text-primary-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">{benefit}</span>
                </motion.div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary group"
            >
              Fale Conosco
              <TrendingUp className="ml-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform duration-300" />
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="relative overflow-hidden rounded-2xl shadow-2xl"
            >
              <img
                src="https://qotdwocbcoirjlqjkjhq.supabase.co/storage/v1/object/public/user-files/ad5c31a2-f045-4f97-a0ab-2d4f0e6a69e7/1754853502580_mwm7wgw221p_geotextil_1.jpg"
                alt="Produtos Bruno444"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-primary-gradient opacity-20" />
            </motion.div>

            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-4 -right-4 w-24 h-24 bg-primary-gradient rounded-full opacity-20 blur-xl"
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-4 gap-8 mb-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="text-center p-6 bg-white rounded-xl shadow-lg card-hover"
            >
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                viewport={{ once: true }}
                className="text-4xl font-bold text-gradient mb-2"
              >
                {stat.number}
              </motion.div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {values.map((value, index) => {
            const IconComponent = value.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="text-center p-8 bg-white rounded-xl shadow-lg card-hover"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                  viewport={{ once: true }}
                  className="inline-flex items-center justify-center w-16 h-16 bg-primary-gradient rounded-full mb-6"
                >
                  <IconComponent className="h-8 w-8 text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}