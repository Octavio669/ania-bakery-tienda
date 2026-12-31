/* ============================================================
   ANIA BAKERY · GLUTEN FREE · DATOS DE LA TIENDA
   Este es el único archivo que necesitas editar para cambiar
   el WhatsApp, los precios, los nombres o las fotos.
   ============================================================ */

/* WHATSAPP
   Número con código de país y solo dígitos.
   Si lo dejas vacío (""), se abre WHATSAPP_LINK y la tienda copia el pedido
   para que el cliente lo pegue, porque esos enlaces no aceptan texto. */
const WHATSAPP_NUMBER = "584222100401";
const WHATSAPP_LINK = "https://wa.me/584222100401";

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
      "Coffee Cakes enteros": "Con un día de anticipación.",
      "Panes y donuts": "Los preparamos bajo pedido.",
    } },
  { id: "navidad",      nombre: "Navidad",            texto: "Los sabores de la temporada, sin gluten." },
  { id: "congelados",   nombre: "Congelados",         texto: "Para tener en casa y preparar cuando quieras." },
  { id: "deli",         nombre: "Menú Deli",          texto: "Recién hecho, para comer hoy." },
];

/* precio: en dólares. null = la tienda muestra "Consultar" y no lo suma.
   foto:   archivo dentro de img/. Sin foto, el producto queda oculto o sale en
           formato de carta, según MOSTRAR_SIN_FOTO.
   llena:  true si la foto tiene su propio fondo y debe cubrir la tarjeta.
   ingr:   ingredientes, tal como están en el menú. Se muestran debajo de la descripción.
   sub:    subtítulo opcional dentro de la categoría. Su aclaratoria va en "notas", en CATEGORIAS.
   sf:     true si es Sugar Free y está fuera de esa categoría. */
/* Fotos por reemplazar: guarda la nueva en img/ con el mismo nombre y se actualiza sola.
     Pastel de queso de cabra y espinaca -> hojaldre-cabra-espinaca.webp
     Fraisier porción -> frasier.webp
   Fotos compartidas (para separarlas, guarda otro archivo y cambia "foto" en el producto):
     Brownie y Brownie entero -> brownie.webp
     Palmeritas y Palmeritas Pack -> palmeritas-sf.webp
     Mini Lunch -> hojaldre-cabra-espinaca.webp
     Ópera en porción y entera -> opera.webp
   Fotos de referencia: cappelletti.webp y ravioli.webp */
