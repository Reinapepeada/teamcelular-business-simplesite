# teamcelular.com

Web pública y tienda de Team Celular. El catálogo y el checkout usan la API de `../../mvp-scalarbee`; un cambio de contrato se coordina con ese repo. Este repositorio es público: no escribir datos sensibles del negocio ni de clientes.

## Estado del trabajo

`../../mvp-scalarbee/docs/commerce/ESTADO_IMPLEMENTACION.md` es la fuente única de avance, autorizaciones y próximo paso de comercio. Es largo: leer «Reglas vigentes» y buscar el tema con `rg`, sin cargarlo entero. Actualizarlo al cerrar cada unidad.

## Límites

- Cobros, envíos, cambios en datos comerciales y costos nuevos requieren autorización del usuario para cada caso.
- Las pruebas usan la API ficticia de `tests/fixtures/`, nunca servicios reales.
- La fecha de una página (`modifiedTime`, `dateModified`, `lastmod` o texto visible) cambia solo cuando cambia su contenido, porque Google trata lo contrario como señal de alerta.
- Conservar ramas, worktrees y cambios ajenos: suele haber otras sesiones trabajando sobre este repo.
- Español en documentos, con prosa normal.

## Comprobaciones

- Correr una vez las pruebas de lo que cambió y, al final, `bash scripts/check.sh`. No repetir pruebas que ya pasaron ni medir rendimiento salvo pedido.
- Las pruebas de navegador se corren por archivo (`npm run test:browser -- tests/store`): la suite completa tarda unos 15 minutos y puede agotar la memoria.
- En pagos, envíos o un error difícil de reproducir, comprobar todo lo que haga falta. Para ver el cambio funcionando, seguir `.claude/skills/verify/SKILL.md`.
- Hacer lo pedido con el cambio mínimo en la causa raíz y sin dependencias nuevas. Si aparece otro trabajo que valga la pena, listarlo al final sin tocarlo.

## Entrega

`main` es producción en Vercel: trabajar en `feature/`, `fix/` o `chore/` desde `origin/main` e integrar por PR.

Antes de integrar, el último commit del PR necesita `validate` de GitHub Actions y el status `Vercel` en `success`, el preview revisado y las conversaciones resueltas. `Vercel Preview Comments` y los checks de Netlify no validan un deployment. Después del merge, comprobar el deployment de ese commit y la página o endpoint afectado. El contrato completo está en [DEPLOYMENT.md](DEPLOYMENT.md).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
