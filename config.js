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

  // Barra de imágenes que se desliza sola, sin cortes.
  carrusel: {
    // Elige tú qué fotos aparecen. Cada una lleva:
    //   imagen: ruta de la foto (obligatoria)
    //   titulo: texto sobre la foto (opcional)
    //   buscar: al tocar la foto, filtra productos con ese texto (opcional)
    // Si dejas la lista vacía [], usa las fotos de todos los productos.
    imagenes: [
      { imagen: "img/MDOTL.jpeg", titulo: "Mägo de Oz", buscar: "Mägo de Oz" },
    ],
    fondo: "img/fondo.jpg",                     // foto de fondo del carrusel, ej. "img/fondo.jpg" (vacío = sin foto)
    oscurecerFondo: 0.55,          // de 0 a 1: qué tanto se oscurece la foto de fondo
    espacioFondo: 80,              // espacio (en píxeles) arriba y abajo de las fotos; más número = franja más alta
    soloDestacados: false,         // solo se usa si la lista "imagenes" está vacía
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
      enlaceCatalogo: "https://wa.me/p/28948776831485030/51986081345",   // opcional: enlace del producto en tu catálogo de WhatsApp Business
      disponible: true,
    },
    {
      nombre: "",            // nombre de producto y talla para visualizar 
      categoria: "Polos",    // de acuerdo a la categoría del producto  
      precio: 1.00,         // precio del producto 
      descripcion: "",      // descripción del producto para saber más
      imagen: "img/",        // agregar: img/"nombre de la imagen".jpg
      enlaceCatalogo: "",   // opcional: enlace del producto en tu catálogo de WhatsApp Business
      disponible: true,     // true: para que esté disponible; false: para  
    },
    {
      nombre: "",            // nombre de producto y talla para visualizar 
      categoria: "Poleras",    // de acuerdo a la categoría del producto  
      precio: 1.00,         // precio del producto 
      descripcion: "",      // descripción del producto para saber más
      imagen: "img/",        // agregar: img/"nombre de la imagen".jpg
      enlaceCatalogo: "",   // opcional: enlace del producto en tu catálogo de WhatsApp Business
      disponible: true,     // true: para que esté disponible; false: para  
    },
    {
      nombre: "",            // nombre de producto y talla para visualizar 
      categoria: "Pantalones",    // de acuerdo a la categoría del producto  
      precio: 1.00,         // precio del producto 
      descripcion: "",      // descripción del producto para saber más
      imagen: "img/",        // agregar: img/"nombre de la imagen".jpg
      enlaceCatalogo: "",   // opcional: enlace del producto en tu catálogo de WhatsApp Business
      disponible: true,     // true: para que esté disponible; false: para  
    },
    {
      nombre: "",            // nombre de producto y talla para visualizar 
      categoria: "Camisas",    // de acuerdo a la categoría del producto  
      precio: 1.00,         // precio del producto 
      descripcion: "",      // descripción del producto para saber más
      imagen: "img/",        // agregar: img/"nombre de la imagen".jpg
      enlaceCatalogo: "",   // opcional: enlace del producto en tu catálogo de WhatsApp Business
      disponible: true,     // true: para que esté disponible; false: para  
    },
    {
      nombre: "",            // nombre de producto y talla para visualizar 
      categoria: "Accesorios",    // de acuerdo a la categoría del producto  
      precio: 1.00,         // precio del producto 
      descripcion: "",      // descripción del producto para saber más
      imagen: "img/",        // agregar: img/"nombre de la imagen".jpg
      enlaceCatalogo: "",   // opcional: enlace del producto en tu catálogo de WhatsApp Business
      disponible: true,     // true: para que esté disponible; false: para  
    },
    {
      nombre: "",            // nombre de producto y talla para visualizar 
      categoria: "Peluches",    // de acuerdo a la categoría del producto  
      precio: 1.00,         // precio del producto 
      descripcion: "",      // descripción del producto para saber más
      imagen: "img/",        // agregar: img/"nombre de la imagen".jpg
      enlaceCatalogo: "",   // opcional: enlace del producto en tu catálogo de WhatsApp Business
      disponible: true,     // true: para que esté disponible; false: para  
    },
    {
      nombre: "",            // nombre de producto y talla para visualizar 
      categoria: "Peluches",    // de acuerdo a la categoría del producto  
      precio: 1.00,         // precio del producto 
      descripcion: "",      // descripción del producto para saber más
      imagen: "img/",        // agregar: img/"nombre de la imagen".jpg
      enlaceCatalogo: "",   // opcional: enlace del producto en tu catálogo de WhatsApp Business
      disponible: true,     // true: para que esté disponible; false: para  
    },
  ],
};
