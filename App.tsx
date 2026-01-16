
import React, { useState, useEffect } from 'react';
import { BRAND_NAME, SERVICES, TESTIMONIALS, FAQS, PRIMARY_COLOR } from './constants';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'glass-card py-3 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#" className="flex items-center space-x-3 group">
          <div className="w-11 h-11 bg-red-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg transform group-hover:rotate-12 transition-transform">MS</div>
          <div className="flex flex-col">
            <span className="text-xl font-extrabold tracking-tight text-red-600 leading-none">Cuidando</span>
            <span className="text-xs font-bold tracking-widest text-gray-500 uppercase">com Amor</span>
          </div>
        </a>
        
        <div className="hidden lg:flex space-x-8 items-center">
          <a href="#diferenciais" className="text-sm font-bold text-gray-700 hover:text-red-600 transition-colors uppercase tracking-widest">Diferenciais</a>
          <a href="#servicos" className="text-sm font-bold text-gray-700 hover:text-red-600 transition-colors uppercase tracking-widest">Serviços</a>
          <a href="#metodo" className="text-sm font-bold text-gray-700 hover:text-red-600 transition-colors uppercase tracking-widest">Protocolos</a>
          <a href="#contato" className="text-sm font-bold text-gray-700 hover:text-red-600 transition-colors uppercase tracking-widest">Contato</a>
          <a 
            href="https://wa.me/5511900000000" 
            className="btn-gradient text-white px-8 py-3 rounded-2xl font-bold shadow-lg uppercase tracking-tighter"
          >
            Falar com Consultor
          </a>
        </div>

        <button className="lg:hidden text-red-600">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
      </div>
    </nav>
  );
};

const ServiceCard: React.FC<{ s: typeof SERVICES[0], idx: number }> = ({ s, idx }) => (
  <div className="group glass-card p-10 rounded-[40px] border border-white hover:border-red-200 transition-all duration-500 hover:-translate-y-4 relative overflow-hidden h-full flex flex-col">
    <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-bl-[100px] opacity-20 -mr-10 -mt-10 group-hover:scale-150 transition-transform"></div>
    <div className="w-20 h-20 bg-white rounded-[24px] shadow-sm flex items-center justify-center text-4xl mb-8 group-hover:bg-red-600 group-hover:text-white transition-all duration-300">
      {s.icon}
    </div>
    <h4 className="text-2xl font-black mb-4 text-gray-800 tracking-tight">{s.title}</h4>
    <p className="text-gray-600 leading-relaxed mb-8 flex-grow">{s.description}</p>
    <div className="pt-6 border-t border-gray-100 mt-auto">
      <span className="text-red-600 font-bold flex items-center group-hover:translate-x-3 transition-transform">
        Solicitar Informações <span className="ml-2">→</span>
      </span>
    </div>
  </div>
);

