import type { Locale } from "@/i18n";

// Wording used only by the booking preview. Shared booking wording stays in src/lib/booking/copy.ts.
const en = {
  bar: "Booking preview",
  restart: "Start over",
  backToSite: "Back to the website",
  backToTour: "Back to the tour",
  toursEyebrow: "Bamboo Bike Tours",
  toursTitle: "Choose your tour",
  toursIntro:
    "Pick the tour you would like to ride. You pay to send your request; the final date and time are agreed with our team afterwards.",
  adultPrice: "Adult",
  minorPrice: "Minor",
  book: "Book this tour",
  noPrice: "Placeholder: no price is available for this tour yet.",
  changeTour: "Change tour",
  steps: ["Participants", "Date and time", "Your details", "Summary", "Payment"],
  totalParticipants: "Total participants",
  pickDate: "Pick a date",
  scheduleNote:
    "Your selected date and time are preferences. After payment, our team will contact you to coordinate and confirm the final schedule.",
  summaryTitle: "Booking summary",
  summaryNote:
    "Your requested schedule will be finalised after payment, directly with the Etika team.",
  notes: "Notes",
  paymentTitle: "Payment",
  processing: "Processing the simulated payment…",
  failedTitle: "The simulated payment failed",
  failedBody: "Nothing was charged and no booking was created. You can try again.",
  cancelledTitle: "The simulated payment was cancelled",
  cancelledBody:
    "Nothing was charged and no booking was created. You can try again whenever you are ready.",
  retry: "Try again",
  backToSummary: "Back to the summary",
  thanksTitle: "Thank you for your booking!",
  thanksBody:
    "Our team will contact you directly to discuss your preferred schedule and confirm the final date and time.",
  statusLabel: "Booking status",
  pendingReview: "Pending Review",
  amountSimulated: "Amount paid (simulated)",
  simulatedNote: "This was a simulated payment. No money was charged.",
  newBooking: "Make another booking",
};

type PreviewCopy = typeof en;

const es: PreviewCopy = {
  bar: "Vista previa de reservas",
  restart: "Empezar de nuevo",
  backToSite: "Volver a la web",
  backToTour: "Volver al tour",
  toursEyebrow: "Bamboo Bike Tours",
  toursTitle: "Elige tu tour",
  toursIntro:
    "Elige el tour que te gustaría hacer. Pagas para enviar tu solicitud; la fecha y la hora definitivas se acuerdan después con nuestro equipo.",
  adultPrice: "Adulto",
  minorPrice: "Menor",
  book: "Reservar este tour",
  noPrice: "Texto provisional: este tour aún no tiene precio disponible.",
  changeTour: "Cambiar de tour",
  steps: ["Participantes", "Fecha y hora", "Tus datos", "Resumen", "Pago"],
  totalParticipants: "Total de participantes",
  pickDate: "Elige una fecha",
  scheduleNote:
    "La fecha y la hora que elijas son preferencias. Después del pago, nuestro equipo se pondrá en contacto contigo para coordinar y confirmar el horario definitivo.",
  summaryTitle: "Resumen de la reserva",
  summaryNote:
    "El horario solicitado se cerrará después del pago, directamente con el equipo de Etika.",
  notes: "Notas",
  paymentTitle: "Pago",
  processing: "Procesando el pago simulado…",
  failedTitle: "El pago simulado ha fallado",
  failedBody:
    "No se ha cobrado nada y no se ha creado ninguna reserva. Puedes volver a intentarlo.",
  cancelledTitle: "El pago simulado se ha cancelado",
  cancelledBody:
    "No se ha cobrado nada y no se ha creado ninguna reserva. Puedes volver a intentarlo cuando quieras.",
  retry: "Volver a intentarlo",
  backToSummary: "Volver al resumen",
  thanksTitle: "¡Gracias por tu reserva!",
  thanksBody:
    "Nuestro equipo se pondrá en contacto contigo directamente para hablar de tu horario preferido y confirmar la fecha y la hora definitivas.",
  statusLabel: "Estado de la reserva",
  pendingReview: "Pendiente de revisión",
  amountSimulated: "Importe pagado (simulado)",
  simulatedNote: "Ha sido un pago simulado. No se ha cobrado nada.",
  newBooking: "Hacer otra reserva",
};

const ca: PreviewCopy = {
  bar: "Vista prèvia de reserves",
  restart: "Tornar a començar",
  backToSite: "Tornar al web",
  backToTour: "Tornar al tour",
  toursEyebrow: "Bamboo Bike Tours",
  toursTitle: "Tria el teu tour",
  toursIntro:
    "Tria el tour que t'agradaria fer. Pagues per enviar la sol·licitud; la data i l'hora definitives s'acorden després amb el nostre equip.",
  adultPrice: "Adult",
  minorPrice: "Menor",
  book: "Reservar aquest tour",
  noPrice: "Text provisional: aquest tour encara no té preu disponible.",
  changeTour: "Canviar de tour",
  steps: ["Participants", "Data i hora", "Les teves dades", "Resum", "Pagament"],
  totalParticipants: "Total de participants",
  pickDate: "Tria una data",
  scheduleNote:
    "La data i l'hora que triïs són preferències. Després del pagament, el nostre equip es posarà en contacte amb tu per coordinar i confirmar l'horari definitiu.",
  summaryTitle: "Resum de la reserva",
  summaryNote:
    "L'horari sol·licitat es tancarà després del pagament, directament amb l'equip d'Etika.",
  notes: "Notes",
  paymentTitle: "Pagament",
  processing: "Processant el pagament simulat…",
  failedTitle: "El pagament simulat ha fallat",
  failedBody: "No s'ha cobrat res i no s'ha creat cap reserva. Pots tornar-ho a provar.",
  cancelledTitle: "El pagament simulat s'ha cancel·lat",
  cancelledBody:
    "No s'ha cobrat res i no s'ha creat cap reserva. Pots tornar-ho a provar quan vulguis.",
  retry: "Tornar-ho a provar",
  backToSummary: "Tornar al resum",
  thanksTitle: "Gràcies per la teva reserva!",
  thanksBody:
    "El nostre equip es posarà en contacte amb tu directament per parlar del teu horari preferit i confirmar la data i l'hora definitives.",
  statusLabel: "Estat de la reserva",
  pendingReview: "Pendent de revisió",
  amountSimulated: "Import pagat (simulat)",
  simulatedNote: "Ha estat un pagament simulat. No s'ha cobrat res.",
  newBooking: "Fer una altra reserva",
};

const COPY: Record<Locale, PreviewCopy> = { en, es, ca };
export const previewCopy = (locale: Locale): PreviewCopy => COPY[locale];
export type { PreviewCopy };
