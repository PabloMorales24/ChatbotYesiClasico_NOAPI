const normalizar = (texto) => texto.toLowerCase();

const detectarPalabras = (mensaje) => {
  mensaje = normalizar(mensaje);

  const palabras = [];

  if (mensaje.includes("pestañas")) palabras.push("pestañas");
  if (mensaje.includes("flor")) palabras.push("flor");
  if (mensaje.includes("granizada mayor")) palabras.push("granizada mayor");
  else if (mensaje.includes("granizada")) palabras.push("granizada");
  if (mensaje.includes("maquina")) palabras.push("maquina");

  return palabras;
};

const renderBase = {
  respuesta: null,
  menu: null,
  asesor: null,
  pedirDatos: false
};

// HOME
exports.home = (req, res) => {
  res.render("index", {
    ...renderBase,
    pedirDatos: true
  });
};

// GUARDAR DATOS
exports.guardarDatos = (req, res) => {
  res.render("index", {
    ...renderBase
  });
};

// CHAT
// CHAT
exports.procesarMensaje = (req, res) => {
  const { mensaje } = req.body;

  const coincidencias = detectarPalabras(mensaje);

  if (coincidencias.length > 1) {
    return res.render("index", {
      ...renderBase,
      respuesta: {
        mensajes: [
          "Has escrito🔔 más de una opción🛍️; por favor, elige una primero👇. ✅✨ Luego podrás pedir la otra opción escribiendo el nombre⌨️ de tu siguiente producto. 😊"
        ]
      },
      menu: coincidencias
    });
  }

  if (coincidencias.length === 1) {
    return enviarRespuesta(res, coincidencias[0]);
  }

  return res.render("index", {
    ...renderBase,
    asesor: true
  });
};

// MENÚ
exports.seleccionOpcion = (req, res) => {
  return enviarRespuesta(res, req.body.opcion);
};

// ASESOR
exports.respuestaAsesor = (req, res) => {
if (req.body.respuesta === "si") {
  return res.render("index", {
    ...renderBase,
    redirigirWhatsApp: true,
    respuesta: {
      mensajes: [
        "📲 Perfecto, te estamos conectando con un asesor...",
        "Serás redirigido a WhatsApp en unos segundos ⏳"
      ]
    }
  });
}

  return res.render("index", {
    ...renderBase,
    menu: ["pestañas", "flor", "granizada", "granizada mayor", "maquina"]
  });
};

// RESPUESTAS
const enviarRespuesta = (res, tipo) => {
  let data = {};

  switch (tipo) {

    case "pestañas":
      data = {
        mensajes: [
          "Hola soy una asesora virtual 👩🏻‍💻💕",
          "Contamos con envíos por medio de Cargo Express a todos los departamentos de Guatemala con un costo de Q35 🇬🇹🚚",
          "Contamos con dos diseños:\n\n🔴 Efecto natural\n🔴 Tupidas",
          "Q55 pestañas\nQ35 envío 🚚\nTotal a depositar 🟰 Q90 💕",
          "Si no confías, tenemos tienda física en Chimaltenango ☺️"
        ],
        imagenes: [
          "/img/pestana1.jpg",
          "/img/pestana2.jpg",
          "/img/pestana3.jpg"
        ]
      };
      break;

    case "flor":
      data = {
        mensajes: [
          "Hola soy tu asesora virtual 👩🏻‍💻.",
          "Tenemos envíos a todo el país 🇬🇹 por medio de cargo express 🚚.",
          "Q99 puntas 3560.\nQ35 envío 🚚.\nTotal a depositar 🟰 134 💕",
          "Enviar Comprobante el mismo día de pago ☺️✅ y datos en el orden que se solicita 🙏🏽 si falta alguno no se podrá sacar el pedido 😊✅"
        ],
        imagenes: ["/img/flor1.jpg", "/img/flor2.jpg"]
      };
      break;

    case "granizada":
      data = {
        mensajes: [
          "Hola le saluda una asesora Virtual 👩🏻‍💻",
          "Envíos a todo el país Q35 🚚\nCARGO EXPRESO",
          "Q299 Granizadera 1 cuchilla\nQ35 de envío 🚚\nTotal a depositar 🟰Q334 💕",
          "Enviar Comprobante el mismo día de pago ☺️✅ y datos en el orden que se solicita 🙏🏽 si falta alguno no se podrá sacar el pedido 😊✅"
        ],
        imagenes: ["/img/granizada1.jpg", "/img/granizada2.jpg"]
      };
      break;

    case "granizada mayor":
      data = {
        mensajes: [
          "Hola le saluda una asesora Virtual 👩🏻‍💻",
          "Envíos a todo el país Q35 🚚\nCARGO EXPRESO",
          "GRANIZADERA\n1 cuchilla\nQ299 unidad\nQ275 c/u a partir de 3\nQ270 c/u fardo de 6 piezas\nQ268 c/u de 2 fardos en adelante",
          "Enviar Comprobante el mismo día de pago ☺️✅ y datos en el orden que se solicita 🙏🏽 si falta alguno no se podrá sacar el pedido 😊✅"
        ],
        imagenes: ["/img/granizadaM1.jpg", "/img/granizadaM2.jpg"]
      };
      break;

    case "maquina":
      data = {
        mensajes: [
          "Hola le saluda una asesora Virtual 👩🏻‍💻",
          "Envíos a todo el país Q35 🚚\nCARGO EXPRESO",
          "Q99 MÁQUINA DE COSER OFERTA LIVE\nQ35 de envío 🚚\nTotal a depositar 🟰Q134 💕",
          "Enviar Comprobante el mismo día de pago ☺️✅ y datos en el orden que se solicita 🙏🏽 si falta alguno no se podrá sacar el pedido 😊✅"
        ],
        imagenes: ["/img/maquina1.jpg", "/img/maquina2.jpg"]
      };
      break;
  }

  return res.render("index", {
    ...renderBase,
    respuesta: data
  });
};