# 🤝 Guía de Contribución

¡Gracias por tu interés en contribuir al Editor de Diagramas de Acordes! Este documento te guiará sobre cómo puedes ayudar a mejorar el proyecto.

## 📋 Tabla de Contenidos

- [Código de Conducta](#código-de-conducta)
- [¿Cómo puedo contribuir?](#cómo-puedo-contribuir)
- [Reportar Bugs](#reportar-bugs)
- [Sugerir Mejoras](#sugerir-mejoras)
- [Tu Primera Contribución](#tu-primera-contribución)
- [Proceso de Pull Request](#proceso-de-pull-request)
- [Guía de Estilo](#guía-de-estilo)

## Código de Conducta

Este proyecto se adhiere a un código de conducta de respeto mutuo. Al participar, se espera que mantengas un ambiente positivo y constructivo.

## ¿Cómo puedo contribuir?

Hay muchas formas de contribuir:

### 🐛 Reportar Bugs

Si encuentras un error:

1. Verifica que no exista ya un issue similar
2. Crea un nuevo issue con:
   - Título descriptivo
   - Pasos para reproducir el bug
   - Comportamiento esperado vs. actual
   - Capturas de pantalla (si aplica)
   - Información del navegador/sistema

### 💡 Sugerir Mejoras

Para proponer nuevas características:

1. Abre un issue con la etiqueta "enhancement"
2. Describe claramente:
   - El problema que resuelve
   - La solución propuesta
   - Alternativas consideradas
   - Mockups o ejemplos (si es posible)

### 📝 Mejorar Documentación

La documentación siempre puede mejorar:
- Corregir errores tipográficos
- Agregar ejemplos
- Mejorar claridad
- Traducir a otros idiomas

### 💻 Contribuir Código

Las áreas donde más se necesita ayuda:

**Alta Prioridad:**
- [ ] Agregar más formatos de exportación (SVG, PDF)
- [ ] Implementar biblioteca de acordes predefinidos
- [ ] Mejorar responsive design
- [ ] Agregar tests automatizados

**Media Prioridad:**
- [ ] Soporte para notación de dedos
- [ ] Guardar/cargar diagramas (localStorage)
- [ ] Modo de impresión optimizado
- [ ] Compartir en redes sociales

**Baja Prioridad:**
- [ ] Temas personalizables
- [ ] Atajos de teclado
- [ ] Soporte para otros instrumentos (ukelele, bajo)

## Tu Primera Contribución

¿Primera vez contribuyendo a open source? No te preocupes:

1. **Haz Fork del repositorio**
2. **Clona tu fork**:
   ```bash
   git clone https://github.com/TU-USUARIO/chord-diagram-editor.git
   cd chord-diagram-editor
   ```
3. **Crea una rama para tu feature**:
   ```bash
   git checkout -b feature/mi-nueva-caracteristica
   ```
4. **Haz tus cambios**
5. **Prueba localmente** abriendo `index.html`
6. **Commit tus cambios**:
   ```bash
   git add .
   git commit -m "Add: descripción de los cambios"
   ```
7. **Push a tu fork**:
   ```bash
   git push origin feature/mi-nueva-caracteristica
   ```
8. **Abre un Pull Request** desde GitHub

## Proceso de Pull Request

1. **Antes de empezar**:
   - Asegúrate de que tu idea no esté siendo trabajada por otra persona
   - Comenta en el issue que planeas trabajar en él

2. **Durante el desarrollo**:
   - Mantén tus cambios enfocados (un PR = una feature)
   - Escribe código limpio y comentado
   - Prueba tu código en diferentes navegadores
   - Actualiza la documentación si es necesario

3. **Al hacer el PR**:
   - Usa un título descriptivo
   - Describe qué cambia y por qué
   - Referencia issues relacionados (#123)
   - Incluye capturas si hay cambios visuales

4. **Después del PR**:
   - Responde a comentarios y sugerencias
   - Haz los cambios solicitados
   - Mantén la paciencia, revisaremos tu PR pronto

## Guía de Estilo

### JavaScript

```javascript
// ✅ Bueno
function drawDiagram(strings, frets, markers, initialFret) {
    const offset = 70;
    const stringSpacing = calculateSpacing(strings);
    // ...
}

// ❌ Evitar
function draw(s,f,m,i){var o=70;var ss=calc(s);}
```

**Principios:**
- Usa `const` y `let`, evita `var`
- Nombres descriptivos en camelCase
- Funciones con una responsabilidad clara
- Comenta código complejo
- Evita números mágicos, usa constantes

### CSS

```css
/* ✅ Bueno */
.diagram-container {
    display: flex;
    flex-direction: column;
    align-items: center;
}

/* ❌ Evitar */
.dc{display:flex;flex-direction:column;align-items:center}
```

**Principios:**
- Nombres de clases descriptivos (kebab-case)
- Agrupa estilos relacionados
- Usa variables CSS para colores repetidos
- Mobile-first cuando sea posible

### HTML

```html
<!-- ✅ Bueno -->
<button id="downloadPNG" class="download-button" aria-label="Descargar diagrama en formato PNG">
    Descargar PNG
</button>

<!-- ❌ Evitar -->
<button id="btn1" onclick="download()">Download</button>
```

**Principios:**
- HTML semántico
- IDs únicos y descriptivos
- Atributos ARIA para accesibilidad
- Español para el contenido, inglés para código

### Commits

Usa mensajes claros:

```bash
# ✅ Bueno
git commit -m "Add: SVG export functionality"
git commit -m "Fix: marker positioning on mobile devices"
git commit -m "Update: README with new features"

# ❌ Evitar
git commit -m "changes"
git commit -m "fix"
git commit -m "asdfasdf"
```

**Prefijos:**
- `Add:` - Nueva característica
- `Fix:` - Corrección de bug
- `Update:` - Actualización de código existente
- `Refactor:` - Cambios sin nueva funcionalidad
- `Docs:` - Solo documentación
- `Style:` - Formato, punto y coma faltantes, etc.

## Testing

Por ahora, el testing es manual:

1. Prueba en Chrome, Firefox y Safari (mínimo)
2. Prueba en móvil y desktop
3. Prueba todas las funcionalidades afectadas
4. Verifica que no haya errores en la consola

**Futuro**: Queremos agregar tests automatizados (ayuda bienvenida!)

## Recursos Útiles

- [Canvas API](https://developer.mozilla.org/es/docs/Web/API/Canvas_API)
- [Guía de Git](https://git-scm.com/book/es/v2)
- [JavaScript Clean Code](https://github.com/ryanmcdermott/clean-code-javascript)
- [Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

## Preguntas?

Si tienes dudas:
1. Revisa los [issues existentes](../../issues)
2. Abre un nuevo issue con la etiqueta "question"
3. Contacta al maintainer

## Reconocimientos

Todos los contribuidores serán añadidos a la sección de agradecimientos del README. ¡Tu ayuda es valorada!

---

¡Gracias por hacer de este proyecto algo mejor! 🎸🎵
