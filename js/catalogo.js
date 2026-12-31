/* ============================================================
   ANIA BAKERY · GLUTEN FREE · DATOS DE LA TIENDA
   Este es el único archivo que necesitas editar para cambiar
   el WhatsApp, los precios, los nombres o las fotos.
   ============================================================ */

/* WHATSAPP
   Número con código de país y solo dígitos. Es el mismo del enlace wa.link/f8imzi.
   Si lo dejas vacío (""), se abre WHATSAPP_LINK y la tienda copia el pedido
   para que el cliente lo pegue, porque esos enlaces no aceptan texto. */
const WHATSAPP_NUMBER = "584127392544";
const WHATSAPP_LINK = "https://wa.link/f8imzi";

/* Horario en hora de Caracas, en minutos desde medianoche: [abre, cierra].
   Orden: domingo, lunes, martes, miércoles, jueves, viernes, sábado. */
const SEMANA = [8 * 60, 18 * 60 + 30];
const HORARIO = [[9 * 60, 18 * 60], SEMANA, SEMANA, SEMANA, SEMANA, SEMANA, SEMANA];

/* Productos sin foto: false = no se muestran en la tienda (siguen guardados abajo).
   Al ponerle foto a uno, aparece solo. Con true se muestran todos. */
const MOSTRAR_SIN_FOTO = false;

const CATEGORIAS = [
  { id: "panaderia",    nombre: "Panadería",          texto: "Panes libres de gluten para la mesa de todos los días." },
  { id: "salados",      nombre: "Pasteles y Salados", texto: "Hojaldres, cachitos y bocados para resolver el desayuno o el almuerzo." },
  { id: "secos",        nombre: "Postres Secos",      texto: "Para el café, la merienda o la lonchera." },
  { id: "frios",        nombre: "Postres Fríos",      texto: "Los clásicos de pastelería, también sin gluten. Consulta disponibilidad." },
  { id: "sugar-free",   nombre: "Sugar Free",         texto: "Para darse el gusto sin gluten y sin azúcar.",
    notas: { "Fríos": "Consulta disponibilidad.", "Coffee Cake": "En porciones. Consulta disponibilidad." } },
  { id: "encargo",      nombre: "Por Encargo",        texto: "Tortas enteras, panes y donuts que preparamos bajo pedido.",
    notas: {
      "Tortas enteras": "Pídelas con un día de anticipación. Si la quieres con decoración temática personalizada, son $10 adicionales.",
      "Tortas enteras Sugar Free": "Con un día de anticipación. Decoración temática: $10 adicionales.",
      "Coffee Cakes enteros": "Con un día de anticipación. Decoración temática: $10 adicionales.",
      "Panes y donuts": "Los preparamos bajo pedido.",
      "Catering": "Llevamos nuestra panadería a tus momentos especiales.",
    } },
  { id: "navidad",      nombre: "Navidad",            texto: "Los sabores de la temporada, sin gluten." },
  { id: "congelados",   nombre: "Congelados",         texto: "Para tener en casa y preparar cuando quieras." },
  { id: "deli",         nombre: "Menú Deli",          texto: "Recién hecho, para comer hoy." },
];

/* precio: en dólares. null = la tienda muestra "Consultar" y no lo suma.
   foto:   archivo dentro de img/. Sin foto, el producto queda oculto o sale en
           formato de carta, según MOSTRAR_SIN_FOTO.
   llena:  true si la foto tiene su propio fondo y debe cubrir la tarjeta.
   sub:    subtítulo opcional dentro de la categoría. Su aclaratoria va en "notas", en CATEGORIAS.
   sf:     true si es Sugar Free y está fuera de esa categoría. */
