-- Seed articles from hardcoded data in lib/articles.ts
-- Run AFTER 001_create_cms_schema.sql

INSERT INTO public.articles (title, slug, excerpt, content, category_id, author_name, featured_image, published, featured, created_at)
VALUES
  (
    'Claves del nuevo Código Urbanístico: Lo que todo desarrollador debe saber',
    'nuevo-codigo-urbanistico-2024',
    'Analizamos las modificaciones más relevantes del Código Urbanístico de Buenos Aires y su impacto en los proyectos de desarrollo inmobiliario.',
    E'## Introducción\n\nEl Código Urbanístico de la Ciudad de Buenos Aires ha sufrido modificaciones significativas que impactan directamente en la factibilidad y rentabilidad de los proyectos inmobiliarios. En este artículo, analizamos los cambios más relevantes y sus implicancias prácticas.\n\n## Principales modificaciones\n\n### 1. Cambios en los indicadores urbanísticos\n\nLas nuevas disposiciones modifican los factores de ocupación del suelo (FOS) y los factores de ocupación total (FOT) en diversas zonas de la ciudad. Esto tiene un impacto directo en la superficie edificable de cada parcela.\n\n### 2. Alturas máximas y líneas de frente interno\n\nSe han redefinido las alturas máximas permitidas en función del ancho de calle y la zonificación, estableciendo nuevos criterios para las líneas de frente interno que afectan el volumen edificable.\n\n### 3. Mixtura de usos\n\nEl nuevo código promueve una mayor flexibilidad en la mixtura de usos, permitiendo combinaciones residenciales y comerciales en zonas que antes tenían restricciones más estrictas.\n\n## Impacto en proyectos existentes\n\nLos proyectos con planos ya visados mantienen sus derechos adquiridos. Sin embargo, para nuevos emprendimientos es fundamental realizar un análisis normativo actualizado antes de cualquier inversión.\n\n## Recomendaciones\n\n1. **Realizar un diagnóstico parcelario completo** antes de adquirir terrenos\n2. **Consultar con especialistas** en normativa urbana\n3. **Verificar el estado de las excepciones** y convenios urbanísticos vigentes\n4. **Analizar la tendencia normativa** de la zona de interés\n\n## Conclusión\n\nLa complejidad del marco normativo actual hace imprescindible contar con asesoramiento especializado para maximizar el potencial de cada proyecto inmobiliario.',
    (SELECT id FROM public.article_categories WHERE slug = 'actualizacion-normativa'),
    'Arq. Maria Elena Gonzalez',
    '/images/hero-buenos-aires.jpg',
    true,
    true,
    '2024-02-15T00:00:00Z'
  ),
  (
    'Caso de Estudio: Maximizando metros en una parcela irregular de Palermo',
    'caso-estudio-parcela-irregular-palermo',
    'Cómo logramos aumentar un 40% la superficie edificable mediante un análisis exhaustivo de la normativa en una parcela compleja.',
    E'## El desafío\n\nNuestro cliente había adquirido una parcela irregular en Palermo con frente a dos calles de diferente ancho. El estudio de arquitectura contratado inicialmente había proyectado un edificio de 2.800 m² vendibles.\n\n## Nuestro análisis\n\nAl realizar el diagnóstico parcelario completo, identificamos:\n\n1. **Error en la interpretación del FOT aplicable**: La parcela se encontraba en una zona de transición que permitía aplicar indicadores más favorables.\n\n2. **Oportunidad de mayor altura**: El frente a la calle más ancha habilitaba una altura mayor que la considerada inicialmente.\n\n3. **Aprovechamiento del retiro de frente interno**: Mediante una correcta interpretación de la normativa, se logró optimizar el volumen edificable.\n\n## Resultado\n\nEl proyecto final alcanzó los **3.920 m² vendibles**, un incremento del 40% sobre la propuesta original. Esto representó un valor adicional de más de USD 1.500.000 para el desarrollador.\n\n## Lecciones aprendidas\n\nEste caso demuestra la importancia de:\n\n- Realizar un análisis normativo exhaustivo antes de proyectar\n- Considerar todas las variables urbanísticas aplicables\n- Consultar con especialistas en las etapas tempranas del proyecto',
    (SELECT id FROM public.article_categories WHERE slug = 'caso-de-estudio'),
    'Arq. Maria Elena Gonzalez',
    '/images/project-casa-luz.jpg',
    true,
    false,
    '2024-01-28T00:00:00Z'
  ),
  (
    'FOT y FOS: Guía práctica para entender los indicadores urbanísticos',
    'fot-fos-guia-practica',
    'Una explicación clara y accesible de los indicadores urbanísticos fundamentales para cualquier proyecto de desarrollo.',
    E'## ¿Qué son el FOT y el FOS?\n\nEstos dos indicadores son fundamentales para determinar cuánto se puede construir en una parcela.\n\n### Factor de Ocupación Total (FOT)\n\nEl FOT determina la **superficie total edificable** en relación a la superficie del terreno. Por ejemplo, si una parcela de 500 m² tiene un FOT de 3, se pueden construir hasta 1.500 m² de superficie cubierta total.\n\n### Factor de Ocupación del Suelo (FOS)\n\nEl FOS establece el **porcentaje máximo del terreno** que puede ser ocupado por la construcción en planta baja. Un FOS de 0.6 significa que solo el 60% del terreno puede estar cubierto.\n\n## Cómo interactúan\n\nLa combinación de FOT y FOS determina el volumen edificable. Un FOT alto con un FOS bajo implica un edificio más alto y esbelto. Un FOT alto con FOS alto permite construcciones más bajas pero de mayor huella.\n\n## Consideraciones adicionales\n\n- El FOT puede variar según el uso (residencial, comercial, mixto)\n- Algunas zonas tienen premios de FOT por características especiales\n- El FOS puede tener excepciones para subsuelos y espacios semicubiertos\n\n## Conclusión\n\nComprender estos indicadores es el primer paso para evaluar el potencial de cualquier terreno.',
    (SELECT id FROM public.article_categories WHERE slug = 'insight'),
    'ARETÉ Proyectos Inmobiliarios',
    NULL,
    true,
    false,
    '2024-01-15T00:00:00Z'
  ),
  (
    'Tendencias del desarrollo inmobiliario en Buenos Aires para 2024',
    'tendencias-desarrollo-inmobiliario-2024',
    'Las zonas con mayor potencial, los cambios normativos esperados y las oportunidades que se presentan este año.',
    E'## Panorama actual\n\nEl mercado inmobiliario de Buenos Aires atraviesa un momento de transformación. Los cambios normativos recientes y las nuevas dinámicas urbanas están redefiniendo las zonas de oportunidad.\n\n## Zonas con mayor potencial\n\n### Villa Urquiza y Coghlan\n\nEstas zonas continúan mostrando un crecimiento sostenido, con indicadores urbanísticos favorables y demanda creciente.\n\n### Chacarita y Villa Crespo\n\nLa renovación urbana de estos barrios los posiciona como opciones atractivas para desarrollos de escala media.\n\n### Corredor Sur\n\nPuerto Madero y su área de influencia siguen siendo relevantes para proyectos de alta gama.\n\n## Cambios normativos esperados\n\nSe anticipan modificaciones en:\n\n- Regulaciones de altura en corredores específicos\n- Incentivos para construcción sustentable\n- Flexibilización de usos en zonas comerciales\n\n## Recomendaciones para desarrolladores\n\n1. Analizar el potencial normativo antes de cualquier adquisición\n2. Considerar la tendencia de la zona a mediano plazo\n3. Evaluar las infraestructuras de transporte y servicios\n4. Consultar especialistas en factibilidad',
    (SELECT id FROM public.article_categories WHERE slug = 'opinion'),
    'Arq. Maria Elena Gonzalez',
    '/images/project-torre-verde.jpg',
    true,
    false,
    '2024-02-01T00:00:00Z'
  ),
  (
    'Nuevas disposiciones de accesibilidad: Implicancias para proyectos residenciales',
    'nuevas-disposiciones-accesibilidad',
    'Las últimas modificaciones en materia de accesibilidad y su impacto en el diseño y costos de los emprendimientos.',
    E'## Marco normativo actualizado\n\nLas nuevas disposiciones de accesibilidad establecen requisitos más estrictos para los proyectos residenciales, alineándose con estándares internacionales.\n\n## Principales cambios\n\n### Accesos y circulaciones\n\n- Rampas con pendientes máximas del 8%\n- Anchos mínimos de circulación de 1.20 m\n- Ascensores con dimensiones ampliadas\n\n### Unidades funcionales\n\n- Porcentaje de unidades adaptadas o adaptables\n- Requisitos para baños y cocinas\n- Especificaciones para aberturas y cerramientos\n\n## Impacto en los proyectos\n\nEstos cambios afectan:\n\n1. El diseño arquitectónico desde las etapas iniciales\n2. Los costos de construcción (incremento estimado del 3-5%)\n3. Los plazos de aprobación de planos\n\n## Recomendaciones\n\nEs fundamental incorporar estos requisitos desde el anteproyecto para evitar modificaciones costosas en etapas avanzadas.',
    (SELECT id FROM public.article_categories WHERE slug = 'actualizacion-normativa'),
    'Arq. Maria Elena Gonzalez',
    NULL,
    true,
    false,
    '2024-01-20T00:00:00Z'
  ),
  (
    'Convenios urbanísticos: Una herramienta para proyectos especiales',
    'convenios-urbanisticos-oportunidad',
    'Cómo funcionan los convenios urbanísticos y cuándo pueden ser una alternativa viable para desarrollos de envergadura.',
    E'## ¿Qué es un convenio urbanístico?\n\nLos convenios urbanísticos son acuerdos entre desarrolladores y el Gobierno de la Ciudad que permiten obtener excepciones a la normativa vigente a cambio de contraprestaciones.\n\n## Cuándo aplican\n\nEstos convenios suelen utilizarse para:\n\n- Proyectos de gran escala\n- Desarrollos en zonas de renovación urbana\n- Emprendimientos con componentes de interés público\n- Proyectos que requieren indicadores especiales\n\n## Proceso de tramitación\n\n1. Presentación del proyecto ante la autoridad competente\n2. Evaluación técnica y urbanística\n3. Negociación de contraprestaciones\n4. Aprobación legislativa (en casos de mayor envergadura)\n5. Firma del convenio\n\n## Contraprestaciones habituales\n\n- Cesión de espacios públicos\n- Construcción de equipamiento comunitario\n- Mejoras en infraestructura del entorno\n- Desarrollo de vivienda social\n\n## Consideraciones\n\nSi bien los convenios ofrecen flexibilidad, implican:\n\n- Plazos de tramitación extensos\n- Negociaciones complejas\n- Compromisos de largo plazo\n\n## Conclusión\n\nLos convenios urbanísticos son una herramienta valiosa cuando la normativa estándar no permite desarrollar el potencial de un proyecto, siempre que se evalúen cuidadosamente los costos y beneficios involucrados.',
    (SELECT id FROM public.article_categories WHERE slug = 'insight'),
    'ARETÉ Proyectos Inmobiliarios',
    NULL,
    true,
    false,
    '2024-02-10T00:00:00Z'
  )
ON CONFLICT (slug) DO NOTHING;
