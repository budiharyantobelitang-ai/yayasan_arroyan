// Menunggu seluruh dokumen HTML selesai dimuat
document.addEventListener("DOMContentLoaded", function () {
    
    // Fitur 1: Smooth Scroll untuk link yang mengarah ke ID internal (seperti #katalog)
    const links = document.querySelectorAll('a[href^="index.html#"]');
    
    for (const link of links) {
        link.addEventListener("click", function (e) {
            // Ambil ID tujuan dari atribut href
            const targetId = this.getAttribute("href").split("#")[1];
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                e.preventDefault();
                // Lakukan scroll halus menuju element target
                targetElement.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

                // Tutup menu navbar otomatis setelah diklik (khusus tampilan mobile/HP)
                const navbarToggler = document.querySelector(".navbar-toggler");
                const navbarCollapse = document.querySelector(".navbar-collapse");
                if (navbarCollapse.classList.contains("show")) {
                    navbarToggler.click();
                }
            }
        });
    }

    console.log("Script website PP Ar-Royyan siap digunakan!");
});