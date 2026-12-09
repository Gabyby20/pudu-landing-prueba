# Runbook de despliegue

Guía rápida para operar la landing en producción: https://pudu-landing.onrender.com

## Cómo se despliega
Cada merge a `main` ejecuta `.github/workflows/cd.yml`: construye la imagen, la publica en GHCR como `ghcr.io/im-fran/pudu-landing:<sha corto>`, llama al Deploy Hook de Render y espera hasta que producción muestre la versión nueva. Si todo sale bien, crea el tag `v1.0.<n° de ejecución>`.

## Dónde están los secretos
GitHub → Settings → Secrets and variables → Actions:

| Nombre | Tipo | Para qué |
|---|---|---|
| `RENDER_DEPLOY_HOOK_URL` | Secret | URL que dispara el deploy (se copia de Render → Settings → Deploy Hook) |
| `PRODUCTION_URL` | Variable | URL pública, se usa para verificar y para el keep-warm |
| `GITHUB_TOKEN` | Automático | Publicar la imagen y crear el tag |

Nunca se guardan en el repo. Si el Deploy Hook se filtra, se regenera en Render y se actualiza el secret.

## Ver qué pasó
- **GitHub:** Actions → CD → la ejecución → *Summary*. Muestra la URL, la versión, la imagen y el tag.
- **Render:** servicio `pudu-landing` → *Logs* (salida del contenedor) y *Events* (historial de deploys).

## Volver a desplegar
Actions → CD → **Run workflow** (solo funciona sobre `main`). También sirve *Re-run jobs* en una ejecución fallida.

## Volver a una versión anterior
1. **Recomendado:** hacer `git revert` del commit con problemas en una rama `feature/*`, abrir PR y hacer merge. El CD despliega la versión corregida y `main` queda igual que producción.
2. **Urgente:** en Render → *Events*, usar **Rollback** en un deploy anterior, o en *Settings* cambiar la imagen a `ghcr.io/im-fran/pudu-landing:<sha corto anterior>`. El SHA de cada versión está en *Tags* o en el Summary del CD. Ojo: el siguiente merge vuelve a desplegar lo que esté en `main`.

## Keep-warm
El plan gratis de Render duerme el servicio tras 15 min sin tráfico. `keep-warm.yml` hace un ping a `/healthz` cada 10 min. GitHub puede atrasar estos cron unos minutos y los desactiva si el repo pasa 60 días sin actividad.
**Después de la demo:** Actions → Keep warm → "..." → *Disable workflow*.

## Costo
**$0.** GitHub Actions y GHCR son gratis para repos y paquetes públicos, y Render Free incluye 750 horas al mes (un servicio encendido todo el mes usa ~744).
