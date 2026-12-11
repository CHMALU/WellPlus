const header = document.querySelector('header');

const first_skill = document.querySelector(".skill:first-child");
const sk_counters = document.querySelectorAll(".counter span");
const progress_bars = document.querySelectorAll(".skills svg circle");

const ml_section = document.querySelector(".milestones");
const ml_counters = document.querySelectorAll(".number span");

const links = document.querySelectorAll(".nav-link");

const hamburger = document.querySelector(".hamburger");

const tyres = document.querySelectorAll(".switch-link");
const img = document.querySelectorAll(".tyre");
const txt = document.querySelector(".description");
const hswap = document.querySelector(".swap-header");
const modalheading = document.querySelector("[modal-heading]");
const modalphoto = document.querySelectorAll("[modal-photo]");
const overlay = document.querySelector(".overlay");

const openModalButtons = document.querySelectorAll('[data-modal-target]');
const closeModalButtons = document.querySelectorAll('[data-close-button]');

const form = document.querySelector('[form]');



var tyrestxt = ['<li class="text">Unikalna konstrukcja bieżnika poprawiająca trakcję i zużycie bieżnika</li><li class="text">Oszczędność paliwa dzięki niższym oporom toczenia</li><li class="text">Ulepszona struktura karkasu dla lepszego prowadzenia w trudnych warunkach</li><li class="text">Zaawansowana mieszanka odporna na ścieranie i niski współczynnik pustej przestrzeni dla większego przebiegu</li><li class="text">Zygzakowaty wzór bieżnika poprawia trakcję</li>','<li class="text">Ulepszone lamele 3D zapewniają lepszą przyczepność na mokrej nawierzchni i większą sztywność bieżnika</li><li class="text">Równomierne zużycie i niski hałas  dzięki starannie wykonanym rowkom bocznym</li><li class="text">Lepsza przyczepność na mokrej nawierzchni, wysokie przebiegi dzięki nowej mieszance</li><li class="text">Zoptymalizowana kierunkowa rzeźba bieżnika ze specjalnie zaprojektowanymi lamelami zapewnia niezawodną trakcję na mokrym podłożu i śniegu</li>','<li class="text">Niskie opory toczenia, dobra przyczepność na mokrej nawierzchni i wysokie przebiegi dzięki zmodernizowanej mieszance.</li><li class="text">Wielokątowe rowki dla lepszej sztywności bieżnika i niższego hałasu</li><li class="text">Unikalne lamele na bieżniku zapewniają lepszą przyczepność na mokrej nawierzchni i skuteczność hamowania na śniegu</li><li class="text">Zoptymalizowana szerokość żeber dla równomiernego zużycia</li>','<li class="text">Niskie opory toczenia, dobra przyczepność na mokrej nawierzchni i wysokie przebiegi dzięki zmodernizowanej mieszance.</li><li class="text">Wielokątowe rowki dla lepszej sztywności bieżnika i niższego hałasu</li><li class="text">Unikalne lamele na bieżniku zapewniają lepszą przyczepność na mokrej nawierzchni i skuteczność hamowania na śniegu</li><li class="text">Zoptymalizowana szerokość żeber dla równomiernego zużycia</li>','<li class="text">Opona przeznaczona do transportu drogowego</li><li class="text">Konstrukcja osnowy z super stalowego pasa zwiększa wytrzymałość karkasu i maksymalizuje nośność opony</li><li class="text">Wysoce odporna na zużycie mieszanka bieżnika znacznie poprawia jego trwałość</li><li class="text">Specjalnie wzmocnione barki zwiększają trwałość  opony</li><li class="text">Unikalne rowkowanie dla lepszego rozpraszania ciepła</li>'];

// ---------------- Open&Close Navbar Menu ----------------

hamburger.addEventListener('click', () => {
    console.log('test');
    document.body.classList.toggle("open");
})


// ----------------Modal ----------------

