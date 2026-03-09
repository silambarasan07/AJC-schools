document.addEventListener("DOMContentLoaded", function () {
    const footerHTML = `
        <footer class="custom-footer pt-5">
            <div class="container custom-footer-main pb-4">
                <div class="row g-4">
                    <!-- Column 1: About Us -->
                    <div class="col-lg-4 col-md-6 mb-4">
                        <h4 class="footer-title position-relative mb-4 pb-2 border-bottom border-warning border-3 d-inline-block text-white">About Us</h4>
                        <p class="footer-text mt-2 text-white" style="line-height: 1.8; font-size: 0.95rem;">
                            AJC English School was founded with a noble vision to raise future leaders with exceptional academic achievements and unwavering character. Inspired by a strong commitment to serve humanity, the school is the fulfilment of the dream envisioned by its founder, Pastor C. Gnanadas.
                        </p>
                    </div>
                    
                    <!-- Column 2: Useful Links -->
                    <div class="col-lg-2 col-md-6 mb-4">
                        <h4 class="footer-title position-relative mb-4 pb-2 border-bottom border-warning border-3 d-inline-block text-white">Useful Links</h4>
                        <ul class="list-unstyled footer-links mt-2">
                            <li class="mb-3">
                                <a href="#" class="text-white text-decoration-none d-flex align-items-center useful-link hover-theme">
                                    <i class="fas fa-gem text-warning me-2" style="font-size: 0.6rem;"></i> Profile
                                </a>
                            </li>
                            <li class="mb-3">
                                <a href="#" class="text-white text-decoration-none d-flex align-items-center useful-link hover-theme">
                                    <i class="fas fa-gem text-warning me-2" style="font-size: 0.6rem;"></i> Curriculum
                                </a>
                            </li>
                            <li class="mb-3">
                                <a href="#" class="text-white text-decoration-none d-flex align-items-center useful-link hover-theme">
                                    <i class="fas fa-gem text-warning me-2" style="font-size: 0.6rem;"></i> School Timing
                                </a>
                            </li>
                            <li class="mb-3">
                                <a href="#" class="text-white text-decoration-none d-flex align-items-center useful-link hover-theme">
                                    <i class="fas fa-gem text-warning me-2" style="font-size: 0.6rem;"></i> School Rules
                                </a>
                            </li>
                            <li class="mb-3">
                                <a href="#" class="text-white text-decoration-none d-flex align-items-center useful-link hover-theme">
                                    <i class="fas fa-gem text-warning me-2" style="font-size: 0.6rem;"></i> Uniform
                                </a>
                            </li>
                            <li class="mb-3">
                                <a href="#" class="text-white text-decoration-none d-flex align-items-center useful-link hover-theme">
                                    <i class="fas fa-gem text-warning me-2" style="font-size: 0.6rem;"></i> Contact Us
                                </a>
                            </li>
                        </ul>
                    </div>

                    <!-- Column 3: QR Code -->
                    <div class="col-lg-3 col-md-6 mb-4 text-center text-md-start">
                        <h4 class="footer-title position-relative mb-4 pb-2 text-white">QR Code</h4>
                        <div class="bg-white p-2 d-inline-block shadow-sm">
                            <img src="img/qr.png" alt="Scan QR Code" class="img-fluid" style="width: 150px; height: 150px;">
                        </div>
                    </div>

                    <!-- Column 4: Get In Touch -->
                    <div class="col-lg-3 col-md-6 mb-4">
                        <h4 class="footer-title position-relative mb-4 pb-2 text-white">Get In Touch</h4>
                        <ul class="list-unstyled contact-info-list mt-2">
                            <li class="d-flex align-items-start mb-4">
                                <div class="bg-warning text-dark rounded-circle d-flex justify-content-center align-items-center flex-shrink-0 me-3 shadow-sm" style="width: 40px; height: 40px;">
                                    <i class="fas fa-map-marker-alt"></i>
                                </div>
                                <div class="text-white" style="font-size: 0.95rem;">
                                    12, LBS Road, Kumbakonam,<br>Thanjavur, Tamilnadu - 612001
                                </div>
                            </li>
                            <li class="d-flex align-items-start mb-4">
                                <div class="bg-warning text-dark rounded-circle d-flex justify-content-center align-items-center flex-shrink-0 me-3 shadow-sm" style="width: 40px; height: 40px;">
                                    <i class="fas fa-phone-alt"></i>
                                </div>
                                <div class="text-white" style="font-size: 0.95rem;">
                                    0435-2420730 / 0435-2433968<br>0435-2430983
                                </div>
                            </li>
                            <li class="d-flex align-items-center">
                                <div class="bg-warning text-dark rounded-circle d-flex justify-content-center align-items-center flex-shrink-0 me-3 shadow-sm" style="width: 40px; height: 40px;">
                                    <i class="far fa-envelope"></i>
                                </div>
                                <div class="text-white" style="font-size: 0.95rem;">
                                    ajcschool@gmail.com
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <!-- Bottom Red Banner (Copyright & Socials) -->
            <div class="footer-bottom py-3 position-relative" style="background-color: var(--danger-red);">
                <div class="container d-flex flex-column flex-md-row align-items-center justify-content-between">
                    <div class="copyright-text text-white text-center text-md-start mb-3 mb-md-0 d-flex flex-wrap align-items-center justify-content-center justify-content-md-start gap-2" style="font-size: 0.9rem;">
                        &copy; 2025 <a href="https://ajcschool.com/" target="_blank" class="footer-school-link">AJC English School</a>. All Rights Reserved. Designed by 
                        <a href="https://www.aspiratechnology.in/" target="_blank" rel="noopener">
                            <img src="img/aspira.jpg" alt="Aspira Technology" class=" bg-white ms-1" style="height: 30px;">
                        </a>
                    </div>
                    
                    <div class="social-links d-flex gap-3 px-3">
                        <a href="#" class="footer-social-icon" aria-label="YouTube">
                            <i class="fab fa-youtube"></i>
                        </a>
                        <a href="#" class="footer-social-icon" aria-label="Facebook">
                            <i class="fab fa-facebook-f"></i>
                        </a>
                        <a href="#" class="footer-social-icon" aria-label="Instagram">
                            <i class="fab fa-instagram"></i>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    `;

    const container = document.getElementById("footer-container");
    if (container) {
        container.innerHTML = footerHTML;
    }
});
