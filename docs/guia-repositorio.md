# Guía de estructura y evidencias del repositorio

> Proyecto **Zona Fit Evolution** · SENA ADSO · ficha 3223873.  
> Versión formal entregable: [`entregables/08_Repositorio/Guia_de_Estructura_del_Repositorio_ZonaFitEvolution.pdf`](entregables/08_Repositorio/Guia_de_Estructura_del_Repositorio_ZonaFitEvolution.pdf). Este Markdown es la versión viva: se actualiza en el mismo PR que cambia el código.

## Control documental

| **Versión** | **Fecha**  | **Cambio**                                               | **Elaboró**            | **Revisó** | **Aprobó** | **Estado** |
| ----------- | ---------- | -------------------------------------------------------- | ---------------------- | ---------- | ---------- | ---------- |
| 0.1         | 03/11/2026 | Estado actual del repositorio y brechas frente a la guía | Juan Diego Mejía Llano |            |            | Borrador   |
| 0.2 | 22/11/2026 | Carpetas AgenteLector/recepcion y docs (diagramas, analisis/casos-uso y entregables) | Juan Diego Mejía Llano |  |  | Borrador |
| 0.3 | 22/11/2026 | LICENSE y CHANGELOG.md creados, registro de liberaciones al 22/11/2026 y evidencias EV-003 y EV-004 disponibles | Juan Diego Mejía Llano |  |  | Borrador |
| 0.4 | 23/11/2026 | Declaración de uso de IA (13.2), evidencias de la entrega final en docs/pruebas y docs/evidencias | Juan Diego Mejía Llano |  |  | Borrador |
| 0.5 | 23/11/2026 | Liberación v1.0.0, estructura actualizada (pruebas, CI y evidencias), paquete final y lista de verificación | Juan Diego Mejía Llano |  |  | Borrador |
| 0.6 | 23/11/2026 | Documentación de la API con OpenAPI y Swagger UI; 50 pruebas unitarias | Juan Diego Mejía Llano |  |  | Borrador |
| 0.7 | 24/11/2026 | Carpeta docs/legal con la Política de tratamiento y los términos; diagramas de los casos de uso CU-008 y CU-009; 93 pruebas unitarias | Juan Diego Mejía Llano |  |  | Borrador |
| 0.8 | 24/11/2026 | Liberación v1.1.0 en el registro de liberaciones y etiqueta vigente | Juan Diego Mejía Llano |  |  | Borrador |
| 0.9 | 01/12/2026 | 95 pruebas unitarias | Juan Diego Mejía Llano |  |  | Borrador |

### Aprobaciones

| **Rol**                  | **Nombre**                   | **Aspecto validado**                   | **Fecha** | **Firma / aprobación** |
| ------------------------ | ---------------------------- | -------------------------------------- | --------- | ---------------------- |
| Líder técnico            | Liliana Sofía Panesso Méndez | Estructura, scripts y reproducibilidad |           |                        |
| Responsable de calidad   |                              | Evidencias y trazabilidad              |           |                        |
| Instructor / evaluador   |                              | Suficiencia pedagógica y técnica       |           |                        |
| Representante del equipo | Juan Diego Mejía Llano       | Correspondencia con la entrega         |           |                        |

## 1\. Propósito, alcance y principios

Esta guía define qué debe contener el repositorio, cómo debe organizarse, qué artefactos son obligatorios y cómo se conserva evidencia del desarrollo. Complementa los documentos del proyecto y evita convertir Word en la única fuente de información técnica.

### 1.1 Principios

  - El repositorio es la fuente de verdad del producto ejecutable.

  - La documentación debe mantenerse cerca del código que describe.

  - Todo cambio importante debe dejar evidencia identificable.

  - Los secretos y datos personales no pertenecen al repositorio.

  - La instalación, pruebas y construcción deben ser reproducibles.

  - La estructura debe ser comprensible para una persona externa al equipo.

  - La automatización debe comprobar calidad, no sustituir la comprensión.

