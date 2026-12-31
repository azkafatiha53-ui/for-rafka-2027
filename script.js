
/* ==================================
   FOR RAFKA - PERSONAL LETTER
================================== */

const openButton =
    document.getElementById("openButton");

const envelope =
    document.getElementById("envelope");

const envelopeBox =
    document.getElementById("envelopeBox");

const letterSection =
    document.getElementById("letterSection");

const typedMessage =
    document.getElementById("typedMessage");

const shareButton =
    document.getElementById("shareButton");


/* PESAN PRIBADI MAKAYLA UNTUK RAFKA */

const message = `HAIII SAYANG, atau hai Rafka 😊

selamat tahun baru, ya. aku berharap di tahun 2027 ini kita masing-masing bisa tumbuh menjadi pribadi yang lebih baik. aku menjadi lebih baik dengan segala kekuranganku, dan kamu juga menjadi lebih baik dengan segala hal yang perlu kamu perbaiki.

mungkin, ini akan menjadi pesan terakhir yang aku kirimkan buat kamu. sebelum semuanya benar-benar selesai, aku cuma ingin mengucapkan terima kasih karena pernah menjadi bagian dari hidup aku. kamu adalah laki-laki yang membuat aku kembali merasakan bagaimana rasanya disayang, dihargai, diperlakukan dengan lembut, dimanjakan tanpa harus meminta, dan dicintai dengan begitu tulus. dengan kamu, aku pernah merasa menjadi seseorang yang berarti di hidup orang lain. kamu membuat aku ingat bagaimana rasanya diperjuangkan, diusahakan, dan dibuat merasa istimewa tanpa harus mempertanyakan apakah aku memang layak mendapatkan semua itu.

kalau bukan karena kamu, mungkin aku nggak akan pernah tahu bahwa rasanya bisa seindah itu ketika seseorang benar-benar memperlakukan kita dengan penuh kasih sayang. dan untuk semua hal baik yang pernah kamu berikan, aku benar-benar berterima kasih.

aku bahkan cuma punya satu keinginan sederhana buat kamu, yaitu "jangan pindah sekolah, ya." hehe. Walaupun aku tahu keinginan itu mungkin nggak akan bisa dikabulkan, nggak apa-apa. anggap saja itu salah satu harapan terakhir yang masih ingin aku sampaikan ke kamu.

tapi, di balik semua kenangan indah itu, ada juga hal yang cukup menyakitkan buat aku. dariri kejadian kemarin, ketika aku merasa diperlakukan seolah-olah perasaan aku bukan sesuatu yang perlu dijaga, aku sampai bertanya tanya ke diri aku sendiri, "Kenapa aku bisa diperlakukan sejahat itu oleh seseorang yang sebelumnya membuat aku merasa begitu dicintai?"

ya dari kejadian itu, aku jadi banyak berpikir dan mencoba memahami semuanya. aku sadar bahwa ternyata masih banyak kekurangan dalam diri aku. masih banyak hal yang harus aku perbaiki, masih banyak sikap yang mungkin tanpa sadar dam sadar pernah menyakiti kamu. aku sadar aku bukan seseorang yang sempurna. akuu mungkin belum secantik yang kamu harapkan, belum sebaik yang seharusnya, belum sepintar yang kamu inginkan, dan mungkin masih belum bisa menjadi seseorang yang bisa kamu banggakan. aku juga masih punya banyak keterbatasan dan kekurangan yang harus aku benahi. tapi satu hal yang aku harap kamu mengerti, aku juga punya perasaan yang seharusnya bisa kamu jaga. aku mungkin punya banyak kekurangan, tetapi bukan berarti aku pantas diperlakukan dengan cara yang menyakitkan. aku juga ingin dihargai, dimengerti, dan diperlakukan dengan baik, sama seperti bagaimana aku pernah merasa begitu bahagia ketika kamu melakukan semua itu untuk aku.

dan sejuta maaf dari aku untuk semua kesalahan yang pernah aku lakukan selama kita saling mengenal. maaf kalau ada perkataan, sikap, atau tindakan aku yang pernah membuat kamu kecewa, terluka, atau merasa tidak nyaman. aku nggak pernah bermaksud menjadi seseorang yang membawa luka buat kamu. sku nggak tahu bagaimana nantinya jalan kita masing-masing, apakah masih akan saling menyapa atau justru menjadi dua orang yang hanya saling mengenal dari kejauhan. tapi aku harap, apa pun yang terjadi setelah ini, kita bisa sama-sama belajar dari semuanya. aku masih ingin bersama kamu, jujur. masih ada bagian dari diri aku yang berharap semuanya bisa kembali seperti dulu. tapi aku juga mulai mengerti bahwa menyayangi seseorang bukan berarti harus memaksanya untuk tetap tinggal. terima kasih sudah pernah menjadi bagian yang indah dalam hidup aku, raafka. Semoga di tahun 2027 kamu menemukan banyak kebahagiaan, menjadi pribadi yang lebih dewasa, dan belajar menjaga perasaan orang-orang yang menyayangimu.

jaga diri baik-baik, ya. semoga semua hal baik selalu menemukan jalan untuk datang ke hidup kamu. I LOVE YOU 🤍`;


/* OPEN LETTER */

let opened = false;

function openLetter() {

    if (opened) return;

    opened = true;

    envelopeBox.classList.add("open");

    startMusic();

    launchFireworks();

    setTimeout(() => {

        letterSection.style.display = "block";

        typeWriter(message, typedMessage, 12);

        letterSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }, 900);

}


/* TYPEWRITER ANIMATION */

function typeWriter(text, element, speed = 12) {

    let index = 0;

    function write() {

        if (index >= text.length) return;

        element.textContent += text.charAt(index);

        const currentChar = text.charAt(index);

        index++;

        let delay = speed;

        if (currentChar === "\n") {
            delay = 100;
        }

        setTimeout(write, delay);

    }

    write();

}


/* BUTTON EVENTS */

openButton.addEventListener("click", openLetter);

envelope.addEventListener("click", openLetter);


/* WHATSAPP SHARE */

shareButton.addEventListener("click", () => {

    const whatsappMessage =
        "A little message for Rafka ❤️\n\n" +
        message +
        "\n\n— Makayla Sabreena Azzahra";

    const whatsappURL =
        "https://wa.me/?text=" +
        encodeURIComponent(whatsappMessage);

    window.open(whatsappURL, "_blank");

});


/* FLOATING PARTICLES */

const particleContainer =
    document.getElementById("particles");

for (let i = 0; i < 45; i++) {

    const particle =
        document.createElement("span");

    particle.className = "particle";

    particle.style.left =
        Math.random() * 100 + "%";

    particle.style.animationDuration =
        (5 + Math.random() * 10) + "s";

    particle.style.animationDelay =
        Math.random() * 10 + "s";

    particleContainer.appendChild(particle);

}
