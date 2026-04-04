# G-Sid Auto Check Website

Sitio web oficial de **G-Sid Auto Check**, empresa de inspección precompra de vehículos usados en Entre Ríos (San Benito, Paraná, Oro Verde, Colonia Avellaneda).

## 🚀 Tecnologías

- [Next.js](https://nextjs.org/) (App Router)
- [React](https://reactjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/icons/) para íconografía.

## 🛠 Instalación y Desarrollo Local

1. Asegúrate de tener Node.js instalado.
2. Clona el repositorio e instala las dependencias:

```bash
npm install
```

3. Inicia el ambiente de desarrollo:

```bash
npm run dev
```

El proyecto estará disponible en `http://localhost:3000`.

## ⚙️ Configuración (Importante antes de Desplegar)

Antes de hacer el deploy a producción, asegúrate de reemplazar los siguientes marcadores en el archivo `src/app/page.tsx`:
- `YOUR_WHATSAPP_URL`: Por el enlace de API de WhatsApp (ej: `https://wa.me/num`).
- `YOUR_FACEBOOK_URL`: Por el enlace oficial a la fanpage en Facebook.
- `YOUR_EMAIL_HERE`: Por el correo electrónico comercial contratado en el hosting.
- `YOUR_GOOGLE_MAPS_URL`: Por la URL compartida de Google Maps del negocio.

Adicionalmente, se deben reemplazar las URLs en `src/app/sitemap.ts` y `src/app/robots.ts` en caso de que el dominio público difiera de `gsidautocheck.com`.

## 📦 Build para Producción y Deploy

Para generar la aplicación optimizada corre:

```bash
npm run build
npm run start
```

### Vercel

Este proyecto se puede desplegar directamente con [Vercel](https://vercel.com/) de manera muy sencilla subiendo el código a GitHub y vinculándolo con la cuenta de Vercel. Automáticamente soportará SSR y Optimización de Imágenes.