<table>
<tbody>
<tr class="odd">
<td><strong>Criterio de cierre<br />
</strong>Un repositorio no se considera listo porque “funciona en el equipo del autor”. Debe poder clonarse, configurarse, migrarse, probarse y ejecutarse siguiendo instrucciones controladas.</td>
</tr>
</tbody>
</table>

## 2\. Estructura recomendada del repositorio

### 2.1 Árbol de referencia

<table>
<tbody>
<tr class="odd">
<td><p>ZonaFitEvolution03/</p>
<p>├── README.md, .gitignore</p>
<p>├── AgenteLector/ (index.js, .env.example, package.json y recepcion/ con los scripts de instalación: agente del lector AS608 para la nube)</p>
<p>├── BackendZonafitevolution/ (database/init.sql, scripts/crear-admin.js, src/, .env.example, index.js, package.json)</p>
<p>├── FrontendZonafitevolution/ (src/pages, components, services, utils; index.html; vite.config.js; package.json)</p>
<p>└── docs/ (Markdown vivos, diagramas/, analisis/casos-uso/ y entregables/)</p>
<p>También: .github/workflows (integración continua), BackendZonafitevolution/test (pruebas), docs/pruebas y docs/evidencias (evidencias), docs/legal, LICENSE y CHANGELOG.md. No hay carpetas separadas para ADR ni API: los ADR están en la Arquitectura y los endpoints en el README.</p></td>
</tr>
</tbody>
</table>

### 2.2 Responsabilidad por directorio

| **Ruta**              | **Responsabilidad**                                                            | **Contenido permitido**             | **Contenido no permitido**             |
| --------------------- | ------------------------------------------------------------------------------ | ----------------------------------- | -------------------------------------- |
| /src                  | Backend y frontend (BackendZonafitevolution/src, FrontendZonafitevolution/src) | Módulos, capas, componentes         | Backups, secretos, archivos temporales |
| /tests                | BackendZonafitevolution/test (95 pruebas unitarias) y scripts/pruebas-cp.js (integración)                                                             | Unitarias, integración, E2E         | Evidencia manual sin contexto          |
| /docs                 | docs/: Markdown vivos, diagramas/, analisis/casos-uso/ y entregables/                                                             | ADR, diagramas, API, guías          | Copias desactualizadas sin versión     |
| /migrations           | No existe (init.sql)                                                           | Migraciones ordenadas y reversibles | SQL manual sin control                 |
| /scripts              | BackendZonafitevolution/scripts                                                | Setup, build, seed, backup          | Scripts destructivos sin advertencia   |
| /infra                | No existe                                                                      | Contenedores, proxy, manifests      | Credenciales reales                    |
| /.github              | .github/workflows/ci.yml                                                             | Workflows, PR, issues               | Tokens o archivos generados            |
| /public o equivalente | FrontendZonafitevolution/public                                                | Imágenes y archivos públicos        | Datos confidenciales                   |

## 3\. Archivos raíz obligatorios

| **Archivo**     | **Obligatorio**                  | **Propósito**                     | **Criterio mínimo**                                    |
| --------------- | -------------------------------- | --------------------------------- | ------------------------------------------------------ |
| README.md       | Sí – existe                      | Entrada principal al proyecto     | Descripción, instalación, ejecución, pruebas y enlaces |
| LICENSE         | Sí – existe (ISC, igual que package.json)                        | Condiciones de uso y distribución | Licencia compatible y atribuciones                     |
| CHANGELOG.md    | Sí – existe                        | Historial legible de cambios      | Versiones, fecha y categorías de cambio                |
| .gitignore      | Sí – existe                      | Excluir archivos no versionables  | Secretos, dependencias, builds y temporales            |
| .env.example    | Sí – existe (backend)            | Declarar variables requeridas     | Nombres completos y valores ficticios                  |
| Lockfile        | Sí – existe (backend y frontend) | Reproducibilidad de dependencias  | Generado por el gestor y versionado                    |
| CONTRIBUTING.md | No existe                        | Reglas de colaboración            | Ramas, commits, PR y revisión                          |
| SECURITY.md     | No existe                        | Reporte de vulnerabilidades       | Canal y tratamiento responsable                        |
| CODEOWNERS      | No existe                        | Responsabilidad de revisión       | Propietarios por rutas críticas                        |

