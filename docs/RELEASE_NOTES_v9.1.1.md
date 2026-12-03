# Instagram Unfollowers PRO v9.1.1

A pending follow request is no longer marked cancelled unless Instagram confirms the relationship is gone. Profile-page ids are only used when they belong to that username.

## English

- A destroy counts only when both `following` and `outgoing_request` are false. A missing flag is unknown, not success.
- Absence from your following list can confirm an unfollow. It cannot confirm a cancel, because a pending request is never in that list.
- The cancel queue does not send a request until the relationship is known. Accepted follows are skipped, already-gone requests are archived, and an unknown relationship is left for a later retry.
- Switching Instagram accounts mid-cancel stops the queue without recording the result on the new account.
- `profilePage_` and `target_id` from a profile page are confirmed with `users/{id}/info/` before they are used. The logged-in account's own id is ignored.
- Pending exports that link to `instagram.com/_u/username` keep the real username, and the profile URL wins over a conflicting text field.
- Timing changes apply to a scan, unfollow, or cancel that is already running.

### Install

1. Download `dist.zip` below → Load unpacked in `chrome://extensions`
2. Or use the [landing page](https://edvincodes.github.io/InstagramUnfollowers/) once Pages deploys `content.js?v=9.1.1`

## Español

- Un destroy solo cuenta cuando `following` y `outgoing_request` son false. Si falta un flag, es desconocido, no un éxito.
- Que la cuenta no esté en tu lista de seguidos puede confirmar un unfollow. No puede confirmar una cancelación: una solicitud pendiente nunca está en esa lista.
- La cola no envía nada hasta conocer la relación. Si ya te aceptaron se omite, si la solicitud ya no existe se archiva, y si no se puede confirmar se deja para reintentar.
- Cambiar de cuenta de Instagram a mitad de la cancelación para la cola sin anotar el resultado en la cuenta nueva.
- `profilePage_` y `target_id` de una página de perfil se confirman con `users/{id}/info/` antes de usarse. El id de la cuenta con la que has iniciado sesión se ignora.
- Los exports pendientes con enlace `instagram.com/_u/usuario` conservan el usuario real, y la URL del perfil gana si el texto no coincide.
- Los cambios de tiempos se aplican a un escaneo, unfollow o cancelación que ya está en marcha.

### Instalar

1. Descarga `dist.zip` → Cargar descomprimida en `chrome://extensions`
2. O usa la [página oficial](https://edvincodes.github.io/InstagramUnfollowers/) cuando Pages publique `content.js?v=9.1.1`
