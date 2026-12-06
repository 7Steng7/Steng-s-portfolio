# **Página Web Personal**  

Portafolio profesional de **Sebastián Moreno (Steng)**, desarrollador fullstack, con temática pirata. Muestra mi experiencia, casos de estudio, proyectos y stack técnico, y suma una escena interactiva: un galeón que navega con el scroll, suelta el ancla y la lleva hasta un fondo marino con tesoro.  

🌐 **[www.stengdeveloper.online](https://www.stengdeveloper.online)**  

---

## **Características Principales**  

- **Contenido primero**: nombre, rol y llamados a la acción en la primera pantalla; experiencia real con logros medibles, casos de estudio (reto → solución → resultado) y stack agrupado.  
- **Escena pirata interactiva**:  
  - Galeón en SVG que se mece entre dos capas de olas, con cielo nocturno, luna, estrellas y relámpagos.  
  - Al hacer scroll el barco navega y, en pantallas anchas, suelta un ancla que desciende por el margen con un medidor de profundidad hasta el fondo marino (arena, corales, joyas y un cofre del tesoro).  
  - Parallax por capas.  
  - Easter egg: haz clic en el barco para disparar el cañón (sonido sintetizado con Web Audio). 🏴‍☠️  
- **Responsive**: versión simplificada en móvil (sin cadena, barco completo en pantalla).  
- **Accesible**: navegación por teclado, enlace "saltar al contenido", textos alternativos y todas las animaciones desactivadas con `prefers-reduced-motion`.  
- **Rendimiento y SEO**: páginas estáticas, imágenes optimizadas, ilustraciones en SVG, metadatos Open Graph con imagen generada, `sitemap.xml` y `robots.txt`.  
- **Seguridad**: cabeceras CSP, HSTS, X-Frame-Options, Referrer-Policy y Permissions-Policy; dependencias auditadas sin vulnerabilidades.  

---

## **Tecnologías Utilizadas**  

- **Next.js 16** (App Router, componentes de servidor y páginas estáticas)  
- **React 19** y **TypeScript**  
- **Tailwind CSS 3**  
- **react-icons**  
- **Web Audio API** para los efectos de sonido  

---

## **Estructura**  

- `src/data/profile.ts`: **todo el contenido** (perfil, experiencia, casos de estudio, proyectos y stack). Para actualizar el portafolio, edita solo este archivo.  
- `src/components/`: secciones de la página (Hero, Sobre mí, Experiencia, Proyectos, Stack, Contacto) y la escena pirata:  
  - `HeroScene.tsx`: cielo, olas y barco por capas.  
  - `Ship.tsx` / `ShipCannon.tsx`: el galeón y el easter egg del cañón.  
  - `AnchorDescent.tsx`: recorrido del barco con el scroll, parallax y descenso del ancla.  
  - `Seabed.tsx`: fondo marino donde aterriza el ancla.  
  - `Waves.tsx`: olas animadas reutilizables.  
- `src/lib/sound.ts`: sonidos del cañón y del ancla (Web Audio).  
- `src/app/globals.css`: sistema de diseño (escala tipográfica, espaciados, iconos) y animaciones.  
- `src/app/`: layout, metadatos SEO, imagen Open Graph, `robots.txt` y `sitemap.xml`.  
- `next.config.ts`: cabeceras de seguridad.  

## **Desarrollo**  

Requiere Node.js 20.9 o superior.  

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

---

## **Contacto**  

Si tienes alguna pregunta o quieres ponerte en contacto conmigo, no dudes en escribirme a **[stengdeveloper@gmail.com](mailto:stengdeveloper@gmail.com)** o visitar mi perfil de **[LinkedIn](https://www.linkedin.com/in/7steng7/)**.  

---

¡Gracias por visitar mi página web! Espero que encuentres útil la información y el código proporcionado. 😊  
