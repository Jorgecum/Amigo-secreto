let listaNombres = [];

let realizado = false;

//funcion para mostrar el amigos agregado o seleccionado

function actualizarP(amigo, idLista, mensaje){
    let amigoLi = document.createElement('li');

    amigoLi.textContent = mensaje + amigo;

    document.getElementById(idLista).appendChild(amigoLi);
}


//funcion para poner nombres en el array

function agregarAmigo() {

    //Control para evitar registrar nombres luego de sorteado uno
    if(realizado == true){
        
        alert("Amigo ya sorteado");
        return;
    }

    else{
        let amigoNuevo = document.getElementById("amigo").value;

        //Control sobre evitar nombres vacios
        if(amigoNuevo.trim() == ''){
            
            alert("Ingrese un nombre porfavor");
            return;

        } else{

            //Control para evitar repetir nombres
            if(listaNombres.includes(amigoNuevo)){
                
                alert("Nombre ya registrado");
                return;
            }


            //registro de nombres
            listaNombres.push(amigoNuevo)
            actualizarP(amigoNuevo,"listaAmigos","");
            document.getElementById("amigo").value = '';
        }
    }
}



function sortearAmigo() {
//Comprobar que tengamos amigos registrados en el array
    if(listaNombres.length == 0){
        alert("Aun no hay amigos agregados");
        return; 
    }
    
    realizado = true;

//limpiar la lista de amigos    
    document.getElementById("listaAmigos").innerHTML = "";
//limpiar el resultado por si se quiere volver a sortear un amigo
    document.getElementById("resultado").innerHTML = "";


    //variable para obtener el total de amigos registrados
    let totalAmigos = listaNombres.length;

    //elegir el amigo aleatorio usando Math.random
    let numAmigoSorteado = Math.floor(Math.random()*totalAmigos);
    let amigoSorteado = listaNombres[numAmigoSorteado];

    actualizarP(amigoSorteado, "resultado", "El amigo secreto sorteado es: ");
}



