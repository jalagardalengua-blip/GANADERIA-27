# Créditos de los modelos 3D

Con calidad gráfica **Alta** o **Media**, el juego carga los modelos de la carpeta `modelos/`. Con **Baja**, o si un modelo no llega a cargar, se usan las figuras sencillas de siempre.

## Reses (`modelos/res_*.glb`, `modelos/pelo*/`)
- Toro, vaca y becerro hechos a partir del modelo de toro del propio autor del juego: rigging propio y 13 animaciones (paso, galope, embestida, derrote, comer, escarbar...).
- Cada res tiene dos versiones: una normal para la manada de la finca y otra de alta definición (35.000 triángulos, pelo de 2048 px) para la tienta y la plaza.
- Pelos: negro, cárdeno, entrepelado, colorado, castaño, jabonero, salinero y burraco.

## Hechos para el juego
- Nave de pienso con silos (chapa galvanizada ondulada) y cuarto de aperos de mampostería con teja árabe.
- Cortijo, portería de la ganadería, abrevadero, comedero y pacas de paja (texturas fotográficas CC0 de Poly Haven).
- Placita de tientas y plazas: Las Ventas, la Maestranza, Valencia y Ronda.
  - Ronda se usa en las plazas de segunda y tercera.
  - Las plazas sin modelo propio usan la más parecida: Málaga y Bilbao → Valencia, Pamplona → Las Ventas, Córdoba → la Maestranza.

## Poly Haven — CC0 (dominio público), https://polyhaven.com
- **Modelos:** barriles, cántaro, tinaja, maceteros, banco, faroles, cubos, carretilla, sacos, botas, escoba, hacha, hachuela, tocones, neumático, bombona, bidón, estufa de bidón, bota de vino, caja de madera, cesta de mimbre, regadera y escalera.
- **Lumbre de piedra del herradero.**
- **Campo:** matas de hierba (grass_medium_01, grass_medium_02, grass_bermuda_01), ramas secas, tronco caído, rocas y peñas.
- **Texturas:**
  - hierba y tierra pisada del suelo de la finca: aerial_grass_rock, dry_ground_01
  - muros de piedra: stone_wall
  - tapias encaladas: white_plaster_02
  - madera de cercas y postes: rough_wood

## Sketchfab — CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/)
- «Petiolate oak tree», de Georgeous — https://sketchfab.com/3d-models/petiolate-oak-tree-748ebed1c5f244bb8f470c4ad5557431 (encinas de la dehesa)
- «Old olive tree», de massive-graphisme — https://sketchfab.com/3d-models/old-olive-tree-6328df8a0f214143a880a72b86db2ab4 (olivos)
- «Toyota Fortuner 2021», de Asadawut.Kaewma — https://sketchfab.com/3d-models/toyota-fortuner-2021-a70b997f11b7482e9affbf318a508f85 (camioneta del mayoral)

Los tres modelos se han reducido de polígonos y de tamaño de textura para el móvil.

## Perros de la finca
- Malla: `dog.glb` del repositorio bsms66366/bsmsPhysiology2025v8 (licencia MIT), generada con Tripo3D.
- Esqueleto y animaciones (andar, galope, olfatear, echarse...): «Husky» de Quaternius, Ultimate Animated Animals (CC0). Se han transferido a la malla con el mismo método que el toro.

## Mixamo (Adobe)
- Público de las plazas: 15 personajes de Mixamo fotografiados sentados y aplaudiendo desde 6 ángulos (`modelos/publico/`).
Aficionados de la tienta y visitas del cortijo, con sus animaciones: reposo, andar, correr, quiebro, recorte, saltos. Uso gratuito dentro del juego.

## Librerías
- three.js r128: `GLTFLoader` y `SkeletonUtils` (licencia MIT), en `js/vendor/`.
