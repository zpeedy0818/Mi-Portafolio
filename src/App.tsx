import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Terminal, Briefcase, GraduationCap, User } from 'lucide-react';
import CelestialMatrixShader from './components/ui/martrix-shader';

function App() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="min-h-screen font-sans selection:bg-purple-500/30">
      <CelestialMatrixShader />
      
      <div className="relative z-10 container mx-auto px-4 py-16 max-w-4xl">
        {/* Header / Hero */}
        <motion.header 
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          className="bg-black/40 backdrop-blur-md border border-white/10 p-8 rounded-2xl mb-8 flex flex-col md:flex-row items-center md:items-start gap-8"
        >
          <div className="w-40 h-40 shrink-0 rounded-full overflow-hidden border-4 border-purple-500/50 shadow-[0_0_20px_rgba(168,85,247,0.4)]">
            <img 
              src="/image/CV.png" 
              alt="Oscar David Cadavid" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 tracking-tight">
              Oscar David Cadavid <span className="text-purple-400 font-mono text-3xl">{" />"}</span>
            </h1>
            <p className="text-xl text-purple-200 font-mono mb-4">Desarrollador Web & Software</p>
            
            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-gray-300 font-mono text-sm">
              <a href="mailto:ocadavid0818@hotmail.com" className="flex items-center gap-2 hover:text-white transition-colors bg-white/5 px-3 py-1.5 rounded-md border border-white/10">
                <Mail size={16} className="text-purple-400" />
                ocadavid0818@hotmail.com
              </a>
              <a href="tel:3122747116" className="flex items-center gap-2 hover:text-white transition-colors bg-white/5 px-3 py-1.5 rounded-md border border-white/10">
                <Phone size={16} className="text-purple-400" />
                3122747116
              </a>
              <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-md border border-white/10">
                <MapPin size={16} className="text-purple-400" />
                Ginebra, Valle del Cauca
              </div>
            </div>
          </div>
        </motion.header>

        {/* Resumen Profesional */}
        <motion.section 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="bg-black/40 backdrop-blur-md border border-white/10 p-8 rounded-2xl mb-8"
        >
          <h2 className="text-2xl font-mono text-white mb-4 flex items-center gap-3">
            <User className="text-purple-400" />
            <span className="text-purple-400">&lt;</span>Sobre Mí<span className="text-purple-400">/&gt;</span>
          </h2>
          <p className="text-gray-300 leading-relaxed text-lg">
            Soy un profesional con experiencia en desarrollo web y atención al cliente. Destaco por mi capacidad para trabajar en equipo y mi manejo avanzado de herramientas ofimáticas. Busco aplicar mis habilidades técnicas e interpersonales para maximizar resultados en proyectos futuros.
          </p>
        </motion.section>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Historial Laboral */}
          <motion.section 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="bg-black/40 backdrop-blur-md border border-white/10 p-8 rounded-2xl flex flex-col h-full"
          >
            <h2 className="text-2xl font-mono text-white mb-6 flex items-center gap-3">
              <Briefcase className="text-purple-400" />
              Experiencia
            </h2>
            
            <div className="space-y-6 flex-1">
              <motion.div variants={fadeIn} className="relative pl-6 border-l-2 border-purple-500/30 pb-4">
                <div className="absolute w-3 h-3 bg-purple-500 rounded-full -left-[7px] top-1.5 shadow-[0_0_10px_rgba(168,85,247,0.8)]"></div>
                <h3 className="text-xl font-bold text-white">Desarrollo Web Freelance</h3>
                <p className="text-purple-300 font-mono text-sm mb-2">Independiente | Buga | Ago 2025 - Actual</p>
                <ul className="text-gray-400 space-y-2 text-sm list-disc list-inside">
                  <li>Desarrollo de páginas web sencillas enfocado en la satisfacción del usuario.</li>
                  <li>Publicación y mantenimiento garantizando funcionamiento adecuado.</li>
                  <li>Adaptación de soluciones web según requerimientos específicos.</li>
                </ul>
              </motion.div>

              <motion.div variants={fadeIn} className="relative pl-6 border-l-2 border-purple-500/30">
                <div className="absolute w-3 h-3 bg-purple-500 rounded-full -left-[7px] top-1.5 shadow-[0_0_10px_rgba(168,85,247,0.8)]"></div>
                <h3 className="text-xl font-bold text-white">Auxiliar de Tienda & Atención</h3>
                <p className="text-purple-300 font-mono text-sm mb-2">Kiosco Carvajal | Ginebra | Feb 2024 - Actual</p>
                <ul className="text-gray-400 space-y-2 text-sm list-disc list-inside">
                  <li>Manejo de caja y procesamiento de pagos.</li>
                  <li>Explicación detallada de productos.</li>
                  <li>Realización de entregas a clientes.</li>
                </ul>
              </motion.div>
            </div>
          </motion.section>

          {/* Formación */}
          <motion.section 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="bg-black/40 backdrop-blur-md border border-white/10 p-8 rounded-2xl flex flex-col h-full"
          >
            <h2 className="text-2xl font-mono text-white mb-6 flex items-center gap-3">
              <GraduationCap className="text-purple-400" />
              Educación
            </h2>
            
            <div className="space-y-6 flex-1">
              <motion.div variants={fadeIn} className="relative pl-6 border-l-2 border-emerald-500/30 pb-4">
                <div className="absolute w-3 h-3 bg-emerald-500 rounded-full -left-[7px] top-1.5 shadow-[0_0_10px_rgba(16,185,129,0.8)]"></div>
                <h3 className="text-lg font-bold text-white leading-tight">Tecnología en Desarrollo de Software</h3>
                <p className="text-emerald-300 font-mono text-sm mb-1">Universidad del Valle, Buga | 2027</p>
                <p className="text-gray-400 text-sm">Conocimientos en programación, desarrollo web, bases de datos y pruebas de software.</p>
              </motion.div>

              <motion.div variants={fadeIn} className="relative pl-6 border-l-2 border-emerald-500/30 pb-4">
                <div className="absolute w-3 h-3 bg-emerald-500 rounded-full -left-[7px] top-1.5 shadow-[0_0_10px_rgba(16,185,129,0.8)]"></div>
                <h3 className="text-lg font-bold text-white leading-tight">Técnico en Asistencia Administrativa</h3>
                <p className="text-emerald-300 font-mono text-sm mb-1">Curso de 20 horas</p>
              </motion.div>

              <motion.div variants={fadeIn} className="relative pl-6 border-l-2 border-emerald-500/30">
                <div className="absolute w-3 h-3 bg-emerald-500 rounded-full -left-[7px] top-1.5 shadow-[0_0_10px_rgba(16,185,129,0.8)]"></div>
                <h3 className="text-lg font-bold text-white leading-tight">Básico Mercadeo y Servicio al Cliente</h3>
                <p className="text-emerald-300 font-mono text-sm mb-1">Curso de 20 horas</p>
              </motion.div>
            </div>
          </motion.section>
        </div>

        {/* Aptitudes */}
        <motion.section 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="bg-black/40 backdrop-blur-md border border-white/10 p-8 rounded-2xl mb-8"
        >
          <h2 className="text-2xl font-mono text-white mb-6 flex items-center gap-3">
            <Terminal className="text-purple-400" />
            <span className="text-purple-400">~/</span>Aptitudes
          </h2>
          
          <div className="flex flex-wrap gap-3">
            {[
              "Trabajo en equipo",
              "Atención al cliente",
              "Análisis de requisitos",
              "Herramientas ofimáticas",
              "Resolución de problemas",
              "Aprendizaje rápido",
              "Programación Web",
              "Bases de Datos",
            ].map((skill, index) => (
              <motion.div 
                key={index}
                variants={fadeIn}
                whileHover={{ scale: 1.05, backgroundColor: "rgba(168,85,247,0.2)" }}
                className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-gray-300 font-mono text-sm cursor-pointer transition-colors"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Footer */}
        <motion.footer 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-gray-500 font-mono text-sm mt-16"
        >
          <p>© {new Date().getFullYear()} Oscar David Cadavid Ramirez.</p>
          <p>Built with React, Tailwind CSS, and Framer Motion.</p>
        </motion.footer>

      </div>
    </div>
  );
}

export default App;