const PRODUCTOS = [
  // ---------- Panadería ----------
  { id: "pinita", cat: "panaderia", nombre: "Piñita", precio: 2.50, foto: "pinita.webp", llena: true, desc: "Pancitos suaves con azúcar por encima, libres de gluten.", ingr: "Almidón de maíz, yuca y papa, proteína de guisantes, goma xántica, psyllium, harina de arroz, huevo, azúcar, polvo de hornear y levadura." },
  { id: "pan-cuadrado", cat: "panaderia", nombre: "Pan Cuadrado", precio: 10.00, foto: "pan-cuadrado.webp", llena: true, desc: "Pan de molde para sándwiches y tostadas.", ingr: "Harina de alforfón, almidón de maíz, yuca y papa, proteína de guisantes, aceite de girasol, goma xántica, psyllium y levadura." },
  { id: "pan-hamburguesa", cat: "panaderia", nombre: "Pan de Hamburguesa", precio: 11.00, foto: "pan-hamburguesa.webp", desc: "Paquete de 4 unidades.", ingr: "Almidón de maíz, yuca y papa, proteína de guisantes, goma xántica, psyllium, harina de arroz, margarina, huevo, azúcar, sésamo blanco, polvo de hornear y levadura." },
  { id: "pan-perro", cat: "panaderia", nombre: "Pan de Perro Caliente", precio: 11.00, foto: "pan-perro.webp", llena: true, desc: "Paquete de 4 unidades, libre de gluten.", ingr: "Almidón de maíz, yuca y papa, proteína de guisantes, goma xántica, psyllium, harina de arroz, margarina, huevo, azúcar, sésamo blanco, polvo de hornear y levadura." },
  { id: "grissini-oregano", cat: "panaderia", nombre: "Grissini Orégano", precio: 4.00, foto: "grissini-oregano.webp", llena: true, desc: "Palitos de pan sin gluten con orégano.", ingr: "Almidón de maíz, almidón de yuca, almidón de papa, harina de alforfón, psyllium, goma xántica, proteína de guisantes, aceite de girasol, orégano, levadura, vinagre y sal." },
  { id: "grissini-parmesano", cat: "panaderia", nombre: "Grissini Parmesano", precio: 5.00, foto: "grissini-parmesano.webp", llena: true, desc: "Palitos de pan sin gluten con parmesano y ajonjolí.", ingr: "Almidón de maíz, almidón de yuca, almidón de papa, harina de alforfón, psyllium, goma xántica, proteína de guisantes, aceite de girasol, parmesano, sésamo, levadura, vinagre y sal." },

  // ---------- Pasteles y Salados ----------
  { id: "hojaldre-cabra-espinaca", cat: "salados", nombre: "Pastel de Hojaldre Queso Cabra y Espinaca", precio: 7.00, foto: "hojaldre-cuadrado.webp", llena: true, desc: "Hojaldre sin gluten relleno de queso de cabra y espinaca.", ingr: "Almidón de maíz, yuca y papa, psyllium, goma xántica, proteína de guisantes, margarina, harina de arroz, huevo, queso untable de cabra y espinaca." },
  { id: "hojaldre-pollo-queso", cat: "salados", nombre: "Pastel de Hojaldre Pollo y Queso Amarillo", precio: 6.50, foto: "hojaldre-triangular.webp", llena: true, desc: "Hojaldre sin gluten relleno de pollo y queso amarillo.", ingr: "Almidón de maíz, yuca y papa, psyllium, goma xántica, proteína de guisantes, margarina, harina de arroz, huevo, pollo y queso amarillo de vaca." },
  { id: "hojaldre-pollo", cat: "salados", nombre: "Pastel de Hojaldre Pollo", precio: 8.00, foto: "hojaldre-triangular.webp", llena: true, desc: "Hojaldre sin gluten relleno de pollo.", ingr: "Almidón de maíz, yuca y papa, psyllium, goma xántica, proteína de guisantes, margarina, harina de arroz, huevo y pollo." },
  { id: "hojaldre-cordero", cat: "salados", nombre: "Pastel de Hojaldre Carne Mechada de Cordero", precio: 6.00, foto: "hojaldre-triangular.webp", llena: true, desc: "Hojaldre sin gluten relleno de cordero mechado.", ingr: "Almidón de maíz, yuca y papa, psyllium, goma xántica, proteína de guisantes, margarina, harina de arroz, huevo y carne de cordero." },
  { id: "mini-lunch", cat: "salados", nombre: "Mini Lunch", precio: 6.00, foto: "hojaldre-cuadrado.webp", llena: true, desc: "Hojaldre sin gluten relleno de jamón de pavo y queso amarillo.", ingr: "Almidón de maíz, yuca y papa, psyllium, goma xántica, proteína de guisantes, margarina, harina de arroz, huevo, jamón de pavo y queso amarillo de vaca." },
  { id: "cachito-jamon", cat: "salados", nombre: "Cachitos de pavo o de jamón y tocineta", precio: 7.00, foto: "cachito-jamon.webp", llena: true, desc: "El desayuno venezolano, sin gluten. Escribe en la nota del pedido cuál prefieres.", ingr: "Almidón de maíz, yuca y papa, proteína de guisantes, goma xántica, psyllium, harina de arroz, margarina, huevo, azúcar, polvo de hornear y levadura. El de pavo lleva jamón de pavo y sésamo blanco; el de jamón y tocineta, jamón de pierna, tocineta y sésamo negro." },
  { id: "cachito-pavo-queso", cat: "salados", nombre: "Cachito de Pavo y Queso Crema de Cabra", precio: 7.00, desc: "Relleno de jamón de pavo y queso crema de cabra.", ingr: "Almidón de maíz, yuca y papa, proteína de guisantes, goma xántica, psyllium, harina de arroz, margarina, huevo, azúcar, jamón de pavo y queso de cabra, polvo de hornear y levadura." },
  { id: "cachito-tocineta", cat: "salados", nombre: "Cachito de Jamón y Tocineta", precio: 7.00, desc: "Relleno de jamón de pierna y tocineta.", ingr: "Almidón de maíz, yuca y papa, proteína de guisantes, goma xántica, psyllium, harina de arroz, margarina, huevo, azúcar, jamón de pierna y tocineta, sésamo negro, polvo de hornear y levadura." },
  { id: "strudel-manzana", cat: "salados", nombre: "Strudel de Manzana", precio: 7.00, foto: "strudel-manzana.webp", llena: true, desc: "Masa sin gluten rellena de manzana.", ingr: "Almidón de maíz, yuca y papa, psyllium, goma xántica, proteína de guisantes, margarina, harina de arroz, azúcar, canela, manzana y huevo." },

  // ---------- Postres Secos ----------
  { id: "palmera", cat: "secos", nombre: "Palmera Tradicional", precio: 4.50, foto: "palmera.webp", llena: true, desc: "Hojaldre caramelizado y crujiente, sin gluten.", ingr: "Almidón de maíz, yuca y papa, psyllium, goma xántica, proteína de guisantes, azúcar, margarina, harina de arroz, huevo y levadura." },
  { id: "palmera-chocolate", cat: "secos", nombre: "Palmera con Chocolate", precio: 5.00, foto: "palmera-chocolate.webp", llena: true, desc: "La palmera de siempre, con chocolate.", ingr: "Almidón de maíz, yuca y papa, psyllium, goma xántica, proteína de guisantes, azúcar, margarina, chocolate, harina de arroz, huevo y levadura." },
  { id: "palmeritas-pack", cat: "secos", nombre: "Palmeritas Pack 180gr", precio: 7.50, foto: "palmeritas-pack.webp", llena: true, desc: "Paquete de palmeritas para compartir.", ingr: "Almidón de maíz, yuca y papa, psyllium, goma xántica, proteína de guisantes, azúcar, margarina, harina de arroz, huevo y levadura." },
  { id: "palmeritas-tripack", cat: "secos", nombre: "Tripack de Palmeritas", precio: 3.50, foto: "palmeritas-tripack.webp", llena: true, desc: "Tres palmeritas para llevar.", ingr: "Almidón de maíz, yuca y papa, psyllium, goma xántica, proteína de guisantes, azúcar, margarina, harina de arroz, huevo y levadura." },
  { id: "alfajor", cat: "secos", nombre: "Alfajor", precio: 5.00, foto: "alfajor.webp", llena: true, desc: "Dos galletas suaves con relleno dulce y coco en el borde.", ingr: "Harina de arroz, almidón de maíz, azúcar, margarina, vainilla, huevo, coco y arequipe de vaca." },
  { id: "chocochips-pack", cat: "secos", nombre: "Chocochips Pack 180gr", precio: 8.00, foto: "chocochips-pack.webp", llena: true, desc: "Paquete de galletas con chips de chocolate.", ingr: "Harina de arroz, almidón de maíz y papa, huevo, azúcar, margarina, vainilla, polvo de hornear y chocolate." },
  { id: "galletas-limon-pack", cat: "secos", nombre: "Galletas de Limón Pack 180gr", precio: 8.00, foto: "galletas-limon-pack.webp", llena: true, desc: "Paquete de galletas de limón, libres de gluten.", ingr: "Harina de arroz, almidón de maíz y papa, huevo, azúcar, margarina, polvo de hornear y limón." },
  { id: "cinnamon-rolls", cat: "secos", nombre: "Cinnamon Rolls", precio: 6.00, foto: "cinnamon-roll.webp", llena: true, desc: "Masa enrollada con canela y glaseado por encima.", ingr: "Almidón de maíz, yuca y papa, proteína de guisantes, goma xántica, psyllium, harina de arroz, margarina, huevo, azúcar, canela, polvo de hornear y levadura." },
  { id: "rollitos-canela", cat: "secos", nombre: "Rollitos de Canela", precio: 4.50, foto: "rollitos-canela.webp", llena: true, desc: "Rollitos de masa sin gluten con canela.", ingr: "Almidón de maíz, yuca y papa, psyllium, goma xántica, proteína de guisantes, azúcar, margarina, harina de arroz, huevo y levadura." },

  // ---------- Postres Fríos ----------
  { id: "pie-limon", cat: "frios", nombre: "Pie de Limón", precio: 7.50, foto: "pie-limon.webp", llena: true, desc: "Crema de limón y merengue tostado sobre una base sin gluten.", ingr: "Harina de arroz, almidón de maíz, leche de cabra, margarina, huevo, azúcar y limón." },
  { id: "selva-negra", cat: "frios", nombre: "Selva Negra", precio: 7.50, foto: "selva-negra-porcion.webp", llena: true, desc: "Bizcocho de chocolate sin gluten, crema y cerezas.", ingr: "Harina de arroz, almidón de maíz, azúcar, cacao, cereza, chantilly y huevo." },
  { id: "tres-leches", cat: "frios", nombre: "Tres Leches", precio: 7.50, foto: "tres-leches-porcion.webp", llena: true, desc: "Bizcocho sin gluten bañado en tres leches.", ingr: "Harina de arroz, almidón de maíz, leche de cabra, azúcar, canela y huevo." },
  { id: "opera", cat: "frios", nombre: "Ópera", precio: 7.50, foto: "opera-individual.webp", llena: true, desc: "Capas finas de bizcocho, café y chocolate.", ingr: "Harina de arroz, almidón de maíz, leche de cabra, azúcar, margarina, chocolate, café y huevo." },
  { id: "frasier", cat: "frios", nombre: "Frasier", precio: 7.50, foto: "frasier.webp", llena: true, desc: "Bizcocho sin gluten, crema y fresas.", ingr: "Harina de arroz, almidón de maíz, leche de cabra, azúcar, margarina, fresa, chantilly y huevo." },

  // ---------- Sugar Free ----------
  { id: "sf-brownie", cat: "sugar-free", sub: "Secos", nombre: "Brownie", precio: 9.00, foto: "brownie.webp", llena: true, desc: "Intenso de chocolate, sin gluten ni azúcar. Contiene almendra.", ingr: "Harina de almendra, stevia, alulosa, chocolate sin azúcar, margarina y huevo." },
  { id: "sf-brookie", cat: "sugar-free", sub: "Secos", nombre: "Brookie", precio: 8.00, foto: "brookie.webp", llena: true, desc: "Mitad brownie, mitad galleta. Contiene almendra y coco.", ingr: "Harina de almendra y coco, margarina, azúcar de coco, huevo, polvo de hornear, chocolate sin azúcar y stevia." },
  { id: "sf-palmeritas", cat: "sugar-free", sub: "Secos", nombre: "Palmeritas", precio: 10.50, foto: "palmeritas-sf.webp", llena: true, desc: "Hojaldre crujiente, sin gluten ni azúcar.", ingr: "Almidón de maíz, yuca y papa, margarina, huevos, harina de arroz, proteína de guisantes, goma xántica, psyllium, stevia, alulosa y xilitol." },
  { id: "sf-chocolate-cookies", cat: "sugar-free", sub: "Secos", nombre: "Galleta de Chocolate", precio: 5.50, foto: "chocolate-cookies.webp", llena: true, desc: "Galleta de chocolate. Contiene almendra.", ingr: "Harina de almendra, yuca y cambur verde, margarina, azúcar de coco, chocolate sin azúcar, huevo y polvo de hornear." },
  { id: "sf-chips-cookies", cat: "sugar-free", sub: "Secos", nombre: "Galleta Chocochips", precio: 4.00, foto: "galleta-chips.webp", llena: true, desc: "Galleta con chips de chocolate sin azúcar.", ingr: "Harina de arroz, almidón de maíz y papa, azúcar de coco, margarina, huevo, chocolate sin azúcar, vainilla y polvo de hornear." },
  { id: "sf-galleta-limon", cat: "sugar-free", sub: "Secos", nombre: "Galleta de Limón", precio: 5.50, foto: "galleta-limon-sf.webp", llena: true, desc: "Galleta cítrica de limón. Contiene almendra.", ingr: "Harina de almendra, yuca y cambur verde, margarina, monk fruit, huevo, ralladura de limón y polvo de hornear." },
  { id: "sf-galleta-coco", cat: "sugar-free", sub: "Secos", nombre: "Galleta de Coco", precio: 4.00, foto: "galleta-coco.webp", llena: true, desc: "Galleta de coco.", ingr: "Harina de arroz, almidón de maíz y papa, azúcar de coco, margarina, huevo, coco y polvo de hornear." },
  { id: "sf-chocochips-pack", cat: "sugar-free", sub: "Secos", nombre: "Chocochips Pack Sugar Free 120gr", precio: 8.00, foto: "chocochips-pack-sf.webp", llena: true, desc: "Paquete de galletas con chips de chocolate sin azúcar.", ingr: "Harina de arroz, almidón de maíz y papa, azúcar de coco, margarina, huevo, chocolate sin azúcar, vainilla y polvo de hornear." },
  { id: "sf-galletas-naranja", cat: "sugar-free", sub: "Secos", nombre: "Galletas de Naranja Pack 120gr", precio: 6.00, foto: "galletas-naranja-sf.webp", llena: true, desc: "Paquete de galletas de naranja.", ingr: "Harina de arroz, almidón de maíz y papa, margarina, azúcar de coco, huevos, vainilla, polvo para hornear y naranja." },
  { id: "sf-hojaldrito-pistacho", cat: "sugar-free", sub: "Secos", nombre: "Hojaldrito de Pistacho", precio: 5.00, foto: "hojaldrito-pistacho.webp", llena: true, desc: "Hojaldre relleno de crema de pistacho, con pistachos por encima." },
  { id: "sf-choco-parchita", cat: "sugar-free", sub: "Fríos", nombre: "Choco Parchita", precio: 9.50, foto: "choco-parchita.webp", llena: true, desc: "Chocolate con el toque ácido de la parchita.", ingr: "Harina de arroz, aceite de girasol, leche de vaca, margarina, stevia, alulosa, chocolate, huevos y parchita." },
  { id: "sf-cheesecake-fresa", cat: "sugar-free", sub: "Fríos", nombre: "Cheesecake de Fresa", precio: 9.50, foto: "cheesecake-fresa-sf.webp", llena: true, desc: "Cremoso de queso con fresa.", ingr: "Harina de arroz, margarina, almidón de maíz y papa, azúcar de coco, huevos, fresa, stevia y queso crema de vaca." },
  { id: "sf-tiramisu", cat: "sugar-free", sub: "Fríos", nombre: "Tiramisú SF", precio: 9.50, foto: "tiramisu.webp", llena: true, desc: "Nuestro tiramisú, sin azúcar.", ingr: "Harina de arroz, almidón de maíz y yuca, alulosa, stevia, queso crema de vaca, café y cacao." },
  { id: "sf-tres-leches-coco", cat: "sugar-free", sub: "Fríos", nombre: "Tres Leches de Coco", precio: 9.50, foto: "tres-leches-coco.webp", llena: true, desc: "Tres leches con coco.", ingr: "Harina de arroz, almidón de maíz y yuca, leche condensada de coco sin azúcar, canela, huevo, stevia, arequipe de vaca sin azúcar." },
  { id: "sf-chocolate", cat: "sugar-free", sub: "Fríos", nombre: "Chocolate SF", precio: 9.50, desc: "Postre frío de chocolate." },
  { id: "sf-quesi-pro", cat: "sugar-free", sub: "Fríos", nombre: "Quesi-Pro", precio: 7.00, foto: "quesi-pro.webp", llena: true, desc: "Postre frío con leche descremada y proteína de suero.", ingr: "Leche descremada de vaca, huevo, almidón de maíz, vainilla, stevia, xilitol, alulosa y proteína de suero." },
  { id: "sf-lemon-cake", cat: "sugar-free", sub: "Coffee Cake", nombre: "Coffee Cake de Limón", precio: 5.50, foto: "lemon-cake.webp", llena: true, desc: "Porción con limón, chía y chocolate blanco sin azúcar. Contiene almendra.", ingr: "Harina de arroz, almidón de maíz, chía, aceite de girasol, stevia, huevo, limón, chocolate blanco sin azúcar (contiene almendras), polvo de hornear y leche de cabra." },
  { id: "torta-naranja", cat: "sugar-free", sub: "Coffee Cake", nombre: "Coffee Cake de Naranja", precio: 5.50, foto: "torta-naranja.webp", llena: true, desc: "Porción de naranja con chocolate sin azúcar.", ingr: "Harina de arroz, almidón de maíz, aceite de girasol, stevia, huevo, naranja, chocolate sin azúcar, polvo de hornear y leche de cabra." },
  { id: "torta-zanahoria", cat: "sugar-free", sub: "Coffee Cake", nombre: "Coffee Cake de Zanahoria", precio: 9.00, foto: "torta-zanahoria.webp", llena: true, desc: "Porción con canela, pasas y nueces. Contiene nueces y almendra.", ingr: "Harina de arroz, almidón de maíz y papa, azúcar de coco, aceite de girasol, huevo, zanahoria, jengibre, canela, nueces, pasas y chocolate blanco sin azúcar (contiene almendras) y polvo de hornear." },
  { id: "sf-banana-bread", cat: "sugar-free", sub: "Coffee Cake", nombre: "Coffee Cake de Banana", precio: 5.50, foto: "coffee-cake-banana.webp", llena: true, desc: "Porción de banana con chocolate sin azúcar.", ingr: "Harina de arroz, cambur, aceite de girasol, chocolate sin azúcar, huevo, stevia y polvo de hornear." },

  // ---------- Por Encargo ----------
  { id: "enc-cheesecake-fresa", cat: "encargo", sub: "Tortas enteras", nombre: "Cheesecake de Fresa 2100 g", precio: 60.00, foto: "cheesecake-fresa-entero.webp", llena: true, desc: "", ingr: "Harina de arroz, margarina, almidón de maíz, azúcar, huevos, fresa y queso crema de cabra." },
  { id: "enc-cheesecake-parchita", cat: "encargo", sub: "Tortas enteras", nombre: "Cheesecake de Parchita 2100 g", precio: 60.00, foto: "cheesecake-parchita.webp", llena: true, desc: "", ingr: "Harina de arroz, margarina, almidón de maíz, azúcar, huevos, parchita y queso crema de cabra." },
  { id: "enc-opera", cat: "encargo", sub: "Tortas enteras", nombre: "Ópera 1000 g", precio: 60.00, foto: "opera.webp", llena: true, desc: "", ingr: "Harina de arroz, almidón de maíz, leche de cabra, margarina, azúcar, chocolate, café y huevo." },
  { id: "enc-selva-negra", cat: "encargo", sub: "Tortas enteras", nombre: "Selva Negra 2100 g", precio: 60.00, foto: "selva-negra-entera.webp", llena: true, desc: "", ingr: "Harina de arroz, almidón de maíz, azúcar, cacao, cereza, huevo y chantilly." },
  { id: "enc-tiramisu", cat: "encargo", sub: "Tortas enteras", nombre: "Tiramisú Mascarpone 2100 g", precio: 60.00, foto: "tiramisu-entero.webp", desc: "", ingr: "Harina de arroz, almidón de maíz, queso mascarpone, azúcar, café, chantilly y huevo." },
  { id: "enc-tres-leches", cat: "encargo", sub: "Tortas enteras", nombre: "Tres Leches 1800 g", precio: 60.00, foto: "tres-leches-entero.webp", llena: true, desc: "", ingr: "Harina de arroz, almidón de maíz, leche de cabra, azúcar, canela y huevo." },
  { id: "enc-brownie", cat: "encargo", sub: "Tortas enteras", nombre: "Brownie 1000 g", precio: 60.00, foto: "brownie.webp", llena: true, desc: "", ingr: "Harina de arroz, harina de almendra, cacao, azúcar, margarina y huevo." },
  { id: "enc-fraisier", cat: "encargo", sub: "Tortas enteras", nombre: "Fraisier 2000 g", precio: 60.00, foto: "fraisier-entero.webp", llena: true, desc: "", ingr: "Harina de arroz, almidón de maíz, leche de cabra, azúcar, margarina, fresa, chantilly y huevo." },
  { id: "enc-pavlova", cat: "encargo", sub: "Tortas enteras", nombre: "Pavlova 1200 g", precio: 60.00, foto: "pavlova.webp", llena: true, desc: "", ingr: "Almidón de maíz, huevo, azúcar, vinagre, limón, arequipe de vaca, chantilly y fresa." },
  { id: "enc-pie-limon", cat: "encargo", sub: "Tortas enteras", nombre: "Pie de Limón 1100 g", precio: 60.00, foto: "pie-limon-entero.webp", llena: true, desc: "", ingr: "Harina de arroz, almidón de maíz, leche condensada de cabra, margarina, huevo, azúcar y limón." },
  { id: "enc-decoracion", cat: "encargo", sub: "Tortas enteras", nombre: "Decoración temática", precio: 10.00, foto: "decoracion-tematica.webp", llena: true, desc: "Adicional para tu torta entera. Cuéntanos el tema en la nota del pedido." },
  { id: "enc-sf-choco-parchita", cat: "encargo", sub: "Tortas enteras Sugar Free", sf: true, nombre: "Choco Parchita 1800 g", precio: 70.00, desc: "", ingr: "Harina de arroz, aceite de girasol, crema de leche de vaca, chocolate sin azúcar, huevos, cacao, alulosa y parchita." },
  { id: "enc-sf-chocolate", cat: "encargo", sub: "Tortas enteras Sugar Free", sf: true, nombre: "Cake de Chocolate 2000 g", precio: 70.00, foto: "cake-chocolate.webp", llena: true, desc: "", ingr: "Harina de arroz, almidón de maíz, leche de vaca, chocolate sin azúcar, stevia, alulosa, aceite de girasol y huevo." },
  { id: "enc-sf-cheesecake-fresa", cat: "encargo", sub: "Tortas enteras Sugar Free", sf: true, nombre: "Cheesecake de Fresa 2000 g", precio: 80.00, foto: "cheesecake-fresa-entero.webp", llena: true, desc: "", ingr: "Harina de arroz, margarina, almidón de maíz y papa, azúcar de coco, huevos, fresa, stevia y queso crema de vaca." },
  { id: "enc-sf-brownie", cat: "encargo", sub: "Tortas enteras Sugar Free", sf: true, nombre: "Brownie 1100 g", precio: 70.00, foto: "brownie.webp", llena: true, desc: "", ingr: "Harina de arroz y almendra, cacao, stevia, alulosa, chocolate sin azúcar, margarina y huevo." },
  { id: "enc-sf-milhojas", cat: "encargo", sub: "Tortas enteras Sugar Free", sf: true, nombre: "Milhojas 1200 g", precio: 70.00, foto: "milhojas-entera.webp", llena: true, desc: "", ingr: "Almidón de maíz, yuca y papa, margarina, huevos, harina de arroz, proteína de guisantes, goma xántica, psyllium, stevia, xilitol, leche de vaca, vainilla y arequipe sin azúcar." },
  { id: "enc-sf-quesi-pro", cat: "encargo", sub: "Tortas enteras Sugar Free", sf: true, nombre: "Quesi-Pro 980 g", precio: 55.00, desc: "", ingr: "Leche descremada de vaca, huevo, almidón de maíz, vainilla, stevia, xilitol, alulosa y proteína de suero." },
  { id: "enc-cc-limon", cat: "encargo", sub: "Coffee Cakes enteros", sf: true, nombre: "Coffee Cake de Limón 800 g", precio: 40.00, foto: "lemon-cake.webp", llena: true, desc: "", ingr: "Harina de arroz, almidón de maíz, chía, aceite de girasol, stevia, alulosa, huevo, limón, chocolate blanco sin azúcar (contiene almendras) y leche de cabra." },
  { id: "enc-cc-zanahoria", cat: "encargo", sub: "Coffee Cakes enteros", sf: true, nombre: "Coffee Cake de Zanahoria 1700 g", precio: 45.00, foto: "torta-zanahoria-entera.webp", llena: true, desc: "", ingr: "Harina de arroz, almidón de maíz y papa, stevia, aceite de girasol, huevos, zanahoria, jengibre, canela, nueces y pasas. Decoración con queso crema de vaca." },
  { id: "enc-cc-naranja", cat: "encargo", sub: "Coffee Cakes enteros", sf: true, nombre: "Coffee Cake de Naranja 800 g", precio: 40.00, foto: "coffee-cake-naranja-entero.webp", llena: true, desc: "Foto referencial.", ingr: "Harina de arroz, almidón de maíz, aceite de girasol, stevia, huevo, naranja, chocolate sin azúcar, polvo de hornear y leche de cabra." },
  { id: "enc-cc-banana", cat: "encargo", sub: "Coffee Cakes enteros", sf: true, nombre: "Coffee Cake de Banana 1000 g", precio: 40.00, foto: "coffee-cake-banana-entero.webp", llena: true, desc: "Foto referencial.", ingr: "Harina de arroz, cambur, aceite de girasol, chocolate sin azúcar, huevo, stevia, alulosa y polvo de hornear." },
  { id: "pan-campesino", cat: "encargo", sub: "Panes y donuts", nombre: "Pan Campesino", precio: 7.50, foto: "pan-campesino.webp", desc: "Hogaza rústica de corteza dorada, libre de gluten.", ingr: "Harina de alforfón, almidón de maíz, yuca y papa, proteína de guisantes, aceite de girasol, goma xántica, psyllium y levadura." },
  { id: "pan-gallego", cat: "encargo", sub: "Panes y donuts", nombre: "Pan Gallego", precio: 5.50, foto: "pan-gallego.webp", desc: "Pan redondo con su moño tradicional, libre de gluten.", ingr: "Harina de alforfón, almidón de maíz, yuca y papa, proteína de guisantes, aceite de girasol, goma xántica, psyllium y levadura." },
  { id: "pan-multicereal", cat: "encargo", sub: "Panes y donuts", nombre: "Pan Multicereal", precio: 8.00, foto: "pan-multicereal.webp", llena: true, desc: "Con cereales y semillas, sin gluten.", ingr: "Harina de alforfón, teff y quinoa, almidón de maíz y yuca, proteína de guisantes, goma xántica, psyllium, aceite de girasol, chía, sésamo y calabaza." },
  { id: "croissant", cat: "encargo", sub: "Panes y donuts", nombre: "Croissant", precio: 4.50, foto: "croissant.webp", llena: true, desc: "Hojaldrado y dorado, sin gluten.", ingr: "Almidón de maíz, yuca y papa, psyllium, goma xántica, proteína de guisantes, margarina, harina de arroz, huevo y levadura." },
  { id: "sf-donuts", cat: "encargo", sub: "Panes y donuts", sf: true, nombre: "Donuts", precio: 4.00, foto: "donuts.webp", llena: true, desc: "Donas sin gluten, endulzadas con stevia y alulosa.", ingr: "Almidón de maíz, papa y yuca, huevo, proteína de guisantes, goma xántica, psyllium, aceite de girasol, margarina, stevia, alulosa, levadura y harina de arroz." },

  // ---------- Navidad (al terminar la temporada, borra este bloque y su línea en CATEGORIAS) ----------
  { id: "nav-pan-jamon", cat: "navidad", sub: "Clásicos", nombre: "Pan de Jamón 960 g", precio: 28.00, desc: "", ingr: "Almidón de maíz, yuca y papa, margarina, proteína de guisante, goma xántica, psyllium, harina de arroz, huevo, levadura, azúcar morena, jamón ahumado, tocineta, aceitunas y pasas." },
  { id: "nav-mini-pan-jamon", cat: "navidad", sub: "Clásicos", nombre: "Mini Pan de Jamón 260 g", precio: 10.00, desc: "", ingr: "Almidón de maíz, yuca y papa, margarina, proteína de guisante, goma xántica, psyllium, harina de arroz, huevo, levadura, azúcar morena, jamón ahumado, tocineta, aceitunas y pasas." },
  { id: "nav-panettone-fruta", cat: "navidad", sub: "Clásicos", nombre: "Panettone de Fruta 700 g", precio: 26.00, desc: "", ingr: "Almidón de maíz, yuca y papa, margarina, proteína de guisante, goma xántica, psyllium, harina de arroz, huevo, levadura, azúcar, polvo de hornear, frutas y naranja." },
  { id: "nav-panettone-chocolate", cat: "navidad", sub: "Clásicos", nombre: "Panettone de Chocolate 700 g", precio: 26.00, desc: "", ingr: "Almidón de maíz, yuca y papa, margarina, proteína de guisante, goma xántica, psyllium, harina de arroz, huevo, levadura, azúcar, polvo de hornear, chocolate y naranja." },
  { id: "nav-mini-panettone-fruta", cat: "navidad", sub: "Clásicos", nombre: "Mini Panettone de Fruta 120 g", precio: 8.00, desc: "", ingr: "Almidón de maíz, yuca y papa, margarina, proteína de guisante, goma xántica, psyllium, harina de arroz, huevo, levadura, azúcar, polvo de hornear, frutas y naranja." },
  { id: "nav-mini-panettone-chocolate", cat: "navidad", sub: "Clásicos", nombre: "Mini Panettone de Chocolate 120 g", precio: 8.00, desc: "", ingr: "Almidón de maíz, yuca y papa, margarina, proteína de guisante, goma xántica, psyllium, harina de arroz, huevo, levadura, azúcar, polvo de hornear, chocolate y naranja." },
  { id: "nav-sf-panettone", cat: "navidad", sub: "Sin azúcar y sin lactosa", sf: true, nombre: "Panettone Chocolate 700 g", precio: 30.00, desc: "", ingr: "Almidón de maíz, yuca y papa, margarina, proteína de guisante, goma xántica, psyllium, harina de arroz, huevo, levadura, xilitol, stevia, chocolate sin azúcar y naranja." },
  { id: "nav-sf-mini-panettone", cat: "navidad", sub: "Sin azúcar y sin lactosa", sf: true, nombre: "Mini Panettone Chocolate 140 g", precio: 12.00, desc: "", ingr: "Almidón de maíz, yuca y papa, margarina, proteína de guisante, goma xántica, psyllium, harina de arroz, huevo, levadura, xilitol, stevia, chocolate sin azúcar y naranja." },
  { id: "nav-sf-torta-navidena", cat: "navidad", sub: "Sin azúcar y sin lactosa", sf: true, nombre: "Mini Torta Navideña 250 g", precio: 16.50, desc: "", ingr: "Harina de arroz, almidón de maíz y yuca, chocolate sin azúcar, canela, dátiles, pasas, leche de coco, xilitol, stevia y huevos." },

  // ---------- Congelados ----------
  { id: "tequenos-cabra", cat: "congelados", nombre: "Tequeños Queso de Cabra", precio: 16.00, foto: "congelado-tequenos-cabra.webp", llena: true, desc: "16 unidades congeladas, masa sin gluten.", ingr: "Queso blanco de cabra, almidón de yuca y maíz, margarina, huevo, goma xántica, proteína de guisantes, polvo de hornear, psyllium y levadura." },
  { id: "tequenos-vaca", cat: "congelados", nombre: "Tequeños Queso de Vaca", precio: 12.00, foto: "congelado-tequenos-vaca.webp", llena: true, desc: "16 unidades congeladas, masa sin gluten.", ingr: "Queso blanco de vaca, almidón de yuca y maíz, margarina, huevo, goma xántica, proteína de guisantes, polvo de hornear, psyllium y levadura." },
  { id: "tagliatelle", cat: "congelados", nombre: "Tagliatelle", precio: 8.50, foto: "tagliatelle.webp", desc: "Pasta larga libre de gluten.", ingr: "Almidón de maíz, yuca y papa, harina de alforfón, psyllium, goma xántica, proteína de guisantes, aceite de girasol, cúrcuma y huevo." },
  { id: "cappelletti", cat: "congelados", nombre: "Cappelletti Espinaca y Queso de Cabra", precio: 10.50, foto: "cappelletti.webp", llena: true, desc: "Pasta rellena, libre de gluten.", ingr: "Almidón de maíz, yuca y papa, harina de alforfón, psyllium, goma xántica, proteína de guisantes, aceite de girasol, huevo, espinaca y queso untable de cabra." },
  { id: "ravioli", cat: "congelados", nombre: "Ravioli Ragú de Cordero", precio: 12.00, foto: "ravioli.webp", llena: true, desc: "Pasta rellena, libre de gluten.", ingr: "Almidón de maíz, yuca y papa, harina de alforfón, psyllium, goma xántica, proteína de guisantes, aceite de girasol, cúrcuma, huevo y ragú de cordero." },
  { id: "masa-facil", cat: "congelados", nombre: "Masa Fácil", precio: 6.50, foto: "masa-facil.webp", llena: true, desc: "Masa sin gluten lista para usar en casa.", ingr: "Almidón de yuca y maíz, margarina, huevo, goma xántica, proteína de guisantes, polvo de hornear, psyllium y levadura." },

  // ---------- Menú Deli ----------
  { id: "deli-tequenos", cat: "deli", nombre: "Tequeños de masa brioche de queso de cabra o vaca", precio: 9.50, foto: "tequenos.webp", llena: true, desc: "5 unidades, sin gluten." },
  { id: "hot-dog", cat: "deli", nombre: "Hot Dog Tradicional", precio: 6.00, foto: "hot-dog.webp", llena: true, desc: "En nuestro pan de perro caliente sin gluten.", ingr: "Pan a base de arroz, maíz, yuca y papa, salchicha, salsas tradicionales y papas." },
  { id: "hot-dog-especial", cat: "deli", nombre: "Hot Dog Especial", precio: 7.00, foto: "hot-dog-especial.webp", llena: true, desc: "La versión especial, en pan sin gluten.", ingr: "Pan a base de arroz, maíz, yuca y papa, salchicha, salsa de la casa a base de pepinillos, queso amarillo de vaca y cebolla frita." },
  { id: "pizza-margarita", cat: "deli", nombre: "Pizza Margarita", precio: 9.50, foto: "pizza-margarita.webp", llena: true, desc: "Masa sin gluten, salsa de tomate y queso.", ingr: "Almidón de maíz, yuca y papa, harina de alforfón, psyllium, goma xántica, proteína de guisantes, queso mozzarella de vaca o queso de cabra, tomate y aceite de girasol." },
];
