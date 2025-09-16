// Definición de un arreglo de objetos 
const posts = [
  {
    id: 1,
    title: 'Mi primer post',
    image: 'https://img.com/1',
    tags: ['javascript', 'webdevelopment']
  },
  {
    id: 2,
    title: 'Mi experiencia con React',
    image: 'https://img.com/2',
    tags: ['react', 'frontend']
  },
  {
    id: 3,
    title: 'Por qué usar Angular',
    image: 'https://img.com/3',
    tags: ['angular', 'typescript']
  }
];

// Metodo Map
// Recorre todos los elementos y devuelve un nuevo arreglo
document.write('<ul>');
posts.map((p) => {
  document.write('<li>' + p.title + '</li>');
});
document.write('</ul>');

// Metodo Find
// Busca el primer elemento que cumpla la condición
const buscado = posts.find(p => p.title === 'Por qué usar Angular');
document.write("Post encontrado: " + (buscado ? buscado.title : "No existe") + "<br/>");

// Metodo Some
// Verifica si al menos uno cumple la condición
document.write("¿Existe un id=4?: " + posts.some(p => p.id === 4) + "<br/>");

// Metodo Includes dentro de tags
document.write("¿Incluye 'vue'?: " + posts.some(p => p.tags.includes('vue')) + "<br/>");

// Metodo Every
// Revisa si todos cumplen la condición
document.write("¿Todos tienen javascript?: " + posts.every(p => p.tags.includes('javascript')) + "<br/>");
