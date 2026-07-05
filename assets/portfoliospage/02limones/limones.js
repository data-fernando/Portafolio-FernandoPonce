let canvas = document.getElementById("areajuego");
let ctx = canvas.getContext("2d");

let Puntaje = 0;
let Vidas=3
let Record=0;
let ALTURA_SUELO = 40;
let ALTURA_PERSONAJE= 60;
let ANCHO_PERSONAJE= 40;
let personajex=canvas.width/2;
let personajey=canvas.height-ALTURA_PERSONAJE-ALTURA_SUELO;

let animacionId; 


function iniciar(){
    dibujarSuelo();
    dibujarPersonaje();
    dibujarLimones();
    animar();
}

function dibujarSuelo(){
    ctx.fillStyle = "green";
    ctx.fillRect(0,canvas.height - ALTURA_SUELO,canvas.width,ALTURA_SUELO);
}

function dibujarPersonaje(){
    ctx.fillStyle = "blue";

    // Mantener el personaje apoyado en el suelo
    let x = personajex - ANCHO_PERSONAJE/2;
    let y = canvas.height - ALTURA_SUELO - ALTURA_PERSONAJE;

    ctx.fillRect(x, y, ANCHO_PERSONAJE, ALTURA_PERSONAJE);
}





function moverIzquierda(){
    personajex -= 20;
    limpiar();
    dibujarSuelo();
    dibujarPersonaje(); 

}

function moverDerecha(){
    personajex += 20;
    limpiar();
    dibujarSuelo();
    dibujarPersonaje();
}

function limpiar(){
    //Borra todo el canvas
    ctx.clearRect(0,0,canvas.width,canvas.height);
    
}


function animar() {
    limpiar();
    dibujarSuelo();

    // Movimiento del limón
    limony += 2;


    if (colisionLimonSuelo()) {
        return; // detener animación si es Game Over
    }
    dibujarLimones();

    // Oscilar tamaño como respiración
    ALTURA_PERSONAJE = 60 + Math.sin(Date.now()/300) * 5;
    ANCHO_PERSONAJE = 40 + Math.sin(Date.now()/300) * 5;

    dibujarPersonaje();
    colision();

    animacionId = requestAnimationFrame(animar); // guardar id
}

let radiolimon = 10;
let limonx = canvas.width/2;
let limony = radiolimon;



function dibujarLimones(){
    ctx.fillStyle = "yellow"; 
    ctx.beginPath();       
    ctx.arc(limonx, limony, radiolimon, 0, Math.PI * 2);
    ctx.fill();

}

function bajarLimones(){
    limpiar();
    limony += 2;
    colision();
}




function colision(){

    let personajeX = personajex - ANCHO_PERSONAJE/2;
    let personajeY = canvas.height - ALTURA_SUELO - ALTURA_PERSONAJE;

    let colisionx = limonx + radiolimon > personajeX &&
                    limonx - radiolimon < personajeX + ANCHO_PERSONAJE;

    let colisiony = limony + radiolimon > personajeY &&
                    limony - radiolimon < personajeY + ALTURA_PERSONAJE;

    if(colisionx && colisiony){
        Puntaje++;
        console.log("¡Atrapado! Puntaje: " + Puntaje);
        document.getElementById("txtPuntaje").innerText = Puntaje;

        // Reiniciar limón arriba
        limony = radiolimon;
        limonx = Math.random() * canvas.width;
    }



}

function reiniciar(){
    Puntaje = 0;
    Vidas =3;
    document.getElementById("txtPuntaje").innerText = Puntaje;
    document.getElementById("txtVidas").innerText = Vidas;
    document.getElementById("hGameover").innerText = null;
    limony = radiolimon;
    limonx = canvas.width/2;
    personajex = canvas.width/2;
    personajey = canvas.height - ALTURA_SUELO - ALTURA_PERSONAJE;

    cancelAnimationFrame(animacionId);

    limpiar();
    dibujarSuelo();
    dibujarPersonaje();
    dibujarLimones();

    animar(); 
}

function colisionLimonSuelo(){
    if (limony > canvas.height - ALTURA_SUELO) {
        // Reiniciar limón arriba
        limony = radiolimon;
        limonx = Math.random() * canvas.width;

        // Restar vidas
        Vidas--;
        document.getElementById("txtVidas").innerText = Vidas;

        // Verificar Game Over
        if (Vidas <= 0) {
            gameOver();
            return true; // indica que terminó el juego
        }
    }
    return false; // sigue el juego
}


function gameOver(){
    cancelAnimationFrame(animacionId);

    // Actualizar record
    if (Puntaje > Record) {
        Record = Puntaje;
        document.getElementById("txtRecord").innerText = Record;
    }

    document.getElementById("hGameover").innerText = "GAME OVER";
}


// evento de teclados o flechas
document.addEventListener("keydown", function(event){
    if(event.key === "ArrowLeft"){
        moverIzquierda();
    } else if(event.key === "ArrowRight"){
        moverDerecha();
    }
});
