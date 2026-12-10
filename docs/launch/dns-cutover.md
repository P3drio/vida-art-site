# Cambio de DNS: vidaartacademy.com de GoDaddy a Vercel (BORRADOR)

Para Pedro. Lo haces tú, desde el teléfono o la computadora. Tiempo: unos 20 minutos más la espera de propagación.

**Regla de oro:** solo cambias **dos registros** (el `A` de `@` y el `CNAME` de `www`). No toques los nameservers, ni los `MX`, ni ningún `TXT` (SPF, DKIM, DMARC), ni `autodiscover`. Así el correo de VIDA sigue funcionando igual.

## Antes (2 días antes del cambio)

1. **Vercel Pro.** El plan Hobby no permite uso comercial. Pasa el proyecto `vida-art-site` a un equipo Pro ($20/mes) a nombre de VIDA, con la tarjeta de VIDA.
2. **Redirecciones listas.** Confirma que `main` ya tiene las redirecciones de este PR (`node scripts/check-redirects.js` dice "passed").
3. **Respaldo de la zona.** GoDaddy → *My Products* → `vidaartacademy.com` → *DNS* → *Export Zone File*. Guarda el archivo fuera de git (en el drive de VIDA). Toma también una captura de pantalla de todos los registros.
4. **Baja el TTL.** En GoDaddy, edita el `A` de `@` y el `CNAME` de `www` y pon TTL = 600 segundos (o el mínimo que permita). Espera 48 horas antes del cambio.

## Día del cambio

5. **Agrega el dominio en Vercel.** Proyecto → *Settings* → *Domains* → *Add Existing* → `vidaartacademy.com`. Acepta que agregue también `www.vidaartacademy.com`. Elige cuál es el principal (recomendado: `vidaartacademy.com`, y `www` redirige a él).
6. **Copia los valores que te da Vercel.** Vercel muestra un valor `A` para `@` y un valor `CNAME` para `www`. El CNAME es único de cada proyecto, así que usa exactamente lo que aparece en tu pantalla, no lo copies de otro sitio.
7. **Cambia solo esos dos registros en GoDaddy** (*DNS* → *Manage*):
   - `A` · nombre `@` → el valor `A` de Vercel. Si hay más de un `A` en `@`, o un `AAAA` en `@`, bórralos (son del sitio viejo).
   - `CNAME` · nombre `www` → el valor `CNAME` de Vercel.
   - Si GoDaddy tiene activado *Forwarding* del dominio, desactívalo.
8. **Espera** a que Vercel marque los dos dominios como *Valid Configuration* y emita el certificado SSL (minutos, a veces unas horas).

## Comprobar

9. Abre en el teléfono, con datos móviles (no wifi):
   - `https://vidaartacademy.com` → sitio nuevo con candado.
   - `https://www.vidaartacademy.com` → redirige al principal.
   - `https://vidaartacademy.com/about-us` → llega a `/about/`.
   - `https://vidaartacademy.com/registration` → llega a `/enrollment/`.
10. **Correo:** envía un email a la cuenta de VIDA desde Gmail y responde desde ella. Si llega y sale, el correo está intacto.
11. Dile a Jarvis que ya está para que corra el chequeo de enlaces de Studio Pro.

## Si algo sale mal (rollback)

- En GoDaddy, vuelve a poner el `A` de `@` y el `CNAME` de `www` con los valores de tu captura o del archivo exportado. Con TTL bajo, vuelve en ~10 minutos.
- No canceles GoDaddy Website Builder hasta 30 días después del cambio.
- Si el correo falla: compara los `MX` y `TXT` con el archivo exportado. Este cambio no los toca, así que deberían seguir iguales.

## Redirecciones del sitio viejo (301)

| URL vieja (GoDaddy) | Página nueva |
|---|---|
| `/home-1` | `/` |
| `/about-us` | `/about/` |
| `/classes-%2Fprograms` (y variantes) | `/academy/programs/` |
| `/registration` | `/enrollment/` |
| `/support` | `/contact/` |
| `/events` | `/academy/events/` |
| `/store` | `/store/` (misma ruta) |
| `/m/*` (cuentas de la tienda) | `/enrollment/` |

Lista leída del menú del sitio viejo el 2026-12-07 (`docs/launch/old-urls.txt`). Si GoDaddy tiene páginas que no salen en el menú, agrégalas a esa lista y el chequeo dirá si falta una redirección.

Fuente de los pasos de Vercel: https://vercel.com/docs/domains/working-with-domains/add-a-domain
