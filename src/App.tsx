import { useState, useEffect } from 'react';
import { 
  Users, 
  Lightbulb, 
  Target, 
  Calendar, 
  LayoutDashboard, 
  Edit3, 
  Save, 
  ChevronRight,
  Briefcase,
  GraduationCap,
  ExternalLink
} from 'lucide-react';
import type { AppData, TeamMember, Milestone, CurrentMilestone } from './types';

// --- DATOS INICIALES ---
const defaultData: AppData = {
  project: {
    name: "Nexia",
    teamName: "Project404",
    tagline: "Conectando el ecosistema emprendedor local"
  },
  reto: {
    contexto: "Negocios, ecosistema informal y baja digitalización (Ciudades Creativas/Tecnológicas).",
    problema: "Desconexión entre oferta y demanda, oferta dispersa, canales informales sin confianza ni herramientas de gestión.",
    usuario: "Emprendedores, freelancers, MiPymes y clientes buscando proveedores.",
    solucion: "Desarrollo de una plataforma digital integradora.",
    restricciones: "Integrar gestión y formalización, fomentar confianza y encadenamientos productivos."
  },
  analisis: {
    problemaTexto: "Los emprendedores, MiPymes y clientes enfrentan una profunda desconexión, dispersión y falta de confianza al intentar enlazar la oferta y demanda de servicios o insumos.",
    necesidadTexto: "El ecosistema emprendedor necesita un entorno comercial transparente, integrado y accesible que les brinde visibilidad mutua y facilite la gestión segura de sus relaciones.",
    oportunidadTexto: "Existe una oportunidad para dinamizar la economía local transformando la forma en que los emprendedores se descubren y conectan, facilitando encadenamientos productivos sólidos."
  },
  solucion: {
    concepto: "Crear una plataforma que conecte emprendedores, PYMES y trabajadores locales confiables, facilitando encontrar servicios, colaboradores y proveedores cerca de su comunidad.",
    caracteristica1: "Eliminar la dependencia de recomendaciones informales mediante perfiles verificados, sistema de calificaciones, historial de trabajos y portafolios.",
    caracteristica2: "Integrar un directorio o módulo para que pequeños negocios y PYMES encuentren proveedores formales de materia prima, insumos y servicios.",
    caracteristica3: "Ayudar a trabajadores independientes a construir reputación digital como un paso previo hacia la formalización de sus servicios."
  }
};

const teamMembers: TeamMember[] = [
  { name: 'Dana Reymari Tijerino', role: 'Comunicadora', career: 'Derecho (2do año)', email: 'dreymaritp@uamv.edu.ni', icon: '🎤' },
  { name: 'Erving Josué Miranda', role: 'Desarrollo', career: 'Ing. en Sistemas (2do año)', email: 'ervingmr@uamv.edu.ni', icon: '💻' },
  { name: 'Hazell Carolina Borgen', role: 'Marketing', career: 'Ing. Industrial (2do año)', email: 'hcborgenr@uamv.edu.ni', icon: '📈' },
  { name: 'Leslie Massiel Galeano', role: 'Diseño Gráfico', career: 'Diseño Gráfico (3er año)', email: 'lgaleanom@uamv.edu.ni', icon: '🎨' },
  { name: 'Roberto Fabio Tercero', role: 'Desarrollo', career: 'Ing. en Sistemas (2do año)', email: 'rftercerom@uamv.edu.ni', icon: '⚙️' }
];

