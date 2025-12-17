const express = require('express');
const admin = require("firebase-admin");
const serviceAccount = require("./petsadopt-admin-key.json");

const app = express();
const port = 3000;

const pets = [{
        name: "Max",
        photoUrl: "https://firebasestorage.googleapis.com/v0/b/petsadopt-df5a8.firebasestorage.app/o/pet-9.jpg?alt=media&token=46eec70f-f702-478c-9730-3a56180771b0",
        breed: "Beagle",
        breedSize: "Mediana",
        description: "Max es un Beagle tricolor de tres años con una nariz que no falla. Fue rescatado de una casa donde no recibía el ejercicio necesario. Es extremadamente sociable, ama a los niños y es un excelente compañero para correr o hacer senderismo. Aunque es juguetón, necesita un patio seguro, ya que su instinto rastreador puede llevarlo a seguir un aroma por kilómetros. Es ideal para familias activas que entiendan la necesidad de estimulación mental que requiere su raza. Max ya sabe sentarse y dar la pata, y está listo para aprender más trucos con la ayuda de treats y cariño.",
        sexo: "Macho",
        weight: 13.5,
        age: 3,
        type: "perro",
        temperament: "Activo",
        vaccinated: true,
        neutered: true,
        hasChip: true,
        hasPlate: true,
        dewormed: true,
        hasDisability: false,
    },
    {
        name: "Luna",
        photoUrl: "https://firebasestorage.googleapis.com/v0/b/petsadopt-df5a8.firebasestorage.app/o/pet-13.jpg?alt=media&token=d0493a62-7466-4d23-a8b5-7afad5d678cd",
        breed: "Labrador Retriever",
        breedSize: "Grande",
        description: "Luna, una hermosa Labradora de dos años de color chocolate, es la definición de mejor amiga. Es inmensamente cariñosa y paciente, y su mayor alegría es un buen juego de buscar la pelota. Ha convivido con gatos y otros perros sin problemas. Posee un nivel de energía moderado y se adapta bien tanto a la vida en departamento (siempre que tenga sus paseos diarios) como a una casa con jardín. Es la candidata perfecta para quienes buscan una perra de apoyo emocional o una mascota familiar leal y amorosa.",
        sexo: "Hembra",
        weight: 28.0,
        age: 2,
        type: "perro",
        temperament: "Cariñoso",
        vaccinated: true,
        neutered: true,
        hasChip: true,
        hasPlate: true,
        dewormed: true,
        hasDisability: false,
    },
    {
        name: "Rocky",
        photoUrl: "https://firebasestorage.googleapis.com/v0/b/petsadopt-df5a8.firebasestorage.app/o/pet-10.jpg?alt=media&token=fbfea318-80bd-4805-a17c-bdb7a666795b",
        breed: "Mestizo (Golden/Pastor)",
        breedSize: "Mediana",
        description: "Rocky es un perro musculoso de 4 años, de carácter noble y protector. A pesar de su apariencia robusta, es un gigante gentil. Fue encontrado vagando solo y ha demostrado ser inteligente y rápido para aprender órdenes. Necesita un dueño experimentado que pueda proporcionarle límites claros y mucho afecto. Es ideal para una casa con patio y es mejor como único perro, ya que le gusta toda la atención. Su lealtad es inquebrantable y será un excelente guardián para su familia.",
        sexo: "Macho",
        weight: 24.5,
        age: 4,
        type: "perro",
        temperament: "Protector",
        vaccinated: true,
        neutered: true,
        hasChip: true,
        hasPlate: true,
        dewormed: true,
        hasDisability: false,
    },
    {
        name: "Kiara",
        photoUrl: "https://firebasestorage.googleapis.com/v0/b/petsadopt-df5a8.firebasestorage.app/o/pet-12.jpg?alt=media&token=d83b5d7b-3cc8-4b10-ac8a-272c3ef3ef41",
        breed: "Chihuahua",
        breedSize: "Pequeña",
        description: "Kiara es una pequeña dama de 5 años con mucha personalidad. Fue abandonada por una familia que se mudó. Es un perro de falda por excelencia, le encanta acurrucarse bajo las mantas y recibir mimos. Es sensible y necesita un hogar tranquilo, sin niños muy pequeños. Es la mascota perfecta para personas mayores o solteros que busquen una compañera devota. A pesar de su tamaño, ladra para avisar de cualquier visitante.",
        sexo: "Hembra",
        weight: 2.8,
        age: 5,
        type: "perro",
        temperament: "Cariñoso",
        vaccinated: true,
        neutered: true,
        hasChip: true,
        hasPlate: true,
        dewormed: true,
        hasDisability: false,
    },
    {
        name: "Gus",
        photoUrl: "https://firebasestorage.googleapis.com/v0/b/petsadopt-df5a8.firebasestorage.app/o/pet-14.jpg?alt=media&token=fe66502f-91a3-4834-af55-ad2ca0ff0f27",
        breed: "Mixto",
        breedSize: "Pequeña",
        description: "Gus tiene 1 año lleno y está lleno de energía y travesuras. Es el alma de la fiesta y siempre está listo para jugar. Debido a su espalda larga, necesita un hogar sin escaleras para proteger su columna. Ideal para una familia que pueda proporcionarle muchos juguetes y paseos cortos y frecuentes. Es muy curioso y le encanta escarbar. Nota: No está castrado, por lo que su nueva familia deberá comprometerse a realizar el procedimiento.",
        sexo: "Macho",
        weight: 8.2,
        age: 1,
        type: "perro",
        temperament: "Jugueton",
        vaccinated: true,
        neutered: false,
        hasChip: false,
        hasPlate: true,
        dewormed: true,
        hasDisability: false,
    },
    {
        name: "Nala",
        photoUrl: "https://firebasestorage.googleapis.com/v0/b/petsadopt-df5a8.firebasestorage.app/o/pet-8.jpg?alt=media&token=4e6325aa-ae41-45d0-aa58-4e4fa772a3d0",
        breed: "Border Collie",
        breedSize: "Mediana",
        description: "Nala, de 6 años, es una perra muy inteligente que fue entregada porque su antiguo dueño ya no podía manejar su alta necesidad de estimulación. Es una experta en agility y sería feliz en un hogar donde le den trabajo (rompecabezas de comida, entrenamiento de obediencia). No es solo una mascota, es una compañera de vida que necesita un compromiso mental constante. Ideal para dueños sin mascotas pequeñas.",
        sexo: "Hembra",
        weight: 18.0,
        age: 6,
        type: "perro",
        temperament: "Activo",
        vaccinated: true,
        neutered: true,
        hasChip: true,
        hasPlate: true,
        dewormed: true,
        hasDisability: false,
    },
    {
        name: "Hachi",
        photoUrl: "https://firebasestorage.googleapis.com/v0/b/petsadopt-df5a8.firebasestorage.app/o/pet-15.jpg?alt=media&token=afb2f0db-0be4-42ca-bed2-a6ffac4fd030",
        breed: "Golden",
        breedSize: "Mediana",
        description: "Hachi es un majestuoso Golden de 7 años. Es reservado, digno y extremadamente leal a su persona. Debido a su edad y naturaleza independiente, Hachi necesita un hogar tranquilo y un dueño con experiencia en razas nórdicas, que respete su espacio. Es la mascota perfecta para alguien que busca un compañero tranquilo y silencioso. Hachi tiene cierta dificultad en su pata trasera debido a una lesión antigua, pero es completamente independiente.",
        sexo: "Macho",
        weight: 35.0,
        age: 7,
        type: "perro",
        temperament: "Calmado",
        vaccinated: true,
        neutered: true,
        hasChip: true,
        hasPlate: false,
        dewormed: true,
        hasDisability: true,
    },
    {
        name: "Cocoa",
        photoUrl: "https://firebasestorage.googleapis.com/v0/b/petsadopt-df5a8.firebasestorage.app/o/pet-11.jpg?alt=media&token=ae02dd10-e1a6-48a4-b5a1-a77db2750d9d",
        breed: "Doberman",
        breedSize: "Grande",
        description: "Cocoa es una Doberman de 4 años, elegante y muy sociable. Su pelaje no requiere de mantenimiento constante, pero es hipoalergénica. Es muy juguetona, disfruta de los paseos cortos y le encanta participar en actividades familiares. Ideal para vivir en un departamento. Es una perrita que se adapta fácilmente y rápidamente forma un lazo afectivo muy fuerte con su humano.",
        sexo: "Hembra",
        weight: 4.0,
        age: 4,
        type: "perro",
        temperament: "Jugueton",
        vaccinated: true,
        neutered: true,
        hasChip: true,
        hasPlate: true,
        dewormed: true,
        hasDisability: false,
    },
    {
        name: "Bruno",
        photoUrl: "https://firebasestorage.googleapis.com/v0/b/petsadopt-df5a8.firebasestorage.app/o/pet-18.jpg?alt=media&token=4fba3283-b4fe-4ea6-9196-46ee01983c00",
        breed: "Pug",
        breedSize: "Pequeña",
        description: "Bruno, de 2 años, es un Pug testarudo pero adorable. Le encanta dormir siestas largas y necesita atención constante cuando está despierto. Debido a su raza, requiere supervisión en climas cálidos. Es divertido y hace ruidos graciosos al roncar. Ideal para dueños que trabajen desde casa y puedan brindarle mucho tiempo de sofá. No es apto para ejercicio intenso.",
        sexo: "Macho",
        weight: 11.0,
        age: 2,
        type: "perro",
        temperament: "Calmado",
        vaccinated: true,
        neutered: true,
        hasChip: true,
        hasPlate: true,
        dewormed: true,
        hasDisability: false,
    },
    {
        name: "Vena",
        photoUrl: "https://firebasestorage.googleapis.com/v0/b/petsadopt-df5a8.firebasestorage.app/o/pet-19.jpg?alt=media&token=706f6d7e-8f19-4565-9c58-7123de5c43de",
        breed: "Rottweiler",
        breedSize: "Grande",
        description: "Hera es una cachorra Rottweiler de tres meses con un corazón tan grande como sus patas. Actualmente es una pelota adorable y torpe que está descubriendo el mundo, usando su nariz y su boca para explorar cada rincón. Su pelaje negro azabache y sus distintivas marcas color fuego le dan un aire regio, a pesar de su edad infantil. A esta edad, Hera se encuentra en una etapa crucial de socialización. Necesita ser expuesta con seguridad y supervisión a nuevos ruidos, personas, texturas y otros perros amigables. Su temperamento es de Juguetón y Cariñoso; le encanta mordisquear suavemente sus juguetes de goma y el tiempo de juego termina invariablemente en siestas profundas y acurrucadas a los pies de su persona favorita.",
        sexo: "Hembra",
        weight: 32.0,
        age: 5,
        type: "perro",
        temperament: "Protector",
        vaccinated: true,
        neutered: true,
        hasChip: true,
        hasPlate: true,
        dewormed: true,
        hasDisability: false,
    },
    {
        name: "Mía",
        photoUrl: "https://firebasestorage.googleapis.com/v0/b/petsadopt-df5a8.firebasestorage.app/o/pet-4.jpg?alt=media&token=6d58f03b-0f36-437b-99f9-5a4f32add6ce",
        breed: "Atigrado Común",
        breedSize: "Mediana",
        description: "Mía es una gata doméstica de 6 meses, muy cariñosa y tranquila. Le encanta tumbarse al sol junto a una ventana. Es independiente, pero siempre aparece para recibir mimos a la hora de la siesta. Es una excelente cazadora de juguetes y tiene un ronroneo muy fuerte. Ideal para un hogar que respete sus momentos de soledad. No ha sido castrada, por lo que su adopción requiere el compromiso de realizar la cirugía.",
        sexo: "Hembra",
        weight: 4.2,
        age: 3,
        type: "gato",
        temperament: "Calmado",
        vaccinated: true,
        neutered: false,
        hasChip: false,
        hasPlate: false,
        dewormed: true,
        hasDisability: false,
    },
    {
        name: "Shadow",
        photoUrl: "https://firebasestorage.googleapis.com/v0/b/petsadopt-df5a8.firebasestorage.app/o/pet-1.jpg?alt=media&token=4f094e6f-1b66-402d-b5d4-2f7978766b3e",
        breed: "Gato Negro",
        breedSize: "Mediana",
        description: "Shadow es un gato negro de 5 años, elegante y misterioso. Es muy inteligente y prefiere observar desde las alturas antes de interactuar. Es un gato que da mucho cariño, pero solo cuando él lo decide. Es ideal para un hogar tranquilo y sin otras mascotas, ya que le gusta ser el rey de la casa.",
        sexo: "Macho",
        weight: 5.5,
        age: 5,
        type: "gato",
        temperament: "Calmado",
        vaccinated: true,
        neutered: true,
        hasChip: true,
        hasPlate: false,
        dewormed: false,
        hasDisability: false,
    },
    {
        name: "Tigre",
        photoUrl: "https://firebasestorage.googleapis.com/v0/b/petsadopt-df5a8.firebasestorage.app/o/pet-6.jpg?alt=media&token=098a44d4-5a9a-4a7b-b5a3-89d9ad6e5bd8",
        breed: "Bengala",
        breedSize: "Mediana",
        description: "Tigre es un Bengala de 1 año con la energía de un cachorro y el pelaje de un leopardo. Es extremadamente activo, curioso y necesita mucha interacción y juguetes que lo desafíen mentalmente. No es apto para dueños pasivos; requiere un hogar donde se le dedique tiempo de juego estructurado. Es muy vocal y le encanta conversar. Ideal para familias con experiencia en razas activas.",
        sexo: "Macho",
        weight: 4.8,
        age: 1,
        type: "gato",
        temperament: "Activo",
        vaccinated: true,
        neutered: true,
        hasChip: true,
        hasPlate: false,
        dewormed: true,
        hasDisability: false,
    },
    {
        name: "Sofi",
        photoUrl: "https://firebasestorage.googleapis.com/v0/b/petsadopt-df5a8.firebasestorage.app/o/pet-16.jpg?alt=media&token=30160ea2-5407-426b-8eb1-f84a82528bff",
        breed: "Tigre",
        breedSize: "Mediana",
        description: "Sofi es una gata tipo Tigre de 6 meses, aristocrática y de modales impecables. Le encanta que la acicalen y el cepillado diario es obligatorio para su largo pelaje. Es muy tranquila y le gustan los niños mayores y respetuosos. No es una gata de regazo, sino más bien una compañera silenciosa que disfruta observando la vida. Es perfecta para un ambiente tranquilo y prefiere el juego suave.",
        sexo: "Hembra",
        weight: 3.9,
        age: 6,
        type: "gato",
        temperament: "Calmado",
        vaccinated: true,
        neutered: true,
        hasChip: false,
        hasPlate: false,
        dewormed: true,
        hasDisability: false,
    },
    {
        name: "Oliver",
        photoUrl: "https://firebasestorage.googleapis.com/v0/b/petsadopt-df5a8.firebasestorage.app/o/pet-3.jpg?alt=media&token=6cc778f9-fadd-4127-8291-9c545d2d17e6",
        breed: "Mestizo",
        breedSize: "Grande",
        description: "Oliver es un gatito de 3 años, encontrado en la calle en un estado lamentable. Es un sobreviviente y es extremadamente juguetón y curioso. Está aprendiendo a confiar en los humanos, pero una vez que lo hace, su ronroneo no para. Necesita un hogar paciente que le dé mucho amor y seguridad. Es ideal para otra familia con gatos, ya que aprende bien de sus mayores.",
        sexo: "Macho",
        weight: 3.0,
        age: 0.8,
        type: "gato",
        temperament: "Jugueton",
        vaccinated: true,
        neutered: false,
        hasChip: false,
        hasPlate: false,
        dewormed: true,
        hasDisability: false,
    },
    {
        name: "Bella",
        photoUrl: "https://firebasestorage.googleapis.com/v0/b/petsadopt-df5a8.firebasestorage.app/o/pet-5.jpg?alt=media&token=9c7687ff-1a10-4837-95c8-1141402f12e1",
        breed: "Calicó",
        breedSize: "Mediana",
        description: "Bella, de 4 años, es una gata calicó con un temperamento maravillosamente equilibrado. Es la gata perfecta: dulce cuando quiere mimos, y entretenida cuando juega sola. Se adapta bien a los cambios y ha convivido con niños. Es la candidata ideal para un adoptante primerizo, ya que es muy fácil de cuidar y de gran corazón",
        sexo: "Hembra",
        weight: 4.5,
        age: 4,
        type: "gato",
        temperament: "Cariñoso",
        vaccinated: true,
        neutered: true,
        hasChip: true,
        hasPlate: false,
        dewormed: true,
        hasDisability: false,
    },
    {
        name: "Zeus",
        photoUrl: "https://firebasestorage.googleapis.com/v0/b/petsadopt-df5a8.firebasestorage.app/o/pet-20.jpg?alt=media&token=4773a65a-a3ae-4478-8326-224d7e8e5fce",
        breed: "Tigre",
        breedSize: "Grande",
        description: "Zeus, de 2 años, es un Tigre con impresionantes ojos marrones y un pelaje sedoso. Son famosos por su naturaleza dócil (se relajan completamente cuando los levantas). Es muy dependiente y le gusta seguir a sus dueños por la casa. Le encanta jugar a buscar objetos. Nota: Requiere aseo regular para evitar enredos en su pelaje largo. Es una excelente mascota de terapia por su calma.",
        sexo: "Macho",
        weight: 6.0,
        age: 2,
        type: "gato",
        temperament: "Cariñoso",
        vaccinated: true,
        neutered: true,
        hasChip: true,
        hasPlate: false,
        dewormed: true,
        hasDisability: false,
    },
    {
        name: "Pepper",
        photoUrl: "https://firebasestorage.googleapis.com/v0/b/petsadopt-df5a8.firebasestorage.app/o/pet-7.jpg?alt=media&token=5091d932-cada-438d-8e87-36619309f795",
        breed: "Siames",
        breedSize: "Mediana",
        description: "Pepper es una Siames de 7 años, muy vocal e inteligente. Si quieres un gato que te responda cuando hablas, Pepper es la indicada. Es muy activa mentalmente y disfruta de los juguetes interactivos. Necesita un dueño que disfrute de la conversación con su mascota. Es muy leal a una sola persona y puede ser reservada con extraños.",
        sexo: "Hembra",
        weight: 3.8,
        age: 7,
        type: "gato",
        temperament: "Activo",
        vaccinated: true,
        neutered: true,
        hasChip: true,
        hasPlate: false,
        dewormed: true,
        hasDisability: false,
    },
    {
        name: "Félix",
        photoUrl: "https://firebasestorage.googleapis.com/v0/b/petsadopt-df5a8.firebasestorage.app/o/pet-2.jpg?alt=media&token=ae24f0b3-1a66-46cf-b3ec-fecaae303d4d",
        breed: "Común Europeo",
        breedSize: "Grande",
        description: "Félix es un gato grande y robusto de 9 años. Fue la mascota de un adulto mayor y ahora busca un hogar tranquilo donde pueda pasar su jubilación. Es muy dormilón y prefiere observar el mundo desde su cama. No es un gato de juego, sino un compañero tranquilo para ver televisión y tomar la siesta. Tiene una discapacidad visual parcial, pero se orienta perfectamente en espacios interiores.",
        sexo: "Macho",
        weight: 6.5,
        age: 9,
        type: "gato",
        temperament: "Calmado",
        vaccinated: true,
        neutered: true,
        hasChip: true,
        hasPlate: true,
        dewormed: true,
        hasDisability: false,
    },
    {
        name: "Ginger",
        photoUrl: "Gato Naranja",
        breed: "https://firebasestorage.googleapis.com/v0/b/petsadopt-df5a8.firebasestorage.app/o/pet-21.jpg?alt=media&token=d847b224-4274-4c4d-bc4e-5fd6d4b5c064",
        breedSize: "Mediana",
        description: "Ginger es una gata muy joven de 1 año, una bola de pelo y energía. Es increíblemente juguetona, persigue cualquier cosa que se mueva y adora los punteros láser. Necesita un hogar activo, con mucho tiempo de juego para quemar su energía. Es excelente con los niños. Nota: Es la única de la lista que no tiene microchip y se recomienda ponérselo.",
        sexo: "Hembra",
        weight: 3.5,
        age: 1,
        type: "gato",
        temperament: "Jugueton",
        vaccinated: true,
        neutered: true,
        hasChip: false,
        hasPlate: false,
        dewormed: true,
        hasDisability: false,
    }
];

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

