# 🎸 Editor de Diagramas de Acordes

Editor interactivo de diagramas de acordes para guitarra con funcionalidad de descarga en múltiples formatos. Herramienta ideal para profesores de guitarra que necesitan crear material didáctico de forma rápida y profesional.

![Editor de Diagramas de Acordes](https://img.shields.io/badge/JavaScript-Vanilla-yellow?style=flat-square) ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)

## ✨ Características

- **🎨 Editor Visual Interactivo**: Haz clic en el diagrama para agregar/eliminar marcadores de dedos
- **⚙️ Personalización Completa**:
  - Número de cuerdas configurable (1-10)
  - Número de trastes ajustable (1-10)
  - Traste inicial personalizable (1-24)
  - Título del acorde editable
- **📥 Exportación Múltiple**:
  - Descarga en formato JPG
  - Descarga en formato PNG
- **🌓 Modo Oscuro**: Interfaz adaptable para trabajar en cualquier condición de iluminación
- **📱 Diseño Responsive**: Funciona perfectamente en dispositivos móviles y tablets
- **♻️ Reinicio Rápido**: Botón para limpiar el diagrama y empezar de nuevo


## 📸 Capturas de Pantalla

### Diagrama fondo blanco
![Diagrama fondo blanco](screenshots/img_diagramawhite.png)

### Diagrama fondo negro
![Diagrama fondo blanco](screenshots/img_diagramablack.png)


## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Estilos modernos con Flexbox
- **JavaScript Vanilla**: Sin dependencias externas
- **Canvas API**: Para el renderizado de diagramas

## 📋 Requisitos Previos

Solo necesitas un navegador web moderno que soporte:
- HTML5 Canvas
- ES6+ JavaScript
- CSS3

## 💻 Instalación y Uso

### Opción 1: Uso Directo

1. Clona este repositorio:
```bash
git clone https://github.com/tu-usuario/editor-diagramas-acordes.git
```

2. Abre el archivo `index.html` en tu navegador:
```bash
cd editor-diagramas-acordes
# Luego abre index.html con tu navegador favorito
```

### Opción 2: Servidor Local

Si prefieres usar un servidor local:

```bash
# Con Python 3
python -m http.server 8000

# Con Node.js (npx)
npx serve

# Con PHP
php -S localhost:8000
```

Luego visita `http://localhost:8000` en tu navegador.

## 📖 Guía de Uso

### Crear un Diagrama de Acorde

1. **Configurar las dimensiones**:
   - Ajusta el número de cuerdas (por defecto: 6)
   - Define el número de trastes visibles (por defecto: 5)
   - Establece el traste inicial si necesitas mostrar posiciones altas

2. **Agregar el título**:
   - Escribe el nombre del acorde en el campo "Título del acorde"

3. **Marcar las posiciones**:
   - Haz clic en el diagrama para agregar marcadores negros (dedos sobre trastes)
   - Haz clic en la parte superior para agregar círculos blancos (cuerdas al aire)
   - Haz clic nuevamente sobre un marcador existente para eliminarlo

4. **Descargar el diagrama**:
   - Usa el botón "Descargar JPG" o "Descargar PNG"
   - El archivo se guardará con el nombre del acorde que definiste

### Atajos y Trucos

- **Reiniciar**: Usa el botón 🗑️ en la esquina inferior derecha del diagrama
- **Modo Oscuro**: Activa el interruptor en los controles superiores
- **Numeración**: Las cuerdas se numeran de izquierda a derecha en la parte inferior

## 🎯 Casos de Uso

### Para Profesores de Guitarra
- Crear diagramas personalizados para tus alumnos
- Exportar acordes para materiales de estudio
- Generar recursos visuales para presentaciones

### Para Estudiantes
- Documentar los acordes que estás aprendiendo
- Crear tu propia biblioteca de acordes
- Compartir posiciones con compañeros de estudio

### Para Músicos
- Transcribir acordes de canciones
- Crear partituras simplificadas
- Documentar progresiones armónicas

## 🗂️ Estructura del Proyecto

```
editor-diagramas-acordes/
│
├── index.html          # Estructura HTML principal
├── styles.css          # Estilos y tema (modo claro/oscuro)
├── script.js           # Lógica de la aplicación
└── README.md           # Este archivo
```

## 🔧 Configuración Avanzada

### Modificar los Límites

En `script.js`, puedes ajustar los valores mínimos y máximos:

```javascript
// Línea ~166 aproximadamente
const numStrings = getValidValue('numStrings', 1, 20); // min: 1, max: 20
const numFrets = getValidValue('numFrets', 1, 30);     // min: 1, max: 30
```

### Cambiar el Tamaño del Canvas

En `script.js`, modifica las constantes:

```javascript
// Línea ~4-5
const baseWidth = 400;   // Ancho en píxeles
const baseHeight = 400;  // Alto en píxeles
```

## 🐛 Solución de Problemas

### El diagrama no se muestra
- Verifica que tu navegador soporte Canvas API
- Asegúrate de que JavaScript esté habilitado

### Los marcadores no aparecen donde hago clic
- Esto es normal, los marcadores se ajustan al punto más cercano en la cuadrícula
- Haz clic lo más cerca posible del centro del traste deseado

### La descarga no funciona
- Verifica los permisos de descarga de tu navegador
- Algunos navegadores pueden bloquear descargas automáticas

## 🤝 Contribuciones

Las contribuciones son bienvenidas! Si tienes ideas para mejorar el proyecto:

1. Haz un Fork del proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

### Ideas para Contribuir

- [ ] Agregar más formatos de exportación (SVG, PDF)
- [ ] Implementar presets de acordes comunes
- [ ] Añadir soporte para otros instrumentos (ukelele, bajo, etc.)
- [ ] Crear una biblioteca de acordes guardados
- [ ] Implementar compartir en redes sociales
- [ ] Agregar notación de digitación (números de dedos)
- [ ] Modo de impresión optimizado

## 📝 Licencia

Este proyecto está bajo la Licencia MIT. Consulta el archivo `LICENSE` para más detalles.

## 👨‍💻 Autor

**Inti Fernandez**

- GitHub: (https://github.com/intifernandez-dev)
- Email: intifernandez.dev@gmail.com

## 🙏 Agradecimientos

- A mis alumnos de guitarra, por inspirar la creación de esta herramienta
- A la comunidad de desarrolladores por los recursos educativos

## 📮 Contacto

¿Tienes preguntas o sugerencias? No dudes en abrir un [Issue](https://github.com/tu-usuario/editor-diagramas-acordes/issues) o contactarme directamente.

---

⭐ Si este proyecto te resultó útil, considera darle una estrella en GitHub!