## 4\. Plantilla mínima de README.md

| **Sección**              | **Contenido esperado**                  | **Evidencia de calidad**            |
| ------------------------ | --------------------------------------- | ----------------------------------- |
| Título y estado          | Nombre, propósito y estado del proyecto | Se identifica la versión actual     |
| Problema y solución      | Necesidad abordada y propuesta          | No confunde problema con tecnología |
| Características          | Funciones implementadas                 | Coinciden con el producto           |
| Tecnologías              | Stack y versiones relevantes            | Se derivan de manifiestos reales    |
| Requisitos previos       | Software, cuentas y puertos             | Permiten preparar el ambiente       |
| Instalación              | Comandos secuenciales                   | Probados en ambiente limpio         |
| Configuración            | Variables y archivos de ejemplo         | Sin secretos reales                 |
| Migraciones y semillas   | Creación de datos                       | Reproducible desde cero             |
| Ejecución                | Desarrollo y producción                 | Comandos exactos                    |
| Pruebas                  | Suites, cobertura y comandos            | Resultados verificables             |
| Despliegue               | Procedimiento o enlace al manual        | Versión y ambiente identificables   |
| Estructura               | Directorios principales                 | Facilita mantenimiento              |
| Autores y contribuciones | Equipo y responsabilidades              | Coherente con historial Git         |
| Licencia                 | Licencia y terceros                     | Atribuciones completas              |

## 5\. Versionamiento y CHANGELOG

### 5.1 Convención de versiones

| **Elemento**         | **Convención**                         | **Ejemplo**               |
| -------------------- | -------------------------------------- | ------------------------- |
| Versión de producto  | SemVer u otra estrategia definida      | 1.4.0                     |
| Etiqueta Git         | v\<versión\>                           | v1.4.0                    |
| Versión documental   | Compatible con la versión del producto | 1.4                       |
| Imagen de contenedor | \<producto\>:\<versión\>               | inventario:1.4.0          |
| Migración            | Fecha/secuencia + descripción          | 20260721\_add\_audit\_log |

### 5.2 Categorías del CHANGELOG

  - Added: funcionalidades nuevas.

  - Changed: cambios funcionales o técnicos.

  - Deprecated: elementos que serán retirados.

  - Removed: funcionalidades eliminadas.

  - Fixed: errores corregidos.

  - Security: correcciones o cambios de seguridad.

### 5.3 Registro de liberaciones

| **Versión** | **Fecha** | **Commit / etiqueta** | **Ambiente** | **Responsable** | **Notas**                                                      |
| ----------- | --------- | --------------------- | ------------ | --------------- | -------------------------------------------------------------- |
| 1.0.0 | 23/11/2026 | v1.0.0 | Producción (Vercel y Railway) | Juan Diego Mejía Llano | Versión final de la entrega: ver CHANGELOG.md |
| 1.1.0 | 24/11/2026 | v1.1.0 | Producción (Vercel y Railway) | Juan Diego Mejía Llano | Recuperación de contraseña, correos por Brevo, avisos de vencimiento y consentimientos (CR-010 y CR-011): ver CHANGELOG.md |

## 6\. Gobierno de Git y colaboración

### 6.1 Estrategia de ramas