const PRODUCTOS = [
  // ---------- Panadería ----------
  { id: "pinita", cat: "panaderia", nombre: "Piñita", precio: 2.50, foto: "pinita.webp", llena: true, desc: "Panecillo suave con azúcar por encima, libre de gluten." },
  { id: "pan-cuadrado", cat: "panaderia", nombre: "Pan Cuadrado", precio: 10.00, foto: "pan-cuadrado.webp", llena: true, desc: "Pan de molde para sándwiches y tostadas." },
  { id: "pan-hamburguesa", cat: "panaderia", nombre: "Pan de Hamburguesa", precio: 11.00, foto: "pan-hamburguesa.webp", desc: "Paquete de 4 unidades." },
  { id: "pan-perro", cat: "panaderia", nombre: "Pan de Perro Caliente", precio: 11.00, foto: "pan-perro.webp", desc: "Paquete de 4 unidades, libre de gluten." },
  { id: "grissini-oregano", cat: "panaderia", nombre: "Grissini Orégano", precio: 4.00, foto: "grissini-oregano.webp", llena: true, desc: "Palitos de pan sin gluten con orégano." },
  { id: "grissini-parmesano", cat: "panaderia", nombre: "Grissini Parmesano", precio: 5.00, foto: "grissini-parmesano.webp", llena: true, desc: "Palitos de pan sin gluten con parmesano y ajonjolí." },

  // ---------- Pasteles y Salados ----------
  { id: "hojaldre-cabra-espinaca", cat: "salados", nombre: "Pastel de Hojaldre Queso Cabra y Espinaca", precio: 7.00, foto: "hojaldre-cabra-espinaca.webp", llena: true, desc: "Hojaldre sin gluten relleno de queso de cabra y espinaca." },
  { id: "hojaldre-pollo-queso", cat: "salados", nombre: "Pastel de Hojaldre Pollo y Queso Amarillo", precio: 6.50, foto: "hojaldre-pollo-queso.webp", desc: "Hojaldre sin gluten relleno de pollo y queso amarillo." },
  { id: "hojaldre-pollo", cat: "salados", nombre: "Pastel de Hojaldre Pollo", precio: 8.00, foto: "hojaldre-pollo.webp", llena: true, desc: "Hojaldre sin gluten relleno de pollo." },
  { id: "hojaldre-cordero", cat: "salados", nombre: "Pastel de Hojaldre Carne Mechada de Cordero", precio: 6.00, foto: "hojaldre-cordero.webp", llena: true, desc: "Hojaldre sin gluten relleno de cordero mechado." },
  { id: "mini-lunch", cat: "salados", nombre: "Mini Lunch", precio: 6.00, foto: "mini-lunch.webp", llena: true, desc: "Hojaldre sin gluten relleno de jamón de pavo y queso amarillo." },
  { id: "cachito-jamon", cat: "salados", nombre: "Cachito de Jamón de Pavo", precio: 7.00, foto: "cachito-jamon.webp", desc: "El desayuno venezolano, relleno de jamón de pavo y sin gluten." },
  { id: "cachito-pavo-queso", cat: "salados", nombre: "Cachito de Pavo y Queso Crema de Cabra", precio: 7.00, desc: "Relleno de jamón de pavo y queso crema de cabra." },
  { id: "cachito-tocineta", cat: "salados", nombre: "Cachito de Jamón y Tocineta", precio: 7.00, desc: "Relleno de jamón de pierna y tocineta." },
  { id: "strudel-manzana", cat: "salados", nombre: "Strudel de Manzana", precio: 7.00, foto: "strudel-manzana.webp", llena: true, desc: "Masa sin gluten rellena de manzana." },

  // ---------- Postres Secos ----------
  { id: "palmera", cat: "secos", nombre: "Palmera Tradicional", precio: 4.50, foto: "palmera.webp", llena: true, desc: "Hojaldre caramelizado y crujiente, sin gluten." },
  { id: "palmera-chocolate", cat: "secos", nombre: "Palmera con Chocolate", precio: 5.00, foto: "palmera-chocolate.webp", llena: true, desc: "La palmera de siempre, con chocolate." },
  { id: "palmeritas-pack", cat: "secos", nombre: "Palmeritas Pack", precio: 7.50, foto: "palmeritas-pack.webp", llena: true, desc: "Paquete de palmeritas para compartir." },
  { id: "palmeritas-tripack", cat: "secos", nombre: "Tripack de Palmeritas", precio: 3.50, foto: "palmeritas-tripack.webp", llena: true, desc: "Tres palmeritas para llevar." },
  { id: "alfajor", cat: "secos", nombre: "Alfajor", precio: 5.00, foto: "alfajor.webp", llena: true, desc: "Dos galletas suaves con relleno dulce y coco en el borde." },
  { id: "chocochips-pack", cat: "secos", nombre: "Chocochips Pack", precio: 8.00, foto: "chocochips-pack.webp", llena: true, desc: "Paquete de galletas con chips de chocolate." },
  { id: "galletas-limon-pack", cat: "secos", nombre: "Galletas de Limón Pack", precio: 8.00, foto: "galletas-limon.webp", llena: true, desc: "Paquete de galletas de limón, libres de gluten." },
  { id: "cinnamon-rolls", cat: "secos", nombre: "Cinnamon Rolls", precio: 6.00, foto: "cinnamon-roll.webp", llena: true, desc: "Masa enrollada con canela y glaseado por encima." },
  { id: "rollitos-canela", cat: "secos", nombre: "Rollitos de Canela", precio: 4.50, foto: "rollitos-canela.webp", llena: true, desc: "Rollitos de masa sin gluten con canela." },

  // ---------- Postres Fríos ----------
  { id: "tiramisu", cat: "frios", nombre: "Tiramisú", precio: 7.50, foto: "tiramisu.webp", llena: true, desc: "Capas de bizcocho sin gluten, café y crema." },
  { id: "pie-limon", cat: "frios", nombre: "Pie de Limón", precio: 7.50, foto: "pie-limon.webp", llena: true, desc: "Crema de limón y merengue tostado sobre una base sin gluten." },
  { id: "selva-negra", cat: "frios", nombre: "Selva Negra", precio: 7.50, foto: "selva-negra-porcion.webp", llena: true, desc: "Bizcocho de chocolate sin gluten, crema y cerezas." },
  { id: "tres-leches", cat: "frios", nombre: "Tres Leches", precio: 7.50, foto: "tres-leches-porcion.webp", llena: true, desc: "Bizcocho sin gluten bañado en tres leches." },
  { id: "opera", cat: "frios", nombre: "Ópera", precio: 7.50, foto: "opera.webp", llena: true, desc: "Capas finas de bizcocho, café y chocolate." },
  { id: "frasier", cat: "frios", nombre: "Frasier", precio: 7.50, foto: "frasier.webp", llena: true, desc: "Bizcocho sin gluten, crema y fresas." },

  // ---------- Sugar Free ----------
  { id: "sf-brownie", cat: "sugar-free", sub: "Secos", nombre: "Brownie", precio: 9.00, foto: "brownie.webp", desc: "Intenso de chocolate, sin gluten ni azúcar. Contiene almendra." },
  { id: "sf-brookie", cat: "sugar-free", sub: "Secos", nombre: "Brookie", precio: 8.00, foto: "brookie.webp", llena: true, desc: "Mitad brownie, mitad galleta. Contiene almendra y coco." },
  { id: "sf-palmeritas", cat: "sugar-free", sub: "Secos", nombre: "Palmeritas", precio: 10.50, foto: "palmeritas-sf.webp", llena: true, desc: "Hojaldre crujiente, sin gluten ni azúcar." },
  { id: "sf-chocolate-cookies", cat: "sugar-free", sub: "Secos", nombre: "Galleta de Chocolate", precio: 5.50, foto: "chocolate-cookies.webp", llena: true, desc: "Galleta de chocolate. Contiene almendra." },
  { id: "sf-chips-cookies", cat: "sugar-free", sub: "Secos", nombre: "Galleta Chocochips", precio: 4.00, foto: "galleta-chips.webp", llena: true, desc: "Galleta con chips de chocolate sin azúcar." },
  { id: "sf-galleta-limon", cat: "sugar-free", sub: "Secos", nombre: "Galleta de Limón", precio: 5.50, foto: "galleta-limon-sf.webp", llena: true, desc: "Galleta cítrica de limón. Contiene almendra." },
  { id: "sf-galleta-coco", cat: "sugar-free", sub: "Secos", nombre: "Galleta de Coco", precio: 4.00, foto: "galleta-coco.webp", llena: true, desc: "Galleta de coco." },
  { id: "sf-chocochips-pack", cat: "sugar-free", sub: "Secos", nombre: "Chocochips Pack Sugar Free", precio: 8.00, foto: "chocochips-pack.webp", llena: true, desc: "Paquete de galletas con chips de chocolate sin azúcar." },
  { id: "sf-galletas-naranja", cat: "sugar-free", sub: "Secos", nombre: "Galletas de Naranja Pack", precio: 6.00, foto: "galletas-naranja.webp", llena: true, desc: "Paquete de galletas de naranja." },
  { id: "sf-hojaldrito-pistacho", cat: "sugar-free", sub: "Secos", nombre: "Hojaldrito de Pistacho", precio: 5.00, foto: "hojaldrito-pistacho.webp", llena: true, desc: "Hojaldre relleno de crema de pistacho, con pistachos por encima." },
  { id: "sf-chocolate-muffins", cat: "sugar-free", sub: "Secos", nombre: "Chocolate Muffins", precio: 5.50, foto: "muffin-chocolate.webp", desc: "Muffin de chocolate con chips." },
  { id: "sf-carrot-muffins", cat: "sugar-free", sub: "Secos", nombre: "Carrot Muffins", precio: 4.50, foto: "muffin-zanahoria.webp", llena: true, desc: "Muffin de zanahoria con cubierta cremosa." },
  { id: "sf-choco-parchita", cat: "sugar-free", sub: "Fríos", nombre: "Choco Parchita", precio: 9.50, foto: "choco-parchita.webp", llena: true, desc: "Chocolate con el toque ácido de la parchita." },
  { id: "sf-cheesecake-fresa", cat: "sugar-free", sub: "Fríos", nombre: "Cheesecake de Fresa", precio: 9.50, foto: "cheesecake-fresa-sf.webp", llena: true, desc: "Cremoso de queso con fresa." },
  { id: "sf-tiramisu", cat: "sugar-free", sub: "Fríos", nombre: "Tiramisú SF", precio: 9.50, foto: "tiramisu.webp", llena: true, desc: "Nuestro tiramisú, sin azúcar." },
  { id: "sf-tres-leches-coco", cat: "sugar-free", sub: "Fríos", nombre: "Tres Leches de Coco", precio: 9.50, foto: "tres-leches-coco.webp", llena: true, desc: "Tres leches con coco." },
  { id: "sf-chocolate", cat: "sugar-free", sub: "Fríos", nombre: "Chocolate SF", precio: 9.50, desc: "Postre frío de chocolate." },
  { id: "sf-quesi-pro", cat: "sugar-free", sub: "Fríos", nombre: "Quesi-Pro", precio: 7.00, foto: "quesi-pro.webp", llena: true, desc: "Postre frío con leche descremada y proteína de suero." },
  { id: "sf-lemon-cake", cat: "sugar-free", sub: "Coffee Cake", nombre: "Coffee Cake de Limón", precio: 5.50, foto: "lemon-cake.webp", llena: true, desc: "Porción con limón, chía y chocolate blanco sin azúcar. Contiene almendra." },
  { id: "torta-naranja", cat: "sugar-free", sub: "Coffee Cake", nombre: "Coffee Cake de Naranja", precio: 5.50, foto: "torta-naranja.webp", llena: true, desc: "Porción de naranja con chocolate sin azúcar." },
  { id: "torta-zanahoria", cat: "sugar-free", sub: "Coffee Cake", nombre: "Coffee Cake de Zanahoria", precio: 9.00, foto: "torta-zanahoria.webp", llena: true, desc: "Porción con canela, pasas y nueces. Contiene nueces y almendra." },
  { id: "sf-banana-bread", cat: "sugar-free", sub: "Coffee Cake", nombre: "Coffee Cake de Banana", precio: 5.50, foto: "coffee-cake-banana.webp", llena: true, desc: "Porción de banana con chocolate sin azúcar." },

  // ---------- Por Encargo ----------
  { id: "enc-cheesecake-fresa", cat: "encargo", sub: "Tortas enteras", nombre: "Cheesecake de Fresa 2100 g", precio: 60.00, foto: "cheesecake-fresa-entero.webp", llena: true, desc: "Con fresa y queso crema de cabra." },
  { id: "enc-cheesecake-parchita", cat: "encargo", sub: "Tortas enteras", nombre: "Cheesecake de Parchita 2100 g", precio: 60.00, foto: "cheesecake-parchita.webp", llena: true, desc: "Con parchita y queso crema de cabra." },
  { id: "enc-opera", cat: "encargo", sub: "Tortas enteras", nombre: "Ópera 1000 g", precio: 60.00, foto: "opera.webp", llena: true, desc: "Capas de bizcocho, café y chocolate." },
  { id: "enc-selva-negra", cat: "encargo", sub: "Tortas enteras", nombre: "Selva Negra 2100 g", precio: 60.00, foto: "selva-negra.webp", desc: "Chocolate, cereza y chantilly." },
  { id: "enc-tiramisu", cat: "encargo", sub: "Tortas enteras", nombre: "Tiramisú Mascarpone 2100 g", precio: 60.00, foto: "tiramisu-entero.webp", desc: "Queso mascarpone, café y chantilly." },
  { id: "enc-tres-leches", cat: "encargo", sub: "Tortas enteras", nombre: "Tres Leches 1800 g", precio: 60.00, foto: "tres-leches-entero.webp", llena: true, desc: "Con leche de cabra y canela." },
  { id: "enc-brownie", cat: "encargo", sub: "Tortas enteras", nombre: "Brownie 1000 g", precio: 60.00, foto: "brownie.webp", desc: "Brownie entero de cacao. Contiene almendra." },
  { id: "enc-fraisier", cat: "encargo", sub: "Tortas enteras", nombre: "Fraisier 2000 g", precio: 60.00, foto: "frasier.webp", llena: true, desc: "Bizcocho, fresa y chantilly." },
  { id: "enc-pavlova", cat: "encargo", sub: "Tortas enteras", nombre: "Pavlova 1200 g", precio: 60.00, foto: "pavlova.webp", llena: true, desc: "Merengue con arequipe, chantilly y fresa." },
  { id: "enc-pie-limon", cat: "encargo", sub: "Tortas enteras", nombre: "Pie de Limón 1100 g", precio: 60.00, foto: "pie-limon-entero.webp", llena: true, desc: "Crema de limón y merengue." },
  { id: "enc-decoracion", cat: "encargo", sub: "Tortas enteras", nombre: "Decoración temática", precio: 10.00, foto: "decoracion-tematica.webp", llena: true, desc: "Adicional para tu torta entera. Cuéntanos el tema en la nota del pedido." },
  { id: "enc-sf-choco-parchita", cat: "encargo", sub: "Tortas enteras Sugar Free", sf: true, nombre: "Choco Parchita 1800 g", precio: 70.00, desc: "Chocolate sin azúcar, crema de leche y parchita." },
  { id: "enc-sf-chocolate", cat: "encargo", sub: "Tortas enteras Sugar Free", sf: true, nombre: "Cake de Chocolate 2000 g", precio: 70.00, foto: "cake-chocolate.webp", llena: true, desc: "Bizcocho con chocolate sin azúcar." },
  { id: "enc-sf-cheesecake-fresa", cat: "encargo", sub: "Tortas enteras Sugar Free", sf: true, nombre: "Cheesecake de Fresa 2000 g", precio: 80.00, foto: "cheesecake-fresa-entero.webp", llena: true, desc: "Con fresa y queso crema de vaca." },
  { id: "enc-sf-brownie", cat: "encargo", sub: "Tortas enteras Sugar Free", sf: true, nombre: "Brownie 1100 g", precio: 70.00, foto: "brownie.webp", desc: "Con chocolate sin azúcar. Contiene almendra." },
  { id: "enc-sf-milhojas", cat: "encargo", sub: "Tortas enteras Sugar Free", sf: true, nombre: "Milhojas 1200 g", precio: 70.00, foto: "milhoja.webp", llena: true, desc: "Capas de hojaldre con arequipe sin azúcar." },
  { id: "enc-sf-quesi-pro", cat: "encargo", sub: "Tortas enteras Sugar Free", sf: true, nombre: "Quesi-Pro 980 g", precio: 55.00, desc: "Con leche descremada y proteína de suero." },
  { id: "enc-cc-limon", cat: "encargo", sub: "Coffee Cakes enteros", sf: true, nombre: "Coffee Cake de Limón 800 g", precio: 40.00, foto: "lemon-cake.webp", llena: true, desc: "Con chía y chocolate blanco sin azúcar. Contiene almendra." },
  { id: "enc-cc-zanahoria", cat: "encargo", sub: "Coffee Cakes enteros", sf: true, nombre: "Coffee Cake de Zanahoria 1700 g", precio: 45.00, foto: "torta-zanahoria-entera.webp", llena: true, desc: "Con canela, pasas y queso crema. Contiene nueces." },
  { id: "enc-cc-naranja", cat: "encargo", sub: "Coffee Cakes enteros", sf: true, nombre: "Coffee Cake de Naranja 800 g", precio: 40.00, foto: "torta-naranja.webp", llena: true, desc: "Con naranja y chocolate sin azúcar." },
  { id: "enc-cc-banana", cat: "encargo", sub: "Coffee Cakes enteros", sf: true, nombre: "Coffee Cake de Banana 1000 g", precio: 40.00, foto: "coffee-cake-banana.webp", llena: true, desc: "Con banana y chocolate sin azúcar." },
  { id: "pan-campesino", cat: "encargo", sub: "Panes y donuts", nombre: "Pan Campesino", precio: 7.50, foto: "pan-campesino.webp", desc: "Hogaza rústica de corteza dorada, libre de gluten." },
  { id: "pan-gallego", cat: "encargo", sub: "Panes y donuts", nombre: "Pan Gallego", precio: 5.50, foto: "pan-gallego.webp", desc: "Pan redondo con su moño tradicional, libre de gluten." },
  { id: "pan-multicereal", cat: "encargo", sub: "Panes y donuts", nombre: "Pan Multicereal", precio: 8.00, foto: "pan-multicereal.webp", llena: true, desc: "Con cereales y semillas, sin gluten." },
  { id: "croissant", cat: "encargo", sub: "Panes y donuts", nombre: "Croissant", precio: 4.50, foto: "croissant.webp", llena: true, desc: "Hojaldrado y dorado, sin gluten." },
  { id: "sf-donuts", cat: "encargo", sub: "Panes y donuts", sf: true, nombre: "Donuts", precio: 4.00, foto: "donuts.webp", llena: true, desc: "Donas sin gluten, endulzadas con stevia y alulosa." },
  { id: "enc-catering", cat: "encargo", sub: "Catering", nombre: "Catering Gluten Free", precio: null, foto: "catering.webp", llena: true, desc: "Estación interactiva y catering para tus eventos: perros calientes gourmet, tequeños y nuggets." },

  // ---------- Navidad (al terminar la temporada, borra este bloque y su línea en CATEGORIAS) ----------
  { id: "nav-pan-jamon", cat: "navidad", sub: "Clásicos", nombre: "Pan de Jamón 960 g", precio: 28.00, desc: "Jamón ahumado, tocineta, aceitunas y pasas." },
  { id: "nav-mini-pan-jamon", cat: "navidad", sub: "Clásicos", nombre: "Mini Pan de Jamón 260 g", precio: 10.00, desc: "Jamón ahumado, tocineta, aceitunas y pasas." },
  { id: "nav-panettone-fruta", cat: "navidad", sub: "Clásicos", nombre: "Panettone de Fruta 700 g", precio: 26.00, desc: "Con frutas y naranja." },
  { id: "nav-panettone-chocolate", cat: "navidad", sub: "Clásicos", nombre: "Panettone de Chocolate 700 g", precio: 26.00, desc: "Con chocolate y naranja." },
  { id: "nav-mini-panettone-fruta", cat: "navidad", sub: "Clásicos", nombre: "Mini Panettone de Fruta 120 g", precio: 8.00, desc: "Con frutas y naranja." },
  { id: "nav-mini-panettone-chocolate", cat: "navidad", sub: "Clásicos", nombre: "Mini Panettone de Chocolate 120 g", precio: 8.00, desc: "Con chocolate y naranja." },
  { id: "nav-sf-panettone", cat: "navidad", sub: "Sin azúcar y sin lactosa", sf: true, nombre: "Panettone Chocolate 700 g", precio: 30.00, desc: "Con chocolate sin azúcar y naranja." },
  { id: "nav-sf-mini-panettone", cat: "navidad", sub: "Sin azúcar y sin lactosa", sf: true, nombre: "Mini Panettone Chocolate 140 g", precio: 12.00, desc: "Con chocolate sin azúcar y naranja." },
  { id: "nav-sf-torta-navidena", cat: "navidad", sub: "Sin azúcar y sin lactosa", sf: true, nombre: "Mini Torta Navideña 250 g", precio: 16.50, desc: "Chocolate sin azúcar, dátiles, pasas y canela." },

  // ---------- Congelados ----------
  { id: "tequenos-cabra", cat: "congelados", nombre: "Tequeños Queso de Cabra", precio: 16.00, foto: "congelado-tequenos-cabra.webp", llena: true, desc: "16 unidades congeladas, masa sin gluten." },
  { id: "tequenos-vaca", cat: "congelados", nombre: "Tequeños Queso de Vaca", precio: 12.00, foto: "congelado-tequenos-vaca.webp", llena: true, desc: "16 unidades congeladas, masa sin gluten." },
  { id: "tequenos-hojaldre", cat: "congelados", nombre: "Tequeños de Hojaldre Queso de Vaca", precio: 29.00, foto: "congelado-tequenos-hojaldre.webp", llena: true, desc: "14 unidades congeladas, hojaldre sin gluten." },
  { id: "tagliatelle", cat: "congelados", nombre: "Tagliatelle", precio: 8.50, foto: "tagliatelle.webp", desc: "Pasta larga libre de gluten." },
  { id: "cappelletti", cat: "congelados", nombre: "Cappelletti Espinaca y Queso de Cabra", precio: 10.50, desc: "Pasta rellena, libre de gluten." },
  { id: "ravioli", cat: "congelados", nombre: "Ravioli Ragú de Cordero", precio: 12.00, desc: "Pasta rellena, libre de gluten." },
  { id: "masa-facil", cat: "congelados", nombre: "Masa Fácil", precio: 6.50, foto: "masa-facil.webp", llena: true, desc: "Masa sin gluten lista para usar en casa." },

  // ---------- Menú Deli ----------
  { id: "deli-tequenos", cat: "deli", nombre: "Tequeños de Hojaldre Queso de Vaca", precio: 9.50, foto: "tequenos.webp", llena: true, desc: "5 unidades, hojaldre sin gluten." },
  { id: "hot-dog", cat: "deli", nombre: "Hot Dog Tradicional", precio: 6.00, foto: "hot-dog.webp", desc: "En nuestro pan de perro caliente sin gluten." },
  { id: "hot-dog-especial", cat: "deli", nombre: "Hot Dog Especial", precio: 7.00, foto: "hot-dog-especial.webp", llena: true, desc: "La versión especial, en pan sin gluten." },
  { id: "pizza-margarita", cat: "deli", nombre: "Pizza Margarita", precio: 9.50, foto: "pizza-margarita.webp", llena: true, desc: "Masa sin gluten, salsa de tomate y queso." },
];
