import { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'rw' | 'fr' | 'es';

const translations: Record<Language, Record<string, string>> = {
  en: {
    nav_home: "Home", nav_about: "About", nav_services: "Services", nav_products: "Products", nav_login: "Login", nav_dashboard: "Dashboard",
    hero_status: "Systems Online", hero_title_1: "Rwanda's", hero_title_2: "Trade Command",
    hero_desc: "Navigate the future of African commerce. Authentic Rwandan artisan goods delivered through quantum-secured supply chains.",
    hero_cta_1: "Explore Cargo Bay", hero_cta_2: "View Mission Log",
    // About
    about_overline: "Ship's Log", about_title_1: "The", about_title_2: "Made in Rwanda", about_title_3: "Mission",
    about_desc: "A chronological record of Rwanda's economic transformation through digital commerce, artisan empowerment, and global market access.",
    telemetry_title: "Telemetry Data", impact_title_1: "Economic", impact_title_2: "Impact", impact_title_3: "Metrics",
    impact_desc: "Real-time data visualization of Rwanda's digital commerce growth.",
    // Services
    svc_overline: "Drone Delivery Systems", svc_title_1: "Commerce", svc_title_2: "Infrastructure",
    svc_desc: "Secure escrow payments, e-commerce hosting for local vendors, and autonomous drone delivery across 28 zones.",
    process_overline: "Transaction Protocol", process_title_1: "How It", process_title_2: "Works",
    step1_title: "Select Cargo", step1_desc: "Browse the marketplace and add products to your cargo manifest.",
    step2_title: "Authorize Payment", step2_desc: "Funds are secured in escrow vault pending delivery confirmation.",
    step3_title: "Drone Dispatch", step3_desc: "Autonomous drone picks up cargo from vendor cluster hub.",
    step4_title: "Delivery Confirmed", step4_desc: "Escrow releases funds to vendor. Transaction complete.",
    // Products
    prod_overline: "Cargo Bay", prod_title_1: "Product", prod_title_2: "Catalog",
    prod_desc: "Browse the complete inventory of Rwandan artifacts ready for interstellar dispatch.",
    filter_all: "All Cargo", add_cart: "Add to Cargo",
    // Cart
    cart_overline: "Payload Authorization", cart_title_1: "Cargo", cart_title_2: "Manifest",
    cart_empty: "Cargo manifest is empty. Browse the cargo bay to add products.",
    cart_go_products: "Go to Cargo Bay",
    summary_title: "Payload Summary", subtotal: "Subtotal", tax: "Tax (18% VAT)",
    shipping: "Drone Shipping", total_label: "Total Payload Value",
    authorize_btn: "Authorize Payload Transaction",
    escrow_note: "Funds secured in escrow vault until delivery confirmation. Multi-signature release protocol active.",
    // Login
    login_title: "Crew Access Portal", login_subtitle: "Enter your credentials to access the navigation dashboard.",
    login_email: "Email / Callsign", login_password: "Access Code", login_remember: "Remember me",
    login_forgot: "Forgot code?", login_submit: "Access Dashboard",
    login_switch: "New crew member?", login_create: "Create Account",
    // Register
    register_header: "NEW USER PROFILE", register_title: "Create Account", register_btn: "Initiate Registration",
    reg_first: "First Name", reg_last: "Last Name", reg_email: "Email Address",
    reg_password: "Password", reg_type: "Vendor / User Type", reg_terms: "I accept the Transmission Protocols",
    reg_back: "Back to Login",
    // Dashboard
    dash_title: "Mission Control", dash_subtitle: "Real-time command center for IWACU trade operations.",
    dash_revenue: "Total Revenue", dash_orders: "Active Orders", dash_artisans: "Artisans Online",
    dash_zones: "Delivery Zones", dash_recent: "Recent Transactions", dash_performance: "Performance Metrics",
    dash_product: "Product", dash_customer: "Customer", dash_amount: "Amount", dash_status: "Status",
    // Footer
    footer_desc: "Afrofuturistic marketplace bridging Rwandan artisans with the global cosmos.",
    footer_nav: "Navigation", footer_account: "Account", footer_system: "System",
    footer_rights: "© 2025 IWACU Marketplace. All rights reserved.",
    // Common
    in_stock: "In Stock", low_stock: "Low Stock",
  },
  rw: {
    nav_home: "Ahabanza", nav_about: "Ibigwi", nav_services: "Serivisi", nav_products: "Ibikoresho", nav_login: "Kwinjira", nav_dashboard: "Igenzura",
    hero_status: "Sisitemu Zikorana", hero_title_1: "Ubuyobozi", hero_title_2: "bw'Ubucuruzi",
    hero_desc: "Shakisha ejo hazaza h'ubucuruzi bw'Afurika. Ibikoresho by'ubwiza byo mu Rwanda bitwarwe n'inzira zizewe.",
    hero_cta_1: "Shakisha Ibikoresho", hero_cta_2: "Reba Ibigwi",
    about_overline: "Inyandiko", about_title_1: "Intego", about_title_2: "Bikorewe mu Rwanda", about_title_3: "",
    about_desc: "Inyandiko y'ihinduka ry'ubukungu bw'u Rwanda binyuze mu bucuruzi bw'ikoranabuhanga.",
    telemetry_title: "Amakuru", impact_title_1: "Ingaruka", impact_title_2: "ku Bukungu", impact_title_3: "",
    impact_desc: "Igaragaza ry'amakuru ku mikurire y'ubucuruzi bw'ikoranabuhanga mu Rwanda.",
    svc_overline: "Serivisi zo Kohereza", svc_title_1: "Ibikorwa", svc_title_2: "by'Ubucuruzi",
    svc_desc: "Kwishyura kwizewe, ububasha bw'abacuruzi, no kohereza mu turere 28.",
    process_overline: "Inzira y'Ibikorwa", process_title_1: "Uko", process_title_2: "Bikora",
    step1_title: "Hitamo Ibintu", step1_desc: "Shakisha ibikoresho ubikore ku rutonde rwawe.",
    step2_title: "Emeza Kwishyura", step2_desc: "Amafaranga abitswe mu kigega cyizewe.",
    step3_title: "Kohereza", step3_desc: "Indege nto ifata ibintu ku kigo cy'umucuruzi.",
    step4_title: "Byemejwe", step4_desc: "Ikigega gitanga amafaranga ku mucuruzi.",
    prod_overline: "Ububiko", prod_title_1: "Urutonde", prod_title_2: "rw'Ibikoresho",
    prod_desc: "Shakisha ibikoresho byose by'u Rwanda biteganyijwe koherezwa.",
    filter_all: "Byose", add_cart: "Ongeraho",
    cart_overline: "Kwemeza Ibintu", cart_title_1: "Urutonde", cart_title_2: "rw'Ibintu",
    cart_empty: "Urutonde rw'ibintu rurimo ubusa. Shakisha ibikoresho.",
    cart_go_products: "Jya ku Bikoresho",
    summary_title: "Incamake", subtotal: "Igiteranyo", tax: "Umusoro (18%)",
    shipping: "Kohereza", total_label: "Igiteranyo Rusange",
    authorize_btn: "Emeza Kwishyura",
    escrow_note: "Amafaranga abitswe mu kigega kugeza ibintu bigeze.",
    login_title: "Kwinjira", login_subtitle: "Injiza amazina yawe yo kwinjira.",
    login_email: "Imeli", login_password: "Ijambo ry'ibanga", login_remember: "Unkumbure",
    login_forgot: "Wibagiwe?", login_submit: "Injira",
    login_switch: "Mushya?", login_create: "Iyandikishe",
    register_header: "PROFILI NSHYA", register_title: "Kwiyandikisha", register_btn: "Tangira Kwiyandikisha",
    reg_first: "Izina Ry'Mbere", reg_last: "Izina Ry'Umuryango", reg_email: "Imeli",
    reg_password: "Ijambo ry'ibanga", reg_type: "Ubwoko", reg_terms: "Nemera amategeko",
    reg_back: "Garuka ku Kwinjira",
    dash_title: "Igenzura", dash_subtitle: "Ikigo cy'ubuyobozi bw'ubucuruzi bwa IWACU.",
    dash_revenue: "Amafaranga Yose", dash_orders: "Ibisabwa Bikora", dash_artisans: "Abahanga Bari Kuri Interineti",
    dash_zones: "Uturere two Kohereza", dash_recent: "Ibikorwa Bishya", dash_performance: "Imikorere",
    dash_product: "Igikoresho", dash_customer: "Umukiriya", dash_amount: "Amafaranga", dash_status: "Imiterere",
    footer_desc: "Isoko rihuriza abahanga b'u Rwanda n'isi yose.",
    footer_nav: "Ubuyobozi", footer_account: "Konti", footer_system: "Sisitemu",
    footer_rights: "© 2025 IWACU. Uburenganzira bwose burabungabunga.",
    in_stock: "Birahari", low_stock: "Bikeya",
  },
  fr: {
    nav_home: "Accueil", nav_about: "À propos", nav_services: "Services", nav_products: "Produits", nav_login: "Connexion", nav_dashboard: "Tableau de bord",
    hero_status: "Systèmes En Ligne", hero_title_1: "Le Commandement", hero_title_2: "Commercial",
    hero_desc: "Naviguez vers l'avenir du commerce africain. Produits artisanaux rwandais authentiques livrés via des chaînes d'approvisionnement sécurisées.",
    hero_cta_1: "Explorer les Produits", hero_cta_2: "Voir la Mission",
    about_overline: "Journal de Bord", about_title_1: "La Mission", about_title_2: "Made in Rwanda", about_title_3: "",
    about_desc: "Un record chronologique de la transformation économique du Rwanda.",
    telemetry_title: "Données Télémétrie", impact_title_1: "Impact", impact_title_2: "Économique", impact_title_3: "",
    impact_desc: "Visualisation de données en temps réel de la croissance du commerce numérique.",
    svc_overline: "Systèmes de Livraison", svc_title_1: "Infrastructure", svc_title_2: "Commerciale",
    svc_desc: "Paiements sécurisés, hébergement e-commerce, et livraison par drone dans 28 zones.",
    process_overline: "Protocole de Transaction", process_title_1: "Comment ça", process_title_2: "Fonctionne",
    step1_title: "Sélectionner", step1_desc: "Parcourez le marché et ajoutez des produits.",
    step2_title: "Autoriser le Paiement", step2_desc: "Les fonds sont sécurisés en attente de livraison.",
    step3_title: "Envoi par Drone", step3_desc: "Le drone autonome récupère la cargaison.",
    step4_title: "Livraison Confirmée", step4_desc: "Les fonds sont libérés au vendeur.",
    prod_overline: "Soute à Cargaison", prod_title_1: "Catalogue", prod_title_2: "Produits",
    prod_desc: "Parcourez l'inventaire complet des artefacts rwandais prêts à l'expédition.",
    filter_all: "Tout", add_cart: "Ajouter au Panier",
    cart_overline: "Autorisation Charge", cart_title_1: "Manifeste", cart_title_2: "Cargaison",
    cart_empty: "Le manifeste de cargaison est vide. Parcourez la soute pour ajouter des produits.",
    cart_go_products: "Aller aux Produits",
    summary_title: "Résumé", subtotal: "Sous-total", tax: "Taxe (18% TVA)",
    shipping: "Livraison Drone", total_label: "Valeur Totale",
    authorize_btn: "Autoriser la Transaction",
    escrow_note: "Fonds sécurisés en séquestre jusqu'à confirmation de livraison.",
    login_title: "Portail d'Accès", login_subtitle: "Entrez vos identifiants pour accéder au tableau de bord.",
    login_email: "Email / Indicatif", login_password: "Code d'Accès", login_remember: "Se souvenir",
    login_forgot: "Code oublié?", login_submit: "Accéder au Tableau",
    login_switch: "Nouveau membre?", login_create: "Créer un Compte",
    register_header: "NOUVEAU PROFIL", register_title: "Créer un Compte", register_btn: "Lancer l'Inscription",
    reg_first: "Prénom", reg_last: "Nom", reg_email: "Adresse Email",
    reg_password: "Mot de passe", reg_type: "Type d'Utilisateur", reg_terms: "J'accepte les protocoles",
    reg_back: "Retour à la Connexion",
    dash_title: "Centre de Contrôle", dash_subtitle: "Centre de commande en temps réel pour les opérations IWACU.",
    dash_revenue: "Revenu Total", dash_orders: "Commandes Actives", dash_artisans: "Artisans En Ligne",
    dash_zones: "Zones de Livraison", dash_recent: "Transactions Récentes", dash_performance: "Métriques",
    dash_product: "Produit", dash_customer: "Client", dash_amount: "Montant", dash_status: "Statut",
    footer_desc: "Marché afrofuturiste reliant les artisans rwandais au cosmos mondial.",
    footer_nav: "Navigation", footer_account: "Compte", footer_system: "Système",
    footer_rights: "© 2025 IWACU Marketplace. Tous droits réservés.",
    in_stock: "En Stock", low_stock: "Stock Faible",
  },
  es: {
    nav_home: "Inicio", nav_about: "Acerca de", nav_services: "Servicios", nav_products: "Productos", nav_login: "Login", nav_dashboard: "Panel",
    hero_status: "Sistemas En Línea", hero_title_1: "El Comando", hero_title_2: "Comercial",
    hero_desc: "Navegue por el futuro del comercio africano. Productos artesanales auténticos de Ruanda entregados a través de cadenas de suministro seguras.",
    hero_cta_1: "Explorar Productos", hero_cta_2: "Ver Misión",
    about_overline: "Registro de Misión", about_title_1: "La Misión", about_title_2: "Hecho en Ruanda", about_title_3: "",
    about_desc: "Un registro cronológico de la transformación económica de Ruanda.",
    telemetry_title: "Datos de Telemetría", impact_title_1: "Impacto", impact_title_2: "Económico", impact_title_3: "",
    impact_desc: "Visualización de datos en tiempo real del crecimiento del comercio digital.",
    svc_overline: "Sistemas de Entrega con Drones", svc_title_1: "Infraestructura", svc_title_2: "Comercial",
    svc_desc: "Pagos seguros en custodia, alojamiento de comercio electrónico y entrega autónoma con drones en 28 zonas.",
    process_overline: "Protocolo de Transacción", process_title_1: "Cómo", process_title_2: "Funciona",
    step1_title: "Seleccionar Carga", step1_desc: "Explore el mercado y agregue productos.",
    step2_title: "Autorizar Pago", step2_desc: "Los fondos se aseguran en depósito.",
    step3_title: "Despacho de Drone", step3_desc: "El drone autónomo recoge la carga.",
    step4_title: "Entrega Confirmada", step4_desc: "Los fondos se liberan al vendedor.",
    prod_overline: "Bahía de Carga", prod_title_1: "Catálogo de", prod_title_2: "Productos",
    prod_desc: "Explore el inventario completo de artefactos ruandeses listos para envío.",
    filter_all: "Todo", add_cart: "Agregar",
    cart_overline: "Autorización de Carga", cart_title_1: "Manifiesto de", cart_title_2: "Carga",
    cart_empty: "El manifiesto de carga está vacío. Explore la bahía de carga para agregar productos.",
    cart_go_products: "Ir a Productos",
    summary_title: "Resumen", subtotal: "Subtotal", tax: "Impuesto (18% IVA)",
    shipping: "Envío con Drone", total_label: "Valor Total",
    authorize_btn: "Autorizar Transacción",
    escrow_note: "Fondos asegurados en custodia hasta confirmación de entrega.",
    login_title: "Portal de Acceso", login_subtitle: "Ingrese sus credenciales para acceder al panel.",
    login_email: "Email / Indicativo", login_password: "Código de Acceso", login_remember: "Recordarme",
    login_forgot: "¿Olvidaste el código?", login_submit: "Acceder al Panel",
    login_switch: "¿Nuevo miembro?", login_create: "Crear Cuenta",
    register_header: "NUEVO PERFIL", register_title: "Crear Cuenta", register_btn: "Iniciar Registro",
    reg_first: "Nombre", reg_last: "Apellido", reg_email: "Correo Electrónico",
    reg_password: "Contraseña", reg_type: "Tipo de Usuario", reg_terms: "Acepto los protocolos",
    reg_back: "Volver al Login",
    dash_title: "Centro de Control", dash_subtitle: "Centro de comando en tiempo real para operaciones IWACU.",
    dash_revenue: "Ingresos Totales", dash_orders: "Pedidos Activos", dash_artisans: "Artesanos En Línea",
    dash_zones: "Zonas de Entrega", dash_recent: "Transacciones Recientes", dash_performance: "Métricas",
    dash_product: "Producto", dash_customer: "Cliente", dash_amount: "Monto", dash_status: "Estado",
    footer_desc: "Mercado afrofuturista conectando artesanos ruandeses con el cosmos global.",
    footer_nav: "Navegación", footer_account: "Cuenta", footer_system: "Sistema",
    footer_rights: "© 2025 IWACU Marketplace. Todos los derechos reservados.",
    in_stock: "En Stock", low_stock: "Poco Stock",
  }
};

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'en',
  setLang: () => {},
  t: (key: string) => key,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem('lang');
    return (saved as Language) || 'en';
  });

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem('lang', newLang);
  };

  const t = (key: string): string => {
    return translations[lang]?.[key] || translations['en']?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
