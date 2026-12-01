# Aporta un loop · Contribute a loop

## Español

1. Haz un *fork* de este repositorio y crea un archivo `genero/nombre.noize` (minúsculas, números y guiones), por ejemplo `house/madrugada.noize`. Si el género no existe, crea su carpeta.
2. Las dos primeras líneas son obligatorias:
   ```
   // Nombre en español · Name in English
   // 124 bpm · autor: TuNombre · CC0 · noizelab.org
   ```
   En `autor:` pon tu nombre; si partiste de algo generado con IA, `IA + TuNombre`; si es solo de IA, `IA`.
3. Pruébalo en [NoizeLab Code](https://noizelab.org/code/): debe sonar sin errores y verse bien de niveles (que nada sature).
4. Abre un *pull request*. La prueba automática lo corre con el motor de NoizeLab; si pasa y suena bien, se agrega a la lista.

**Reglas:** bases originales por género, nada de versiones de canciones con derechos ni samples ajenos; solo los sonidos de NoizeLab; al aportar aceptas publicarlo como CC0 (dominio público).

## English

1. Fork this repository and create a file `genre/name.noize` (lowercase, numbers and hyphens), e.g. `house/madrugada.noize`. If the genre doesn't exist, create its folder.
2. The first two lines are required:
   ```
   // Nombre en español · Name in English
   // 124 bpm · autor: YourName · CC0 · noizelab.org
   ```
   In `autor:` put your name; if you started from something AI-generated, `IA + YourName`; if it's AI only, `IA`.
3. Test it in [NoizeLab Code](https://noizelab.org/code/): it must play without errors and have sensible levels (nothing clipping).
4. Open a pull request. The automatic test runs it with the NoizeLab engine; if it passes and sounds good, it's added to the list.

**Rules:** original genre bases, no covers of copyrighted songs or third-party samples; only NoizeLab sounds; by contributing you agree to publish it as CC0 (public domain).

Para revisar en local · To check locally: `npm install && npx playwright install chromium && npm test`
