# chinnam.online

Source for my personal site, [chinnam.online](https://chinnam.online): who I am, the companies I've worked with, and the projects I build.

![Next.js](https://img.shields.io/badge/Next.js-15-000000)
![React](https://img.shields.io/badge/React-19-61DAFB)
![Firebase Hosting](https://img.shields.io/badge/hosting-Firebase-FFCA28)

## Stack

- **Next.js 15** (App Router) with **React 19**
- **Sass** modules per component
- **Firebase Hosting** with the web-frameworks backend (`us-east1`)

## Structure

```text
src/
  app/            layout, page, global styles, site constants
  components/
    navbar/
    landing-section/
    brands-section/   companies I've worked with
    project-section/  featured open-source projects
  assets/         SVG logos, icons, project images
```

## Run locally

```sh
npm install
npm run dev        # http://localhost:3000
```

## Deploy

```sh
npm run build
firebase deploy --only hosting
```
