import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUp, Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const footerLinks = {
    company: [
      { name: 'Sobre Nós', action: () => scrollToSection('about') },
      { name: 'Nossos Produtos', action: () => scrollToSection('services') },
      { name: 'Contato', action: () => scrollToSection('contact') },
    ],
    products: [
      { name: 'Geotêxtil', action: () => scrollToSection('services') },
      { name: 'Geogrelha', action: () => scrollToSection('services') },
      { name: 'Tubo Dreno', action: () => scrollToSection('services') },
    ],
    services: [
      { name: 'Consultoria Técnica', action: () => scrollToSection('contact') },
      { name: 'Dimensionamento', action: () => scrollToSection('contact') },
      { name: 'Suporte Técnico', action: () => scrollToSection('contact') },
    ]
  }

  const contactInfo = [
    { icon: Phone, text: '(11) 9999-9999' },
    { icon: Mail, text: 'contato@bruno444.com' },
    { icon: MapPin, text: 'São Paulo, SP' }
  ]

  return (
    <footer className="bg-gray-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900" />
      
      <div className="absolute inset-0 opacity-5">
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/2 -right-1/2 w-full h-full bg-primary-gradient rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10">
        <div className="container-max py-16">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:col-span-1"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="mb-6 cursor-pointer"
                onClick={scrollToTop}
              >
                <img 
                  src="https://qotdwocbcoirjlqjkjhq.supabase.co/storage/v1/object/imagens.website.creation/ad5c31a2-f045-4f97-a0ab-2d4f0e6a69e7/logo_1754853509531_0.png"
                  alt="Bruno444"
                  className="h-12 w-auto brightness-0 invert"
                />
              </motion.div>

              <p className="text-gray-300 mb-6 leading-relaxed">
                Seu parceiro confiável em soluções para a construção civil. 
                Especialistas em geossintéticos e sistemas de drenagem.
              </p>

              <div className="space-y-3">
                {contactInfo.map((info, index) => {
                  const IconComponent = info.icon
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center text-gray-300"
                    >
                      <IconComponent className="h-5 w-5 text-primary-400 mr-3" />
                      <span>{info.text}</span>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-bold text-white mb-6">
                Empresa
              </h3>
              <ul className="space-y-4">
                {footerLinks.company.map((link, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <motion.button
                      whileHover={{ x: 5, color: '#00BFFF' }}
                      onClick={link.action}
                      className="text-gray-300 hover:text-primary-400 transition-all duration-300"
                    >
                      {link.name}
                    </motion.button>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-bold text-white mb-6">
                Produtos
              </h3>
              <ul className="space-y-4">
                {footerLinks.products.map((link, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <motion.button
                      whileHover={{ x: 5, color: '#00BFFF' }}
                      onClick={link.action}
                      className="text-gray-300 hover:text-primary-400 transition-all duration-300"
                    >
                      {link.name}
                    </motion.button>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-bold text-white mb-6">
                Serviços
              </h3>
              <ul className="space-y-4">
                {footerLinks.services.map((link, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <motion.button
                      whileHover={{ x: 5, color: '#00BFFF' }}
                      onClick={link.action}
                      className="text-gray-300 hover:text-primary-400 transition-all duration-300"
                    >
                      {link.name}
                    </motion.button>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="border-t border-gray-700 pt-8"
          >
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-400 text-center md:text-left mb-4 md:mb-0">
                © 2024 Bruno444. Todos os direitos reservados. 
                Criado com <motion.span
                  whileHover={{ scale: 1.1 }}
                  className="text-primary-400 font-medium"
                >
                  <a href="https://papum.ai" target="_blank" rel="noopener noreferrer">
                    Papum
                  </a>
                </motion.span>.
              </p>

              <motion.button
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
                onClick={scrollToTop}
                className="flex items-center justify-center w-12 h-12 bg-primary-gradient rounded-full text-white hover:shadow-lg transition-all duration-300"
              >
                <ArrowUp className="h-6 w-6" />
              </motion.button>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="bg-gray-800/50 border-t border-gray-700 py-6"
        >
          <div className="container-max">
            <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8 text-sm text-gray-400">
              <span>Inovação e qualidade na construção civil</span>
              <span className="hidden md:inline">•</span>
              <span>Especialistas em geossintéticos</span>
              <span className="hidden md:inline">•</span>
              <span>Atendimento em todo o Brasil</span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}