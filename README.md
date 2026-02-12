# MangoMusic

Proyecto base para **MangoMusic**: app que convierte melodías silbadas/cantadas o tocadas en un instrumento a partitura reproducible, con seguimiento visual en tiempo real.

## Estado actual
- ✅ Repositorio inicializado.
- ✅ Definición de alcance y plan por fases.
- ✅ Paso 1 completado: frontend base React + Tailwind con diseño responsive premium.

## Alcance funcional (MVP + Pro)

### MVP (Free)
- Grabación de audio por micrófono (Web Audio API).
- Visualización de forma de onda en grabación/reproducción.
- Transcripción básica audio → notas (pitch detection + mapeo MIDI).
- Renderizado de partitura con VexFlow.
- Reproducción sincronizada con resaltado del avance en partitura.
- Página de términos y condiciones con límites de uso:
  - Menor ruido posible.
  - Un solo instrumento/voz a la vez.
  - Melodía cantada o silbada clara para mejor resultado.

### Pro
- Edición avanzada de partitura.
- Transposición automática.
- Exportación PDF/MIDI.
- Sugerencia de acordes más completa.
- Guardado en la nube y cuentas avanzadas.

## Plan por fases (paso a paso)
1. **Base del proyecto**: React + Tailwind + estructura UI moderna responsive.
2. **Módulo de grabación**: captura de audio + forma de onda en tiempo real.
3. **Transcripción inicial**: detección de pitch y conversión a notas MIDI.
4. **Partitura y reproducción**: VexFlow + seguimiento visual sincronizado.
5. **Editor y utilidades**: edición básica + transposición.
6. **Exportación y cuentas**: MIDI/PDF + autenticación/almacenamiento.
7. **Planes Free vs Pro** + pulido final.
8. **Deploy en Vercel**.

## Criterios de calidad
- Diseño visual premium, responsive y accesible.
- Validación continua en navegador local por cada fase.
- Pruebas técnicas por módulo para minimizar regresiones.

## Stack objetivo
- Frontend: React + Tailwind CSS.
- Audio: Web Audio API.
- Notación: VexFlow.
- Exportación: utilidades MIDI/PDF.
- Backend (fases posteriores): autenticación + almacenamiento persistente.

---
**Siguiente paso propuesto:** implementar módulo de grabación (Web Audio API) + forma de onda en tiempo real.
