// Array para almacenar los nombres de los amigos
let amigos = [];
let lista;

// Función para agregar un amigo a la lista
function agregarAmigo() {
    const input = document.querySelector('#amigo'); 
    const nombreAmigo = input.value; 
    if (nombreAmigo === '') { // Verifica si el nombre está vacío
        alert('Por favor, ingrese un nombre válido');
    } else if (amigos.includes(nombreAmigo)) { // Verifica si el nombre ya está en la lista
        alert('Nombre ya ingresado, por favor ingrese otro');
        input.value = ''; // Limpia el input
    } else {
        amigos.push(nombreAmigo); // Agrega el nombre al array de amigos
        input.value = ''; // Limpia el input
        actualizarListaDeAmigos(); 
    }
}

// Función para actualizar la lista de amigos
function actualizarListaDeAmigos() {
    lista = document.querySelector('#listaAmigos'); 
    lista.innerHTML = ''; // Limpia el contenido actual de la lista
    for (i = 0; i < amigos.length; i++) { 
        // Bucle para recorrer el array de amigos y crear y agregar cada nombre como un elemento de lista
        nuevoElementoLi = document.createElement('li'); 
        nuevoElementoLi.innerHTML = amigos[i]; 
        lista.appendChild(nuevoElementoLi); 
    }
}

// Función para sortear un amigo al azar
function sortearAmigo() {
    if (amigos.length >= 2) { // Verifica que haya al menos dos amigos en la lista
        const indice = Math.floor(Math.random() * amigos.length); // Genera un índice aleatorio
        lista.innerHTML = ''; // Limpia la lista visual
        let mensajeResultado = document.querySelector('#resultado'); 
        mensajeResultado.innerHTML = `El amigo sorteado es ${amigos[indice]}`; // Muestra el nombre del amigo sorteado
    } else {
        alert(`Ingrese ${amigos.length === 0 ? 'dos nombres' : 'otro nombre'} por favor`); // Muestra un mensaje si no hay suficientes amigos
    }
}