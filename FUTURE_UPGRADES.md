# Registro de Mejoras Futuras para Recuperación (Future Upgrades)

Este documento contiene la arquitectura, especificaciones técnicas y detalles de implementación de las funcionalidades avanzadas para ser reincorporadas en versiones posteriores.

> **Nota:** Este documento excluye deliberadamente cualquier lógica relacionada con el botón físico "Atrás" de Android o el cartel modal de salida, preservando la navegación estable base.

---

## 1. Gestión de Múltiples Catálogos
Permite al administrador gestionar varios proyectos de catálogos independientes dentro de la misma aplicación, persistidos en el almacenamiento local (`localStorage` / IndexedDB).

### Especificaciones:
- **Selector de catálogos (`AdminCatalogSelector.tsx`)**: Barra horizontal desplegable con pestañas de catálogos activos.
- **Creación de nuevos catálogos**:
  - Botón "+" con modal para ingresar nombre personalizado o asignar nombre incremental por defecto (`Catálogo N`).
  - Inicialización con estructura limpia (`normalizeProjectData`) conservando los defaults de categorías y configuración.
- **Renombrado y edición rápida**: Edición inline del nombre de cada catálogo desde el selector.
- **Eliminación segura**: Confirmación modal antes de borrar; protección para no eliminar el último catálogo restante.
- **Reordenamiento**: Botones de desplazamiento o drag & drop para ordenar los catálogos disponibles.
- **Persistencia e importación**:
  - Clave de almacenamiento `catalogs_projects_list` y `catalog_active_project_id`.
  - Capacidad de exportar/importar respaldos JSON individuales o globales.

---

## 2. Ajustes Avanzados del Banner de Cabecera
Permite un control visual detallado de la imagen del banner tanto en la vista previa como en el HTML exportado.

### Especificaciones:
- **Ajuste de Posición Vertical (`bannerPositionY`)**:
  - Control deslizante (slider) de 0% (arriba) a 100% (abajo) con valor por defecto de 50% (centrado).
  - Aplicación en CSS: `object-position: 50% ${bannerPositionY}%; transform-origin: 50% ${bannerPositionY}%;`.
- **Control de Zoom (`bannerZoom`)**:
  - Selector de porcentaje de ampliación (100% normal, 125%, 150%) o slider de 100% a 200%.
  - Aplicación en CSS: `transform: scale(${bannerZoom / 100});`.
- **Escala Adaptativa con y sin Logo**:
  - **Con Logo**: El banner se presenta con desenfoque estético suave (`blur-sm brightness-70 scale-105`), padding moderado (`py-5 sm:py-7`) y superposición translúcida (`bg-black/35 backdrop-blur-[2px]`).
  - **Sin Logo**: El banner adquiere mayor altura y protagonismo (`min-h-[160px] sm:min-h-[210px] md:min-h-[250px] py-10 sm:py-14 md:py-16`), con gradiente direccional según `logoPosition` (izquierda, centro, derecha) y brillo natural (`brightness-95 contrast-[1.03]`).

---

## 3. Edición Completa de Servicios en el Administrador
Mejora el panel de Servicios/Promociones para permitir la edición directa de elementos existentes sin tener que recrearlos.

### Especificaciones:
- **Botón de Edición ("Editar" / ícono lápiz)** en cada tarjeta de servicio existente dentro de `AdminBlocks.tsx`.
- **Precarga de Datos en Formulario**:
  - Al hacer clic en "Editar", los campos del formulario (Título, Descripción, Distintivo/Badge, Imagen y Enlace) se precargan con los valores del bloque seleccionado.
  - El botón principal cambia a "Actualizar Servicio" y se habilita un botón "Cancelar edición".
- **Actualización in situ**: Se actualiza el bloque en la lista manteniendo su posición original y su ID único.

---

## 4. Enlaces de Afiliados por Producto con Íconos Personalizados
Optimiza la conversión permitiendo enlazar productos individuales a plataformas de comercio electrónico y afiliación (Amazon, Etsy, MercadoLibre, etc.).

### Especificaciones:
- **Carga de Ícono de Plataforma**: Soporte para subir imágenes pequeñas/logos SVG de la plataforma de afiliados.
- **Botón CTA Personalizable**: Texto de llamada a la acción ("Comprar en Amazon", "Ver en Etsy", etc.).
- **Nota de Afiliación Centrada**: Mensaje legal claro y discreto ("Como afiliado, obtenemos ingresos por las compras adscritas") integrado armoniosamente en el modal de detalle del producto.

---

## 5. Denominación "Servicios" en Tarjetas y Modales
Adaptación terminológica para negocios basados en servicios (grabado láser, artesanías personalizadas, talleres).

### Especificaciones:
- En lugar de la palabra genérica "Promociones" o "Ofertas", las tarjetas y modales muestran "Servicios" o "Servicio Especializado".
- Insignias y etiquetas adaptadas para reflejar procesos de personalización, cotizaciones por volumen y tiempos de entrega.

---

## 6. Meta Etiqueta de Verificación FlexOffers
Integración de la etiqueta de validación para redes de afiliados y monetización internacional.

### Especificaciones:
- Inclusión en la etiqueta `<head>` tanto en la aplicación interactiva (`index.html`) como en la función exportadora autónoma (`src/exporter.ts`):
  ```html
  <meta name="fo-verify" content="060f6dbb-db15-4fa8-b2a0-4ffeb6a9a7b5" />
  ```

---

## 7. SKU Oculto en la Ficha del Cliente pero Visible en Administración
Mantiene el orden logístico interno sin sobrecargar visualmente al cliente final.

### Especificaciones:
- **Vista de Administración (`AdminProducts.tsx`)**: Campo de SKU visible y editable para control de inventario y referencias internas.
- **Vista del Cliente (`CatalogPreview.tsx` y `exporter.ts`)**: El código SKU no se muestra en la descripción pública del producto, permitiendo una ficha limpia y centrada en la fotografía, medidas, materiales y precio.
