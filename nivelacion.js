/**********************
 * Hoisting (var, let, const)
 **********************/
// Con var: la declaración se "eleva" (hoisting). Esto funciona, pero NO es recomendable.
console.log(nombreVar); // undefined (declarada hoisted, valor asignado después)
var nombreVar = "Yael";
document.write(nombreVar + "<br>");

// Con let/const: existe "Temporal Dead Zone". Acceder antes de declarar lanza error.
// console.log(nombreLet); // ReferenceError
let nombreLet = "Carmen";
document.write(nombreLet + "<br>");

// console.log(nombreConst); // ReferenceError
const nombreConst = "Samuel";
document.write(nombreConst + "<br>");

/**********************
 * Objetos en JavaScript
 **********************/
const Usuario = {
  nombreU: "Mario",
  edad: 20,
  email: "marios@gmail.com",
};

document.write(
  "Usuario => Nombre: " +
    Usuario.nombreU +
    " | Edad: " +
    Usuario.edad +
    " | Email: " +
    Usuario.email +
    "<br>"
);

// Object Destructuring (corregido: sin claves duplicadas y con email correcto)
const { nombreU, edad, email } = {
  nombreU: "Miguel",
  edad: 40,
  email: "miguel@gmail.com",
};

// También puedes renombrar al vuelo:
const {
  nombreU: nombreDestructurado,
  edad: edadDestructurada,
  email: emailDestructurado,
} = { nombreU: "Lucía", edad: 28, email: "lucia@example.com" };

document.write(
  "Destructuring => Nombre: " +
    nombreU +
    " | Edad: " +
    edad +
    " | Email: " +
    email +
    "<br>"
);
document.write(
  "Destructuring (renombrado) => " +
    nombreDestructurado +
    " | " +
    edadDestructurada +
    " | " +
    emailDestructurado +
    "<br>"
);

/**********************
 * Operador spread (...)
 **********************/
const obj1 = { a: "a", b: "b", c: "c" };
const obj2 = { d: "d", e: "e" };
const obj3 = { ...obj1, ...obj2 }; // merge superficial

document.write(
  `Obj merged => a:${obj3.a} b:${obj3.b} c:${obj3.c} d:${obj3.d} e:${obj3.e}<br>`
);

// También útil para copiar arreglos/objetos sin mutarlos:
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5]; // [1,2,3,4,5]
console.log("arr2 (spread):", arr2);

/**********************
 * Array destructuring
 **********************/
const [usuario1, usuario2] = ["Juan", "Carlos", "Lucia", "Ana"];
document.write(usuario1 + " " + usuario2 + "<br>");

const [, , usuario3] = ["Juan", "Carlos", "Lucia", "Ana"];
document.write(usuario3 + "<br>");

const [, usuario4, , usuario5] = ["Juan", "Carlos", "Lucia", "Ana"];
document.write(usuario4 + " " + usuario5 + "<br>");

// Con rest:
const [primero, ...resto] = ["A", "B", "C", "D"];
console.log("primero:", primero, "resto:", resto);

/**********************
 * Arrow Functions
 **********************/
// Versión larga
const sumar = (a, b) => {
  return a + b;
};
// Versión concisa
const sumar2 = (a, b) => a + b;

const resultado = sumar(10, 7);
document.write("Suma: " + resultado + "<br>");
document.write("Suma2: " + sumar2(3, 4) + "<br>");

/**********************
 * setInterval / clearInterval
 **********************/
document.write("<ul>");
const saludar = () => document.write("<li>Hola</li>");

let conteo = 0;
const idInterval = setInterval(() => {
  saludar();
  conteo++;
  if (conteo === 5) {
    clearInterval(idInterval); // importante: detener el intervalo
    document.write("</ul><br>");
  }
}, 500); // cada 500ms

/**********************
 * Promesas (corregido)
 **********************/
/*
 * Una promesa es una función que retorna un objeto Promise.
 * Recibe un callback con dos parámetros: resolve y reject.
 */
const dividir = (num1, num2) =>
  new Promise((resolve, reject) => {
    if (num2 === 0) {
      reject("No se puede dividir entre 0");
    } else {
      resolve(num1 / num2);
    }
  });

// Con then/catch (usar template literal correcto con backticks)
dividir(10, 5)
  .then((res) => {
    document.write(`División = ${res}<br>`);
  })
  .catch((error) => {
    document.write(error + "<br>");
  });

// Con async/await + try/catch
(async () => {
  try {
    const r1 = await dividir(20, 4);
    document.write(`División (await) = ${r1}<br>`);
    await dividir(1, 0); // forzamos error
  } catch (err) {
    document.write("Error (await): " + err + "<br>");
  }
})();

/**********************
 * Peticiones a API: fetch (promesas)
 **********************/
fetch("https://jsonplaceholder.typicode.com/users/5")
  .then((response) => {
    if (!response.ok) throw new Error("HTTP " + response.status);
    return response.json();
  })
  .then((data) => {
    console.log("fetch then/catch:", data);
    document.write("Usuario fetch (then): " + data.name + "<br>");
  })
  .catch((err) => {
    console.error("Error fetch:", err);
  });

/**********************
 * fetch con async/await (recomendado)
 **********************/
const peticionFetchAsync = async () => {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users/5"
    );
    if (!response.ok) throw new Error("HTTP " + response.status);
    const fetchData = await response.json();
    return fetchData;
  } catch (e) {
    console.error("Error en peticionFetchAsync:", e);
    return null;
  }
};

peticionFetchAsync().then((d) => {
  if (d) document.write("Usuario fetch (await): " + d.username + "<br>");
});

/**********************
 * Peticiones con Axios (opcional)
 * Nota: necesitas cargar Axios antes:
 * <script src="https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js"></script>
 **********************/
const peticionAxiosAsync = async () => {
  if (typeof axios === "undefined") {
    console.warn("Axios no está cargado. Agrega el script CDN si lo quieres usar.");
    return null;
  }
  try {
    const { data } = await axios.get(
      "https://jsonplaceholder.typicode.com/users/3"
    );
    return data;
  } catch (e) {
    console.error("Error Axios:", e);
    return null;
  }
};

peticionAxiosAsync().then((d) => {
  if (d) document.write("Usuario axios: " + d.email + "<br>");
});
