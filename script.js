
/* =====================================================
   GAADIDOCTOR JAVASCRIPT
===================================================== */


/* =====================================================
   MOBILE MENU
===================================================== */

function toggleMenu() {

    const navLinks = document.getElementById("navLinks");

    navLinks.classList.toggle("active");

}


/* Close mobile menu after clicking a link */

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        document
            .getElementById("navLinks")
            .classList.remove("active");

    });

});


/* =====================================================
   SMOOTH SCROLL
===================================================== */

function scrollToSection(sectionId) {

    const section = document.getElementById(sectionId);

    if (section) {

        section.scrollIntoView({
            behavior: "smooth"
        });

    }

}


/* =====================================================
   BOOKING MODAL
===================================================== */

function openBooking() {

    const modal = document.getElementById("bookingModal");

    modal.classList.add("show");

    document.body.style.overflow = "hidden";

}


function closeBooking() {

    const modal = document.getElementById("bookingModal");

    modal.classList.remove("show");

    document.body.style.overflow = "";

}


/* =====================================================
   LOGIN MODAL
===================================================== */

function openLogin() {

    document
        .getElementById("loginModal")
        .classList.add("show");

    document.body.style.overflow = "hidden";

}


function closeLogin() {

    document
        .getElementById("loginModal")
        .classList.remove("show");

    document.body.style.overflow = "";

}


/* =====================================================
   CLOSE MODALS WHEN CLICKING OUTSIDE
===================================================== */

document.addEventListener("click", function(event) {

    const bookingModal =
        document.getElementById("bookingModal");

    const loginModal =
        document.getElementById("loginModal");


    if (event.target === bookingModal) {

        closeBooking();

    }


    if (event.target === loginModal) {

        closeLogin();

    }

});


/* =====================================================
   QUICK BOOKING
===================================================== */

function quickBooking() {

    const brand =
        document.getElementById("quickBrand").value;

    const service =
        document.getElementById("quickService").value;

    const date =
        document.getElementById("quickDate").value;


    if (!brand) {

        showToast(
            "Please select your car brand.",
            "Attention"
        );

        return;

    }


    if (!service) {

        showToast(
            "Please select a service.",
            "Attention"
        );

        return;

    }


    if (!date) {

        showToast(
            "Please select your preferred date.",
            "Attention"
        );

        return;

    }


    openBooking();


    document.getElementById("bookingBrand").value =
        brand;

    document.getElementById("bookingService").value =
        service;

    document.getElementById("bookingDate").value =
        date;

}


/* =====================================================
   SELECT SERVICE
===================================================== */

function selectService(serviceName) {

    openBooking();

    document.getElementById("bookingService").value =
        serviceName;

}


/* =====================================================
   BOOKING FORM
===================================================== */

function submitBooking(event) {

    event.preventDefault();


    const name =
        document.getElementById("customerName").value.trim();

    const phone =
        document.getElementById("customerPhone").value.trim();

    const brand =
        document.getElementById("bookingBrand").value;

    const service =
        document.getElementById("bookingService").value;

    const date =
        document.getElementById("bookingDate").value;

    const time =
        document.getElementById("bookingTime").value;

    const location =
        document.getElementById("customerLocation").value.trim();


    /* Validate name */

    if (name.length < 2) {

        showToast(
            "Please enter a valid name.",
            "Attention"
        );

        return;

    }


    /* Validate mobile */

    const phonePattern = /^[6-9]\d{9}$/;

    if (!phonePattern.test(phone)) {

        showToast(
            "Please enter a valid 10-digit mobile number.",
            "Attention"
        );

        return;

    }


    /* Validate remaining fields */

    if (!brand ||
        !service ||
        !date ||
        !time ||
        !location) {

        showToast(
            "Please complete all booking details.",
            "Attention"
        );

        return;

    }


    /* Create booking object */

    const booking = {

        name: name,

        phone: phone,

        carBrand: brand,

        service: service,

        date: date,

        time: time,

        location: location,

        createdAt: new Date().toISOString()

    };


    /* Save demo booking locally */

    let bookings =
        JSON.parse(
            localStorage.getItem("gaadiDoctorBookings")
        ) || [];


    bookings.push(booking);


    localStorage.setItem(
        "gaadiDoctorBookings",
        JSON.stringify(bookings)
    );


    /* Close modal */

    closeBooking();


    /* Reset form */

    document
        .getElementById("bookingForm")
        .reset();


    /* Show confirmation */

    showToast(
        `Booking confirmed for ${service}.`,
        "Booking Successful"
    );


    console.log(
        "New GaadiDoctor Booking:",
        booking
    );

}


/* =====================================================
   LOGIN
===================================================== */

function loginUser(event) {

    event.preventDefault();


    const phone =
        document.getElementById("loginPhone").value.trim();

    const password =
        document.getElementById("loginPassword").value;


    const phonePattern = /^[6-9]\d{9}$/;


    if (!phonePattern.test(phone)) {

        showToast(
            "Please enter a valid mobile number.",
            "Attention"
        );

        return;

    }


    if (password.length < 4) {

        showToast(
            "Password must contain at least 4 characters.",
            "Attention"
        );

        return;

    }


    closeLogin();


    showToast(
        "Demo login successful.",
        "Welcome"
    );


    document
        .getElementById("loginPhone")
        .value = "";

    document
        .getElementById("loginPassword")
        .value = "";

}


/* =====================================================
   FAQ
===================================================== */

function toggleFAQ(button) {

    const currentItem =
        button.parentElement;


    const allItems =
        document.querySelectorAll(".faq-item");


    allItems.forEach(function(item) {

        if (item !== currentItem) {

            item.classList.remove("active");

            const icon =
                item.querySelector("button b");

            if (icon) {

                icon.textContent = "+";

            }

        }

    });


    currentItem.classList.toggle("active");


    const icon =
        button.querySelector("b");


    if (currentItem.classList.contains("active")) {

        icon.textContent = "−";

    } else {

        icon.textContent = "+";

    }

}


/* =====================================================
   TOAST
===================================================== */

let toastTimer;


function showToast(message, title = "Success") {

    const toast =
        document.getElementById("toast");

    const toastTitle =
        document.getElementById("toastTitle");

    const toastMessage =
        document.getElementById("toastMessage");


    toastTitle.textContent = title;

    toastMessage.textContent = message;


    toast.classList.add("show");


    clearTimeout(toastTimer);


    toastTimer = setTimeout(function() {

        toast.classList.remove("show");

    }, 3500);

}


/* =====================================================
   SET MINIMUM DATE
===================================================== */

function setMinimumDate() {

    const today =
        new Date().toISOString().split("T")[0];


    const quickDate =
        document.getElementById("quickDate");

    const bookingDate =
        document.getElementById("bookingDate");


    if (quickDate) {

        quickDate.min = today;

    }


    if (bookingDate) {

        bookingDate.min = today;

    }

}


setMinimumDate();


/* =====================================================
   PHONE INPUT
===================================================== */

document
    .getElementById("customerPhone")
    .addEventListener("input", function() {

        this.value =
            this.value.replace(/\D/g, "");

    });


document
    .getElementById("loginPhone")
    .addEventListener("input", function() {

        this.value =
            this.value.replace(/\D/g, "");

    });


/* =====================================================
   ESCAPE KEY
===================================================== */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeBooking();

        closeLogin();

    }

});


/* =====================================================
   PAGE LOAD
===================================================== */

window.addEventListener("load", function() {

    console.log(
        "🚗 GaadiDoctor website loaded successfully!"
    );

});