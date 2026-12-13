// Maps the original public file paths to their Lovable CDN copies.
// Handmade.png, Workshop_outdoor.png and partsinwork.png point at same-size WebP copies
// of the same photos (about 8x lighter); the PNG originals stay in src/assets/site/.

import a0 from "@/assets/site/SDG_Catalan__ods11_ca_ciutats-sostenibles-240.webp.asset.json";
import a1 from "@/assets/site/SDG_Catalan__ods12_ca_consum-responsable-240.webp.asset.json";
import a2 from "@/assets/site/SDG_Catalan__ods13_ca_accio-climatica-240.webp.asset.json";
import a3 from "@/assets/site/SDG_Catalan__ods15_ca_ecosistemes-terrestres-240.webp.asset.json";
import a4 from "@/assets/site/SDG_Catalan__ods17_ca_aliances-objectius-240.webp.asset.json";
import a5 from "@/assets/site/SDG_Catalan__ods3_ca_salut-benestar-240.webp.asset.json";
import a6 from "@/assets/site/SDG_Catalan__ods4_ca_educacio-qualitat-240.webp.asset.json";
import a7 from "@/assets/site/SDG_Catalan__ods8_ca_feina-digna-240.webp.asset.json";
import a8 from "@/assets/site/SDG_Catalan__ods9_ca_industria-innovacio-240.webp.asset.json";
import a9 from "@/assets/site/SDG_English__ods11_en_sustainable-cities-240.webp.asset.json";
import a10 from "@/assets/site/SDG_English__ods12_en_responsible-consumption-240.webp.asset.json";
import a11 from "@/assets/site/SDG_English__ods13_en_climate-action-240.webp.asset.json";
import a12 from "@/assets/site/SDG_English__ods15_en_life-on-land-240.webp.asset.json";
import a13 from "@/assets/site/SDG_English__ods17_en_partnerships-goal-240.webp.asset.json";
import a14 from "@/assets/site/SDG_English__ods3_en_good-health-240.webp.asset.json";
import a15 from "@/assets/site/SDG_English__ods4_en_quality-education-240.webp.asset.json";
import a16 from "@/assets/site/SDG_English__ods8_en_decent-work-240.webp.asset.json";
import a17 from "@/assets/site/SDG_English__ods9_en_industry-innovation-240.webp.asset.json";
import a18 from "@/assets/site/SDG_Spanish__ods11_es_ciudades-sostenibles-240.webp.asset.json";
import a19 from "@/assets/site/SDG_Spanish__ods12_es_consumo-responsable-240.webp.asset.json";
import a20 from "@/assets/site/SDG_Spanish__ods13_es_accion-climatica-240.webp.asset.json";
import a21 from "@/assets/site/SDG_Spanish__ods15_es_ecosistemas-terrestres-240.webp.asset.json";
import a22 from "@/assets/site/SDG_Spanish__ods17_es_alianzas-objetivos-240.webp.asset.json";
import a23 from "@/assets/site/SDG_Spanish__ods3_es_salud-bienestar-240.webp.asset.json";
import a24 from "@/assets/site/SDG_Spanish__ods4_es_educacion-calidad-240.webp.asset.json";
import a25 from "@/assets/site/SDG_Spanish__ods8_es_trabajo-decente-240.webp.asset.json";
import a26 from "@/assets/site/SDG_Spanish__ods9_es_innovacion-industria-240.webp.asset.json";
import a27 from "@/assets/site/assets__32px-Flag_of_Catalonia.svg.png.asset.json";
import a28 from "@/assets/site/assets__32px-Flag_of_Spain.svg.png.asset.json";
import a29 from "@/assets/site/assets__32px-Flag_of_the_United_Kingdom_-3-5-.svg.png.asset.json";
import a30 from "@/assets/site/assets__BMX.jpg.asset.json";
import bmxSmall from "@/assets/site/assets__BMX-1000.webp.asset.json";
import forestSmall from "@/assets/site/assets__Bamboo-forest-1100.webp.asset.json";
import closeupsSmall from "@/assets/site/assets__closeups-1000.webp.asset.json";
import a31 from "@/assets/site/assets__Bamboo-forest.jpg.asset.json";
import a32 from "@/assets/site/assets__E-bike.jpg.asset.json";
import a33 from "@/assets/site/assets__E-bikeUrban__04092025-DSC02766.jpg.asset.json";
import a34 from "@/assets/site/assets__E-bikeUrban__closeup.jpg.asset.json";
import a35 from "@/assets/site/assets__E-bike_tricycle.jpg.asset.json";
import a36 from "@/assets/site/assets__Handmade.webp.asset.json";
import a37 from "@/assets/site/assets__Push-bike__handmade-bamboo-push-bike-made-in-barcelona.mp4.asset.json";
import a38 from "@/assets/site/assets__Tricycle__IMG_20231221_102722.jpg.asset.json";
import a39 from "@/assets/site/assets__Tricycle__IMG_20231221_103541.jpg.asset.json";
import a40 from "@/assets/site/assets__Tricycle__tricycle-video.mp4.asset.json";
import a41 from "@/assets/site/assets__Workshop1.jpeg.asset.json";
import a42 from "@/assets/site/assets__Workshop2.jpeg.asset.json";
import a43 from "@/assets/site/assets__Workshop_outdoor.webp.asset.json";
import a44 from "@/assets/site/assets__bike-back.jpg.asset.json";
import a45 from "@/assets/site/assets__bike-illustration.jpeg.asset.json";
import a46 from "@/assets/site/assets__closeups.jpg.asset.json";
import a47 from "@/assets/site/assets__etikabikes.jpg.asset.json";
import a48 from "@/assets/site/assets__partsinwork.webp.asset.json";
import a49 from "@/assets/site/assets__tricycle.jpg.asset.json";
import a50 from "@/assets/site/logos__etika-white.png.asset.json";
import a51 from "@/assets/site/logos__etika_main_logo.png.asset.json";
import a52 from "@/assets/site/logos__logo_bcn-mes-sostenible.png.asset.json";
import a53 from "@/assets/site/logos__logo_biosphere.png.asset.json";
import a54 from "@/assets/site/logos__logo_pam-a-pam.png.asset.json";
import tour2h from "@/assets/site/assets__tours__2-hour.jpg.asset.json";
import tour3h from "@/assets/site/assets__tours__3-hour.jpg.asset.json";
import tour4h from "@/assets/site/assets__tours__4-hour.jpg.asset.json";
import tour5h from "@/assets/site/assets__tours__5-hour.jpg.asset.json";
import tour6h from "@/assets/site/assets__tours__6-hour.jpg.asset.json";
import streetArt from "@/assets/site/assets__tours__StreetArt.jpg.asset.json";
import streetArt2 from "@/assets/site/assets__tours__StreetArt2.jpg.asset.json";
import streetArt3 from "@/assets/site/assets__tours__StreetArt3.jpg.asset.json";
import tourFilm from "@/assets/site/assets__tours__tour.jpg.asset.json";

