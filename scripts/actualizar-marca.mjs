// Cambia el nombre de la página guardado en Firestore (config/catalogo.marca).
// Uso (desde GitHub Actions): node scripts/actualizar-marca.mjs "Delicias Caseras"
import { initializeApp, applicationDefault } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

const marca = (process.argv[2] || "").trim();
if (!marca || marca.length > 40) { console.error("Nombre inválido (1 a 40 caracteres)."); process.exit(1); }

initializeApp({ credential: applicationDefault(), projectId: "fresas-con-crema-f6fec" });
const ref = getFirestore().doc("config/catalogo");
const snap = await ref.get();
if (!snap.exists) {
  console.log(`No hay catálogo guardado todavía: la página y el panel ya usan «${marca}» por defecto. Nada que cambiar.`);
} else {
  const antes = snap.get("marca");
  await ref.update({ marca });
  console.log(`Nombre actualizado: «${antes}» → «${marca}».`);
}