| **Rama**   | **Propósito**              | **Regla de protección**          | **Integración**                                |
| ---------- | -------------------------- | -------------------------------- | ---------------------------------------------- |
| main       | Versión estable            | PR y pipeline obligatorios       | Pull Request desde develop                     |
| develop    | Integración de cada sprint | PR y pruebas                     | Pull Request desde feature/\*                  |
| feature/\* | Cada historia o tarea      | Una necesidad coherente por rama | Se crea desde develop; no se borra al integrar |
| fix/\*     |                            | Prueba de regresión              |                                                |
| hotfix/\*  |                            | Revisión prioritaria             |                                                |
| release/\* |                            | Congelación y validación         |                                                |

### 6.2 Convención de commits

| **Tipo** | **Uso**         | **Ejemplo**                        |
| -------- | --------------- | ---------------------------------- |
| feat     | Nueva capacidad | feat(loans): add return validation |
| fix      | Corrección      | fix(auth): reject expired token    |
| docs     | Documentación   | docs(readme): add deployment steps |
| test     | Pruebas         | test(users): cover duplicate email |
| refactor | Cambio interno  | refactor(api): centralize errors   |
| chore    | Mantenimiento   | chore(deps): update lockfile       |
| ci       | Pipeline        | ci: add security audit             |

### 6.3 Revisión por pull request

| **Campo de PR**       | **Contenido obligatorio**                   |
| --------------------- | ------------------------------------------- |
| Resumen               | Qué cambia y por qué                        |
| Requisito relacionado | RF, RNF, HU, incidencia o tarea             |
| Tipo de cambio        | Funcional, corrección, técnico o documental |
| Pruebas               | Comandos y resultados                       |
| Capturas / evidencia  | Cuando existe cambio visible                |
| Riesgos               | Impactos y compatibilidad                   |
| Migraciones           | Sí/No y procedimiento                       |
| Checklist             | Lint, pruebas, seguridad y documentación    |

## 7\. Plantillas de issues y trabajo

| **Plantilla**            | **Campos mínimos**                           | **Cuándo usar**                   |
| ------------------------ | -------------------------------------------- | --------------------------------- |
| Historia / funcionalidad | Objetivo, criterios, prioridad, dependencias | Nueva capacidad                   |
| Defecto                  | Pasos, esperado, real, ambiente, severidad   | Comportamiento incorrecto         |
| Tarea técnica            | Motivo, alcance, riesgo, aceptación          | Refactor, infraestructura o deuda |
| Incidente                | Impacto, hora, versión, contención           | Fallo operativo                   |
| Solicitud de cambio      | Origen, impacto, aprobación, trazabilidad    | Cambio de alcance                 |

### 7.1 Definición de listo

  - Criterios de aceptación cumplidos.

  - Código revisado e integrado.

  - Pruebas nuevas o actualizadas.

  - Pipeline aprobado.

  - Documentación afectada actualizada.

  - Sin secretos ni datos sensibles.

  - Evidencia enlazada.

  - Deuda o limitación registrada cuando aplique.

## 8\. Evidencias y trazabilidad

### 8.1 Convención de evidencias

| **Elemento**   | **Convención** | **Ejemplo** |
| -------------- | -------------- | ----------- |
| Evidencia      | EV-\#\#\#      | EV-014      |
| Entrega        | ENTG-\#\#      | ENTG-03     |
| Caso de prueba | CP-\#\#        | CP-21       |
| Decisión       | ADR-\#\#\#     | ADR-005     |
| Incidente      | INC-\#\#       | INC-04      |
| Despliegue     | DEP-\#\#       | DEP-02      |

### 8.2 Matriz de evidencia

