# Registros DNS de alexandranutri.com

Copia de seguridad tomada el **2 de diciembre de 2026**, antes de pasar el dominio de la cuenta de Porkbun de Álvaro a la de Alexandra. Se ha consultado directamente a los servidores de Porkbun.

**Para qué sirve:** cuando el dominio llegue a tu cuenta, entra en Porkbun → *Domain Management* → `alexandranutri.com` → **DNS** y comprueba que están todos estos registros, con los mismos valores. Si falta alguno, créalo copiando los datos de aquí.

> En Porkbun, el **host vacío** significa el dominio principal (`alexandranutri.com`). Un host como `www` significa `www.alexandranutri.com`.

## Web (Vercel)

| Tipo | Host | Valor |
| --- | --- | --- |
| A | *(vacío)* | `216.198.79.1` |
| CNAME | `www` | `478c37d9a2059b2e.vercel-dns-017.com` |

Estos dos son los únicos que pueden cambiar, y solo si Vercel lo pide al añadir el dominio a tu proyecto (paso 5 de `GUIA_ALEXANDRA.md`).

## Correo (Google Workspace): no tocar nunca

| Tipo | Host | Prioridad | Valor |
| --- | --- | --- | --- |
| MX | *(vacío)* | 1 | `smtp.google.com` |
| TXT | *(vacío)* | | `v=spf1 include:_spf.google.com include:_spf.porkbun.com ~all` |
| TXT | `google._domainkey` | | Ver el valor completo abajo |

Valor completo del registro `google._domainkey`, que va **todo seguido, en una sola línea**:

```
v=DKIM1;k=rsa;p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA1aKf80qefW0RTm2Bj53dMsRR9pIEy5YckQeb5xwnlFtuh+Cy0+tiB+83F3DoNWhmtrlbEH1baINdL+fTRxZn4cOlgyIQ9P2m7gJqsNcvqNhXM9481cdiF9oWsre2u/rahpBFJ+XTtqrEJ1yNL6KviOHtXZHDX6csd6gRVAOYNN3JvVdOlNeob5vuyR8Ulxp9pt0e499JhCBJN0UMlOFMLYODOfW6L9cF0v7lA4SjEBUMj44MH016UILk2TYI+cRfh1dM5QrX/3vLOTtCG1sMoLzd9RyzeDGF4ngBGvOPecadzdxx/ZXFyIoSg3C8BF9Q95EMrCfBCDJw40gVo8ty6wIDAQAB
```

## Verificación de Google: no tocar nunca

| Tipo | Host | Valor |
| --- | --- | --- |
| TXT | *(vacío)* | `google-site-verification=MHDfOe77XsVqHYZA3nt1guU_8yvhW1mBApOlcPuCQ6g` |
| TXT | *(vacío)* | `google-site-verification=WHvs-iuriZ6H87rnV_FD_5fa1a9oSQ_NHr-nTEw5YJI` |

## Servidores de nombres (nameservers)

Están en la ficha del dominio, no en la pestaña de DNS. Deben ser los de Porkbun:

- `curitiba.ns.porkbun.com`
- `fortaleza.ns.porkbun.com`
- `maceio.ns.porkbun.com`
- `salvador.ns.porkbun.com`

## Límites de esta copia

No es posible pedirle a Porkbun la lista completa de registros desde fuera, así que esta copia se ha hecho consultando el dominio principal y los subdominios más habituales (www, mail, los de correo de Google, etc.). Si existiera algún registro poco habitual en otro subdominio, no aparecería aquí. Por eso es buena idea que Álvaro haga además una **captura del panel DNS de Porkbun** antes del traspaso.
