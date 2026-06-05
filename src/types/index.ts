export interface ProjectData {
  name: string;
  teamName: string;
  tagline: string;
}

export interface RetoData {
  contexto: string;
  problema: string;
  usuario: string;
  solucion: string;
  restricciones: string;
}

export interface AnalisisData {
  problemaTexto: string;
  necesidadTexto: string;
  oportunidadTexto: string;
}

export interface SolucionData {
  concepto: string;
  caracteristica1: string;
  caracteristica2: string;
  caracteristica3: string;
}

export interface AppData {
  project: ProjectData;
  reto: RetoData;
  analisis: AnalisisData;
  solucion: SolucionData;
}

export interface TeamMember {
  name: string;
  role: string;
  career: string;
  email: string;
  icon: string;
}

export interface Milestone {
  id: number;
  dateStr: string;
  title: string;
  start: Date;
  end: Date;
}

export interface CurrentMilestone extends Milestone {
  status: string;
}
