/* ============================================================= */
/*  CONTRATO DE DATOS (PRD §6)                                    */
/*  Los componentes consumen SÓLO estos tipos. Cambiar la data    */
/*  (demo → listings reales/CMS) no debe requerir tocar JSX.      */
/* ============================================================= */

export type Caja = "automatica" | "manual";
export type Combustible = "nafta" | "diesel" | "hibrido";
export type EstadoVehiculo = "REC.IMPORT" | "usado";
export type FormaPago = "contado" | "financiado";

export interface Vehiculo {
  id: string;
  marca: string; // "Toyota"
  modelo: string; // "Auris"
  anio: number; // 2013
  ref: string; // "313" (referencia interna Drako)
  precioDesde: number | null; // Gs; null => "Consultar"
  moneda: "PYG";
  km: number | null;
  caja: Caja;
  motor: string; // "1.5cc"
  combustible: Combustible;
  estado: EstadoVehiculo;
  fotos: string[]; // vacío => placeholder branded (swappable)
  destacado: boolean; // true => aparece en S5-showcase
  badges?: string[]; // ["Importado", "Automático"]
}

/* Origen del contacto — para atribución/analítica (PRD §5.1). */
export type WhatsAppOrigen =
  | "directo"
  | "card"
  | "calificador"
  | "tasacion"
  | "final"
  | "float";

/* Lead calificado — perfil armado en la página (PRD §6). */
export interface LeadCalificado {
  origen: WhatsAppOrigen;
  autoId?: string; // sig-auto
  ref?: string;
  modelo?: string;
  anio?: number;
  precioDesde?: number | null;
  rangoPresupuesto?: [number, number];
  tieneUsado?: boolean; // sig-usado
  usado?: { marca?: string; modelo?: string; anio?: number; km?: number };
  formaPago?: FormaPago; // sig-pago
}

/* Form fallback de S13 (PRD §6). */
export interface LeadFallback {
  nombre: string;
  whatsapp: string;
  interes?: string; // 1 señal de calificación
}

export interface Testimonio {
  id: string;
  nombre: string;
  detalle: string; // rol/ciudad o auto comprado
  texto: string;
  auto?: string;
  demo: true; // marcado como contenido demo (PRD §11)
}

export interface FaqItem {
  id: string;
  pregunta: string;
  respuesta: string;
  /** true si la respuesta requiere cotización real (no cierra el tema). */
  requiereContacto?: boolean;
}
