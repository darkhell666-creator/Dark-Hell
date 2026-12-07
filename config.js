/* ==========================================================
   CONFIGURACIÓN DEL CATÁLOGO
   Este es el único archivo que necesitas editar.
   Solo quien tenga acceso de escritura al repositorio puede
   cambiarlo, así que solo tú controlas el contenido.
   ========================================================== */
window.CATALOGO = {
  marca: {
    nombre: "Dark Hell",
    eslogan: "Bienvenidos al Infierno",
    logo: "img/logo.png",          // ruta a tu logo (déjalo vacío "" para usar la inicial)
    moneda: "S/",                  // símbolo que se muestra antes del precio
  },

  contacto: {
    whatsapp: "51986081345",       // número con código de país, sin + ni espacios
    mensajeWhatsapp: "Hola, quiero adquirir un artículo",
    instagram: "darkhell.666",       // solo el usuario, sin @
    facebook: "DarkHellStore",         // solo el nombre/usuario de tu página
  },

  // Efectos visuales (pon false para apagar alguno)
  efectos: {
    brasas: true,                  // chispas que suben en el fondo
    chispas: true,                 // chispas al hacer clic o tocar
  },

  // Barra de imágenes que se desliza sola.
  // soloDestacados: false = usa todos los productos con imagen.
  // soloDestacados: true  = usa solo los que tengan destacado: true.
  carrusel: {
    soloDestacados: false,
    segundosPorImagen: 4,          // menor número = se mueve más rápido
  },

  categorias: ["Polos", "Poleras", "Pantalones", "Camisas", "Accesorios", "Peluches"],

  productos: [
    {
      nombre: "Mägo de Oz Finisterra talla L",
      categoria: "Polos",
      precio: 45.00,
      descripcion: "Polo de Mago de Oz álbum Finisterra tamaño L.",
      imagen: "img/MDOTL.jpeg",
      // enlaceCatalogo: "https://wa.me/p/28948776831485030/51986081345",   // opcional: enlace del producto en tu catálogo de WhatsApp Business
      disponible: true,
    },
    {
      nombre: "Producto de ejemplo 2",
      categoria: "Categoría B",
      precio: 48.5,
      descripcion: "Otra descripción breve. Puedes agregar tantos productos como necesites.",
      imagen: "img/producto2.jpg",
      disponible: true,
    },
    {
      nombre: "Producto agotado de ejemplo",
      categoria: "Categoría C",
      precio: 90,
      descripcion: "Con disponible: false aparece marcado como agotado.",
      imagen: "",
      disponible: false,
    },
  ],
};