| **ID** | **Elemento trazado**               | **Tipo de evidencia** | **Ubicación**                                              | **Versión** | **Responsable**              | **Estado** |
| ------ | ---------------------------------- | --------------------- | ---------------------------------------------------------- | ----------- | ---------------------------- | ---------- |
| EV-001 | Commits por integrante             | Historial de Git      | https://github.com/zonafitevolutionSENA/ZonaFitEvolution03 | main        | Juan Diego Mejía Llano       | Disponible |
| EV-002 | Backlog e historias                | Tablero               | Tablero de Jira del proyecto SCRUM                         |             | Liliana Sofía Panesso Méndez | Disponible |
| EV-003 | Ejecución de casos CP-001 a CP-021 | Reporte de pruebas    | docs/pruebas/CIC-01-resultados.md |             |                              | Disponible  |
| EV-004 | Despliegue v1.0.0                  | URL y prueba de humo  | https://zona-fit-evolution03.vercel.app; pruebas de humo en el Manual técnico |             | Liliana Sofía Panesso Méndez | Disponible  |

<table>
<tbody>
<tr class="odd">
<td><strong>Evidencia válida<br />
</strong>Una captura aislada no demuestra por sí sola que una función esté implementada correctamente. Debe conservar contexto, versión y relación con requisito, prueba o entrega.</td>
</tr>
</tbody>
</table>

## 9\. Documentación técnica viva en /docs

| **Carpeta / archivo** | **Contenido**                       | **Formato recomendado**                    |
| --------------------- | ----------------------------------- | ------------------------------------------ |
| /docs/adr             | Decisiones arquitectónicas          | ADR-\#\#\#-titulo.md                       |
| /docs/architecture    | Contexto, contenedores, componentes | Mermaid, PlantUML o imágenes fuente        |
| /docs/api             | Contratos y ejemplos                | OpenAPI, colecciones y Markdown            |
| /docs/data            | Modelo y diccionario                | Diagramas y tablas versionadas             |
| /docs/security        | Modelo de amenazas y controles      | Markdown                                   |
| /docs/testing         | Estrategia y ejecución              | Markdown y reportes enlazados              |
| /docs/operations      | Runbooks y procedimientos           | Markdown                                   |
| /docs/evidence        | Índice de evidencias                | Markdown, no archivos pesados innecesarios |

### 9.1 Plantilla ADR

| **Campo**     | **Contenido**                                   |
| ------------- | ----------------------------------------------- |
| Título        | ADR-\#\#\#: decisión concreta                   |
| Estado        | Propuesto / Aceptado / Reemplazado / Rechazado  |
| Contexto      | Problema y fuerzas que influyen                 |
| Opciones      | Alternativas consideradas                       |
| Decisión      | Opción seleccionada                             |
| Consecuencias | Beneficios, costos y riesgos                    |
| Trazabilidad  | Requisitos, componentes y entregas relacionadas |

## 10\. API, contratos y colecciones

| **Artefacto**         | **Contenido mínimo**                          | **Validación**                      |
| --------------------- | --------------------------------------------- | ----------------------------------- |
| OpenAPI               | Rutas, métodos, esquemas, seguridad y errores | Coincide con API desplegada         |
| Colección de pruebas  | Variables, autenticación y ejemplos           | Ejecutable sin secretos reales      |
| Ejemplos de payload   | Casos válidos e inválidos                     | No contienen datos sensibles        |
| Catálogo de errores   | Código, significado y acción                  | Consistente con implementación      |
| Versionamiento de API | Política de compatibilidad                    | Cambios incompatibles identificados |

## 11\. Configuración, secretos y archivos ignorados

### 11.1 .env.example

| **Regla**     | **Aplicación**                                                     |
| ------------- | ------------------------------------------------------------------ |
| Cobertura     | Debe declarar todas las variables necesarias                       |
| Valores       | Usar ejemplos ficticios y seguros                                  |
| Descripción   | Comentar propósito, formato y obligatoriedad                       |
| Separación    | Diferenciar desarrollo, pruebas y producción                       |
| Validación    | La aplicación debe fallar claramente si falta una variable crítica |
| Actualización | Todo cambio de configuración debe actualizar el ejemplo            |

