# Qué mirar en una revisión

Marcar como importante lo que pueda causar alguno de estos daños:

- El checkout cobra otro importe, repite un pago o pierde un pedido.
- Una página deja de indexarse o cambia de URL, canonical, título o redirección sin que se haya pedido.
- Se afirma un precio, un plazo o una garantía que el local no ofrece.
- Una fecha de contenido cambia sin que cambie el contenido.
- El teléfono, WhatsApp, la dirección o el horario de una sucursal quedan mal.
- Un token, una clave o datos personales quedan en el repo, que es público, o en el código del navegador.

Cada hallazgo indica archivo, línea y un caso concreto que falla. Si el mismo error se repite, señalar el patrón una vez. No revisar lockfiles, archivos generados ni lo que ya comprueba `scripts/check.sh`. Hasta cinco observaciones menores.
