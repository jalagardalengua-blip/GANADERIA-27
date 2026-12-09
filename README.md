# Hierro y Divisa

Modo carrera de ganadero de bravo para el navegador y el móvil. Eliges una ganadería histórica o fundas la tuya, y la llevas mes a mes: cría, alimentación, tientas, herradero, reseñas para las ferias, ventas y corridas en una plaza 3D.

## Qué incluye

- **Modo carrera**: escalafón ganadero contra nueve rivales, confianza de la propiedad, retos del mes con premios, valoración tipo carta en cada toro, vitrina de trofeos y buzón de noticias.
- **Gestión**: Inicio, Finca, Ganadería, Ofertas, Mercado, Tareas y Perfil, con interfaz negra y oro pensada para móvil.
- **Camada**: cada animal tiene genética, reata, hechuras y encornadura propias, y una calidad (de Común a Leyenda) que colorea su tarjeta.
- **Finca en 3D**: tu personaje a pie, a caballo con garrocha o en camioneta. Echas pienso, hierras becerros, curas lesionados, reparas cercas, devuelves reses escapadas, apartas y encierras toros, y tientas en la placita.
- **Tareas**: cada una se puede hacer en persona en la finca 3D (incluido el acoso y derribo a caballo) o delegar pagando al mayoral, vaqueros o veterinario.
- **Modelos 3D realistas** (calidad Alta y Media):
  - Toros, vacas y becerros animados, en ocho pelos. Pastan, se quedan fijos mirando, escarban, se arrancan humillando, empujan en el peto, derrotan, doblan y caen.
  - Cortijo, portería, nave con silos, cuarto de aperos, herradero con lumbre de piedra, comederos, abrevaderos, encinas y olivos.
  - Suelo con fotos reales: hierba que cambia de color con la estación, tierra pisada en caminos, patio y cercas, y matas de hierba, ramas y roquedos.
  - Muros de piedra y tapias encaladas con textura.
  - Dos perros que acompañan al ganadero a pie, a caballo o en camioneta.
  - Placita de tientas con aficionados que se quiebran, huyen por la tapia y entran al quite.
  - Las Ventas, la Maestranza, Valencia y Ronda, con público realista sentado en sus tendidos, que aplaude en los olés.
  - Créditos en [CREDITOS-3D.md](CREDITOS-3D.md).
- **Plaza en 3D**: cartel previo, marcador en directo, resumen con nota de cada toro y toro de la tarde; paseíllo, tercios de varas, banderillas y muleta, estilos de torero distintos, cogidas, estocada con pinchazos, descabellos y avisos, petición de oreja, mulillas, vuelta al ruedo e indultos. Clarín, pasodoble y público con sonido.

## Cómo jugar

Abre `index.html` en un navegador moderno. La partida se guarda en el propio navegador.

Para jugar desde el móvil como una app:

1. En GitHub, ve a **Settings → Pages**, elige la rama `main` y la carpeta `/ (root)`, y guarda.
2. Abre en el móvil la dirección que te da GitHub Pages.
3. iPhone: Compartir → «Añadir a pantalla de inicio». Android: menú ⋮ → «Instalar aplicación».

La primera carga necesita conexión (motor 3D y tipografías). Los modelos 3D (unos 60 MB) se descargan poco a poco al entrar en la finca o en cada plaza y quedan guardados para jugar sin conexión. En móviles antiguos, pon la calidad en Baja desde Perfil → Ajustes.

## Estructura

```
index.html            página principal
css/estilo.css        interfaz
js/juego.js           lógica de la ganadería y pantallas
js/mundo3d.js         finca, tienta y plaza en 3D (three.js)
js/modelos3d.js       carga de modelos GLB, animación de reses y aficionados
js/campo3d.js         suelo, hierba, monte, edificios de la finca y perros
js/vendor/            GLTFLoader y SkeletonUtils de three.js r128
modelos/              reses, pelos, finca, placita, plazas y aficionados (GLB)
img/                  fotografías y retratos
manifest.webmanifest  instalación como app
sw.js                 caché sin conexión
```

## Controles en 3D

- Joystick (o WASD) para moverte, arrastrar para mirar.
- Botón dorado para actuar; algunas acciones hay que mantenerlas pulsadas.
- En la tienta: «Citar» y «¡Templar!» en el momento justo (C y espacio en teclado).
- En Perfil puedes bajar la calidad gráfica si el móvil va lento.
