import Image from "next/image";
import Link from "next/link";
import { 
  CheckCircle2, 
  MapPin, 
  MessageCircle, 
  Wrench, 
  Search, 
  ShieldCheck, 
  Car,
  ChevronDown,
  Navigation,
  Clock,
  Star,
  ExternalLink
} from "lucide-react";

const FacebookIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
  </svg>
);

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Benefits />
      <Checklist />
      <About />
      <Testimonials />
      <Pricing />
      <HowItWorks />
      <FAQ />
      <Footer />
    </main>
  );
}

function Hero() {
  return (
    <section className="bg-primary text-white pt-16 pb-24 border-b border-white/5">
      <div className="container mx-auto px-4 text-center">
        <div className="relative w-full max-w-4xl mx-auto aspect-video mb-12 drop-shadow-[0_15px_35px_rgba(0,194,255,0.15)] rounded-2xl overflow-hidden ring-1 ring-white/10">
          <Image 
            src="/g-sid-hero.png" 
            alt="G-Sid Auto Check Logo y Presentación" 
            fill 
            className="object-cover"
            priority
          />
        </div>
        
        <div className="max-w-3xl mx-auto">
          <span className="inline-block py-1.5 px-3 rounded-full bg-accent/20 text-accent font-medium text-sm mb-6 border border-accent/30 shadow-lg">
            San Benito, Paraná, Oro Verde y Colonia Avellaneda
          </span>
          <p className="text-xl md:text-2xl text-gray-300 mb-10 text-balance font-light leading-relaxed">
            Servicio experto de inspección precompra automotriz. Revisamos a fondo para que tomes la mejor decisión con seguridad y respaldo.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="https://wa.me/5493434659966"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-primary font-bold py-4 px-8 rounded-xl transition-all transform hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(0,194,255,0.4)]"
            >
              <MessageCircle className="w-5 h-5" />
              Agendar Inspección
            </Link>
            <Link 
              href="#servicios"
              className="inline-flex items-center justify-center gap-2 bg-white/5 backdrop-blur-sm border border-white/20 hover:bg-white/10 text-white font-medium py-4 px-8 rounded-xl transition-all"
            >
              Ver qué revisamos
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  const benefits = [
    {
      title: "Tranquilidad Total",
      description: "Conocé el estado real del vehículo antes de invertir tu dinero.",
      icon: <ShieldCheck className="w-8 h-8 text-accent" />
    },
    {
      title: "Atención a Domicilio",
      description: "Nos trasladamos al lugar donde se encuentra el vehículo en nuestra zona de cobertura.",
      icon: <Navigation className="w-8 h-8 text-accent" />
    },
    {
      title: "Diagnóstico Computarizado",
      description: "Detectamos fallas ocultas en la electrónica que no se ven a simple vista.",
      icon: <Search className="w-8 h-8 text-accent" />
    }
  ];

  return (
    <section className="py-20 bg-surface">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-primary text-3xl md:text-4xl font-bold mb-4">¿Por qué elegir G-Sid Auto Check?</h2>
          <p className="text-text-muted text-lg">Te damos la seguridad que necesitas al momento de adquirir un vehículo de segunda mano.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow duration-300 group">
              <div className="w-16 h-16 bg-surface rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">{benefit.title}</h3>
              <p className="text-text-muted leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Checklist() {
  const items = [
    "Escaneo Electrónico Completo",
    "Micrometría de Pintura (Detección de choques)",
    "Análisis de Fluidos y Pérdidas",
    "Evaluación Técnica del Motor",
    "Prueba de Emisores y Sensores",
    "Revisión de Tren Delantero y Frenos",
    "Inspección de Interior y Confort",
    "Verificación General de Carrocería",
  ];

  return (
    <section id="servicios" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <div className="aspect-square relative rounded-3xl overflow-hidden shadow-2xl">
              <Image src="/engine_diagnostic.png" alt="Motor y escáner de diagnóstico" fill className="object-cover" />
              <div className="absolute inset-0 bg-primary/20"></div>
            </div>
            <div className="absolute -bottom-10 -right-10 bg-accent text-primary p-8 rounded-2xl shadow-xl hidden md:block">
              <p className="text-4xl font-black mb-1">+150</p>
              <p className="font-bold">Puntos de control</p>
            </div>
          </div>
          <div className="lg:w-1/2">
            <h2 className="text-primary text-3xl md:text-4xl font-bold mb-6">Puntos de Control Rigurosos</h2>
            <p className="text-text-muted text-lg mb-10 leading-relaxed">
              No dejamos nada librado al azar. Utilizamos equipamiento de última tecnología para medir y diagnosticar cada aspecto del vehículo.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-6">
              {items.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-accent shrink-0 mt-0.5" />
                  <span className="font-medium text-primary">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="py-20 bg-primary text-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
          <div className="lg:w-1/3 relative">
             <div className="aspect-[4/5] relative rounded-t-full rounded-b-3xl overflow-hidden shadow-[0_0_40px_rgba(0,194,255,0.15)] border-4 border-white/10 bg-primary-light">
               <Image src="/car_inspection.png" alt="Vehículo en inspección" fill className="object-cover hover:scale-105 transition-transform duration-700" />
             </div>
          </div>
          <div className="lg:w-2/3">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Conocé a Leandro Sid</h2>
            <p className="text-xl text-accent mb-6 font-medium">El especialista detrás de tu tranquilidad</p>
            <div className="space-y-6 text-gray-300 text-lg leading-relaxed font-light">
              <p>
                En <strong className="text-white font-semibold">G-Sid Auto Check</strong>, la pasión por la mecánica y el compromiso con la transparencia son los motores de nuestro trabajo. Lidero este servicio combinando años de experiencia con tecnología de diagnóstico de vanguardia.
              </p>
              <p>
                Ubicados en San Benito, Entre Ríos, y cubriendo Paraná, Colonia Avellaneda y Oro Verde, mi objetivo no es solo revisar un auto, sino brindarte la certeza que necesitas antes de cerrar un trato.
              </p>
              <p>
                No hay intermediarios ni vendedores involucrados en nuestro informe; seré tu asesor de confianza en cada paso.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const reviews = [
    {
      name: "Willy Baroni",
      platform: "Google Maps",
      rating: 5,
      text: "Excelente atención, amabilidad, predisposición y profesionalismo. Impecable el informe que se entrega una vez peritado el vehículo. Muy recomendable.",
      date: "Hace 1 mes"
    },
    {
      name: "Agustin Ramos",
      platform: "Facebook",
      rating: 5,
      text: "Muy buen servicio, Leandro es muy atento y el informe es súper completo. Me sirvió mucho para decidir la compra del auto.",
      date: "Hace 2 meses"
    },
    {
      name: "Damián Fontana",
      platform: "WhatsApp",
      rating: 5,
      text: "Excelente servicio. Me revisaron un auto en Paraná mientras yo estaba en otra ciudad. Súper confiable y detallista.",
      date: "Hace 3 meses"
    }
  ];

  return (
    <section id="testimonios" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block py-1 px-3 rounded-full bg-accent/10 text-accent font-semibold text-xs uppercase tracking-widest mb-4">
            Testimonios Reales
          </span>
          <h2 className="text-primary text-3xl md:text-5xl font-bold mb-6">Lo que dicen nuestros clientes</h2>
          <p className="text-text-muted text-lg">
            La confianza de quienes ya eligieron G-Sid Auto Check es nuestra mejor carta de presentación.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {reviews.map((review, idx) => (
            <div 
              key={idx} 
              className="bg-white p-8 rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-gray-100 flex flex-col hover:shadow-xl transition-all duration-300 group"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>
              
              <blockquote className="text-primary/80 italic mb-8 flex-grow leading-relaxed">
                "{review.text}"
              </blockquote>
              
              <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                <div>
                  <p className="font-bold text-primary">{review.name}</p>
                  <p className="text-xs text-text-muted">{review.platform} • {review.date}</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-surface flex items-center justify-center text-accent/50 group-hover:text-accent transition-colors">
                  {review.platform === "Google Maps" ? <Search className="w-5 h-5" /> : <MessageCircle className="w-5 h-5" />}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link 
            href="https://www.google.com/maps/place/G-Sid+Auto+Check/@-31.7868103,-60.4318665,17z/data=!4m8!3m7!1s0x95b44f5be877b5f5:0x32474fc9880d0d9b!8m2!3d-31.7868103!4d-60.4318665!9m1!1b1!16s%2Fg%2F11n48ryr0h?entry=ttu"
            target="_blank"
            className="flex items-center gap-2 text-primary font-bold hover:text-accent transition-colors group"
          >
            Ver todas las reseñas en Google
            <ExternalLink className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
          <div className="hidden sm:block w-px h-6 bg-gray-200"></div>
          <Link 
            href="https://wa.me/5493434659966"
            target="_blank"
            className="bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-primary-light transition-all shadow-lg hover:shadow-primary/20"
          >
            ¡Quiero agendar mi revisión!
          </Link>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section className="py-20 bg-surface relative">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-primary text-3xl md:text-4xl font-bold mb-4">Servicio Transparente</h2>
          <p className="text-text-muted text-lg">Invertir en una revisión profesional es ahorrar dinero en reparaciones futuras.</p>
        </div>
        
        <div className="max-w-lg mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 transform hover:-translate-y-2 transition-transform duration-300">
          <div className="bg-primary p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-2">Inspección Precompra</h3>
            <p className="text-accent">Revisión completa de la unidad</p>
          </div>
          <div className="p-8 pb-12 text-center">
            <div className="mb-8">
               <span className="text-4xl font-black text-primary uppercase tracking-wider">Consultar Precio</span>
               <p className="text-text-muted mt-3">Atención en nuestra zona de cobertura</p>
            </div>
            
            <Link 
              href="https://wa.me/5493434659966"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center py-4 bg-primary hover:bg-primary-light text-white font-bold rounded-xl transition-all shadow-md hover:shadow-xl"
            >
              Contactar por Valores Ahora
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { title: "Contacto", desc: "Escribinos por WhatsApp.", icon: <MessageCircle /> },
    { title: "Encuentro", desc: "Acordamos lugar de revisión.", icon: <MapPin /> },
    { title: "Inspección", desc: "Escaneo y control detallado.", icon: <Wrench /> },
    { title: "Informe", desc: "Diagnóstico claro para decidir.", icon: <Car /> },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-primary text-3xl md:text-4xl font-bold">Cómo Funciona</h2>
        </div>
        
        <div className="grid md:grid-cols-4 gap-8 relative max-w-5xl mx-auto">
          <div className="hidden md:block absolute top-10 left-10 right-10 h-[2px] bg-gray-100 z-0"></div>
          {steps.map((step, idx) => (
            <div key={idx} className="relative z-10 text-center flex flex-col items-center">
              <div className="w-20 h-20 bg-accent text-primary rounded-full flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(0,194,255,0.3)]">
                <span className="scale-150">{step.icon}</span>
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">{idx + 1}. {step.title}</h3>
              <p className="text-text-muted">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    { q: "¿Cuánto demora la revisión?", a: "La inspección completa toma aproximadamente 60 a 90 minutos, dependiendo del vehículo y de los detalles a evaluar." },
    { q: "¿Revisan motos o camionetas grandes?", a: "El servicio está orientado principalmente a autos y camionetas de uso particular (pick-ups). Consultanos específicamente por tu modelo para confirmar." },
    { q: "¿Me entregan algún certificado?", a: "Te proveemos un informe en formato PDF detallado en el momento, acompañado del reporte que genera nuestro equipo de diagnóstico electrónico para que tengas constancia del resultado." },
  ];

  return (
    <section className="py-20 bg-surface">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-primary text-3xl md:text-4xl font-bold">Preguntas Frecuentes</h2>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <details key={idx} className="group bg-white p-6 rounded-2xl shadow-sm border border-gray-100 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer text-primary font-bold text-lg">
                {faq.q}
                <ChevronDown className="w-5 h-5 text-accent group-open:rotate-180 transition-transform" />
              </summary>
              <div className="mt-4 text-text-muted leading-relaxed">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-primary pt-20 pb-10 text-white" id="contacto">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid md:grid-cols-3 gap-12 mb-16 border-b border-white/10 pb-16">
          <div>
             <h3 className="text-2xl font-black mb-6">G-SID<span className="text-accent">.</span><br/><span className="text-lg font-medium opacity-80">AUTO CHECK</span></h3>
             <p className="text-gray-400 leading-relaxed max-w-xs">
               Tu tranquilidad es nuestro principal objetivo. Protegé tu inversión comprando con total seguridad y respaldo profesional.
             </p>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">Contacto Rápido</h4>
            <div className="space-y-4 text-gray-300">
               <a href="https://wa.me/5493434659966" className="flex items-center gap-3 hover:text-accent transition-colors" target="_blank" rel="noreferrer">
                  <MessageCircle className="w-5 h-5" /> Consultar por WhatsApp
               </a>
               <a href="https://www.facebook.com/people/G-Sid-Auto-Check/61588201544243/" className="flex items-center gap-3 hover:text-accent transition-colors" target="_blank" rel="noreferrer">
                  <FacebookIcon className="w-5 h-5" /> Seguinos en Facebook
               </a>
               <a href="mailto:gsidautocheck@gmail.com" className="flex items-center gap-3 hover:text-accent transition-colors">
                  <Clock className="w-5 h-5" /> Escribinos un Email
               </a>
            </div>
          </div>
          <div>
             <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">Nuestra Ubicación</h4>
             <a href="https://www.google.com/maps/place/G-Sid+Auto+Check/@-31.7868103,-60.4318665,17z/data=!3m1!4b1!4m6!3m5!1s0x95b44f5be877b5f5:0x32474fc9880d0d9b!8m2!3d-31.7868103!4d-60.4318665!16s%2Fg%2F11n48ryr0h!18m1!1e1?entry=ttu&g_ep=EgoyMDI2MDQwMS4wIKXMDSoASAFQAw%3D%3D" className="flex items-start gap-3 text-gray-300 hover:text-accent transition-colors" target="_blank" rel="noreferrer">
                 <MapPin className="w-5 h-5 shrink-0 mt-1" /> 
                 <span>San Benito, Entre Ríos.<br/>Atendemos: Paraná, Oro Verde y Colonia Avellaneda.</span>
             </a>
             <div className="mt-6">
                <a href="https://www.google.com/maps/place/G-Sid+Auto+Check/@-31.7868103,-60.4318665,17z/data=!3m1!4b1!4m6!3m5!1s0x95b44f5be877b5f5:0x32474fc9880d0d9b!8m2!3d-31.7868103!4d-60.4318665!16s%2Fg%2F11n48ryr0h!18m1!1e1?entry=ttu&g_ep=EgoyMDI2MDQwMS4wIKXMDSoASAFQAw%3D%3D" className="inline-block bg-white/10 hover:bg-white/20 px-6 py-3 rounded-lg text-sm font-medium transition-colors border border-white/5" target="_blank" rel="noreferrer">
                  Ver en Google Maps
                </a>
             </div>
          </div>
        </div>
        <div className="text-center text-gray-500 text-sm">
           <p>&copy; {new Date().getFullYear()} G-Sid Auto Check. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
