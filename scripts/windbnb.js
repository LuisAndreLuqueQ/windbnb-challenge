let cards = document.querySelector("#cardsSection");


export async function traerStays() {
    try{

    let response = await fetch("/stays.json")
    let data = await response.json();
    return data

    } catch (error) {
        console.error("Algo salio mal",error)
    }
}

let dataCasas = await traerStays()


export function mostrarStays(grupoLugares) {
for (let i = 0; i < grupoLugares.length; i++) {
    cards.innerHTML += `
    <div>
        <div class="w-full aspect-6/4 overflow-hidden rounded-4xl">
            <img src= ${grupoLugares[i].photo} alt="foto interiores" class="w-full h-full object-cover">
        </div>

        <div class=" flex justify-between mt-2 text-xs items-center px-2">
            <div class="flex items-center gap-2.5 min-w-0">
                ${grupoLugares[i].rating >= 4.5 
                    ? `<span class="border border-stone-800 text-stone-800 font-bold text-[10px] px-2 py-1 rounded-full uppercase tracking-wider shrink-0">SUPERHOST</span>` 
                    : ''
                }
                <p class="text-stone-500 font-medium truncate">
                    ${grupoLugares[i].type} ${grupoLugares[i].beds ? `. ${grupoLugares[i].beds} beds` : ''}
                </p>
            </div>

        <div class="flex items-center gap-2">
            <img class="max-h-5" src="/public/pf-windbnd/images/icons/estrella-roja.avif" alt="star">
            <p class="text-stone-500">
            ${grupoLugares[i].rating}
            </p>
        </div>
        </div>

        <p class="text-stone-700 text-base font-semibold pb-5 px-2">
            ${grupoLugares[i].title}
        </p>

    </div>

        `;
}
}
let contadorStays = document.querySelector("#contadorStays");


let filtroSection = document.querySelector("#filtroSection"); 
let fondoOpaco = document.querySelector("#fondoOpacoModal");
let modalFiltros = document.querySelector("#modalFiltros");
let btnCerrar = document.querySelector("#btnCerrar");
let btnSearch = document.querySelector("#btnAbrir");
let btnSearchDesktop = document.querySelector("#btnAbrirDesktop"); 


btnCerrar.addEventListener("click", () => {
modalFiltros.classList.add("hidden");
});

btnSearchDesktop.addEventListener("click", () => {
modalFiltros.classList.add("hidden");
fondoOpaco.classList.add("hidden")
});

filtroSection.addEventListener("click", () => {
modalFiltros.classList.remove("hidden");
fondoOpaco.classList.remove("hidden")
});

btnCerrar.addEventListener("click", () => {
modalFiltros.classList.add("hidden");
fondoOpaco.classList.add("hidden")
});

btnSearch.addEventListener("click", () => {
modalFiltros.classList.add("hidden");
fondoOpaco.classList.add("hidden")
});


let inputGuestsModal = document.querySelector("#inputGuests");

let inputCantidadAdultos = document.querySelector("#inputCantidadAdultos");
let btnRestarAdultos = document.querySelector("#btnRestarAdultos");
let btnSumarAdultos = document.querySelector("#btnSumarAdultos");

let inputCantidadNinos = document.querySelector("#inputCantidadNinos");
let btnRestarNinos = document.querySelector("#btnRestarNinos");
let btnSumarNinos = document.querySelector("#btnSumarNinos");


let filtroLocation = document.querySelector("#inputLocation")

filtroLocation.addEventListener("input",filtrarCasas)

function filtrarCasas (){
    let contenidoInputLocacion = filtroLocation.value.toLowerCase().trim();
    let locacionesFiltrados = dataCasas.filter(casa => casa.city.toLowerCase().includes(contenidoInputLocacion))
    

    let totalHuespedes = actualizarInputGuests();
    locacionesFiltrados = locacionesFiltrados.filter(casa => casa.maxGuests >= totalHuespedes)

    contadorStays.innerText = `${locacionesFiltrados.length} stays`;

    cards.innerHTML = ""
    mostrarStays(locacionesFiltrados)
}

filtrarCasas()


inputCantidadAdultos.value = 0;
inputCantidadNinos.value = 0;


function actualizarInputGuests() {
    let adultos = Number(inputCantidadAdultos.value);
    let ninos   = Number(inputCantidadNinos.value);
    
    let totalHuespedes = adultos + ninos;

    if (totalHuespedes > 0) {
        inputGuestsModal.value = `${totalHuespedes} guests`;
    } else {
        inputGuestsModal.value = ""; 
    }
    return totalHuespedes;
}


btnRestarAdultos.addEventListener("click", () => {
    if(inputCantidadAdultos.value >= 1) {
        inputCantidadAdultos.value--;

        filtrarCasas();
    }    
})    
btnSumarAdultos.addEventListener("click", () => {
    if(inputCantidadAdultos.value < 10){
        inputCantidadAdultos.value++

        filtrarCasas();
    }    
})    

btnRestarNinos.addEventListener("click", () => {
    if(inputCantidadNinos.value >= 1) {
    inputCantidadNinos.value--
    
    filtrarCasas();
    }
})    
btnSumarNinos.addEventListener("click", () => {
    if(inputCantidadNinos.value < 10) {
        inputCantidadNinos.value++

    filtrarCasas();
    }    
})    


const contenedorGuests = document.getElementById('inputGuests').parentElement;
const panelHuespedes = document.getElementById('btnHuespedes');

contenedorGuests.addEventListener('click', () => {
    panelHuespedes.classList.toggle('md:hidden');
    panelHuespedes.classList.toggle('md:flex');
});