document.addEventListener("DOMContentLoaded", function () {
    const headerHTML = `
        <header>
            <!-- Top Bar -->
            <div class="top-bar text-white">
                <div class="container-fluid px-4 d-flex justify-content-between align-items-center flex-wrap">
                    <div class="contact-info d-flex gap-3 align-items-center mb-2 mb-md-0">
                        <div class="d-flex align-items-center gap-2 contact-item" style="cursor: pointer;">
                            <span class="top-bar-icon"><i class="fas fa-phone-alt"></i></span>
                            <span>0435-2420730</span>
                        </div>
                        <div class="d-flex align-items-center gap-2 contact-item" style="cursor: pointer;">
                            <span class="top-bar-icon"><i class="fas fa-envelope"></i></span>
                            <span>ajcschool@gmail.com</span>
                        </div>
                    </div>
                    <div class="news-ticker d-none d-lg-flex align-items-center position-relative" style="max-width: 400px; padding-left: 70px;">
                        <div class="header-top-welcome">
                            <h4>News</h4>
                        </div>
                        <div class="news-marquee w-100">
                            <marquee behavior="scroll" direction="left" scrollamount="4" onmouseover="this.stop();" onmouseout="this.start();">
                                Admission open for 2025-26. Call: 0435-2420730
                            </marquee>
                        </div>
                    </div>
                    
                    <div class="top-actions d-flex align-items-center gap-3 top-auth-links">
                        <a href="#" class="d-flex align-items-center gap-1">
                            <i class="far fa-user"></i> Enquiry
                        </a>
                        <span class="text-white-50">|</span>
                        <a href="#" class="d-flex align-items-center gap-1">
                            <i class="far fa-user"></i> Admissions
                        </a>
                        <span class="text-white-50">|</span>
                        <a href="#" class="btn btn-mandatory rounded-pill">Mandatory Disclosure</a>
                    </div>
                </div>
            </div>

            <!-- Main Navbar -->
            <nav class="navbar navbar-expand-lg main-navbar sticky-top">
                <div class="container-fluid px-4">
                    <a class="navbar-brand d-flex align-items-center" href="index.html">
                        <!-- Logo Only -->
                        <img src="img/logo.png" alt="AJC Logo" style="height: 60px; width: auto;">
                    </a>
                    
                    <button class="navbar-toggler mobile-menu-btn d-lg-none" type="button" data-bs-toggle="offcanvas" data-bs-target="#mobileMenuOffcanvas" aria-controls="mobileMenuOffcanvas">
                        <i class="fas fa-bars"></i>
                    </button>
                    
                    <div class="collapse navbar-collapse justify-content-end d-none d-lg-block" id="navbarNav">
                        <ul class="navbar-nav gap-2">
                            <li class="nav-item">
                                <a class="nav-link" href="index.html">Home</a>
                            </li>
                            <li class="nav-item dropdown dropdown-hover">
                                <a class="nav-link dropdown-toggle" href="#" id="aboutDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    About
                                </a>
                                <ul class="dropdown-menu border-0 shadow-sm" aria-labelledby="aboutDropdown">
                                    <li><a class="dropdown-item" href="about-school.html">About School</a></li>
                                    <li><a class="dropdown-item" href="#">Correspondent Message</a></li>
                                    <li><a class="dropdown-item" href="#">Principal Desk</a></li>
                                    <li><a class="dropdown-item" href="#">Vision, Mission & Motto</a></li>
                                    <li><a class="dropdown-item" href="#">Core Values</a></li>
                                    <li><a class="dropdown-item" href="#">Why Choose</a></li>
                                </ul>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link" href="#">Facilities</a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link" href="#">Academics</a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link" href="#">Beyond The Classroom</a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link" href="#">Gallery</a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link" href="#">Careers</a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link" href="#">Contact</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>

            <!-- Mobile Offcanvas Menu -->
            <div class="offcanvas custom-offcanvas offcanvas-start" tabindex="-1" id="mobileMenuOffcanvas" aria-labelledby="mobileMenuLabel">
                <div class="offcanvas-header border-bottom position-relative">
                    <a class="navbar-brand d-flex align-items-center gap-2" href="index.html">
                        <!-- Desktop uses img only, Mobile offcanvas uses img + text as shown in screenshot -->
                        <img src="img/logo.png" alt="AJC Logo" class="school-logo-img" style="height: 50px;">
                        <div class="school-brand-text">
                            <h1 style="font-size: 1rem;">AJC ENGLISH SCHOOL</h1>
                            <p style="font-size: 0.5rem; line-height: 1.1;">CENTRAL BOARD OF SECONDARY EDUCATION<br>NEW DELHI</p>
                        </div>
                    </a>
                    <button type="button" class="btn-close-custom bg-danger text-white rounded-circle position-absolute top-50 start-100 translate-middle" data-bs-dismiss="offcanvas" aria-label="Close">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="offcanvas-body">
                    <ul class="mobile-nav-list list-unstyled m-0 p-0">
                        <li class="mobile-nav-item border-bottom">
                            <a href="index.html" class="d-flex align-items-center mobile-nav-link text-dark text-decoration-none py-3 fw-bold fs-5">
                                <i class="fas fa-chevron-right me-3 small"></i> Home
                            </a>
                        </li>
                        <li class="mobile-nav-item border-bottom">
                            <div class="d-flex align-items-center justify-content-between" data-bs-toggle="collapse" href="#aboutCollapse" role="button" aria-expanded="false" aria-controls="aboutCollapse">
                                <a href="#" class="d-flex align-items-center mobile-nav-link text-dark text-decoration-none py-3 fw-bold fs-5 w-100">
                                    <i class="fas fa-chevron-right me-3 small toggle-icon"></i> About
                                </a>
                                <button class="btn btn-sm btn-action expand-btn bg-success text-white rounded-circle"><i class="fas fa-plus"></i></button>
                            </div>
                            <div class="collapse" id="aboutCollapse">
                                <ul class="list-unstyled ms-4 p-0">
                                    <li><a class="d-flex align-items-center text-dark text-decoration-none py-2 fw-bold fs-6" href="about-school.html"><i class="fas fa-minus me-2 small"></i> About School</a></li>
                                    <li><a class="d-flex align-items-center text-dark text-decoration-none py-2 fw-bold fs-6" href="#"><i class="fas fa-minus me-2 small"></i> Correspondent Message</a></li>
                                    <li><a class="d-flex align-items-center text-dark text-decoration-none py-2 fw-bold fs-6" href="#"><i class="fas fa-minus me-2 small"></i> Principal Desk</a></li>
                                    <li><a class="d-flex align-items-center text-dark text-decoration-none py-2 fw-bold fs-6" href="#"><i class="fas fa-minus me-2 small"></i> Vision, Mission & Motto</a></li>
                                    <li><a class="d-flex align-items-center text-dark text-decoration-none py-2 fw-bold fs-6" href="#"><i class="fas fa-minus me-2 small"></i> Core Values</a></li>
                                    <li><a class="d-flex align-items-center text-dark text-decoration-none py-2 fw-bold fs-6" href="#"><i class="fas fa-minus me-2 small"></i> Why Choose</a></li>
                                </ul>
                            </div>
                        </li>
                        <li class="mobile-nav-item border-bottom">
                            <div class="d-flex align-items-center justify-content-between">
                                <a href="#" class="d-flex align-items-center mobile-nav-link text-dark text-decoration-none py-3 fw-bold fs-5 w-100">
                                    <i class="fas fa-chevron-right me-3 small"></i> Facilities
                                </a>
                                <button class="btn btn-sm btn-action expand-btn bg-success text-white rounded-circle"><i class="fas fa-plus"></i></button>
                            </div>
                        </li>
                        <li class="mobile-nav-item border-bottom">
                            <div class="d-flex align-items-center justify-content-between" data-bs-toggle="collapse" href="#academicsCollapse" role="button" aria-expanded="true" aria-controls="academicsCollapse">
                                <!-- Using actual colors from image: active item red -->
                                <a href="#" class="d-flex align-items-center mobile-nav-link text-danger text-decoration-none py-3 fw-bold fs-5 w-100">
                                    <i class="fas fa-chevron-down me-3 small"></i> Academics
                                </a>
                                <button class="btn btn-sm btn-action expand-btn bg-danger text-white rounded-circle"><i class="fas fa-minus"></i></button>
                            </div>
                            <div class="collapse show" id="academicsCollapse">
                                <ul class="list-unstyled ms-4 p-0">
                                    <li>
                                        <a class="d-flex align-items-center text-dark text-decoration-none py-2 fw-bold fs-6" href="#">
                                            <i class="fas fa-chevron-right me-3 small"></i> Curriculum
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </li>
                        <li class="mobile-nav-item border-bottom">
                            <a href="#" class="d-flex align-items-center mobile-nav-link text-dark text-decoration-none py-3 fw-bold fs-5">
                                <i class="fas fa-chevron-right me-3 small"></i> Beyond The Classroom
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </header>
    `;

    const container = document.getElementById("header-container");
    if (container) {
        container.innerHTML = headerHTML;
    }
});
