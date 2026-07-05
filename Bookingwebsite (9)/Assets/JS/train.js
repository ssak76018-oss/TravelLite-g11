/* ==========================================================
   BookEase / Travelite - Train Page Core Interaction Script
   ========================================================== */

document.addEventListener("DOMContentLoaded", function () {
    
    // ------------------------------------------------------
    // ១. មុខងារប្តូរប្រភេទដំណើរកម្សាន្ត (Trip Type Selection)
    // ------------------------------------------------------
    // គ្រប់គ្រងការចុចលើប៉ូតុង "ទៅមក" (Round Trip) និង "មួយជើង" (One Way)
    const tripTypeButtons = document.querySelectorAll(".trip-type button");

    tripTypeButtons.forEach(button => {
        button.addEventListener("click", function (e) {
            e.preventDefault(); // ការពារកុំឱ្យទំព័រដើរឡើងវិញ (Reload)

            // ស្វែងរកធាតុរួមក្រុម (Siblings) រួចដក Class 'active' ចេញ
            const parentGroup = this.parentElement;
            if (parentGroup) {
                parentGroup.querySelectorAll("button").forEach(btn => {
                    btn.classList.remove("active");
                });
            }

            // បន្ថែម Class 'active' ទៅលើប៉ូតុងដែលអ្នកប្រើប្រាស់បានចុច
            this.classList.add("active");
            
            console.log("ប្រភេទដំណើរកម្សាន្តដែលបានជ្រើសរើស៖ " + this.textContent.trim());
        });
    });

    // ------------------------------------------------------
    // ២. មុខងារប្តូរពណ៌របារម៉ឺនុយ (Dynamic Sticky Navbar Theme)
    // ------------------------------------------------------
    const navbar = document.querySelector(".navbar");

    function handleNavbarScroll() {
        if (!navbar) return;

        // នៅពេលអ្នកប្រើប្រាស់អូសទំព័រចុះក្រោមលើសពី 50 ភិចសែល (Pixels)
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
            navbar.classList.add("navbar-solid");
        } else {
            // នៅពេលត្រឡប់ទៅផ្នែកខាងលើបង្អស់វិញ ធ្វើឱ្យវាមានលក្ខណៈថ្លា (Transparent) ដូចដើម
            navbar.classList.remove("scrolled");
            navbar.classList.remove("navbar-solid");
        }
    }

    // ដំណើរការមុខងារផ្លាស់ប្តូរពណ៌ នៅពេលមានការ Scroll ទំព័រ
    window.addEventListener("scroll", handleNavbarScroll);
    
    // ត្រួតពិនិត្យភ្លាមៗពេលទំព័រត្រូវបាន Load (បង្ការករណីទំព័រស្ថិតនៅកណ្តាលស្រាប់ពេល Refresh)
    handleNavbarScroll();

});