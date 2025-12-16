# API Node Pets Firebase 🐶🐱

API sencilla en **Node.js + Express** para cargar y consultar mascotas en **Firebase Firestore**. Este proyecto se usa como backend para pruebas y demos (por ejemplo, frontend de adopción de mascotas).

---

## 🚀 Requisitos previos

Antes de iniciar, asegúrate de tener instalado:

* **Node.js** >= 18
* **npm** (incluido con Node)
* Una cuenta de **Firebase**
* Un proyecto creado en **Firebase Console**
* **Git**

---

## 📥 Clonar el repositorio

```bash
git clone https://github.com/flavio-web/api-node-pets-firebase.git
cd api-node-pets-firebase
```

---

## 📦 Instalación de dependencias

Inicializa e instala las dependencias necesarias:

```bash
npm install
```

Si el `package.json` no existe, créalo primero:

```bash
npm init -y
```

Y luego instala los paquetes requeridos:

```bash
npm install express firebase-admin
```

Para desarrollo (opcional):

```bash
npm install --save-dev nodemon
```

---

## 🔐 Configuración de Firebase

1. Ve a **Firebase Console**
2. Ingresa a tu proyecto
3. Ve a **Configuración del proyecto → Cuentas de servicio**
4. Genera una nueva **clave privada**
5. Descarga el archivo JSON

Renombra el archivo como:

```text
petsadopt-admin-key.json
```

Colócalo en la raíz del proyecto.

⚠️ **IMPORTANTE**: este archivo **NO debe subirse a GitHub**.
Agrega al `.gitignore`:

```gitignore
petsadopt-admin-key.json
node_modules/
.env
```

---

## ▶️ Ejecutar el proyecto

Para iniciar el servidor:

```bash
node index.js
```

O con **nodemon**:

```bash
npx nodemon index.js
```

El servidor se levantará en:

```text
http://localhost:3000
```

---

## 📡 Endpoints disponibles

### Obtener todas las mascotas

```http
GET /api/pets
```

Respuesta:

```json
[
    {
        "name": "Max",
        "photoUrl": "https://firebasestorage.googleapis.com/v0/b/petsadopt-df5a8.firebasestorage.app/o/pet-9.jpg?alt=media&token=46eec70f-f702-478c-9730-3a56180771b0",
        "breed": "Beagle",
        "breedSize": "Mediana",
        "description": "Max es un Beagle tricolor de tres años con una nariz que no falla. Fue rescatado de una casa donde no recibía el ejercicio necesario. Es extremadamente sociable, ama a los niños y es un excelente compañero para correr o hacer senderismo. Aunque es juguetón, necesita un patio seguro, ya que su instinto rastreador puede llevarlo a seguir un aroma por kilómetros. Es ideal para familias activas que entiendan la necesidad de estimulación mental que requiere su raza. Max ya sabe sentarse y dar la pata, y está listo para aprender más trucos con la ayuda de treats y cariño.",
        "sexo": "Macho",
        "weight": 13.5,
        "age": 3,
        "type": "perro",
        "temperament": "Activo",
        "vaccinated": true,
        "neutered": true,
        "hasChip": true,
        "hasPlate": true,
        "dewormed": true,
        "hasDisability": false,
    }
]
```

---

### Cargar mascotas en Firestore

```http
GET /api/reload-pets
```

⚠️ Este endpoint **vuelve a insertar todas las mascotas**, por lo que:

* Puede generar **duplicados** si se ejecuta varias veces
* Se recomienda usarlo solo para **carga inicial o pruebas**

Respuesta:

```json
{
  "message": "Mascotas cargadas correctamente"
}
```

---

## 🧠 Nota sobre duplicados

Actualmente, cada mascota se guarda con un **ID automático** generado por Firestore.

Si deseas evitar duplicados, puedes:

* Usar un ID personalizado (por ejemplo `name + type`)
* Validar existencia antes de insertar

---

## 🛠 Tecnologías usadas

* Node.js
* Express
* Firebase Admin SDK
* Firestore

---

## ✍️ Autor

**Flavio Román**
Ingeniero en Informática y Multimedia
Canal YouTube: *Flavio Roman Dev*

---

## 📄 Licencia

Este proyecto es de uso educativo y demostrativo.
