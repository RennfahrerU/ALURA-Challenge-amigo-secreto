# 🎁 Amigo Secreto

Esta es una aplicación web sencilla para sortear amigos secretos de manera aleatoria.

https://rennfahreru.github.io/ALURA-Challenge-amigo-secreto/

![Amigo Secreto](assets/amigo-secreto.png)

## 📋 Descripción

Este proyecto es una aplicación web que permite a los usuarios agregar nombres de amigos y realizar un sorteo aleatorio para determinar quién será el "amigo secreto". Es perfecta para organizar intercambios de regalos en fiestas, oficinas o reuniones familiares.

## ✨ Características

- ➕ **Agregar amigos**: Ingresa nombres fácilmente
- 📝 **Lista dinámica**: Visualiza todos los nombres agregados
- 🎲 **Sorteo**: Selección aleatoria del amigo secreto
- ✅ **Validaciones**: Previene errores comunes

## 🚀 Cómo usar

1. **Abrir la aplicación**
   - Descarga o clona el repositorio
   - Abre el archivo `index.html` en tu navegador

2. **Agregar participantes**
   - Escribe un nombre en el campo de texto
   - Haz clic en "Añadir"
   - Repite para todos los participantes

3. **Realizar el sorteo**
   - Cuando tengas todos los nombres, haz clic en "Sortear amigo"
   - ¡El resultado aparecerá destacado!

## 📁 Estructura del proyecto

```
amigo-secreto/
├── index.html         # Página principal
├── style.css          # Estilos
├── app.js             # Lógica JavaScript
├── assets/            # Recursos gráficos
│   ├── amigo-secreto.png
│   └── play_circle_outline.png
└── README.md          # Este archivo
```

## 💻 Instalación

Sólo se necesita:

1. Descargar o clonar el repositorio:
   ```
   git clone https://github.com/RennfahrerU/ALURA-Challenge-amigo-secreto
   ```

2. Abrir `index.html` en cualquier navegador 

## 🎯 Funcionalidades principales

### Agregar amigos
- Validación de campos vacíos
- Limpieza automática del input
- Actualización inmediata de la lista

### Sorteo aleatorio
- Algoritmo basado en `Math.random()`
- Validación de lista no vacía
- Resultado destacado visualmente

## 🔧 Personalización

Puedes personalizar fácilmente:

- **Colores**: Modifica las variables CSS en `:root`
- **Mensajes**: Edita los textos en `app.js`
- **Estilos**: Ajusta `style.css` según tus preferencias

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 🙋‍♂️ Autor

Desarrollado como parte del Challenge de Alura - Lógica de Programación.

---

⭐ ¡Si te gustó este proyecto, no olvides darle una estrella!
