import type { FaqItem } from "@/lib/types";

/* ============================================================= */
/*  FAQ = motor de deflección (PRD §S12 / design.md §9).         */
/*  ≥7 preguntas autocontenidas: cada respuesta CIERRA el tema    */
/*  (salvo la que requiere cotización real). Firmas «...»         */
/*  literales, intactas. Datos [completar: cliente] marcados.     */
/* ============================================================= */

export const faq: FaqItem[] = [
  {
    id: "consignacion",
    pregunta: "¿Trabajan con consignación?",
    respuesta:
      "No. «NO TRABAJAMOS CONSIGNACIÓN». Somos dueños de todo el stock que ves acá, así que negociás directo con nosotros y respondemos por cada auto. Sin intermediarios ni recargos de comisión.",
  },
  {
    id: "precio",
    pregunta: "¿El precio es negociable?",
    respuesta:
      "Sí, es «CONVERSABLE», sobre todo si venís con intención real y pagás al contado: ahí te hacemos el mejor precio. Los precios que ves son «desde», para que te ubiques.",
  },
  {
    id: "parte-de-pago",
    pregunta: "¿Aceptan mi auto como parte de pago?",
    respuesta:
      "Sí. «Recibimos tu vehículo como parte de pago». Pasanos marca, modelo, año y kilometraje y te decimos cuánto te lo tomamos. Llegás con tu usado, te vas con el nuevo.",
  },
  {
    id: "financiacion",
    pregunta: "¿Cómo es la financiación? ¿Qué requisitos piden?",
    respuesta:
      "Financiación propia, sin bancos de por medio. Requisitos básicos: cédula, comprobante de ingresos y una entrega inicial. [completar: cliente — requisitos y montos exactos]. Contanos tu caso por WhatsApp y armamos un plan a tu medida.",
    requiereContacto: true,
  },
  {
    id: "garantia",
    pregunta: "¿Tienen garantía? ¿Los autos están revisados?",
    respuesta:
      "«SOLO LO BUENO»: no entra cualquier auto a nuestro salón. Cada unidad pasa una revisión antes de publicarse. [completar: cliente — detalle de garantía y cobertura].",
    requiereContacto: true,
  },
  {
    id: "importados",
    pregunta: "¿Son autos importados?",
    respuesta:
      "Sí, la mayoría son recién importados (REC.IMPORT), y también tenemos algún usado nacional seleccionado. En cada auto ves el estado y los datos reales: caja, motor, kilómetros y año.",
  },
  {
    id: "ubicacion",
    pregunta: "¿Dónde están y en qué horario atienden?",
    respuesta:
      "Estamos en Av. Eusebio Ayala, Asunción, con showroom a la calle. Atendemos de Lunes a Viernes de 08:00 a 18:00 y Sábados de 08:00 a 13:00 [completar: cliente]. Tenés el mapa acá abajo en el footer; pasá a vernos cuando quieras.",
  },
  {
    id: "como-comprar",
    pregunta: "¿Cómo es el proceso de compra?",
    respuesta:
      "Simple: elegís tu auto del stock, nos escribís por WhatsApp (ya sabés cuál y cómo pagás) y coordinamos para que lo veas y te lo lleves. Todo directo con el dueño, sin vueltas.",
  },
];
