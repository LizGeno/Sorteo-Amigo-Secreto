let amigos = [];

//Fn agregar amigos
function agregarAmigo(){
    //capturo el input
    let inputAmigo = document.getElementById("amigo");
    //Capturo el valor del input y lo normalizo con trim()
    let nombreAmigo = inputAmigo.value.trim();
    //Validacion de entrada
    if(nombreAmigo === ""){
        alert("Por favor, inserte un nombre.");
        return;
    }
    //añadimos al array
    amigos.push(nombreAmigo);
    console.log(amigos);
    //limpio el input
    inputAmigo.value = "";
    actualizarLista();

}

//Fn actualizar lista
function actualizarLista(){
    //capturo lista
    let listaAmigos = document.getElementById('listaAmigos');
    //limpio lista
    listaAmigos.innerHTML ="";
    //Iteracion sobre el array
    for(let i=0; i<amigos.length; i++){
        let amigoActual = amigos[i];
        listaAmigos.innerHTML += "<li>" + amigoActual + "</li>";
    }
}

function sortearAmigo(){
    if (amigos.length === 0 ){
        alert("No hay amigos para sortear");
        return;
    }else{
        //Generar un índice aleatorio
        let indice = Math.floor(Math.random() * amigos.length);
        //Obtener el nombre sorteado
        let amigoSorteado = amigos[indice];
        //Capturar el contenedor ul para poder dsp mostrar en el html
        let contenedorRtdo = document.getElementById("resultado");
        //dentro del ul:
        contenedorRtdo.innerHTML = "<li>" + amigoSorteado + "</li>";
    }
}
