# Ingiz API (backend)

NestJS backend for Ingiz.

## TLS (`api.ingiz.io/`)

That directory is **gitignored**. On your machine, create **`api.ingiz.io/`** next to `package.json` and add the real files (e.g. **`private.key`**, **`certificate.crt`**, **`ca_bundle.crt`**) from your certificate provider. They are used for optional HTTPS / production packaging (`package.json` `postbuild:*` scripts copy this folder into `dist`). Do not commit secrets.

## Mobile app screenshots

Place `ingiz_mobile_app_1.jpg` … `ingiz_mobile_app_12.jpg` in [`assets/`](./assets/).

| | |
|:--|:--|
| ![Mobile app 1](./assets/ingiz_mobile_app_1.jpg) | ![Mobile app 2](./assets/ingiz_mobile_app_2.jpg) |
| ![Mobile app 3](./assets/ingiz_mobile_app_3.jpg) | ![Mobile app 4](./assets/ingiz_mobile_app_4.jpg) |
| ![Mobile app 5](./assets/ingiz_mobile_app_5.jpg) | ![Mobile app 6](./assets/ingiz_mobile_app_6.jpg) |
| ![Mobile app 7](./assets/ingiz_mobile_app_7.jpg) | ![Mobile app 8](./assets/ingiz_mobile_app_8.jpg) |
| ![Mobile app 9](./assets/ingiz_mobile_app_9.jpg) | ![Mobile app 10](./assets/ingiz_mobile_app_10.jpg) |
| ![Mobile app 11](./assets/ingiz_mobile_app_11.jpg) | ![Mobile app 12](./assets/ingiz_mobile_app_12.jpg) |
