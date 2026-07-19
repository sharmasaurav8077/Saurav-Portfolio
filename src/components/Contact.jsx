import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Send } from 'lucide-react';
import { FaLinkedin, FaGithub, FaInstagram } from 'react-icons/fa';

const SocialIcon = ({ icon: Icon, href, colorClass }) => {
  const isEmail = href.startsWith('mailto:');
  return (
    <motion.a
      href={href}
      {...(!isEmail && { target: "_blank", rel: "noopener noreferrer" })}
      whileHover={{ y: -5, scale: 1.1 }}
      className={`w-12 h-12 rounded-full glassmorphism flex items-center justify-center text-white transition-all duration-300 cursor-pointer hover:shadow-[0_0_15px_rgba(0,240,255,0.6),_0_0_15px_rgba(188,19,254,0.6)] ${colorClass}`}
    >
      <Icon size={20} />
    </motion.a>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Get in <span className="text-gradient">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-neonPurple mx-auto rounded-full"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto flex flex-col items-center justify-center text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center gap-8 w-full glassmorphism p-10 md:p-16 rounded-2xl border border-white/10 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-neonBlue/5 rounded-full blur-[80px] -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-neonPurple/5 rounded-full blur-[80px] -ml-32 -mb-32"></div>

            <div className="relative z-10 w-full">
              <h3 className="text-3xl font-bold mb-4">Let's Connect</h3>
              <p className="text-gray-400 leading-relaxed mb-10 max-w-xl mx-auto text-lg">
                I'm currently looking for new opportunities in data analytics. Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>
              
              <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8 mb-12">
                <a 
                  href="mailto:sharmasaurav8077@gmail.com" 
                  className="flex items-center gap-4 text-gray-200 transition-all duration-300 cursor-pointer hover:text-white bg-white/5 hover:bg-white/10 px-8 py-4 rounded-xl border border-white/10 hover:border-neonBlue/50 hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] w-full md:w-auto justify-center group"
                >
                  <Mail className="text-neonBlue group-hover:scale-110 transition-transform" size={24} />
                  <span className="font-medium tracking-wide">sharmasaurav8077@gmail.com</span>
                </a>
                
                <a 
                  href="tel:+918077146789" 
                  className="flex items-center gap-4 text-gray-200 transition-all duration-300 bg-white/5 hover:bg-white/10 px-8 py-4 rounded-xl border border-white/10 hover:border-neonPurple/50 hover:shadow-[0_0_20px_rgba(188,19,254,0.3)] w-full md:w-auto justify-center group cursor-pointer"
                >
                  <span className="w-6 h-6 flex items-center justify-center text-neonPurple font-bold text-xl group-hover:scale-110 transition-transform">P</span>
                  <span className="font-medium tracking-wide">+91 8077146789</span>
                </a>
              </div>
            </div>
            
            <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent my-2 relative z-10"></div>
            
            <div className="flex flex-col items-center relative z-10 w-full mt-4">
              <h4 className="text-sm font-semibold text-gray-500 mb-6 uppercase tracking-[0.2em]">Find me on</h4>
              <div className="flex gap-6 justify-center">
                <SocialIcon icon={FaLinkedin} href="https://www.linkedin.com/in/saurav-sharma-77a649302" colorClass="hover:bg-blue-600 hover:border-blue-500" />
                <SocialIcon icon={FaGithub} href="https://github.com/SHARMASAURAV8077" colorClass="hover:bg-gray-800 hover:border-gray-700" />
                <SocialIcon icon={FaInstagram} href="https://www.instagram.com/saurav_sharma_1235?igsh=MTZ6djd3M2NiYmFtOA==" colorClass="hover:bg-pink-600 hover:border-pink-500" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
