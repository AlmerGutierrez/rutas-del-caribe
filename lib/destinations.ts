// [código, nombre, aeropuerto habitual, descripción]
export const REGIONS: Record<string, [string, string, string, string][]> = {
  "Este": [["BAV","Bávaro","PUJ","Resorts y playas de arena blanca"],["CAP","Cap Cana","PUJ","Marina, golf y villas"],["BYH","Bayahíbe","LRM","Salida hacia Isla Saona"],["MIC","Miches","PUJ","Costa tranquila y Montaña Redonda"]],
  "Santo Domingo": [["ZC","Zona Colonial","SDQ","Historia y hoteles boutique"],["PIA","Piantini / Naco","SDQ","Negocios y gastronomía"],["BCH","Boca Chica","SDQ","Playa cercana"],["JDL","Juan Dolio","SDQ","Brisa marina y golf"]],
  "Samaná": [["LT","Las Terrenas","SDQ","Playas y ambiente europeo"],["SBS","Santa Bárbara de Samaná","SDQ","Malecón y ballenas en temporada"],["LGA","Las Galeras","SDQ","Camino a Playa Rincón"],["EVA","El Valle","SDQ","Selva y olas"]],
  "Costa Norte": [["CAB","Cabarete","POP","Kitesurf frente al mar"],["SOS","Sosúa","POP","Bahía para nadar y bucear"],["PD","Playa Dorada","POP","Resorts en Puerto Plata"],["RSJ","Río San Juan","POP","Laguna Gri-Gri"]],
  "Cibao y montaña": [["JAR","Jarabacoa","STI","Pinos y ríos"],["CON","Constanza","STI","Valle fresco de altura"],["STC","Santiago Centro","STI","Ciudad Corazón"],["SJM","San José de las Matas","STI","Ríos y descanso"]],
  "Sur": [["BAR","Barahona","SDQ","Montañas que caen al mar"],["BNI","Baní","SDQ","Dunas de Las Calderas"],["PED","Pedernales","SDQ","Bahía de las Águilas"],["SJU","San Juan","SDQ","Valle fértil del sur"]],
};
export const ALL = Object.values(REGIONS).flat();
export const AIRPORTS = [["PUJ","Punta Cana"],["SDQ","Santo Domingo"],["STI","Santiago"],["LRM","La Romana"],["POP","Puerto Plata"],["AZS","Samaná El Catey"]];
