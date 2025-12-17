// console.log('cargado');

//declaramos un objeto

var persona = {
    nombres: "URIEL ALEJANDRO",
    apellidos: "ANDRADE HERMOSA",
    edad: 18,
    es_profesor: false,
    estatura: 1.63,

};

// console.log(persona["nombres"]);
// console.log(persona.nombres);
// console.log(persona.apellidos);
// console.log(persona.edad);
// console.log(persona.es_profesor);
// console.log(persona.estatura);

var datos_persona = document.getElementById('datos_persona');

actulizarDatos();

var txt_nombres = document.getElementById("txt_nombres");
var txt_apellidos = document.getElementById("txt_apellidos");
var txt_edad = document.getElementById("txt_edad");
var sel_es_profesor = document.getElementById("sel_es_profesor");
var txt_estatura = document.getElementById("txt_estatura");
var check_mayor_edad = document.getElementById("check_mayor_edad");

txt_nombres.value = persona.nombres;
txt_apellidos.value = persona.apellidos;
txt_edad.value = persona.edad;
sel_es_profesor.value = persona.es_profesor ? 'SI' : 'NO';
txt_estatura.value = persona.estatura;

check_mayor_edad.checked = (persona.edad >= 18) ? true : false;

var btn_actualizar = document.getElementById("btn_actualizar");

btn_actualizar.addEventListener('click', function (event) {
    datos_persona = document.getElementById('datos_persona');

    persona.nombres = txt_nombres.value;
    persona.apellidos = txt_apellidos.value;
    persona.edad = parseInt(txt_edad.value);
    persona.es_profesor = sel_es_profesor.value === 'SI';
    persona.estatura = parseFloat(txt_estatura.value);

    if (persona.edad < 18) {
        check_mayor_edad.checked = false;
    }
    else {
        check_mayor_edad.checked = true;
    }
    actulizarDatos();
});

function actulizarDatos() {

    datos_persona.innerHTML = `     
    LA PERSONA SE LLAMA ${persona.nombres} ${persona.apellidos} y su edad es ${persona.edad} 
    y menciona que es ${persona.es_profesor ? 'si' : 'no'} es profesor, y su estatura es ${persona.estatura}
    `;

}