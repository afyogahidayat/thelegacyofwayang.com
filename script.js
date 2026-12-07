
// WAYANG WEBSITE
// Main JavaScript

console.log("WAYANG WEBSITE READY!");

/* ==============================
   SCROLL REVEAL
============================== */

const revealElements = document.querySelectorAll(
    '.reveal, .reveal-left, .reveal-right'
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add('show');

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    observer.observe(element);
});
// PAGE TRANSITION

document.querySelectorAll('a[href]').forEach(link => {
    link.addEventListener('click', function(e) {
        const url = this.href;

        if (
            this.target === "_blank" ||
            this.hasAttribute("download") ||
            url.startsWith("javascript:") ||
            url.includes("#") && url.split("#")[0] === location.href.split("#")[0] ||
            e.ctrlKey || e.shiftKey || e.metaKey || e.altKey
        ) {
            return;
        }

        if (this.origin !== location.origin) return;

        e.preventDefault();

        document.body.classList.add("page-leaving");

        setTimeout(() => {
            window.location.href = url;
        }, 700);
    });
});
// GATOTKACA VOICE

const gatotkacaButton = document.getElementById("gatotkacaVoice");

if (gatotkacaButton) {
    const audio = new Audio("images/otot kawat tulang besi.mp3.mpeg");

    gatotkacaButton.addEventListener("click", () => {
        audio.currentTime = 0;
        audio.play();
    });
}
// BHINNEKA TUNGGAL IKA VOICE

const bhinnekaButton = document.getElementById("bhinnekaVoice");

if (bhinnekaButton) {
    const bhinnekaAudio = new Audio("images/kita adalah bhinneka tunggal ika.mpeg");

    bhinnekaButton.addEventListener("click", () => {
        bhinnekaAudio.pause();
        bhinnekaAudio.currentTime = 0;

        bhinnekaAudio.play().catch(error => {
            console.error("Audio gagal diputar:", error);
        });
    });
}
// TYPEWRITER SUNAN KALIJAGA

const typingParagraphs = document.querySelectorAll(".typing-text");

const typingObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            const paragraph = entry.target;
            const text = paragraph.textContent.trim();

            paragraph.textContent = "";

            [...text].forEach((char, index) => {
                const span = document.createElement("span");

                span.textContent = char === " " ? "\u00A0" : char;
                span.style.opacity = "0";
                span.style.animation = `writeText 0.01s forwards`;
                span.style.animationDelay = `${index * 0.015}s`;

                paragraph.appendChild(span);
            });

            typingObserver.unobserve(paragraph);
        }
    });
}, {
    threshold: 0.2
});

typingParagraphs.forEach((paragraph) => {
    typingObserver.observe(paragraph);
});
    threshold: 0.5

typingParagraphs.forEach((paragraph) => {
    typingObserver.observe(paragraph);
});



// VIDEO INTRO

const introScreen = document.getElementById("introScreen");
const introVideo = document.getElementById("introVideo");
const skipIntro = document.getElementById("skipIntro");

if (introScreen && introVideo) {

    let introClosed = false;

    function closeIntro() {

        if (introClosed) return;
        introClosed = true;

        introScreen.classList.add("hide-intro");
        introVideo.pause();

        // Jalankan animasi setelah video menghilang
        setTimeout(() => {
            document.body.classList.add("history-revealed");
        }, 800);
    }

    // Otomatis setelah video selesai
    introVideo.addEventListener("ended", closeIntro);

    // Tombol skip
    if (skipIntro) {
        skipIntro.addEventListener("click", closeIntro);
    }
}

// CARD SLIDE UP ON SCROLL

const elementCards = document.querySelectorAll(".elements-grid .element-card");

const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            const index = [...elementCards].indexOf(entry.target);

            setTimeout(() => {
                entry.target.classList.add("show");
            }, index * 180);

            cardObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

elementCards.forEach((card) => {
    cardObserver.observe(card);
});
/* ==========================================
   JS UNTUK 3D SLIDER UNSUR-UNSUR WAYANG
   ========================================== */
   document.addEventListener("DOMContentLoaded", function () {
    const elementsSwiper = new Swiper(".elements-swiper", {
      effect: "coverflow",
      grabCursor: true,
      centeredSlides: true,
      slidesPerView: "auto",
      initialSlide: 2,          
      loop: false,              
      rewind: false,            
      coverflowEffect: {
        rotate: 18,             
        stretch: -15,           
        depth: 140,             
        modifier: 1,
        slideShadows: false,    
      },
      pagination: {
        el: ".elements-swiper .swiper-pagination",
        clickable: true,
      },
      slideToClickedSlide: true, 
    });
  
    /* Logika Flip Card saat diklik */
    const cards = document.querySelectorAll(".element-card");
  
    cards.forEach(card => {
      card.addEventListener("click", function (e) {
        // Cek apakah kartu yang diklik adalah kartu yang sedang aktif di tengah
        if (this.classList.contains("swiper-slide-active")) {
          this.classList.toggle("is-flipped");
        }
      });
    });
  });

// RAMAWIJAYA SCROLL REVEAL

const ramawijayaSection = document.querySelector(".ramawijaya-story");

if (ramawijayaSection) {
    const ramawijayaObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                ramawijayaSection.classList.add("show-animation");
                ramawijayaObserver.unobserve(ramawijayaSection);
            }
        });
    }, {
        threshold: 0.2
    });

    ramawijayaObserver.observe(ramawijayaSection);
}

/* MAIN CHARACTERS SCROLL ANIMATION */

const mainCharacters = document.querySelector('.main-characters');

if (mainCharacters) {
    const mainCharactersObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                mainCharacters.classList.add('is-visible');
                mainCharactersObserver.unobserve(mainCharacters);
            }
        });
    }, {
        threshold: 0.2
    });

    mainCharactersObserver.observe(mainCharacters);
}

/* SUPPORTING CHARACTERS SCROLL ANIMATION */

const supportingCharacters = document.querySelector('.supporting-characters');

if (supportingCharacters) {
    const supportingObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                supportingCharacters.classList.add('is-visible');
                supportingObserver.unobserve(supportingCharacters);
            }
        });
    }, {
        threshold: 0.15
    });

    supportingObserver.observe(supportingCharacters);
}

/* PUNAKAWAN SCROLL ANIMATION */

const punakawanSection = document.querySelector('.punakawan-section');

if (punakawanSection) {
    const punakawanObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                punakawanSection.classList.add('is-visible');
                punakawanObserver.unobserve(punakawanSection);
            }
        });
    }, {
        threshold: 0.15
    });

    punakawanObserver.observe(punakawanSection);
}
