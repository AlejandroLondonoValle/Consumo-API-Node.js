# 📘 Servidor HTTP con Node.js

## 📌 Descripción

Este proyecto corresponde a la **Actividad #8 de Node.js**, donde se desarrolla un servidor HTTP utilizando módulos nativos de Node.
El servidor es capaz de:

* Leer archivos locales usando `fs`
* Consumir una API externa mediante `https`
* Manejar eventos como `data` y `end`
* Construir respuestas dinámicas antes de cerrar la conexión

El objetivo principal es reforzar conceptos de **asincronía, streams y manejo de eventos en Node.js**.

---

## 🗂 Estructura del Proyecto

```
📦 proyecto
 ┣ 📂 data
 ┃ ┗ 📄 archivo.txt
 ┣ 📂 public
 ┃ ┗ 📄 index.html
 ┣ 📄 http.js
 ┣ 📄 package.json
 ┣ 📄 package-lock.json
 ┗ 📂 node_modules
```

### 📁 `data/`

Contiene el archivo `archivo.txt` que es leído por el servidor y enviado como parte de la respuesta HTTP.

### 📁 `public/`

Contiene `index.html`, que puede ser utilizado como recurso estático o punto de prueba para el navegador.

### 📄 `http.js`

Archivo principal del servidor.
Aquí se:

* Crea el servidor con `http.createServer`
* Se maneja la ruta raíz `/`
* Se lee un archivo con `fs.readFile`
* Se consume una API externa con `https.get`
* Se construye la respuesta final antes de ejecutar `res.end()`

---

## 🚀 Cómo ejecutar el proyecto

### 1️⃣ Instalar dependencias (si aplica)

```bash
npm install
```

### 2️⃣ Ejecutar el servidor

```bash
node http.js
```

### 3️⃣ Abrir en el navegador

```
http://localhost:3000
```

---

## 🧠 Conceptos Aplicados

* ✔ Servidor HTTP con módulo nativo `http`
* ✔ Lectura de archivos con `fs`
* ✔ Consumo de APIs externas con `https`
* ✔ Manejo de eventos (`data`, `end`)
* ✔ Control del flujo asíncrono
* ✔ Construcción manual de respuestas HTTP
* ✔ Manejo de rutas básicas
* ✔ Código estructurado por procesos

---

## 🔥 Flujo del Servidor

1. El cliente realiza una petición a `/`
2. El servidor lee `archivo.txt`
3. Luego consume una API externa
4. Espera a que termine la respuesta externa
5. Construye una respuesta combinada
6. Cierra la conexión con `res.end()`

---

## 🎯 Objetivo Académico

Comprender cómo funciona internamente el ciclo de una petición HTTP en Node.js sin usar frameworks como Express, fortaleciendo la base del desarrollo backend.

---

## 🛠 Tecnologías Utilizadas

* Node.js
* Módulos nativos (`http`, `https`, `fs`)
* JavaScript

---

## 👨‍💻 Autor

**Luis Alejandro Londoño Valle**
Estudiante de Desarrollo de Software
Enfocado en Backend con Node.js y .NET


