export type ArticleCategory = 
  | "Caso de Estudio"
  | "Actualizacion Normativa"
  | "Noticias"
  | "Opinion"
  | "Insight"

export interface Article {
  slug: string
  title: string
  subtitle?: string
  excerpt: string
  content: string
  category: ArticleCategory
  date: string
  author: string
  authorRole?: string
  image?: string
  featured?: boolean
}

export const articles: Article[] = [
  {
    slug: "nuevo-codigo-urbanistico-2024",
    title: "Claves del nuevo Código Urbanístico: Lo que todo desarrollador debe saber",
    excerpt: "Analizamos las modificaciones más relevantes del Código Urbanístico de Buenos Aires y su impacto en los proyectos de desarrollo inmobiliario.",
    content: `
## Introducción

El Código Urbanístico de la Ciudad de Buenos Aires ha sufrido modificaciones significativas que impactan directamente en la factibilidad y rentabilidad de los proyectos inmobiliarios. En este artículo, analizamos los cambios más relevantes y sus implicancias prácticas.

## Principales modificaciones

### 1. Cambios en los indicadores urbanísticos

Las nuevas disposiciones modifican los factores de ocupación del suelo (FOS) y los factores de ocupación total (FOT) en diversas zonas de la ciudad. Esto tiene un impacto directo en la superficie edificable de cada parcela.

### 2. Alturas máximas y líneas de frente interno

Se han redefinido las alturas máximas permitidas en función del ancho de calle y la zonificación, estableciendo nuevos criterios para las líneas de frente interno que afectan el volumen edificable.

### 3. Mixtura de usos

El nuevo código promueve una mayor flexibilidad en la mixtura de usos, permitiendo combinaciones residenciales y comerciales en zonas que antes tenían restricciones más estrictas.

## Impacto en proyectos existentes

Los proyectos con planos ya visados mantienen sus derechos adquiridos. Sin embargo, para nuevos emprendimientos es fundamental realizar un análisis normativo actualizado antes de cualquier inversión.

## Recomendaciones

1. **Realizar un diagnóstico parcelario completo** antes de adquirir terrenos
2. **Consultar con especialistas** en normativa urbana
3. **Verificar el estado de las excepciones** y convenios urbanísticos vigentes
4. **Analizar la tendencia normativa** de la zona de interés

## Conclusión

La complejidad del marco normativo actual hace imprescindible contar con asesoramiento especializado para maximizar el potencial de cada proyecto inmobiliario.
    `,
    category: "Actualizacion Normativa",
    date: "2024-02-15",
    author: "Arq. Maria Elena Gonzalez",
    image: "/images/hero-buenos-aires.jpg",
    featured: true
  },
  {
    slug: "caso-estudio-parcela-irregular-palermo",
    title: "Caso de Estudio: Maximizando metros en una parcela irregular de Palermo",
    excerpt: "Cómo logramos aumentar un 40% la superficie edificable mediante un análisis exhaustivo de la normativa en una parcela compleja.",
    content: `
## El desafío

Nuestro cliente había adquirido una parcela irregular en Palermo con frente a dos calles de diferente ancho. El estudio de arquitectura contratado inicialmente había proyectado un edificio de 2.800 m² vendibles.

## Nuestro análisis

Al realizar el diagnóstico parcelario completo, identificamos:

1. **Error en la interpretación del FOT aplicable**: La parcela se encontraba en una zona de transición que permitía aplicar indicadores más favorables.

2. **Oportunidad de mayor altura**: El frente a la calle más ancha habilitaba una altura mayor que la considerada inicialmente.

3. **Aprovechamiento del retiro de frente interno**: Mediante una correcta interpretación de la normativa, se logró optimizar el volumen edificable.

## Resultado

El proyecto final alcanzó los **3.920 m² vendibles**, un incremento del 40% sobre la propuesta original. Esto representó un valor adicional de más de USD 1.500.000 para el desarrollador.

## Lecciones aprendidas

Este caso demuestra la importancia de:

- Realizar un análisis normativo exhaustivo antes de proyectar
- Considerar todas las variables urbanísticas aplicables
- Consultar con especialistas en las etapas tempranas del proyecto
    `,
    category: "Caso de Estudio",
    date: "2024-01-28",
    author: "Arq. Maria Elena Gonzalez",
    image: "/images/project-casa-luz.jpg"
  },
  {
    slug: "fot-fos-guia-practica",
    title: "FOT y FOS: Guía práctica para entender los indicadores urbanísticos",
    excerpt: "Una explicación clara y accesible de los indicadores urbanísticos fundamentales para cualquier proyecto de desarrollo.",
    content: `
## ¿Qué son el FOT y el FOS?

Estos dos indicadores son fundamentales para determinar cuánto se puede construir en una parcela.

### Factor de Ocupación Total (FOT)

El FOT determina la **superficie total edificable** en relación a la superficie del terreno. Por ejemplo, si una parcela de 500 m² tiene un FOT de 3, se pueden construir hasta 1.500 m² de superficie cubierta total.

### Factor de Ocupación del Suelo (FOS)

El FOS establece el **porcentaje máximo del terreno** que puede ser ocupado por la construcción en planta baja. Un FOS de 0.6 significa que solo el 60% del terreno puede estar cubierto.

## Cómo interactúan

La combinación de FOT y FOS determina el volumen edificable. Un FOT alto con un FOS bajo implica un edificio más alto y esbelto. Un FOT alto con FOS alto permite construcciones más bajas pero de mayor huella.

## Consideraciones adicionales

- El FOT puede variar según el uso (residencial, comercial, mixto)
- Algunas zonas tienen premios de FOT por características especiales
- El FOS puede tener excepciones para subsuelos y espacios semicubiertos

## Conclusión

Comprender estos indicadores es el primer paso para evaluar el potencial de cualquier terreno.
    `,
    category: "Insight",
    date: "2024-01-15",
    author: "ARETÉ Proyectos Inmobiliarios"
  },
  {
    slug: "tendencias-desarrollo-inmobiliario-2024",
    title: "Tendencias del desarrollo inmobiliario en Buenos Aires para 2024",
    excerpt: "Las zonas con mayor potencial, los cambios normativos esperados y las oportunidades que se presentan este año.",
    content: `
## Panorama actual

El mercado inmobiliario de Buenos Aires atraviesa un momento de transformación. Los cambios normativos recientes y las nuevas dinámicas urbanas están redefiniendo las zonas de oportunidad.

## Zonas con mayor potencial

### Villa Urquiza y Coghlan

Estas zonas continúan mostrando un crecimiento sostenido, con indicadores urbanísticos favorables y demanda creciente.

### Chacarita y Villa Crespo

La renovación urbana de estos barrios los posiciona como opciones atractivas para desarrollos de escala media.

### Corredor Sur

Puerto Madero y su área de influencia siguen siendo relevantes para proyectos de alta gama.

## Cambios normativos esperados

Se anticipan modificaciones en:

- Regulaciones de altura en corredores específicos
- Incentivos para construcción sustentable
- Flexibilización de usos en zonas comerciales

## Recomendaciones para desarrolladores

1. Analizar el potencial normativo antes de cualquier adquisición
2. Considerar la tendencia de la zona a mediano plazo
3. Evaluar las infraestructuras de transporte y servicios
4. Consultar especialistas en factibilidad
    `,
    category: "Opinion",
    date: "2024-02-01",
    author: "Arq. Maria Elena Gonzalez",
    image: "/images/project-torre-verde.jpg"
  },
  {
    slug: "nuevas-disposiciones-accesibilidad",
    title: "Nuevas disposiciones de accesibilidad: Implicancias para proyectos residenciales",
    excerpt: "Las últimas modificaciones en materia de accesibilidad y su impacto en el diseño y costos de los emprendimientos.",
    content: `
## Marco normativo actualizado

Las nuevas disposiciones de accesibilidad establecen requisitos más estrictos para los proyectos residenciales, alineándose con estándares internacionales.

## Principales cambios

### Accesos y circulaciones

- Rampas con pendientes máximas del 8%
- Anchos mínimos de circulación de 1.20 m
- Ascensores con dimensiones ampliadas

### Unidades funcionales

- Porcentaje de unidades adaptadas o adaptables
- Requisitos para baños y cocinas
- Especificaciones para aberturas y cerramientos

## Impacto en los proyectos

Estos cambios afectan:

1. El diseño arquitectónico desde las etapas iniciales
2. Los costos de construcción (incremento estimado del 3-5%)
3. Los plazos de aprobación de planos

## Recomendaciones

Es fundamental incorporar estos requisitos desde el anteproyecto para evitar modificaciones costosas en etapas avanzadas.
    `,
    category: "Actualizacion Normativa",
    date: "2024-01-20",
    author: "Arq. Maria Elena Gonzalez"
  },
  {
    slug: "convenios-urbanisticos-oportunidad",
    title: "Convenios urbanísticos: Una herramienta para proyectos especiales",
    excerpt: "Cómo funcionan los convenios urbanísticos y cuándo pueden ser una alternativa viable para desarrollos de envergadura.",
    content: `
## ¿Qué es un convenio urbanístico?

Los convenios urbanísticos son acuerdos entre desarrolladores y el Gobierno de la Ciudad que permiten obtener excepciones a la normativa vigente a cambio de contraprestaciones.

## Cuándo aplican

Estos convenios suelen utilizarse para:

- Proyectos de gran escala
- Desarrollos en zonas de renovación urbana
- Emprendimientos con componentes de interés público
- Proyectos que requieren indicadores especiales

## Proceso de tramitación

1. Presentación del proyecto ante la autoridad competente
2. Evaluación técnica y urbanística
3. Negociación de contraprestaciones
4. Aprobación legislativa (en casos de mayor envergadura)
5. Firma del convenio

## Contraprestaciones habituales

- Cesión de espacios públicos
- Construcción de equipamiento comunitario
- Mejoras en infraestructura del entorno
- Desarrollo de vivienda social

## Consideraciones

Si bien los convenios ofrecen flexibilidad, implican:

- Plazos de tramitación extensos
- Negociaciones complejas
- Compromisos de largo plazo

## Conclusión

Los convenios urbanísticos son una herramienta valiosa cuando la normativa estándar no permite desarrollar el potencial de un proyecto, siempre que se evalúen cuidadosamente los costos y beneficios involucrados.
    `,
    category: "Insight",
    date: "2024-02-10",
    author: "ARETÉ Proyectos Inmobiliarios"
  }
]

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find(article => article.slug === slug)
}

export function getFeaturedArticle(): Article | undefined {
  return articles.find(article => article.featured) || articles[0]
}

export function getArticlesByAuthor(author: string, excludeSlug?: string, limit: number = 3): Article[] {
  return articles
    .filter(article => article.author === author && article.slug !== excludeSlug)
    .slice(0, limit)
}

export function getOtherArticles(currentSlug: string, limit: number = 3): Article[] {
  return articles
    .filter(article => article.slug !== currentSlug)
    .slice(0, limit)
}
