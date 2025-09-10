// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

// Array para almacenar los nombres de los amigos
let amigos = [];

// Función para agregar un amigo a la lista
// Captura el valor del campo de entrada, lo valida y lo agrega al array

function agregarAmigo() {
    // Toma el valor de entrada
    const inputAmigo = document.getElementById('amigo');
    const nombreAmigo = inputAmigo.value.trim();
    
    // Validar la entrada - verificar que no esté vacío
    if (nombreAmigo === '') {
        alert('Por favor, inserte un nombre.');
        return;
    }
    
    // Actualizar el array de amigos
    amigos.push(nombreAmigo);
    
    // Limpiar el campo de entrada
    inputAmigo.value = '';
    
    // Actualizar la visualización de la lista
    mostrarListaAmigos();
    
    // Para ir verificando    
    console.log('Amigos actuales:', amigos); 
}

// Función para mostrar la lista de amigos en el HTML
// Recorre el array y crea elementos de una tabla con "<li>" para cada amigo
function mostrarListaAmigos() {
    
    // Obtener el elemento de la lista
    const listaAmigos = document.getElementById('listaAmigos');
    
    // Limpiar la lista existente
    listaAmigos.innerHTML = '';
    
    // Iterar sobre el arreglo amigos
    for (let i = 0; i < amigos.length; i++) {
        // Crear un nuevo elemento de lista para cada amigo
        const elementoLista = document.createElement('li');
        elementoLista.textContent = amigos[i];
        
        // Agregar el elemento a la lista
        listaAmigos.appendChild(elementoLista);
    }
}

 // Función para sortear un amigo secreto de manera aleatoria
 // Selecciona un nombre aleatorio del array y lo muestra en el resultado
function sortearAmigo() {

    // Validar que haya amigos disponibles
    if (amigos.length === 0) {
        alert('No hay amigos agregados para sortear. Por favor, agregue al menos un nombre.');
        return;
    }
    
    // Generar un índice aleatorio
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    
    // Obtener el nombre sorteado
    const amigoSorteado = amigos[indiceAleatorio];
    
    // Mostrar el resultado
    const elementoResultado = document.getElementById('resultado');
    elementoResultado.innerHTML = `<li>El amigo secreto sorteado es: <strong>${amigoSorteado}</strong></li>`;
    
    console.log('Amigo sorteado:', amigoSorteado);
}
