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

const CATEGORIAS = [
  { id: "panaderia",    nombre: "Panadería",          texto: "Panes libres de gluten para la mesa de todos los días." },
  { id: "salados",      nombre: "Pasteles y Salados", texto: "Hojaldres, cachitos y bocados para resolver el desayuno o el almuerzo." },
  { id: "secos",        nombre: "Postres Secos",      texto: "Para el café, la merienda o la lonchera." },
  { id: "frios",        nombre: "Postres Fríos",      texto: "Los clásicos de pastelería, también sin gluten." },
  { id: "sugar-free",   nombre: "Sugar Free",         texto: "Para darse el gusto sin gluten y sin azúcar." },
  { id: "congelados",   nombre: "Congelados",         texto: "Para tener en casa y preparar cuando quieras." },
  { id: "deli",         nombre: "Menú Deli",          texto: "Recién hecho, para comer hoy." },
];

/* precio: en dólares. null = la tienda muestra "Consultar" y no lo suma.
   foto:   archivo dentro de img/. Sin foto, el producto sale en formato de carta;
           al agregarle una, pasa solo a tarjeta con imagen.
   llena:  true si la foto tiene su propio fondo y debe cubrir la tarjeta.
   sub:    subtítulo opcional dentro de la categoría. */
const PRODUCTOS = [
  // ---------- Panadería ----------
  { id: "pan-campesino", cat: "panaderia", nombre: "Pan Campesino", precio: 7.50, foto: "pan-campesino.webp", desc: "Hogaza rústica de corteza dorada, libre de gluten." },
  { id: "pan-gallego", cat: "panaderia", nombre: "Pan Gallego", precio: 5.50, foto: "pan-gallego.webp", desc: "Pan redondo con su moño tradicional, libre de gluten." },
  { id: "pinita", cat: "panaderia", nombre: "Piñita", precio: 2.50, foto: "pinita.webp", llena: true, desc: "Panecillo suave con azúcar por encima, libre de gluten." },
  { id: "pan-multicereal", cat: "panaderia", nombre: "Pan Multicereal", precio: 8.00, foto: "pan-multicereal.webp", desc: "Con cereales y semillas, sin gluten." },
  { id: "pan-cuadrado", cat: "panaderia", nombre: "Pan Cuadrado", precio: 10.00, foto: "pan-cuadrado.webp", llena: true, desc: "Pan de molde para sándwiches y tostadas." },
  { id: "croissant", cat: "panaderia", nombre: "Croissant", precio: 4.50, foto: "croissant.webp", desc: "Hojaldrado y dorado, sin gluten." },
  { id: "pan-hamburguesa", cat: "panaderia", nombre: "Pan de Hamburguesa", precio: 11.00, foto: "pan-hamburguesa.webp", desc: "Paquete de 4 unidades." },
  { id: "pan-perro", cat: "panaderia", nombre: "Pan de Perro Caliente", precio: 11.00, foto: "pan-perro.webp", desc: "Paquete de 4 unidades, libre de gluten." },

  // ---------- Pasteles y Salados ----------
  { id: "hojaldre-cabra-espinaca", cat: "salados", nombre: "Pastel de Hojaldre Queso Cabra y Espinaca", precio: 7.00, foto: "hojaldre-cabra-espinaca.webp", llena: true, desc: "Hojaldre sin gluten relleno de queso de cabra y espinaca." },
  { id: "hojaldre-pollo-queso", cat: "salados", nombre: "Pastel de Hojaldre Pollo y Queso Amarillo", precio: 6.50, foto: "hojaldre-pollo-queso.webp", desc: "Hojaldre sin gluten relleno de pollo y queso amarillo." },
  { id: "hojaldre-pollo", cat: "salados", nombre: "Pastel de Hojaldre Pollo", precio: 8.00, foto: "hojaldre-pollo.webp", llena: true, desc: "Hojaldre sin gluten relleno de pollo." },
  { id: "hojaldre-cordero", cat: "salados", nombre: "Pastel de Hojaldre Carne Mechada de Cordero", precio: 6.00, foto: "hojaldre-cordero.webp", llena: true, desc: "Hojaldre sin gluten relleno de cordero mechado." },
  { id: "mini-lunch", cat: "salados", nombre: "Mini Lunch", precio: 6.00, foto: "mini-lunch.webp", llena: true, desc: "Hojaldre sin gluten relleno, en tamaño individual." },
  { id: "cachito-jamon", cat: "salados", nombre: "Cachito de Jamón", precio: 6.00, foto: "cachito-jamon.webp", desc: "El desayuno venezolano, relleno de jamón y sin gluten." },
  { id: "strudel-manzana", cat: "salados", nombre: "Strudel de Manzana", precio: 7.00, foto: "strudel-manzana.webp", llena: true, desc: "Masa sin gluten rellena de manzana." },

  // ---------- Postres Secos ----------
  { id: "palmera", cat: "secos", nombre: "Palmera Tradicional", precio: 4.50, foto: "palmera.webp", desc: "Hojaldre caramelizado y crujiente, sin gluten." },
  { id: "palmera-chocolate", cat: "secos", nombre: "Palmera con Chocolate", precio: 5.00, foto: "palmera-chocolate.webp", llena: true, desc: "La palmera de siempre, con chocolate." },
  { id: "palmeritas-pack", cat: "secos", nombre: "Palmeritas Pack", precio: 7.50, foto: "palmeritas-pack.webp", llena: true, desc: "Paquete de palmeritas para compartir." },
  { id: "palmeritas-tripack", cat: "secos", nombre: "Tripack de Palmeritas", precio: 3.50, foto: "palmera.webp", desc: "Tres palmeritas para llevar." },
  { id: "alfajor", cat: "secos", nombre: "Alfajor", precio: 5.00, foto: "alfajor.webp", desc: "Dos galletas suaves con relleno dulce y coco en el borde." },
  { id: "chocochips-pack", cat: "secos", nombre: "Chocochips Pack", precio: 8.00, foto: "chocochips-pack.webp", llena: true, desc: "Paquete de galletas con chips de chocolate." },
  { id: "galletas-limon-pack", cat: "secos", nombre: "Galletas de Limón Pack", precio: 8.00, foto: "galletas-limon.webp", llena: true, desc: "Paquete de galletas de limón, libres de gluten." },
  { id: "cinnamon-rolls", cat: "secos", nombre: "Cinnamon Rolls", precio: 6.00, foto: "cinnamon-roll.webp", llena: true, desc: "Masa enrollada con canela y glaseado por encima." },
  { id: "rollitos-canela", cat: "secos", nombre: "Rollitos de Canela", precio: 4.50, foto: "rollitos-canela.webp", llena: true, desc: "Rollitos de masa sin gluten con canela." },
  { id: "torta-zanahoria", cat: "secos", nombre: "Torta de Zanahoria", precio: null, foto: "torta-zanahoria.webp", llena: true, desc: "Torta de zanahoria sin gluten, con glaseado y nueces." },
  { id: "torta-naranja", cat: "secos", nombre: "Torta de Naranja", precio: null, foto: "torta-naranja.webp", llena: true, desc: "Torta de naranja sin gluten, con cobertura de chocolate." },

  // ---------- Postres Fríos ----------
  { id: "tiramisu", cat: "frios", nombre: "Tiramisú", precio: 7.50, foto: "tiramisu.webp", llena: true, desc: "Capas de bizcocho sin gluten, café y crema." },
  { id: "pie-limon", cat: "frios", nombre: "Pie de Limón", precio: 7.50, foto: "pie-limon.webp", llena: true, desc: "Crema de limón y merengue tostado sobre una base sin gluten." },
  { id: "selva-negra", cat: "frios", nombre: "Selva Negra", precio: 7.50, foto: "selva-negra.webp", desc: "Bizcocho de chocolate sin gluten, crema y cerezas." },
  { id: "tres-leches", cat: "frios", nombre: "Tres Leches", precio: 7.50, foto: "tres-leches.webp", desc: "Bizcocho sin gluten bañado en tres leches." },
  { id: "opera", cat: "frios", nombre: "Ópera", precio: 7.50, foto: "opera.webp", llena: true, desc: "Capas finas de bizcocho, café y chocolate." },
  { id: "frasier", cat: "frios", nombre: "Frasier", precio: 7.50, foto: "frasier.webp", llena: true, desc: "Bizcocho sin gluten, crema y fresas." },
  { id: "milhoja", cat: "frios", nombre: "Milhoja", precio: null, foto: "milhoja.webp", llena: true, desc: "Capas de hojaldre sin gluten con crema y fresa." },

  // ---------- Sugar Free ----------
  { id: "sf-brownie", cat: "sugar-free", sub: "Secos", nombre: "Brownie", precio: 9.00, foto: "brownie.webp", desc: "Intenso de chocolate, sin gluten ni azúcar." },
  { id: "sf-palmeritas", cat: "sugar-free", sub: "Secos", nombre: "Palmeritas", precio: 10.50, foto: "palmeritas-sf.webp", llena: true, desc: "Hojaldre crujiente, sin gluten ni azúcar." },
  { id: "sf-chocolate-cookies", cat: "sugar-free", sub: "Secos", nombre: "Chocolate Cookies", precio: 4.00, foto: "chocolate-cookies.webp", llena: true, desc: "Galletas de chocolate." },
  { id: "sf-chips-cookies", cat: "sugar-free", sub: "Secos", nombre: "Chocolate Chips Cookies", precio: 4.00, foto: "galleta-chips.webp", llena: true, desc: "Galletas con chips de chocolate." },
  { id: "sf-galleta-limon", cat: "sugar-free", sub: "Secos", nombre: "Galleta de Limón", precio: 5.50, foto: "galleta-limon-sf.webp", llena: true, desc: "Galleta cítrica de limón." },
  { id: "sf-galleta-coco", cat: "sugar-free", sub: "Secos", nombre: "Galleta de Coco", precio: 4.00, foto: "galleta-coco.webp", llena: true, desc: "Galleta de coco." },
  { id: "sf-chocolate-muffins", cat: "sugar-free", sub: "Secos", nombre: "Chocolate Muffins", precio: 5.50, foto: "muffin-chocolate.webp", desc: "Muffin de chocolate con chips." },
  { id: "sf-carrot-muffins", cat: "sugar-free", sub: "Secos", nombre: "Carrot Muffins", precio: 4.50, foto: "muffin-zanahoria.webp", llena: true, desc: "Muffin de zanahoria con cubierta cremosa." },
  { id: "sf-donuts", cat: "sugar-free", sub: "Secos", nombre: "Donuts", precio: 4.00, foto: "donuts.webp", llena: true, desc: "Donas glaseadas, sin gluten ni azúcar." },
  { id: "sf-lemon-cake", cat: "sugar-free", sub: "Secos", nombre: "Lemon Cake", precio: 4.50, foto: "lemon-cake.webp", llena: true, desc: "Ponqué de limón." },
  { id: "sf-banana-bread", cat: "sugar-free", sub: "Secos", nombre: "Banana Bread", precio: 4.50, foto: "banana-bread.webp", desc: "Pan de banana, sin gluten ni azúcar." },
  { id: "sf-choco-parchita", cat: "sugar-free", sub: "Fríos", nombre: "Choco Parchita", precio: 9.50, foto: "choco-parchita.webp", llena: true, desc: "Chocolate con el toque ácido de la parchita." },
  { id: "sf-cheesecake-fresa", cat: "sugar-free", sub: "Fríos", nombre: "Cheesecake de Fresa", precio: 9.50, foto: "cheesecake-fresa.webp", desc: "Cremoso de queso con fresa." },
  { id: "sf-tiramisu", cat: "sugar-free", sub: "Fríos", nombre: "Tiramisú SF", precio: 9.50, foto: "tiramisu.webp", llena: true, desc: "Nuestro tiramisú, sin azúcar." },
  { id: "sf-tres-leches-coco", cat: "sugar-free", sub: "Fríos", nombre: "Tres Leches de Coco", precio: 9.50, foto: "tres-leches-coco.webp", llena: true, desc: "Tres leches con coco." },
  { id: "sf-chocolate", cat: "sugar-free", sub: "Fríos", nombre: "Chocolate SF", precio: 9.50, desc: "Postre frío de chocolate." },
  { id: "sf-quesi-pro", cat: "sugar-free", sub: "Fríos", nombre: "Quesi-Pro", precio: 6.50, desc: "Postre frío, sin gluten ni azúcar." },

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
