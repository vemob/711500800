# CargaTaxi · 711500800.es

Sitio estático en Astro. Las versiones en español, inglés, ucraniano y francés se generan en `/`, `/en/`, `/uk/` y `/fr/`.

## Páginas de localidades

El directorio y el mapa muestran 18 localidades, incluida La Zenia. La guía de Almoradí sigue disponible por su enlace original. El sitio contiene 19 páginas en español en `/transporte/{slug}/`. Las cuatro portadas mantienen el mapa como selector del origen. El directorio enlaza a las guías en español. Las fotografías proceden de Wikimedia Commons, con autor, título, licencia y tamaños en `src/data/localPhotos.json`. Las versiones WebP conservan la licencia indicada para cada original. Los archivos de texto de cada localidad están en `src/data/localidades/`.

Los enlaces canónicos y el sitemap apuntan a https://711500800.es. Solo la página de error 404 lleva noindex. Tras compilar, ejecuta `node scripts/check-local.mjs` para comprobar los enlaces, las imágenes, los metadatos y la indexabilidad.

### Referencias geográficas y fotografías

- [San Javier](https://es.wikipedia.org/wiki/San_Javier_%28Espa%C3%B1a%29) · [Foto de Joanbanjo](https://commons.wikimedia.org/wiki/File:Ajuntament%2C_San_Javier.jpg) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- [Santiago de la Ribera](https://es.wikipedia.org/wiki/Santiago_de_la_Ribera) · [Foto de El'murciano](https://commons.wikimedia.org/wiki/File:Santiago_de_la_ribera.jpg) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- [San Pedro del Pinatar](https://es.wikipedia.org/wiki/San_Pedro_del_Pinatar) · [Foto de José Miguel Grandal López](https://commons.wikimedia.org/wiki/File:Charcas_en_las_Salinas.jpg) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- [Los Alcázares](https://es.wikipedia.org/wiki/Los_Alc%C3%A1zares) · [Foto de Polosureste](https://commons.wikimedia.org/wiki/File:Playa_del_Espejo%2C_en_Los_Alc%C3%A1zares_%28Murcia%2C_Espa%C3%B1a%29.jpg) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)
- [La Manga del Mar Menor](https://es.wikipedia.org/wiki/La_Manga_del_Mar_Menor) · [Foto de Ximonic (Simo Räsänen)](https://commons.wikimedia.org/wiki/File:View_south_from_Mirador_de_Monte_Blanco_in_La_Manga%2C_Cartagena%2C_Murcia%2C_Spain%2C_2022_January_-_2.jpg) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- [Cartagena](https://es.wikipedia.org/wiki/Cartagena_%28Espa%C3%B1a%29) · [Foto de Akstyo](https://commons.wikimedia.org/wiki/File:Teatro_Romano_Cartagena_vista_panor%C3%A1mica.jpg) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- [Murcia](https://es.wikipedia.org/wiki/Murcia) · [Foto de chisloup](https://commons.wikimedia.org/wiki/File:El_puente_viejo_-_panoramio_%281%29_edited.jpg) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)
- [Torre-Pacheco](https://es.wikipedia.org/wiki/Torre-Pacheco) · [Foto de Werner Wilmes](https://commons.wikimedia.org/wiki/File:Windm%C3%BChle_bei_Torre_Pacheco_-_52476806321.jpg) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Cabo de Palos](https://es.wikipedia.org/wiki/Cabo_de_Palos) · [Foto de Mario Antonio Pena Zapatería](https://commons.wikimedia.org/wiki/File:Cabo_de_Palos%2C_Carthagena%2C_Spain.jpg) · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)
- [Pilar de la Horadada](https://es.wikipedia.org/wiki/Pilar_de_la_Horadada) · [Foto de Alimurcia](https://commons.wikimedia.org/wiki/File:Puerto_deportivo_Torre_Horadada.jpg) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- [Torrevieja](https://es.wikipedia.org/wiki/Torrevieja) · [Foto de Jose M Martin Jimenez](https://commons.wikimedia.org/wiki/File:Paseo_mar%C3%ADtimo_Torrevieja.JPG) · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)
- [Orihuela](https://es.wikipedia.org/wiki/Orihuela) · [Foto de Keith Williamson from Bigastro, Spain](https://commons.wikimedia.org/wiki/File:View_of_Orihuela.jpg) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Guardamar del Segura](https://es.wikipedia.org/wiki/Guardamar_del_Segura) · [Foto de Joanbanjo](https://commons.wikimedia.org/wiki/File:Muralla_del_castell_i_vista_de_Guardamar_del_Segura.JPG) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- [Santa Pola](https://es.wikipedia.org/wiki/Santa_Pola) · [Foto de Cookie (atribución de Commons)](https://commons.wikimedia.org/wiki/File:Puerto-Sta-Pola.jpg) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)
- [Elche](https://es.wikipedia.org/wiki/Elche) · [Foto de Joanbanjo](https://commons.wikimedia.org/wiki/File:Vista_de_la_bas%C3%ADlica_de_santa_Maria_des_del_palau_d'Altamira%2C_Elx_edited.jpg) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- [Alicante](https://es.wikipedia.org/wiki/Alicante) · [Foto de Diego Delso](https://commons.wikimedia.org/wiki/File:Vista_de_Alicante%2C_Espa%C3%B1a%2C_2014-07-04%2C_DD_49.JPG) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)
- [La Unión](https://www.ayto-launion.org/turismo/el-modernismo-en-la-union/casa-del-pinon/) · [Foto de B.N.Sanchez.](https://commons.wikimedia.org/wiki/File:Casa_del_Pi%C3%B1%C3%B3n%2C_La_Uni%C3%B3n.jpg) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- [Almoradí](https://www.almoradi.es/pedanias/la-eralta/) · [Foto de Asdflkjh](https://commons.wikimedia.org/wiki/File:Plaza_de_la_Constitucion_Almoradi.jpg) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- [La Zenia](https://zeniaboulevard.es/como-llegar) · [Foto de Kent Wang](https://commons.wikimedia.org/wiki/File:La_Zenia_Boulevard_%2849287363646%29.jpg) · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)

Otras referencias para los ejemplos de recogida y entrega incluyen [Dos Mares](https://dosmaresshopping.com/sobre-nosotros/), [IFEPA](https://ifepa.es/recinto/) y [Turismo de la Región de Murcia](https://www.turismoregiondemurcia.es/es/playa/playa-la-veneziola-%28veneciola%29-673/). Los ejemplos de solicitudes son ilustrativos. No implican encargos previos ni acuerdos comerciales con los establecimientos mencionados.

## Desarrollo

Usa Node.js 22.24 y ejecuta `npm ci`. Para desarrollo local, ejecuta `npm run dev`. Comprueba los tipos con `npm run check` y genera la carpeta `dist` con `npm run build`. Revisa la versión estática con `npm run preview`.

## Recursos

Las imágenes optimizadas están en `public/images/`. Los originales de las fotos y del logotipo se conservan fuera del repositorio público. Solo se necesita `npm run images` al actualizar las fotos desde el proyecto local con los originales.

La base cartográfica procede de [OpenFreeMap](https://openfreemap.org/), con el esquema [OpenMapTiles](https://openmaptiles.org/) y datos de [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright). Las rutas son ilustrativas.

## Despliegue

La configuración de Netlify publica únicamente `dist/`. Esta rama permite revisar el sitio antes de cambiar el dominio. Los despliegues de GitHub Actions requieren activación explícita en main.
