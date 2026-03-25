# 🟢 Demo Colisión 2D

Aplicación web interactiva que simula el comportamiento de círculos utilizando **Canvas y JavaScript**, mostrando diferentes tipos de colisiones y rebotes en tiempo real.

---

## 🚀 Características

Esta aplicación contiene **3 simulaciones independientes**:

### 🔹 A. Rebote en bordes

* Dos círculos se mueven dentro del canvas
* Rebotan al tocar los límites
* Movimiento constante

### 🔹 B. Colisión con cambio de color

* Múltiples círculos con movimiento aleatorio
* Detectan colisiones entre ellos
* Cambian a color rojo temporalmente al colisionar

### 🔹 C. Rebote entre círculos

* Colisiones físicas realistas
* Intercambio de velocidades
* Evita que los círculos se encimen
* Cambio de color al colisionar

---

## 🛠️ Tecnologías utilizadas

* HTML5
* CSS3 (Diseño moderno modo oscuro)
* JavaScript (Canvas API)

---

## 🎨 Diseño

* Interfaz moderna con **modo oscuro**
* Estilo tipo **cards**
* Colores profesionales (verde neón + rojo de alerta)
* Tipografía limpia y legible
* Animaciones suaves

---

## 📂 Estructura del proyecto

```
/assets
 ├── css/
 │   └── style.css
 ├── js/
 │   ├── main.js
 │   ├── main_colision.js
 │   └── rebote.js
 └── img/
     └── favicon.png

index.html
README.md
```

---

## ▶️ Cómo ejecutar el proyecto

1. Descarga o clona este repositorio
2. Abre el archivo `index.html` en tu navegador

> No requiere instalación ni dependencias externas

---

## ⚙️ Funcionalidad

* Uso de `requestAnimationFrame` para animación fluida
* Detección de colisiones mediante distancia entre círculos
* Física básica de rebote
* Generación aleatoria de posiciones y velocidades

---

## 📸 Vista general

La aplicación muestra tres canvas en paralelo donde puedes observar:

* Movimiento continuo
* Interacción entre objetos
* Cambios visuales en tiempo real

---

## 👨‍💻 Autor

**Michell Ostria Martinez**
Ingeniería en Sistemas Computacionales

---

## 📌 Notas

* La funcionalidad original fue preservada completamente
* Solo se mejoró el diseño visual y la experiencia de usuario
* Proyecto ideal para aprender:

  * Animación en Canvas
  * Detección de colisiones
  * Física básica en JavaScript

---

## ⭐ Posibles mejoras

* Controles interactivos (velocidad, cantidad de círculos)
* Modo responsive mejorado
* Efectos visuales avanzados (glassmorphism)
* Panel de configuración

---

💡 *Este proyecto es una excelente base para simulaciones físicas y desarrollo de videojuegos en navegador.*
