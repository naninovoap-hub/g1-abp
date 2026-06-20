// capurturar el formulario del login del dom

const formLoginEl = document.getElementById("formLogin");

if(formLoginEl){

    formLoginEl.addEventListener("submit", function(event){ 

   
        // AQUI AGREGAMOS LA LOGICA DE LO QUE HARA EL FORMUILARIO AL REALIZAR EL SUBMIT

        console.log("Dentro del evento...");
        // con esto evitamos las acciones por defecto del formulario
        event.preventDefault();

        // CAPTURAMOS EL VALOR INGRESADO POR EL USURARIO EN LOS INPUT
        let email = document.getElementById("email").value;
        let password = document.getElementById("password").value;
        
        // SIMULAMOS LOS DATOS DE LA BASE DE DATOS
        let emailDB = "usuario@gmail.com";
        let passwordDB = "123456";

        // VALIDAMOS SI LOS DATOS INGRESADOS COINCIDEN CON LA BASE DE DATOS
        if(email == emailDB && password == passwordDB){
            // SI AMBAS CONDICIONES SE CUMPLEN EJECUTAMOS LO SIGUIENTE:
            alert("Sesión iniciada correctamente.");
            // REDIRECCIONAMOS A OTRA PAGINA
            location.href = "./index.html";
        }else{
            // SI AL MENOS 1 CONDICION NO SE CUMPLE SE EJECUTA LO SIGUIENTE:
            alert("Email y/o password incorrectos, vuelva a intentarlo.");
        }

     });
}