const App: React.FC = () => {
  return (
    <div className="relative overflow-x-hidden">
      <div className="mesh-bg"></div>
      <Navbar />

      {/* HERO SECTION - MODERN & EYE-CATCHING */}
      <section className="min-h-screen flex items-center pt-32 pb-20 px-6 relative">
        <div className="container mx-auto grid lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center space-x-3 bg-white/50 backdrop-blur-md px-5 py-2 rounded-full text-red-600 text-sm font-black mb-8 border border-white/50 shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-red-600 animate-ping"></span>
              <span>EXCELÊNCIA EM CUIDADO DOMICILIAR</span>
            </div>
            <h1 className="text-5xl md:text-8xl font-black leading-[1.05] mb-8 text-gray-900 tracking-tighter">
              Cuidado <span className="text-red-600">Premium</span>,<br/>Humanização <span className="italic text-gray-400">Total</span>.
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-2xl leading-relaxed">
              Redefinimos a assistência ao idoso através de <strong>protocolos rigorosos</strong> e uma seleção criteriosa dos melhores cuidadores do mercado. 
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <a 
                href="https://wa.me/5511900000000" 
                className="btn-gradient text-white px-12 py-5 rounded-[24px] font-black text-xl text-center flex items-center justify-center space-x-4 shadow-xl"
              >
                <span>Orçamento via WhatsApp</span>
                <span className="text-2xl">⚡</span>
              </a>
              <div className="flex items-center space-x-4 bg-white/40 backdrop-blur-sm p-4 rounded-[28px] border border-white">
                <div className="flex -space-x-3">
                  {[1,2,3].map(i => (
                    <img key={i} src={`https://i.pravatar.cc/100?img=${i+20}`} className="w-12 h-12 rounded-full border-2 border-white shadow-md" alt="User" />
                  ))}
                </div>
                <div className="text-sm font-bold text-gray-700">
                  <span className="text-red-600 font-black">Feedback Real</span> de Famílias Atendidas
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 relative">
            <div className="relative z-10 floating">
              <img 
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1000" 
                alt="Cuidadora profissional e idosa sorrindo" 
                className="rounded-[60px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.2)] border-[12px] border-white object-cover aspect-[4/5]"
              />
              <div className="absolute -bottom-10 -right-6 glass-card p-8 rounded-[32px] shadow-2xl animate-bounce">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 bg-red-600 rounded-2xl flex items-center justify-center text-white text-2xl">🛡️</div>
                  <div>
                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Segurança</p>
                    <p className="text-2xl font-black text-gray-800 tracking-tight">Protocolo Ouro</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border-2 border-red-100 rounded-full opacity-20 -z-10 border-dashed animate-[spin_100s_linear_infinite]"></div>
          </div>
        </div>
      </section>

      {/* DIFFERENTIATORS - TECH STYLE */}
      <section id="diferenciais" className="py-24 bg-gray-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?auto=format&fit=crop&q=80&w=1000" 
                alt="Apoio emocional de alto padrão" 
                className="rounded-[48px] opacity-80 shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent rounded-[48px]"></div>
              <div className="absolute top-8 left-8 bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-3xl">
                <p className="text-3xl font-black text-red-500">100%</p>
                <p className="text-xs font-bold uppercase tracking-widest text-gray-300">Profissionais Verificados</p>
              </div>
            </div>
            <div>
              <h2 className="text-red-500 font-black uppercase tracking-[0.3em] text-sm mb-6">Por que somos diferentes</h2>
              <h3 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter leading-tight">Gestão de <span className="text-red-500">Alta Performance</span> no Cuidado.</h3>
              <p className="text-gray-400 text-xl mb-12 leading-relaxed">
                Nossa metodologia é baseada em dados e métricas de qualidade. Utilizamos sistemas internos de gestão para garantir que cada cuidador cumpra rigorosamente os protocolos médicos e de bem-estar.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="flex items-start space-x-5">
                  <div className="w-12 h-12 bg-red-600/20 text-red-500 rounded-xl flex items-center justify-center text-2xl shadow-inner">📊</div>
                  <div>
                    <h5 className="font-bold text-xl mb-2">Relatórios Detalhados</h5>
                    <p className="text-sm text-gray-500 leading-relaxed">Informações precisas sobre saúde, humor e atividades enviados à família.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-5">
                  <div className="w-12 h-12 bg-red-600/20 text-red-500 rounded-xl flex items-center justify-center text-2xl shadow-inner">⚡</div>
                  <div>
                    <h5 className="font-bold text-xl mb-2">Resposta Crítica</h5>
                    <p className="text-sm text-gray-500 leading-relaxed">Central de apoio 24h para suporte ao cuidador e à família em emergências.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES - CLEAN & TECH GRID */}
      <section id="servicos" className="py-32 px-6">
        <div className="container mx-auto">
          <div className="text-center max-w-4xl mx-auto mb-24">
            <h2 className="text-red-600 font-black uppercase tracking-widest text-sm mb-4">Nossas Especialidades</h2>
            <h3 className="text-4xl md:text-7xl font-black text-gray-900 tracking-tighter mb-8 leading-none">Soluções Completas de Assistência.</h3>
            <div className="w-24 h-2 bg-red-600 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {SERVICES.map((s, idx) => (
              <ServiceCard key={idx} s={s} idx={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* METHOD - REFINED PROCESS */}
      <section id="metodo" className="py-32 bg-white relative">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-4xl md:text-6xl font-black mb-12 tracking-tighter leading-tight">O Rigor que Gera <span className="text-red-600">Confiança</span>.</h2>
              <div className="space-y-14 relative">
                <div className="absolute left-7 top-0 bottom-0 w-1 bg-gray-100 -z-10"></div>
                {[
                  {step: "01", title: "Triagem Psicométrica", desc: "Testes avançados para medir paciência, empatia e prontidão técnica.", icon: "🧠"},
                  {step: "02", title: "Plano de Cuidado Dinâmico", desc: "Elaboração de rotina personalizada revisada semanalmente.", icon: "📋"},
                  {step: "03", title: "Monitoramento Ativo", desc: "Check-ins de supervisão para garantir o padrão de excelência.", icon: "✅"}
                ].map((item, i) => (
                  <div key={i} className="flex space-x-8 group">
                    <div className="w-14 h-14 bg-white border-2 border-red-600 text-red-600 rounded-2xl flex items-center justify-center font-black text-xl shadow-lg group-hover:bg-red-600 group-hover:text-white transition-all duration-300">
                      {item.step}
                    </div>
                    <div>
                      <h5 className="text-2xl font-black mb-2 flex items-center tracking-tight">
                        {item.title} <span className="ml-3 opacity-0 group-hover:opacity-100 transition-opacity">{item.icon}</span>
                      </h5>
                      <p className="text-gray-500 text-lg leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2 grid grid-cols-2 gap-6">
              <div className="space-y-6">
                <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=600" className="rounded-[40px] shadow-2xl h-80 object-cover" alt="Health" />
                <img src="https://images.unsplash.com/photo-1513224502586-d1e602410265?auto=format&fit=crop&q=80&w=600" className="rounded-[40px] shadow-2xl h-64 object-cover" alt="Health" />
              </div>
              <div className="space-y-6 pt-12">
                <img src="https://images.unsplash.com/photo-1581578731548-c64695cc6958?auto=format&fit=crop&q=80&w=600" className="rounded-[40px] shadow-2xl h-64 object-cover" alt="Care" />
                <img src="https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&q=80&w=600" className="rounded-[40px] shadow-2xl h-80 object-cover" alt="Care" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS - PREMIUM STYLE */}
      <section id="depoimentos" className="py-32 bg-[#F8FAFC]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="text-red-600 font-black uppercase tracking-widest text-sm mb-4">Relatos de Gratidão</h2>
            <h3 className="text-4xl md:text-6xl font-black tracking-tighter">O impacto real em cada família.</h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="bg-white p-12 rounded-[56px] shadow-sm hover:shadow-2xl transition-all border border-gray-100 flex flex-col justify-between group relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-full bg-red-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div>
                  <div className="flex text-yellow-400 text-xl mb-8">★★★★★</div>
                  <p className="text-gray-700 text-xl leading-relaxed italic mb-10">"{t.text}"</p>
                </div>
                <div className="flex items-center space-x-5">
                  <div className="w-16 h-16 bg-red-50 rounded-3xl flex items-center justify-center font-black text-red-600 text-2xl group-hover:bg-red-600 group-hover:text-white transition-colors">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="font-black text-gray-900 text-lg">{t.name}</p>
                    <p className="text-xs font-bold text-gray-400 tracking-widest uppercase">{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION - CALL TO ACTION */}
      <section id="contato" className="py-24 px-6">
        <div className="container mx-auto">
          <div className="bg-red-600 rounded-[64px] p-12 md:p-24 text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
            <h2 className="text-4xl md:text-7xl font-black text-white mb-10 relative z-10 tracking-tighter leading-tight">Garantimos a paz de espírito <br className="hidden md:block"/> que sua família procura.</h2>
            <p className="text-red-50 text-xl md:text-2xl mb-16 max-w-3xl mx-auto relative z-10 font-medium">
              Entre em contato agora para uma consultoria gratuita. Vamos desenhar juntos o melhor plano de cuidado.
            </p>
            <div className="flex flex-col md:flex-row justify-center items-center gap-10 relative z-10">
              <a 
                href="https://wa.me/5511900000000" 
                className="bg-white text-red-600 px-16 py-6 rounded-[30px] font-black text-2xl hover:bg-gray-100 transition-all shadow-2xl hover:scale-105 active:scale-95"
              >
                Chamar Especialista
              </a>
              <div className="text-white text-left">
                <p className="text-sm font-bold opacity-60 uppercase tracking-widest mb-1">E-mail corporativo</p>
                <p className="text-2xl font-black">contato@mscuidado.com.br</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER - MODERN DARK */}
      <footer className="bg-white text-gray-900 pt-32 pb-12 border-t border-gray-100">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-20 mb-20">
            <div className="lg:col-span-6">
              <div className="flex items-center space-x-3 mb-10">
                <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl">MS</div>
                <span className="text-2xl font-black tracking-tighter">MS Cuidando com Amor</span>
              </div>
              <p className="text-gray-500 text-xl leading-relaxed mb-12 max-w-md">
                Excelência técnica e humanização no atendimento domiciliar. Transformando o ato de cuidar em uma missão de vida.
              </p>
              <div className="flex space-x-4">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center hover:bg-red-600 hover:text-white transition-all cursor-pointer shadow-sm">
                    <span className="text-xl">🔗</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="lg:col-span-3">
              <h6 className="font-black text-sm uppercase tracking-widest mb-10 text-red-600">Menu Rápido</h6>
              <ul className="space-y-5 font-bold text-gray-600 text-lg">
                <li><a href="#diferenciais" className="hover:text-red-600 transition">Diferenciais</a></li>
                <li><a href="#servicos" className="hover:text-red-600 transition">Serviços</a></li>
                <li><a href="#metodo" className="hover:text-red-600 transition">Protocolos</a></li>
                <li><a href="#contato" className="hover:text-red-600 transition">Contato</a></li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h6 className="font-black text-sm uppercase tracking-widest mb-10 text-red-600">Área de Atuação</h6>
              <p className="text-gray-500 font-bold mb-6">Atendemos toda São Paulo, Grande ABC e Alphaville.</p>
              <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100">
                <p className="text-xs font-black text-red-600 uppercase mb-2">Central 24h</p>
                <p className="text-xl font-black text-gray-800 tracking-tighter">(11) 90000-0000</p>
              </div>
            </div>
          </div>
          
          <div className="pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-gray-400 font-bold text-sm tracking-tight">© 2026 {BRAND_NAME}. Todos os direitos reservados. CNPJ 00.000.000/0001-00</p>
            <div className="flex space-x-10 text-sm font-bold text-gray-400">
              <a href="#" className="hover:text-gray-900 transition">Políticas</a>
              <a href="#" className="hover:text-gray-900 transition">Privacidade</a>
            </div>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP - PREMIUM */}
      <a 
        href="https://wa.me/5511900000000" 
        className="fixed bottom-10 right-10 bg-green-500 text-white w-20 h-20 rounded-[30px] flex items-center justify-center shadow-[0_25px_50px_rgba(34,197,94,0.4)] hover:scale-110 active:scale-90 transition-all z-50 group"
        aria-label="WhatsApp"
      >
        <div className="absolute inset-0 bg-white/20 rounded-[30px] scale-0 group-hover:scale-100 transition-transform"></div>
        <span className="text-4xl relative z-10">💬</span>
      </a>
    </div>
  );
};

export default App;