async function uploadPets() {
    console.log("Iniciando la carga de datos en Firestore...");
    const batch = db.batch();
    const collectionRef = db.collection('pets');

    pets.forEach((pet) => {
        // Firestore genera un ID automático para cada documento
        const newDocRef = collectionRef.doc();
        batch.set(newDocRef, pet);
    });

    try {
        await batch.commit();
        console.log(`¡Éxito! Se cargaron ${pets.length} mascotas en la colección 'pets'.`);
    } catch (error) {
        console.error("Error al subir datos:", error);
    }
}

async function getAllPets() {
    const collectionRef = db.collection('pets');
    const snapshot = await collectionRef.get();

    const pets = [];

    snapshot.forEach(doc => {
        pets.push({
            id: doc.id,
            ...doc.data()
        });
    });

    return pets;
}


app.get('/api/pets', async (req, res) => {
    try {
        const pets = await getAllPets();
        res.status(200).json(pets);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Error al obtener mascotas'
        });
    }
});
app.get('/api/reload-pets', async (req, res) => {
    try {
        await uploadPets();
        res.status(200).json({
            message: 'Mascotas cargadas correctamente'
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error al cargar mascotas'
        });
    }
});


app.listen(port, ()=>{
    console.log(`Example app listening on port ${port}`);
})