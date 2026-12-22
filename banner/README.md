# Banner de fiestas

Saludo de fin de año para mandar por WhatsApp. `banner.html` es la fuente;
los PNG se generan desde ahí.

```bash
npm install playwright      # solo la primera vez
node banner/generar.mjs
```

Salen dos versiones de 1080 × 1350 px (vertical 4:5, el formato que mejor
entra en un chat de WhatsApp):

| Archivo | Marca |
|---|---|
| `JP-Security-SAS-Felices-Fiestas.png` | Solo JP Security S.A.S. |
| `JP-Security-SAS-Argen-Security-Felices-Fiestas.png` | JP Security S.A.S. & Argen Security |

Los datos salen del entorno:

| Variable | Default |
|---|---|
| `CONTACT_PHONE_DISPLAY` | `261 575 3964` |
| `CONTACT_WEB` | `jpsecuritysas.com.ar` |
| `ANIO` | el año que viene |

```bash
ANIO=2028 node banner/generar.mjs
```

El año siguiente alcanza con volver a generarlo: el texto del saludo y el año
se actualizan solos.
