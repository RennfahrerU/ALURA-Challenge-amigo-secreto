// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

// Array para almacenar los nombres de los amigos
let amigos = [];

// Función para agregar un amigo a la lista
// Captura el valor del campo de entrada, lo valida y lo agrega al array

function agregarAmigo() {
    // Toma el valor de entrada
    const inputAmigo = document.getElementById('amigo');
    const nombreAmigo = inputAmigo.value.trim();
    
    // Validaciones
    if (!validarNombre(nombreAmigo)) {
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

/**
 * Función para validar el nombre ingresado
 * @param {string} nombre - El nombre a validar
 * @returns {boolean} - true si es válido, false si no
 */
function validarNombre(nombre) {
    // Verificar que no esté vacío
    if (nombre === '') {
        alert('Por favor, inserte un nombre.');
        return false;
    }
    
    // Verificar longitud mínima (al menos 2 caracteres)
    if (nombre.length < 2) {
        alert('El nombre debe tener al menos 2 caracteres.');
        return false;
    }
    
    // Verificar longitud máxima (máximo 30 caracteres)
    if (nombre.length > 30) {
        alert('El nombre no puede tener más de 30 caracteres.');
        return false;
    }
    
    // Regex para validar que solo contenga letras, espacios y algunos caracteres especiales
    const regexNombre = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s\-']+$/;
    if (!regexNombre.test(nombre)) {
        alert('El nombre solo puede contener letras, espacios, guiones y apostrofes.');
        return false;
    }
    
    // Verificar que no sea solo espacios o caracteres especiales
    const regexSoloLetras = /[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ]/;
    if (!regexSoloLetras.test(nombre)) {
        alert('El nombre debe contener al menos una letra.');
        return false;
    }
    
    // Verificar duplicados (ignorando mayúsculas/minúsculas)
    const nombreLower = nombre.toLowerCase();
    const yaExiste = amigos.some(amigo => amigo.toLowerCase() === nombreLower);
    if (yaExiste) {
        alert('Este nombre ya está en la lista.');
        return false;
    }
    
    return true;
}

/**
 * Función para eliminar un amigo específico de la lista
 * @param {number} indice - Índice del amigo a eliminar
 */
function eliminarAmigo(indice) {
    // Verificar que el índice sea válido
    if (indice < 0 || indice >= amigos.length) {
        console.error('Índice inválido para eliminar amigo');
        return;
    }
    
    const nombreAmigo = amigos[indice];
    
    // Confirmar la eliminación
    const confirmar = confirm(`¿Estás seguro de que quieres eliminar a "${nombreAmigo}" de la lista?`);
    if (confirmar) {
        // Eliminar el amigo del array
        amigos.splice(indice, 1);
        
        // Actualizar la visualización
        mostrarListaAmigos();
        
        // Limpiar resultado si la lista queda vacía
        if (amigos.length === 0) {
            const elementoResultado = document.getElementById('resultado');
            elementoResultado.innerHTML = '';
        }
        
        console.log(`Amigo "${nombreAmigo}" eliminado. Lista actual:`, amigos);
    }
}

/**
 * Función para validar antes del sorteo
 * @returns {boolean} - true si se puede sortear, false si no
 */
function validarSorteo() {
    // Verificar que haya amigos en la lista
    if (amigos.length === 0) {
        alert('No hay amigos agregados para sortear. Por favor, agregue al menos un nombre.');
        return false;
    }
    
    // Recomendación para tener al menos 2 amigos para un sorteo más divertido
    if (amigos.length === 1) {
        const confirmar = confirm('Solo tienes 1 amigo en la lista. ¿Estás seguro de que quieres sortear con una sola opción?');
        return confirmar;
    }
    
    return true;
}

// Función para mostrar la lista de amigos en el HTML
// Recorre el array y crea elementos de una tabla con "<li>" para cada amigo
function mostrarListaAmigos() {
    // Obtener el elemento de la lista
    const listaAmigos = document.getElementById('listaAmigos');
    
    // Limpiar la lista existente
    listaAmigos.innerHTML = '';
    
    // Si hay amigos, crear encabezado
    if (amigos.length > 0) {
        // Crear encabezado de la lista
        const encabezado = document.createElement('li');
        encabezado.className = 'list-header';
        encabezado.innerHTML = `
            <span>Lista de Amigos</span>
            <span class="friends-count">${amigos.length} amigo${amigos.length === 1 ? '' : 's'}</span>
        `;
        listaAmigos.appendChild(encabezado);
    }
    
    // Iterar sobre el arreglo amigos
    for (let i = 0; i < amigos.length; i++) {
        // Crear contenedor para cada amigo
        const elementoLista = document.createElement('li');
        elementoLista.className = 'friend-item';
        
        // Crear elemento para el nombre
        const nombreSpan = document.createElement('span');
        nombreSpan.className = 'friend-name';
        nombreSpan.textContent = amigos[i];
        
        // Crear botón de eliminar
        const botonEliminar = document.createElement('button');
        botonEliminar.className = 'delete-btn';
        botonEliminar.onclick = () => eliminarAmigo(i);
        botonEliminar.title = `Eliminar ${amigos[i]}`;
        
        // Crear imagen del ícono
        const iconoEliminar = document.createElement('img');
        iconoEliminar.src = 'assets/delete-icon.png';
        iconoEliminar.alt = 'Eliminar';
        iconoEliminar.className = 'delete-icon';
        
        // Ensamblar los elementos
        botonEliminar.appendChild(iconoEliminar);
        elementoLista.appendChild(nombreSpan);
        elementoLista.appendChild(botonEliminar);
        
        // Agregar el elemento completo a la lista
        listaAmigos.appendChild(elementoLista);
    }
}

 // Función para sortear un amigo secreto de manera aleatoria
 // Selecciona un nombre aleatorio del array y lo muestra en el resultado
function sortearAmigo() {
    // Validar que haya amigos disponibles
    if (!validarSorteo()) {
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

/**
 * Función para limpiar toda la lista de amigos
 * Utilidad adicional para reiniciar el juego
 */
function limpiarLista() {
    if (amigos.length === 0) {
        alert('La lista ya está vacía.');
        return;
    }
    
    const confirmar = confirm(`¿Estás seguro de que quieres eliminar todos los ${amigos.length} amigos de la lista?`);
    if (confirmar) {
        amigos.length = 0; // Vaciar el array
        mostrarListaAmigos(); // Actualizar la visualización
        
        // Limpiar también el resultado si existe
        const elementoResultado = document.getElementById('resultado');
        elementoResultado.innerHTML = '';
        
        console.log('Lista limpiada');
    }
}

/**
 * Inicializar event listeners cuando el DOM esté listo
 */
document.addEventListener('DOMContentLoaded', function() {
    const inputAmigo = document.getElementById('amigo');
    
    // Event listener para validación en tiempo real
    inputAmigo.addEventListener('input', function() {
        const valor = this.value;
        
        // Remover caracteres no permitidos mientras el usuario escribe
        const valorLimpio = valor.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s\-']/g, '');
        
        if (valor !== valorLimpio) {
            this.value = valorLimpio;
        }
        
        // Cambiar el borde si excede la longitud máxima
        if (valorLimpio.length > 30) {
            this.style.borderColor = '#ff6b6b';
            this.style.borderWidth = '2px';
        } else {
            this.style.borderColor = '';
            this.style.borderWidth = '';
        }
    });
    
    // Event listener para agregar con Enter
    inputAmigo.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            agregarAmigo();
        }
    });
});