tyres.forEach(element => {
    element.addEventListener("click", () => {
        if (element.id == "0") letter = "A"
        if (element.id == "1") letter = "D"
        if (element.id == "2") letter = "D+"
        if (element.id == "3") letter = "S"
        if (element.id == "4") letter = "T"

        hswap.innerHTML = '<h1 class="heading">Bieżnik POWER '+ letter +'</h1>';
        txt.innerHTML = tyrestxt[element.id];
        modalheading.innerHTML = 'Rozmiary POWER '+letter;

        img.forEach(img => img.classList.remove('choose'));
        tyres.forEach(tyre => tyre.classList.remove('choose'));
        modalphoto.forEach(photo => photo.classList.remove('choose'));

        modalphoto[element.id].classList.add("choose");
        img[element.id].classList.add("choose");
        element.classList.add("choose");
    })
});

// ---------------- Counter Animation ----------------

window.addEventListener("scroll", () => {
    activeLink();
    // if(!skillsPlayed) skillsCounter();
    // if (!mlPlayed) mlCounter();
});

function updateCount(num, maxNum){
    let currentNum = +num.innerText;
    let add = Math.round(maxNum/100)
    if (add==0) add=1
    if (add/10 == Math.round(add/10)) add+=1

    if (currentNum < maxNum) {
        num.innerText = currentNum + add;
        setTimeout(() => {
            updateCount(num, maxNum);
        }, 16);
    }
}

// ---------------- Sticky Navbar ----------------

function stickyNavbar(){
    header.classList.toggle('scrolled', window.pageYOffset > 0);
}

stickyNavbar();

window.addEventListener('scroll', stickyNavbar);

// ---------------- Reveal Animation ----------------

let sr = ScrollReveal({
    duration: 2500,
    distance: '60px',
});

// sr.reveal("nav", {origin: 'top', delay: 300});

sr.reveal(".showcase-info", {delay: 600});
sr.reveal(".showcase-pictures", {origin: 'top', delay: 700});

sr.reveal(".about-grid", {delay: 600});
sr.reveal(".about-info", {origin: 'top', delay: 500});

sr.reveal(".map-border", {delay: 600});
sr.reveal(".box-heading", {origin: 'top', delay: 500});

sr.reveal(".srv-card", {delay: 600});
sr.reveal(".services-info", {origin: 'top', delay: 500});

sr.reveal(".contact-form", {delay: 600});
sr.reveal(".contact-info", {origin: 'top', delay: 500});


// ---------------- Open Modal ----------------
openModalButtons.forEach(button => {
    button.addEventListener('click', () => {
        const modal = document.querySelector(button.dataset.modalTarget)
        openModal(modal)
    })
})

closeModalButtons.forEach(button => {
    button.addEventListener('click', () => {
        const modal = button.closest('.modal')
        closeModal(modal)
    })
})

function openModal(modal) {
    if (modal == null) return
    modal.classList.add('active')
    overlay.classList.add('active')
}

function closeModal(modal) {
    if (modal == null) return
    modal.classList.remove('active')
    overlay.classList.remove('active')
}

overlay.addEventListener('click', () => {
    console.log("test")
    closeModal(document.querySelector('.modal.active'));
})

// ---------------- Change Active Link ----------------

function activeLink() {
    let sections = document.querySelectorAll("section[id]");
    let passedSections = Array.from(sections).map((sct, i) => {
        return {
            y: sct.getBoundingClientRect().top - header.offsetHeight,
            id: i,
        };
    })
    .filter((sct) => sct.y <=0);

    let currSectionID = passedSections.at(-1).id-1;

    links.forEach(l => l.classList.remove("active"));
    if (currSectionID>=0) links[currSectionID].classList.add("active");
}

activeLink();
// ---------------- Email sender ----------------

form.addEventListener('submit', () => {
    emailjs.send("service_qo7pjlt","template_emzpff2",{
        from_name: document.getElementById("contact-name").value,
        email_id: document.getElementById("contact-email").value,
        message: document.getElementById("contact-message").value,
    })
    .then(() => {
        document.getElementById("contact-name").value = "";
        document.getElementById("contact-email").value = '';
        document.getElementById("contact-message").value = '';
        console.log('start');
        setTimeout(() => {
            console.log("koniec");
        }, 5000);
    }
    );
});

