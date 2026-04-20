/*var edad = 17;
var edad2 = 17;

let nombre = "Xavier";

const PI = 3.141516;

console.log(edad, nombre, PI);

edad = "17";

console.log(edad == edad2);


// scope de variables 

let nombre = "Xavier";

function saludar(){
    console.log(nombre);
}

saludar();

// scope de bloque


if(true) {
    let nombre2 = "Sophia";
    console.log(nombre2)
}

for(let i = 0; i<= 2; i++){
    console.log(i)
}

for(let i = 0; i<= 2; i++){
    console.log(i)
}


// HOISTING

holaMundo();

function holaMundo(){
    console.log("Hola Mundo");
}


//Funcion Nombrada

function sumar(num1, num2) {
    return num1 + num2;
}

console.log(sumar(10, 5));

//Funcion anonima

const sumar2 = function(num1, num2){
    return num1 + num2;
}
console.log(sumar2(12, 18));

//ARROW FUNCTION 
const multiplicar = (num1, num2) => num1 * num2;
const multiplicar2 = (num1, num2) => {
    return num1 * num2;
}

console.log(multiplicar2(6,5))

console.log(multiplicar(6, 5));


//callback

console.log("inicio");

setTimeout(() =>{
    console.log("Saludo despues de 2 segundos");
}, 2000);

console.log("Final");

const obtenerDatos = (callback) => {
    setTimeout (() => {
        const datos = "Datos obtenidos"
        callback(datos);
    }, 2000);
}

obtenerDatos((resultado) => {
    console.log(resultado);
})

console.log("Inicio");

//PROMESAS

const inicioSesion = (id) =>{
    return new Promise((resolve, reject) => {
    setTimeout(() => {
        if(id == 1 ){
            resolve({
                id:id,
                nombre: "Xavier",
                edad: 17
            })
        }else{
            reject("inicio de sesion incorrecto");
        }
    }, 2000);
});
}


inicioSesion(2)
    .then((resultado) => console.log(resultado))
    .catch((error)=>console.log(error))
    
   
    const manejarSesion = async () => {
        try{
            const respuesta = await inicioSesion(1)
            console.log(respuesta)
        }catch(error){
            console.log(error)
        }
    }
    manejarSesion();
    

   //OPERADORES ESM6
   //TERNARIO

   const edad = 18;
   if(edad >= 18){
    console.log("Es mayor de edad");
   }else{
    console.log("Es menor de edad");
   }

   edad >= 18 
   ? console.log("Ternario: Es mayor")
   :console.log("Ternario: es menor")
   */

   //OPERADOR nullish ?? optional chaining
   const usuario = {
        nombre:"Xavier",
        contacto: {
            email: null 
        }
   }

   const emailUsuario = usuario.contacto?.email ?? "No registrado";
   console.log(emailUsuario);

   // spread operator de propagacion ...

   const a = [1, 2, 3];
   const b = [...a];
   const c = a;

   a.push(4);

   console.log("a:", a);
   console.log("b:", b);
   console.log("c:", c);