const urls: Record<string, string> = {
  // The SDG badges are served as 240px WebP copies of the original PNGs (shown at 80px).
  // Narrow-screen copy of /assets/BMX.jpg (1000px wide), for srcSet.
  "/assets/BMX-1000.webp": bmxSmall.url,
  // Narrow copies of /assets/Bamboo forest.jpg and /assets/closeups.jpg, for srcSet.
  "/assets/Bamboo forest-1100.webp": forestSmall.url,
  "/assets/closeups-1000.webp": closeupsSmall.url,
  "/SDG%20Catalan/ods11_ca_ciutats-sostenibles.png": a0.url,
  "/SDG%20Catalan/ods12_ca_consum-responsable.png": a1.url,
  "/SDG%20Catalan/ods13_ca_accio-climatica.png": a2.url,
  "/SDG%20Catalan/ods15_ca_ecosistemes-terrestres.png": a3.url,
  "/SDG%20Catalan/ods17_ca_aliances-objectius.png": a4.url,
  "/SDG%20Catalan/ods3_ca_salut-benestar.png": a5.url,
  "/SDG%20Catalan/ods4_ca_educacio-qualitat.png": a6.url,
  "/SDG%20Catalan/ods8_ca_feina-digna.png": a7.url,
  "/SDG%20Catalan/ods9_ca_industria-innovacio.png": a8.url,
  "/SDG%20English/ods11_en_sustainable-cities.png": a9.url,
  "/SDG%20English/ods12_en_responsible-consumption.png": a10.url,
  "/SDG%20English/ods13_en_climate-action.png": a11.url,
  "/SDG%20English/ods15_en_life-on-land.png": a12.url,
  "/SDG%20English/ods17_en_partnerships-goal.png": a13.url,
  "/SDG%20English/ods3_en_good-health.png": a14.url,
  "/SDG%20English/ods4_en_quality-education.png": a15.url,
  "/SDG%20English/ods8_en_decent-work.png": a16.url,
  "/SDG%20English/ods9_en_industry-innovation.png": a17.url,
  "/SDG%20Spanish/ods11_es_ciudades-sostenibles.png": a18.url,
  "/SDG%20Spanish/ods12_es_consumo-responsable.png": a19.url,
  "/SDG%20Spanish/ods13_es_accion-climatica.png": a20.url,
  "/SDG%20Spanish/ods15_es_ecosistemas-terrestres.png": a21.url,
  "/SDG%20Spanish/ods17_es_alianzas-objetivos.png": a22.url,
  "/SDG%20Spanish/ods3_es_salud-bienestar.png": a23.url,
  "/SDG%20Spanish/ods4_es_educacion-calidad.png": a24.url,
  "/SDG%20Spanish/ods8_es_trabajo-decente.png": a25.url,
  "/SDG%20Spanish/ods9_es_innovacion-industria.png": a26.url,
  "/assets/32px-Flag_of_Catalonia.svg.png": a27.url,
  "/assets/32px-Flag_of_Spain.svg.png": a28.url,
  "/assets/32px-Flag_of_the_United_Kingdom_(3-5).svg.png": a29.url,
  "/assets/BMX.jpg": a30.url,
  "/assets/Bamboo forest.jpg": a31.url,
  "/assets/E-bike.jpg": a32.url,
  "/assets/E-bikeUrban/04092025-DSC02766.jpg": a33.url,
  "/assets/E-bikeUrban/closeup.jpg": a34.url,
  "/assets/E-bike_tricycle.jpg": a35.url,
  "/assets/Handmade.png": a36.url,
  "/assets/Push-bike/handmade-bamboo-push-bike-made-in-barcelona.mp4": a37.url,
  "/assets/Tricycle/IMG_20231221_102722.jpg": a38.url,
  "/assets/Tricycle/IMG_20231221_103541.jpg": a39.url,
  "/assets/Tricycle/tricycle video.mp4": a40.url,
  "/assets/Workshop1.jpeg": a41.url,
  "/assets/Workshop2.jpeg": a42.url,
  "/assets/Workshop_outdoor.png": a43.url,
  "/assets/bike-back.jpg": a44.url,
  "/assets/bike-illustration.jpeg": a45.url,
  "/assets/closeups.jpg": a46.url,
  "/assets/etikabikes.jpg": a47.url,
  "/assets/partsinwork.png": a48.url,
  "/assets/tricycle.jpg": a49.url,
  "/logos/etika-white.png": a50.url,
  "/logos/etika_main_logo.png": a51.url,
  "/logos/logo_bcn-mes-sostenible.png": a52.url,
  "/logos/logo_biosphere.png": a53.url,
  "/logos/logo_pam-a-pam.png": a54.url,
  "/assets/tours/2-hour.jpg": tour2h.url,
  "/assets/tours/3-hour.jpg": tour3h.url,
  "/assets/tours/4-hour.jpg": tour4h.url,
  "/assets/tours/5-hour.jpg": tour5h.url,
  "/assets/tours/6-hour.jpg": tour6h.url,
  "/assets/tours/StreetArt.jpg": streetArt.url,
  "/assets/tours/StreetArt2.jpg": streetArt2.url,
  "/assets/tours/StreetArt3.jpg": streetArt3.url,
  "/assets/tours/tour.jpg": tourFilm.url,
};

// Solid bamboo-brown block shown where the original photo has not been supplied yet.
const MISSING_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 3'%3E%3Crect width='4' height='3' fill='%236d5940'/%3E%3C/svg%3E";

export function asset(path: string): string {
  const url = urls[path];
  if (url) return url;
  return /\.(mp4|mov|webm)$/i.test(path) ? "" : MISSING_IMAGE;
}
