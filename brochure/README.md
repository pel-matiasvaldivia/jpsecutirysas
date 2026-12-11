# Brochure institucional

`brochure.html` es la fuente; el PDF se genera desde ahí, así no hay dos
versiones del contenido conviviendo.

```bash
npm install playwright          # solo la primera vez
node brochure/generar.mjs       # genera JP-Security-SAS-Brochure.pdf
```

Cuatro hojas A4, con la misma identidad que la landing:

1. **Hojas 1 y 2 — brochure institucional.** Servicios, diferenciales,
   objetivos en actividad, equipo, proceso de trabajo y datos de contacto.
2. **Hojas 3 y 4 — propuesta: Protocolo de Seguridad, Barrio Los Cerezos.**
   Control de accesos, control de salida y documentación de obreros, con las
   mejoras que propone JP Security destacadas en cada punto.

Las dos partes viven en el mismo archivo y salen en el mismo PDF. Si hiciera
falta mandar solo el institucional, se borran las dos últimas `<section
class="hoja">` y se regenera.

Los datos de contacto salen del entorno, igual que en el sitio:

| Variable | Default |
|---|---|
| `CONTACT_PHONE_DISPLAY` | `261 696 2342` |
| `CONTACT_EMAIL` | `Jpseguridadsas@gmail.com` |
| `CONTACT_WEB` | `jpsecuritysas.com.ar` |

```bash
CONTACT_PHONE_DISPLAY="261 570 8516" node brochure/generar.mjs
```

Para editarlo, abrí `brochure.html` en el navegador: se ve igual que el PDF.
Si agregás contenido, revisá que cada hoja siga entrando en su página — el
generador no lo recorta, simplemente saldría una página de más.