// DEFINICIÓN DE HITOS AUTOMATIZADA CON FECHAS REALES
const milestones: Milestone[] = [
  { id: 1, dateStr: '8 May - 15 Jun', title: 'Inscripciones', start: new Date('2026-05-08T00:00:00'), end: new Date('2026-06-15T23:59:59') },
  { id: 2, dateStr: '16 Jun - 31 Jul', title: 'Formación y Mentoring', start: new Date('2026-06-16T00:00:00'), end: new Date('2026-07-31T23:59:59') },
  { id: 3, dateStr: 'Agosto - Septiembre', title: 'Ideathones Regionales (Pitch 3 min)', start: new Date('2026-08-01T00:00:00'), end: new Date('2026-09-01T23:59:59') },
  { id: 4, dateStr: '2 - 4 Sept', title: 'Evaluación Técnica Nacional', start: new Date('2026-09-02T00:00:00'), end: new Date('2026-09-04T23:59:59') },
  { id: 5, dateStr: '10 Sept', title: 'Anuncio de Clasificados', start: new Date('2026-09-10T00:00:00'), end: new Date('2026-09-10T23:59:59') },
  { id: 6, dateStr: '8 - 9 Oct', title: 'La Gran Final (Festival Tecnológico)', start: new Date('2026-10-08T00:00:00'), end: new Date('2026-10-09T23:59:59') }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isEditing, setIsEditing] = useState(false);
  const [data, setData] = useState<AppData>(() => {
    const savedData = localStorage.getItem('nexia_data');
    return savedData ? JSON.parse(savedData) : defaultData;
  });

  // Persistencia local
  useEffect(() => {
    localStorage.setItem('nexia_data', JSON.stringify(data));
  }, [data]);

  // Helper para automatizar el hito actual/próximo
  const getCurrentOrNextMilestone = (): CurrentMilestone => {
    const now = new Date();
    // Buscar si estamos dentro de las fechas de un hito
    const active = milestones.find(m => now >= m.start && now <= m.end);
    if (active) return { ...active, status: 'Hito Actual' };
    
    // Si no hay hito activo, buscar el próximo en el futuro
    const upcoming = milestones.find(m => now < m.start);
    if (upcoming) return { ...upcoming, status: 'Próximo Hito' };
    
    // Si ya pasaron todos
    return { ...milestones[milestones.length - 1], status: 'Hackathon Finalizado' };
  };

  const currentMilestone = getCurrentOrNextMilestone();

  // Guardar cambios localmente
  const toggleEdit = () => {
    setIsEditing(!isEditing);
  };

  // Helper para manejar cambios en los inputs
  const handleChange = (section: keyof AppData, field: string, value: string) => {
    setData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  // Componente reutilizable para campos editables
  const EditableField = ({ 
    section, 
    field, 
    isTextArea = false, 
    className = "" 
  }: { 
    section: keyof AppData; 
    field: string; 
    isTextArea?: boolean; 
    className?: string; 
  }) => {
    // @ts-ignore - indexing with string field
    const value = data[section][field];
    if (isEditing) {
      return isTextArea ? (
        <textarea 
          className={`w-full p-3 border-2 border-teal-500 rounded-lg bg-teal-50 outline-none focus:ring-2 focus:ring-teal-200 transition-all resize-none ${className}`}
          rows={4}
          value={value}
          onChange={(e) => handleChange(section, field, e.target.value)}
        />
      ) : (
        <input 
          type="text"
          className={`w-full p-2 border-2 border-teal-500 rounded-lg bg-teal-50 outline-none focus:ring-2 focus:ring-teal-200 transition-all ${className}`}
          value={value}
          onChange={(e) => handleChange(section, field, e.target.value)}
        />
      );
    }
    return isTextArea ? <div className={className}>{value}</div> : <span className={className}>{value}</span>;
  };

  // Vistas de las Pestañas
  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-gradient-to-r from-[#008796] to-[#004d56] rounded-2xl p-8 text-white shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 opacity-10 transform translate-x-1/4 -translate-y-1/4">
                <Lightbulb size={200} />
              </div>
              <div className="relative z-10">
                <h2 className="text-teal-100 font-semibold tracking-wider uppercase text-sm mb-2">Proyecto Hackathon 2026</h2>
                <h1 className="text-5xl font-bold mb-4">
                  <EditableField section="project" field="name" className={isEditing ? "text-slate-800" : ""} />
                </h1>
                <p className="text-xl text-teal-50 max-w-2xl">
                  <EditableField section="project" field="tagline" className={isEditing ? "text-slate-800 text-base" : ""} />
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <div className="flex items-center gap-3 mb-4 text-[#008796]">
                  <Target size={24} />
                  <h3 className="font-bold text-lg text-slate-800">El Reto</h3>
                </div>
                <p className="text-slate-600 text-sm mb-4">Conecta Emprende (Avanzado). Ciudades Creativas y Tecnológicas.</p>
                <button onClick={() => setActiveTab('reto')} className="text-[#008796] font-medium text-sm flex items-center gap-1 hover:gap-2 transition-all">
                  Ver análisis <ChevronRight size={16} />
                </button>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <div className="flex items-center gap-3 mb-4 text-[#008796]">
                  <Lightbulb size={24} />
                  <h3 className="font-bold text-lg text-slate-800">La Solución</h3>
                </div>
                <p className="text-slate-600 text-sm mb-4">Plataforma integral B2B y B2C para conectar emprendedores y fomentar la formalización.</p>
                <button onClick={() => setActiveTab('solucion')} className="text-[#008796] font-medium text-sm flex items-center gap-1 hover:gap-2 transition-all">
                  Ver detalles <ChevronRight size={16} />
                </button>
              </div>

              <div className={`p-6 rounded-2xl shadow-sm border ${currentMilestone.status === 'Hito Actual' ? 'bg-[#eefafb] border-[#008796]' : 'bg-white border-slate-100'}`}>
                <div className="flex items-center gap-3 mb-4 text-[#008796]">
                  <Calendar size={24} />
                  <h3 className="font-bold text-lg text-slate-800">{currentMilestone.status}</h3>
                </div>
                <p className="text-slate-600 text-sm mb-4"><strong>{currentMilestone.dateStr}:</strong> {currentMilestone.title}</p>
                <button onClick={() => setActiveTab('hackathon')} className="text-[#008796] font-medium text-sm flex items-center gap-1 hover:gap-2 transition-all">
                  Ver cronograma <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        );
      
      case 'reto':
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <h2 className="text-3xl font-bold text-[#0f2c4a]">Anatomía del Desafío</h2>
              <a 
                href="https://drive.google.com/file/d/1DSa1BgikgPdc6jzGu7zyZaNCmH7sIwN6/view?usp=drive_link" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-teal-50 text-[#008796] rounded-xl font-bold hover:bg-teal-100 hover:shadow-sm transition-all border border-teal-200"
              >
                <ExternalLink size={18} /> Ver Imagen Original
              </a>
            </div>
            
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Columna Izquierda: Texto del Desafío */}
              <div className="w-full lg:w-1/2 bg-white rounded-2xl shadow-sm border border-slate-200 p-8 flex flex-col">
                <h3 className="text-xl font-bold text-[#0f2c4a] mb-6">Texto del desafío</h3>
                
                <div className="relative pl-6 mb-6">
                  <div className="absolute left-0 top-1 bottom-1 w-1.5 bg-yellow-400 rounded-full"></div>
                  <p className="text-slate-600 italic text-sm leading-relaxed mb-4">
                    "Existe una desconexión entre emprendedores que ofrecen servicios y las personas o empresas que los requieren, así como limitaciones significativas sobre proveedores de insumo, materia prima, servicios especializados y equipos productivos."
                  </p>
                  <p className="text-slate-600 italic text-sm leading-relaxed">
                    "Se presenta un ecosistema emprendedor con alta informalidad, baja digitalización y ausencia de plataformas que integren la conexión comercial con procesos de formalización... sin herramientas que integren visibilidad, confianza, gestión y procesos de formalización en un solo lugar."
                  </p>
                </div>

                <h4 className="text-sm font-bold text-[#0f2c4a] mt-auto mb-2">Luego el texto añade (Impacto esperado):</h4>
                <p className="text-slate-600 text-sm leading-relaxed italic">
                  "Desarrollar una plataforma que conecte oferta y demanda de servicios, brinde herramientas de gestión... facilitando la creación de enlazamientos productivos y comerciales y contando con una base sólida de proveedores formales."
                </p>
              </div>

              {/* Columna Derecha: Desarme del desafío */}
              <div className="w-full lg:w-1/2 bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
                <h3 className="text-xl font-bold text-[#0f2c4a] mb-6">Desarme del desafío</h3>
                
                <div className="flex flex-col border border-slate-200 rounded-lg overflow-hidden">
                  <div className="flex border-b border-slate-200 bg-white">
                    <div className="w-1/3 p-4 flex items-center border-r border-slate-200"><span className="font-bold text-xs md:text-sm text-[#0f2c4a]">Contexto/sector</span></div>
                    <div className="w-2/3 p-4 flex items-center"><EditableField section="reto" field="contexto" isTextArea className="text-xs md:text-sm text-slate-700 w-full" /></div>
                  </div>
                  <div className="flex border-b border-slate-200 bg-slate-50">
                    <div className="w-1/3 p-4 flex items-center border-r border-slate-200"><span className="font-bold text-xs md:text-sm text-[#0f2c4a]">Problema o tensión</span></div>
                    <div className="w-2/3 p-4 flex items-center"><EditableField section="reto" field="problema" isTextArea className="text-xs md:text-sm text-slate-700 w-full" /></div>
                  </div>
                  <div className="flex border-b border-slate-200 bg-white">
                    <div className="w-1/3 p-4 flex items-center border-r border-slate-200"><span className="font-bold text-xs md:text-sm text-[#0f2c4a]">Usuario o afectado</span></div>
                    <div className="w-2/3 p-4 flex items-center"><EditableField section="reto" field="usuario" isTextArea className="text-xs md:text-sm text-slate-700 w-full" /></div>
                  </div>
                  <div className="flex border-b border-teal-100 bg-teal-50/50">
                    <div className="w-1/3 p-4 flex items-center border-r border-teal-100"><span className="font-bold text-xs md:text-sm text-[#008796]">Solución sugerida</span></div>
                    <div className="w-2/3 p-4 flex items-center"><EditableField section="reto" field="solucion" isTextArea className="text-xs md:text-sm text-slate-800 font-medium w-full" /></div>
                  </div>
                  <div className="flex bg-white">
                    <div className="w-1/3 p-4 flex items-center border-r border-slate-200"><span className="font-bold text-xs md:text-sm text-[#0f2c4a]">Restricciones o criterios</span></div>
                    <div className="w-2/3 p-4 flex items-center"><EditableField section="reto" field="restricciones" isTextArea className="text-xs md:text-sm text-slate-700 w-full" /></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Fila Inferior: Análisis Profundo */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mt-4">
              <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200 bg-slate-50">
                <div className="p-6">
                  <h4 className="text-sm font-bold text-[#0f2c4a] mb-3 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-red-500"></div> El Problema</h4>
                  <EditableField section="analisis" field="problemaTexto" isTextArea className="text-slate-600 text-sm italic w-full leading-relaxed" />
                </div>
                <div className="p-6">
                  <h4 className="text-sm font-bold text-[#0f2c4a] mb-3 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-yellow-500"></div> La Necesidad</h4>
                  <EditableField section="analisis" field="necesidadTexto" isTextArea className="text-slate-600 text-sm italic w-full leading-relaxed" />
                </div>
                <div className="p-6">
                  <h4 className="text-sm font-bold text-[#0f2c4a] mb-3 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-500"></div> La Oportunidad</h4>
                  <EditableField section="analisis" field="oportunidadTexto" isTextArea className="text-slate-600 text-sm italic w-full leading-relaxed" />
                </div>
              </div>
            </div>

          </div>
        );

      case 'solucion':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-3xl font-bold text-[#0f2c4a]">Nuestra Solución (Base)</h2>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
              <h3 className="text-xl font-bold text-[#008796] mb-4">Concepto Principal</h3>
              <EditableField section="solucion" field="concepto" isTextArea className="text-slate-700 leading-relaxed text-lg" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              <div className="bg-[#eefafb] p-6 rounded-2xl border border-[#d5eff1]">
                <h4 className="font-bold text-[#006b77] mb-3">Visibilidad y Confianza (B2C)</h4>
                <EditableField section="solucion" field="caracteristica1" isTextArea className="text-slate-700 text-sm leading-relaxed" />
              </div>
              <div className="bg-[#eefafb] p-6 rounded-2xl border border-[#d5eff1]">
                <h4 className="font-bold text-[#006b77] mb-3">Enlazamiento (B2B)</h4>
                <EditableField section="solucion" field="caracteristica2" isTextArea className="text-slate-700 text-sm leading-relaxed" />
              </div>
              <div className="bg-[#eefafb] p-6 rounded-2xl border border-[#d5eff1]">
                <h4 className="font-bold text-[#006b77] mb-3">Fomento a Formalización</h4>
                <EditableField section="solucion" field="caracteristica3" isTextArea className="text-slate-700 text-sm leading-relaxed" />
              </div>
            </div>
          </div>
        );

      case 'equipo':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-end mb-8">
              <div>
                <h2 className="text-3xl font-bold text-[#0f2c4a]">Equipo Project404</h2>
                <p className="text-slate-500 mt-2">Roles interdisciplinarios listos para la Ruta Creativa.</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {teamMembers.map((member, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center text-center hover:shadow-md transition-shadow">
                  <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-3xl mb-4 border-2 border-teal-100 shadow-inner">
                    {member.icon}
                  </div>
                  <h3 className="font-bold text-lg text-slate-800">{member.name}</h3>
                  <span className="inline-block px-3 py-1 bg-teal-50 text-[#008796] text-xs font-bold rounded-full mt-2 mb-4">
                    {member.role}
                  </span>
                  <div className="w-full text-left space-y-2 text-sm">
                    <p className="flex items-center gap-2 text-slate-600"><GraduationCap size={16} className="text-slate-400"/> {member.career}</p>
                    <p className="flex items-center gap-2 text-slate-600"><Briefcase size={16} className="text-slate-400"/> {member.email}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'hackathon':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-3xl font-bold text-[#0f2c4a]">Info Hackathon 2026</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Cronograma */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <h3 className="text-xl font-bold text-[#008796] mb-6 flex items-center gap-2">
                  <Calendar size={24} /> Ruta Creativa
                </h3>
                <div className="space-y-4 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
                  
                  {milestones.map((item) => {
                    const now = new Date();
                    const isPast = now > item.end;
                    const isActive = now >= item.start && now <= item.end;
                    
                    let dotClass = "border-slate-300 bg-white";
                    let cardClass = "border-slate-100 bg-slate-50";
                    let dateClass = "text-slate-400";
                    let titleClass = "text-slate-500";

                    if (isActive) {
                      dotClass = "border-white bg-[#008796] shadow-[0_0_0_4px_rgba(0,135,150,0.2)] animate-pulse";
                      cardClass = "border-[#008796] bg-[#eefafb] shadow-md";
                      dateClass = "text-[#008796] font-bold";
                      titleClass = "text-[#0f2c4a] font-bold";
                    } else if (isPast) {
                      dotClass = "border-[#008796] bg-[#008796]";
                      dateClass = "text-slate-500 font-medium";
                      titleClass = "text-slate-600 line-through decoration-slate-300";
                    } else {
                      dateClass = "text-slate-500 font-medium";
                      titleClass = "text-slate-800 font-semibold";
                    }

                    return (
                      <div key={item.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                        <div className={`flex items-center justify-center w-5 h-5 rounded-full border-4 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-all ${dotClass}`}></div>
                        <div className={`w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] p-4 rounded-xl border shadow-sm transition-all ${cardClass}`}>
                          <span className={`text-xs tracking-wide ${dateClass}`}>{item.dateStr}</span>
                          <h4 className={`text-sm mt-1 ${titleClass}`}>{item.title}</h4>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Reglas de Evaluación */}
              <div className="space-y-6">
                <div className="bg-slate-800 text-white p-6 rounded-2xl shadow-sm">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-teal-400">
                    <Target size={24} /> Sistema de Evaluación
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="font-medium">Evaluación de Pitch (Ideathones)</span>
                        <span className="font-bold text-teal-400">30%</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2">
                        <div className="bg-teal-400 h-2 rounded-full" style={{width: '30%'}}></div>
                      </div>
                      <p className="text-xs text-slate-400 mt-2">Valor agregado (10%), Impacto (10%), Presentación (5%), Claridad (5%)</p>
                    </div>
                    <div className="pt-4 border-t border-slate-700">
                      <div className="flex justify-between mb-1">
                        <span className="font-medium">Entregables / Sprint Técnico</span>
                        <span className="font-bold text-blue-400">70%</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2">
                        <div className="bg-blue-400 h-2 rounded-full" style={{width: '70%'}}></div>
                      </div>
                      <p className="text-xs text-slate-400 mt-2">Desarrollo (30%), Diseño (20%), Marketing (20%)</p>
                    </div>
                  </div>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-2xl">
                  <h4 className="font-bold text-yellow-800 mb-2">Requisitos Clave Completados ✅</h4>
                  <ul className="text-sm text-yellow-700 space-y-2 list-disc pl-4">
                    <li>Equipo de 3 a 5 integrantes (Somos 5).</li>
                    <li>Perfiles obligatorios cubiertos (Dev, Marketing, Comms, Diseño).</li>
                    <li>Equidad de género (3 Mujeres, 2 Hombres).</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-slate-100 font-sans overflow-hidden">
      
      {/* SIDEBAR */}
      <aside className="w-64 bg-[#0f2c4a] text-white flex flex-col shadow-xl z-20">
        <div className="p-6">
          <div className="text-2xl font-black tracking-tighter text-white flex items-center gap-2">
            <span className="text-[#008796]">PROJECT</span>404
          </div>
          <p className="text-slate-400 text-xs mt-1">Hackathon 2026 Hub</p>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          {[
            { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
            { id: 'reto', icon: Target, label: 'El Reto' },
            { id: 'solucion', icon: Lightbulb, label: 'Propuesta Nexia' },
            { id: 'equipo', icon: Users, label: 'El Equipo' },
            { id: 'hackathon', icon: Calendar, label: 'Info Hackathon' },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive 
                    ? 'bg-[#008796] text-white shadow-md' 
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon size={20} />
                <span className="font-medium text-sm">{item.label}</span>
              </button>
            )
          })}
        </nav>

        <div className="p-4 bg-slate-800/50 m-4 rounded-xl border border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-blue-500 flex items-center justify-center font-bold shadow-lg">
              NX
            </div>
            <div>
              <p className="text-xs text-slate-400">Proyecto Activo</p>
              <p className="text-sm font-bold">{data.project.name}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        
        {/* TOP BAR */}
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-8 z-10">
          <h1 className="text-xl font-bold text-slate-800 capitalize">
            {activeTab.replace('solucion', 'Propuesta Nexia').replace('hackathon', 'Información Hackathon')}
          </h1>
          
          <button 
            onClick={toggleEdit}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm transition-all ${
              isEditing 
                ? 'bg-green-500 text-white shadow-lg shadow-green-200 hover:bg-green-600' 
                : 'bg-white border-2 border-slate-200 text-slate-600 hover:border-[#008796] hover:text-[#008796]'
            }`}
          >
            {isEditing ? (
              <><Save size={18} /> Guardar Cambios</>
            ) : (
              <><Edit3 size={18} /> Modo Edición</>
            )}
          </button>
        </header>

        {/* SCROLLABLE AREA */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-5xl mx-auto">
            {isEditing && (
              <div className="mb-6 p-4 bg-teal-50 border border-teal-200 rounded-xl text-teal-800 text-sm flex items-center gap-3 animate-pulse">
                <Edit3 size={20} className="text-teal-600" />
                <strong>Modo edición activado:</strong> Haz clic en los textos del Resumen, Reto y Solución para modificarlos.
              </div>
            )}
            
            {renderContent()}
          </div>
        </div>
      </main>

    </div>
  );
}
