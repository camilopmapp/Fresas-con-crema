// Guarda cada pedido en Firestore y escucha el catálogo y el estado de la tienda.
import { firebaseConfig, FIREBASE_VERSION } from "./firebase-config.js";

if (firebaseConfig) {
  const base = `https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}`;
  const { initializeApp } = await import(`${base}/firebase-app.js`);
  const { getFirestore, doc, setDoc, onSnapshot, serverTimestamp } = await import(`${base}/firebase-firestore.js`);
  const db = getFirestore(initializeApp(firebaseConfig));

  // Abierto / cerrado: si no se puede leer, la página queda abierta para no bloquear ventas.
  onSnapshot(doc(db, "config", "tienda"),
    snap => window.ponerTienda?.(snap.exists() ? snap.data().abierto !== false : true, snap.exists() ? (snap.data().entrega || "") : ""),
    () => window.ponerTienda?.(true, ""));

  // Catálogo de productos (nuevo). Si aún no existe, se usa el menú anterior de fresas.
  onSnapshot(doc(db, "config", "catalogo"), snap => { if (snap.exists()) window.ponerCatalogo?.(snap.data()); }, () => {});
  onSnapshot(doc(db, "config", "menu"), snap => { if (snap.exists()) window.ponerMenu?.(snap.data()); }, () => {});

  window.guardarPedido = (p) =>
    setDoc(doc(db, "pedidos", p.codigo), { ...p, estado: "nuevo", creado: serverTimestamp() });
}
