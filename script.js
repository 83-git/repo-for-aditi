
/* ============================= */
/* ELEMENTS */
/* ============================= */

const opening = document.getElementById("opening");
const photos = document.getElementById("photos");
const question = document.getElementById("question");
const yesScreen = document.getElementById("yesScreen");

const openButton = document.getElementById("openButton");

const backgroundMusic =
    document.getElementById("backgroundMusic");

const currentPhoto =
    document.getElementById("currentPhoto");

const photoNumber =
    document.getElementById("photoNumber");

const previousButton =
    document.getElementById("previousButton");

const nextButton =
    document.getElementById("nextButton");

const questionText =
    document.getElementById("questionText");

const questionSubtext =
    document.getElementById("questionSubtext");

const yesButton =
    document.getElementById("yesButton");

const noButton =
    document.getElementById("noButton");


/* ============================= */
/* SCREEN SWITCHING */
/* ============================= */

function showScreen(screen) {

    document.querySelectorAll(".screen").forEach(
        function (item) {

            item.classList.remove("active");

        }
    );

    screen.classList.add("active");
}


/* ============================= */
/* OPEN WEBSITE */
/* ============================= */

openButton.addEventListener("click", function () {

    /*
        Start music after user interaction.
        This avoids browser autoplay restrictions.
    */

    backgroundMusic.volume = 0.65;

    backgroundMusic.play().catch(function (error) {

        console.log("Music could not start:", error);

    });


    showScreen(photos);

});


/* ============================= */
/* PHOTO SLIDESHOW */
/* ============================= */

const totalPhotos = 6;

let currentPhotoIndex = 1;


function updatePhoto() {

    currentPhoto.style.opacity = "0";

    setTimeout(function () {

        currentPhoto.src =
            currentPhotoIndex + ".jpg";

        photoNumber.textContent =
            currentPhotoIndex + " / " + totalPhotos;

        currentPhoto.style.opacity = "1";

    }, 200);
}


/* NEXT PHOTO */

nextButton.addEventListener("click", function () {

    if (currentPhotoIndex < totalPhotos) {

        currentPhotoIndex++;

        updatePhoto();

    }
    else {

        /*
            After the final picture,
            move to the question.
        */

        showScreen(question);

    }

});


/* PREVIOUS PHOTO */

previousButton.addEventListener("click", function () {

    if (currentPhotoIndex > 1) {

        currentPhotoIndex--;

        updatePhoto();

    }

});


/* ============================= */
/* AUTO PHOTO SLIDESHOW */
/* ============================= */

let autoSlide = setInterval(function () {

    if (!photos.classList.contains("active")) {

        return;

    }

    if (currentPhotoIndex < totalPhotos) {

        currentPhotoIndex++;

        updatePhoto();

    }
    else {

        clearInterval(autoSlide);

        setTimeout(function () {

            showScreen(question);

        }, 1200);

    }

}, 3500);


/* ============================= */
/* NO BUTTON LOGIC */
/* ============================= */

let noAttempts = 0;


noButton.addEventListener("click", function () {

    noAttempts++;


    /*
        First NO
    */

    if (noAttempts === 1) {

        questionText.textContent =
            "Are you sure? 🥺";

        questionSubtext.textContent =
            "You really want to say no?";

        return;

    }


    /*
        Second NO
    */

    if (noAttempts === 2) {

        questionText.textContent =
            "Really sure? 😭";

        questionSubtext.textContent =
            "Think about it one more time...";

        return;

    }


    /*
        After second NO:
        make the button escape.
    */

    questionText.textContent =
        "You can't escape this easily 😌";

    questionSubtext.textContent =
        "Try catching the button...";

    moveNoButton();

});


/* ============================= */
/* MAKE NO BUTTON ESCAPE */
/* ============================= */

function moveNoButton() {

    const container = document.querySelector(".answer-area");

    const containerWidth = container.clientWidth;
    const containerHeight = container.clientHeight;

    const buttonWidth = noButton.offsetWidth;
    const buttonHeight = noButton.offsetHeight;

    const maxX = containerWidth - buttonWidth;
    const maxY = containerHeight - buttonHeight;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    // Very fast movement
    noButton.style.transition = "none";

    noButton.style.left = randomX + "px";
    noButton.style.top = randomY + "px";

    noButton.style.transform = "none";
}


/* ============================= */
/* NO BUTTON MOUSE ESCAPE */
/* ============================= */

noButton.addEventListener(
    "mouseenter",
    function () {

        if (noAttempts >= 2) {

            moveNoButton();

        }

    }
);


/* ============================= */
/* MOBILE TOUCH ESCAPE */
/* ============================= */

noButton.addEventListener(
    "touchstart",
    function () {

        if (noAttempts >= 2) {

            moveNoButton();

        }

    }
);


/* ============================= */
/* YES BUTTON */
/* ============================= */

yesButton.addEventListener("click", function () {

    showScreen(yesScreen);

});