### 11.2 Contenido que nunca debe versionarse

  - Archivos .env reales.

  - Llaves privadas, tokens y certificados secretos.

  - Copias de bases de datos con información real.

  - Credenciales incrustadas en código o documentación.

  - Logs con información personal o tokens.

  - Archivos de usuario no autorizados.

  - Backups, builds y dependencias regenerables, salvo decisión justificada.

## 12\. CI/CD y evidencias automáticas

| **Etapa**        | **Control mínimo**                   | **Evidencia**            |
| ---------------- | ------------------------------------ | ------------------------ |
| Instalación      | Dependencias desde lockfile          | Log del job              |
| Calidad estática | Lint y formato                       | Resultado del pipeline   |
| Pruebas          | Unitarias e integración              | Reporte y estado         |
| Cobertura        | Generación de reporte                | Artefacto o resumen      |
| Build            | Compilación o empaquetado            | Artefacto versionado     |
| Seguridad        | Auditoría de dependencias y secretos | Resultado sin críticos   |
| Migraciones      | Validación controlada                | Log de esquema           |
| Despliegue       | Publicación autorizada               | Versión, ambiente y hora |
| Smoke test       | Verificación posterior               | Resultado y evidencia    |

### 12.1 Reglas del pipeline

  - Debe ejecutarse automáticamente en pull requests y ramas definidas.

  - Un control crítico fallido debe bloquear la integración.

  - No debe imprimir secretos en logs.

  - Los artefactos deben asociarse al commit o etiqueta.

  - Los jobs deben ser reproducibles y evitar pasos manuales ocultos.

## 13\. Licencias, autoría y uso de IA

### 13.1 Dependencias y terceros

| **Elemento** | **Fuente** | **Licencia** | **Compatibilidad revisada** | **Atribución requerida** |
| ------------ | ---------- | ------------ | --------------------------- | ------------------------ |
|              |            |              |                             |                          |
|              |            |              |                             |                          |
|              |            |              |                             |                          |

### 13.2 Declaración de uso de IA

| **Campo**         | **Contenido**                                      |
| ----------------- | -------------------------------------------------- |
| Herramienta       | Claude y Claude Code (Anthropic), en chat y en el editor; Gemini (Google), en chat                                 |
| Uso realizado     | Claude: código, pruebas, depuración, despliegue, documentación y diagramas. Gemini: propuestas de diseño UX/UI y redacción de textos        |
| Partes afectadas  | BackendZonafitevolution, FrontendZonafitevolution, AgenteLector, .github/workflows, docs/ (Markdown, entregables y diagramas)                             |
| Validación humana | Revisión del código antes de aceptarlo; 95 pruebas unitarias, ciclos CIC-01 y CIC-02 y pruebas manuales; revisión de los documentos contra el sistema real                     |
| Limitaciones      | Respuestas con errores o que no coincidían con el sistema real, corregidas al revisarlas; coautoría automática de Claude en commits y descripciones de PR, retirada                  |
| Responsabilidad   | Juan Diego Mejía Llano, Liliana Sofía Panesso Méndez y Maileth Begambre Movilla (cada uno en su parte) |

<table>
<tbody>
<tr class="odd">
<td><strong>Principio de autoría<br />
</strong>Declarar IA no invalida el trabajo. Lo invalida entregar contenido que el equipo no comprende, no verificó o no puede sustentar.</td>
</tr>
</tbody>
</table>

## 14\. Paquete final de entrega

| **Elemento**                 | **Formato / ubicación**                                                                | **Obligatorio** | **Verificación**           |
| ---------------------------- | -------------------------------------------------------------------------------------- | --------------- | -------------------------- |
| Repositorio y etiqueta final | https://github.com/zonafitevolutionSENA/ZonaFitEvolution03 (etiqueta v1.1.0; v1.0.0 conserva la entrega del 23/11/2026) | Sí              | Clonable y accesible       |
| Código fuente                | BackendZonafitevolution, FrontendZonafitevolution                                      | Sí              | Sin secretos ni temporales |
| README y CHANGELOG           | README.md y CHANGELOG.md | Sí              | Actualizados               |
| Migraciones y semillas       | database/init.sql, scripts/crear-admin.js                                              | Sí              | Reconstruyen datos         |
| Pruebas y reportes           | BackendZonafitevolution/test, docs/pruebas y GitHub Actions | Sí              | Ejecutables                |
| Documentación API            | BackendZonafitevolution/openapi.yaml, Swagger UI en /api/docs y docs/api/README.md                                                       | Según proyecto  | Actualizada                |
| Documentación del proyecto   | docs/entregables (PDF y Excel) y Documentos\_Proyecto (Word) | Sí              | Versiones finales          |
| Manual técnico               | MAN-01                                                                                 | Sí              | Procedimientos verificados |
| Manual de usuario            | MAN-02                                                                                 | Sí              | Interfaz final             |
| Artefactos de despliegue     | Vercel y Railway desde main; AgenteLector/recepcion | Según proyecto  | Versionados                |
| Licencia y atribuciones      | LICENSE (ISC) | Sí              | Completas                  |
| Declaración de IA            | Sección 13.2 e Informe de cierre 17.2 | Sí              | Firmada o aprobada         |

### 14.1 Estructura sugerida del paquete

|                                                                                                                   |
| ----------------------------------------------------------------------------------------------------------------- |
| *\[Defina la estructura del ZIP o carpeta final sin duplicar innecesariamente lo que ya está en el repositorio\]* |

## 15\. Lista de verificación final del repositorio

| **N.°** | **Verificación**                                     | **Cumple**     | **Evidencia** | **Observaciones** |
| ------- | ---------------------------------------------------- | -------------- | ------------- | ----------------- |
| 1       | Existe una etiqueta final identificable.             | Sí | v1.1.0 (y v1.0.0 de la entrega) |  |
| 2       | README permite instalar y ejecutar el sistema.       | Sí | README: puesta en marcha y despliegue |  |
| 3       | CHANGELOG refleja la versión entregada.              | Sí | CHANGELOG [1.0.0] |  |
| 4       | La licencia y atribuciones están presentes.          | Sí | LICENSE (ISC) |  |
| 5       | No existen secretos ni datos personales.             | Sí | .env fuera de Git; capturas con datos difuminados |  |
| 6       | El lockfile está versionado.                         | Sí | package-lock.json del backend, frontend y agente |  |
| 7       | Las variables están documentadas en .env.example.    | Sí | .env.example |  |
| 8       | Las migraciones reconstruyen el esquema.             | Sí | init.sql en cada PR |  |
| 9       | Las semillas son seguras y reproducibles.            | Sí | Planes iniciales y crear-admin |  |
| 10      | Las pruebas se ejecutan con comandos documentados.   | Sí | npm test y npm run pruebas-cp |  |
| 11      | El pipeline aprueba lint, pruebas y build.           | Sí | GitHub Actions en verde |  |
| 12      | La documentación API coincide con la implementación. | Sí | Contrato OpenAPI validado por test/openapi.test.js en cada PR |  |
| 13      | Los diagramas fuente están disponibles.              | Sí | docs/diagramas (.mmd y .png) |  |
| 14      | Las decisiones técnicas relevantes tienen ADR.       | Sí | ADR en la Arquitectura |  |
| 15      | Las evidencias están trazadas y versionadas.         | Sí | docs/pruebas y docs/evidencias |  |
| 16      | Los pull requests y commits demuestran el proceso.   | Sí | PR #6 a #85 |  |
| 17      | La contribución individual es verificable.           | Sí | docs/evidencias/contribuciones.md |  |
| 18      | El despliegue identifica versión y ambiente.         | Sí | /api/salud y despliegue desde main |  |
| 19      | El paquete final está completo.                      | Sí | Sección 14 |  |
| 20      | Otra persona pudo reproducir la entrega.             | Parcial | GitHub Actions instala y prueba desde cero | Falta una persona externa |

## 16\. Cierre de la arquitectura documental

Con esta guía se completa la arquitectura documental del proyecto. Los documentos formales describen decisiones, compromisos, aceptación y cierre; el repositorio conserva el producto vivo, la automatización, la trazabilidad y la evidencia reproducible.

| **Nivel**               | **Contenido final**                                         | **Fuente principal**            |
| ----------------------- | ----------------------------------------------------------- | ------------------------------- |
| Gobierno institucional  | Estándares, estructura y criterios de evaluación            | Arquitectura documental y guías |
| Documentos del proyecto | Formulación, requisitos, diseño, calidad, manuales y cierre | Plantillas diligenciadas        |
| Artefactos vivos        | Código, pruebas, migraciones, CI/CD, ADR, API y evidencias  | Repositorio                     |
| Evaluación              | Rúbrica, lista de chequeo y sustentación                    | Instrumentos de evaluación      |

### 16.1 Acta de conformidad del repositorio

| **Nombre**             | **Rol**                  | **Concepto** | **Firma / aceptación** | **Fecha** |
| ---------------------- | ------------------------ | ------------ | ---------------------- | --------- |
|                        | Líder técnico            |              |                        |           |
|                        | Instructor               |              |                        |           |
| Juan Diego Mejía Llano | Representante del equipo |              |                        |           |

## Anexo A. Índice maestro de la suite documental

| **N.°** | **Documento / instrumento**                     | **Formato sugerido** | **Estado** |
| ------- | ----------------------------------------------- | -------------------- | ---------- |
| 1       | Arquitectura Documental de Proyectos Software   | Word                 |            |
| 2       | Formulación y Constitución del Proyecto         | Word                 |            |
| 3       | Gestión de Interesados y del Proyecto           | Word                 |            |
| 4       | Alcance y Especificación de Requisitos          | Word                 |            |
| 5       | Backlog, Historias de Usuario y Casos de Uso    | Word                 |            |
| 6       | Matriz Maestra de Trazabilidad                  | Excel                |            |
| 7       | Diseño UX/UI y Sistema de Diseño                | Word                 |            |
| 8       | Arquitectura, Datos y Diseño Técnico            | Word                 |            |
| 9       | Plan de Calidad, Pruebas y Aceptación           | Word                 |            |
| 10      | Manual Técnico y de Operación                   | Word                 |            |
| 11      | Manual de Usuario                               | Word                 |            |
| 12      | Informe de Cierre y Entrega                     | Word                 |            |
| 13      | Rúbrica Integral de Evaluación                  | Excel                |            |
| 14      | Lista de Chequeo Final                          | Excel                |            |
| 15      | Guía de Sustentación Técnica y Demostración     | Word                 |            |
| 16      | Guía de Estructura y Evidencias del Repositorio | Word                 |            |

## Anexo B. Errores frecuentes

| **Error**                          | **Consecuencia**               | **Corrección**                                |
| ---------------------------------- | ------------------------------ | --------------------------------------------- |
| Subir .env                         | Exposición de secretos         | Revocar, eliminar del historial y usar gestor |
| Repositorio creado al final        | No demuestra proceso           | Versionar desde el inicio                     |
| README genérico                    | Instalación no reproducible    | Probarlo en ambiente limpio                   |
| Commits masivos                    | Pierde trazabilidad            | Hacer cambios pequeños y coherentes           |
| Diagramas sin fuente               | No pueden mantenerse           | Versionar Mermaid, PlantUML o equivalente     |
| Capturas como única evidencia      | No prueban lógica ni calidad   | Enlazar pruebas, código y versión             |
| Documentación duplicada            | Aparecen contradicciones       | Definir una fuente principal                  |
| Dependencias sin licencia revisada | Riesgo legal                   | Registrar licencias y atribuciones            |
| IA no declarada                    | Dudas de autoría y comprensión | Declarar uso y validación humana              |
