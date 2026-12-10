
/*
  CEYLON TRAILS
  Main JavaScript

  Future functionality:
  - Mobile navigation
  - Smooth interactions
  - Gallery
  - Inquiry form validation
*/

console.log("Ceylon Trails website initialized.");


/* ========================================
   CEYLON TRAILS
   Main JavaScript
======================================== */


/* Mobile Navigation */

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {

    function closeMenu() {
        menuToggle.classList.remove("is-active");
        mainNav.classList.remove("is-open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    }

    menuToggle.addEventListener("click", () => {

        const isOpen = mainNav.classList.toggle("is-open");

        menuToggle.classList.toggle("is-active", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

    // Close menu after selecting a navigation link

    mainNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    // Close menu when clicking outside

    document.addEventListener("click", (event) => {

        const clickedInside =
            mainNav.contains(event.target) ||
            menuToggle.contains(event.target);

        if (!clickedInside) {
            closeMenu();
        }

    });

    // Close menu with Escape key

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {
            closeMenu();
        }

    });

}


/* Hero Background Video Controls */

const heroBackground = document.querySelector(".hero-background");
const heroVideo = document.getElementById("heroVideo");
const heroVideoToggle = document.getElementById("heroVideoToggle");

if (heroBackground && heroVideo && heroVideoToggle) {
    const toggleLabel = heroVideoToggle.querySelector(".video-toggle-label");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const YOUTUBE_ORIGIN = "https://www.youtube.com";
    let isPaused = reducedMotionQuery.matches;
    let readyFallbackTimer = null;

    function postYouTubeCommand(func) {
        if (!heroVideo.contentWindow) return;
        heroVideo.contentWindow.postMessage(
            JSON.stringify({ event: "command", func, args: [] }),
            YOUTUBE_ORIGIN
        );
    }

    function updateVideoToggleUI(paused) {
        heroBackground.classList.toggle("is-paused", paused);
        heroVideoToggle.dataset.state = paused ? "paused" : "playing";
        heroVideoToggle.setAttribute(
            "aria-label",
            paused ? "Play background video" : "Pause background video"
        );
        if (toggleLabel) {
            toggleLabel.textContent = paused ? "Play" : "Pause";
        }
    }

    function markVideoReadySoon() {
        clearTimeout(readyFallbackTimer);
        readyFallbackTimer = setTimeout(() => {
            if (!isPaused) {
                heroBackground.classList.add("is-video-ready");
            }
        }, 1200);
    }

    if (isPaused) {
        heroVideo.dataset.src = heroVideo.src;
        heroVideo.removeAttribute("src");
        updateVideoToggleUI(true);
    } else {
        updateVideoToggleUI(false);
    }

    heroVideo.addEventListener("load", () => {
        if (!heroVideo.getAttribute("src") || !heroVideo.contentWindow) return;
        heroVideo.contentWindow.postMessage(
            JSON.stringify({ event: "listening", id: 1 }),
            YOUTUBE_ORIGIN
        );
        if (!isPaused) {
            markVideoReadySoon();
        }
    });

    window.addEventListener("message", (event) => {
        if (event.origin !== YOUTUBE_ORIGIN || typeof event.data !== "string") return;
        try {
            const payload = JSON.parse(event.data);
            if (
                payload &&
                payload.event === "infoDelivery" &&
                payload.info &&
                payload.info.playerState === 1 &&
                !isPaused
            ) {
                clearTimeout(readyFallbackTimer);
                heroBackground.classList.add("is-video-ready");
            }
        } catch {
            // Ignore non-JSON postMessage payloads
        }
    });

    heroVideoToggle.addEventListener("click", () => {
        isPaused = !isPaused;
        updateVideoToggleUI(isPaused);

        if (isPaused) {
            clearTimeout(readyFallbackTimer);
            postYouTubeCommand("pauseVideo");
        } else {
            if (heroVideo.dataset.src && !heroVideo.getAttribute("src")) {
                heroVideo.src = heroVideo.dataset.src;
            } else {
                postYouTubeCommand("playVideo");
                markVideoReadySoon();
            }
        }
    });

    reducedMotionQuery.addEventListener("change", (event) => {
        if (event.matches && !isPaused) {
            isPaused = true;
            clearTimeout(readyFallbackTimer);
            updateVideoToggleUI(true);
            postYouTubeCommand("pauseVideo");
        }
    });
}


// Website initialized

console.log("Ceylon Trails website initialized.");


/* ========================================
   PHASE 04
   INQUIRY FORM
======================================== */

const inquiryForm = document.getElementById("inquiryForm");
const formMessage = document.getElementById("formMessage");

if (inquiryForm && formMessage) {

    inquiryForm.addEventListener("submit", (event) => {

        event.preventDefault();

        // Native browser validation
        if (!inquiryForm.checkValidity()) {
            inquiryForm.reportValidity();
            return;
        }

        // Portfolio demo response only
        formMessage.textContent =
            "Thank you! This is a demo form. Your enquiry has not been sent or stored.";

        formMessage.classList.remove("error");
        formMessage.classList.add("success");

        inquiryForm.reset();

    });

}

console.log("Ceylon Trails website initialized.");



/* ========================================
   PHASE 04.5 — INTERACTIVE SRI LANKA EXPLORER
======================================== */

(() => {
    const mapElement = document.getElementById("districtMap");
    if (!mapElement) return;

    const geoJsonUrl = "https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/LKA/ADM2/geoBoundaries-LKA-ADM2_simplified.geojson";
    const districtInfo = {
        "Colombo": { province: "Western", desc: "A lively gateway where colonial heritage, contemporary city life and coastal experiences meet.", places: ["Gangaramaya Temple", "Galle Face Green", "Colombo National Museum"], caption: "CITY & CULTURE", image: "photo-1590123732197-e7079d7c8f3e" },
        "Gampaha": { province: "Western", desc: "A varied region of coastal villages, wetlands, historic sites and easy-going local life.", places: ["Negombo Lagoon", "Negombo Beach", "Muthurajawela Wetlands"], caption: "COASTAL LIFE", image: "photo-1500375592092-40eb2168fd21" },
        "Kalutara": { province: "Western", desc: "Discover palm-fringed beaches, riverside scenery and the relaxed rhythm of Sri Lanka’s west coast.", places: ["Kalutara Bodhiya", "Richmond Castle", "Beruwala Beach"], caption: "TROPICAL COAST", image: "photo-1507525428034-b723cf961d3e" },
        "Kandy": { province: "Central", desc: "A cultural heartland of sacred heritage, forested hills and beautiful lake-side scenery.", places: ["Temple of the Tooth", "Kandy Lake", "Peradeniya Gardens"], caption: "CULTURAL HEARTLAND", image: "photo-1588598198321-9735fd5f9c1b" },
        "Matale": { province: "Central", desc: "A region of ancient heritage, dramatic rock landscapes and rural village life.", places: ["Sigiriya Rock Fortress", "Dambulla Cave Temple", "Pidurangala Rock"], caption: "ANCIENT KINGDOMS", image: "photo-1588598198321-9735fd5f9c1b" },
        "Nuwara Eliya": { province: "Central", desc: "Cool mountain air, rolling tea estates and misty highland landscapes define this hill-country escape.", places: ["Lake Gregory", "Horton Plains", "Pedro Tea Estate"], caption: "HILL COUNTRY", image: "photo-1544735716-392fe2489ffa" },
        "Galle": { province: "Southern", desc: "A southern coastal district shaped by ocean views, historic streets and laid-back beach towns.", places: ["Galle Fort", "Unawatuna Beach", "Japanese Peace Pagoda"], caption: "COASTAL HERITAGE", image: "photo-1533105079780-92b9be482077" },
        "Matara": { province: "Southern", desc: "Explore lively seaside towns, quiet coves and the southern coast’s rich cultural landmarks.", places: ["Dondra Lighthouse", "Polhena Beach", "Weherahena Temple"], caption: "SOUTHERN SHORE", image: "photo-1500375592092-40eb2168fd21" },
        "Hambantota": { province: "Southern", desc: "Wide-open landscapes, lagoons and wildlife-rich environments create a memorable southern journey.", places: ["Bundala National Park", "Kalametiya Bird Sanctuary", "Tangalle Coast"], caption: "WILDLIFE & WETLANDS", image: "photo-1516026672322-bc52d61a55d5" },
        "Jaffna": { province: "Northern", desc: "Discover a distinctive northern culture, colourful temples, island landscapes and remarkable local cuisine.", places: ["Nallur Kandaswamy Temple", "Jaffna Fort", "Casuarina Beach"], caption: "NORTHERN CULTURE", image: "photo-1519046904884-53103b34b206" },
        "Kilinochchi": { province: "Northern", desc: "A quieter northern landscape of lagoons, open countryside and meaningful cultural encounters.", places: ["Iranamadu Tank", "Elephant Pass", "Local village experiences"], caption: "NORTHERN LANDSCAPES", image: "photo-1500530855697-b586d89ba3ee" },
        "Mannar": { province: "Northern", desc: "An atmospheric coastal region known for wide horizons, island scenery and migratory birdlife.", places: ["Mannar Fort", "Baobab Tree", "Adam’s Bridge viewpoint"], caption: "ISLAND HORIZONS", image: "photo-1500375592092-40eb2168fd21" },
        "Mullaitivu": { province: "Northern", desc: "Remote beaches, lagoons and peaceful coastal scenery offer a different pace of travel.", places: ["Nayaru Lagoon", "Mullaitivu Beach", "Local coastal villages"], caption: "QUIET COASTLINES", image: "photo-1507525428034-b723cf961d3e" },
        "Vavuniya": { province: "Northern", desc: "A northern crossroads with reservoirs, rural landscapes and a rich mix of local traditions.", places: ["Madukanda Vihara", "Vavuniya Tank", "Local markets"], caption: "LOCAL DISCOVERIES", image: "photo-1500530855697-b586d89ba3ee" },
        "Batticaloa": { province: "Eastern", desc: "Lagoon-side life, long beaches and a distinctive eastern coastal culture await exploration.", places: ["Batticaloa Fort", "Kallady Bridge", "Pasikudah Beach"], caption: "EASTERN COAST", image: "photo-1500375592092-40eb2168fd21" },
        "Ampara": { province: "Eastern", desc: "From surf breaks to ancient Buddhist sites, Ampara brings together nature and heritage.", places: ["Arugam Bay", "Kumana National Park", "Muhudu Maha Viharaya"], caption: "SURF & WILDLIFE", image: "photo-1502680390469-be75c86b636f" },
        "Trincomalee": { province: "Eastern", desc: "A beautiful harbour, clear-water beaches and historic sites make this eastern district special.", places: ["Koneswaram Temple", "Nilaveli Beach", "Pigeon Island"], caption: "HARBOUR & BEACHES", image: "photo-1507525428034-b723cf961d3e" },
        "Kurunegala": { province: "North Western", desc: "A landscape of ancient rock temples, reservoirs and traditional rural towns.", places: ["Ridi Viharaya", "Yapahuwa", "Kurunegala Lake"], caption: "HERITAGE TRAILS", image: "photo-1548013146-72479768bada" },
        "Puttalam": { province: "North Western", desc: "Explore a striking mix of lagoons, fishing communities, dunes and coastal wildlife.", places: ["Kalpitiya", "Wilpattu National Park", "Anawilundawa Wetland"], caption: "LAGOONS & WILDLIFE", image: "photo-1500375592092-40eb2168fd21" },
        "Anuradhapura": { province: "North Central", desc: "Walk among monumental stupas, sacred sites and the remarkable legacy of an ancient kingdom.", places: ["Ruwanwelisaya", "Sri Maha Bodhi", "Jetavanaramaya"], caption: "ANCIENT CAPITAL", image: "photo-1606293926075-69a00db0b3f" },
        "Polonnaruwa": { province: "North Central", desc: "Explore an extraordinary ancient city surrounded by reservoirs and dry-zone landscapes.", places: ["Gal Vihara", "Parakrama Samudra", "Polonnaruwa Vatadage"], caption: "ANCIENT CITY", image: "photo-1606293926075-69a00db0b3f" },
        "Badulla": { province: "Uva", desc: "A highland district of tea country, waterfalls, mountain roads and scenic train journeys.", places: ["Dunhinda Falls", "Muthiyangana Temple", "Namunukula"], caption: "HIGHLAND ESCAPES", image: "photo-1544735716-392fe2489ffa" },
        "Monaragala": { province: "Uva", desc: "Discover wide rural landscapes, ancient monasteries and wildlife-rich dry-zone country.", places: ["Maligawila", "Yudaganawa", "Gal Oya National Park"], caption: "WILD SRI LANKA", image: "photo-1516026672322-bc52d61a55d5" },
        "Ratnapura": { province: "Sabaragamuwa", desc: "Known for gem heritage, rainforest scenery and access to some of the island’s most iconic peaks.", places: ["Sinharaja Forest Reserve", "Sri Pada access trails", "Bopath Ella"], caption: "RAINFOREST & GEMS", image: "photo-1448375240586-882707db888b" },
        "Kegalle": { province: "Sabaragamuwa", desc: "A green region of forested hills, riverside scenery and memorable nature encounters.", places: ["Pinnawala area", "Beligala Raja Maha Viharaya", "Kitulgala"], caption: "GREEN HIGHLANDS", image: "photo-1441974231531-c6227db76b6e" }
    };

    const provinceFilter = document.getElementById("provinceFilter");
    const detailProvince = document.getElementById("detailProvince");
    const detailName = document.getElementById("detailName");
    const detailDescription = document.getElementById("detailDescription");
    const detailImage = document.getElementById("detailImage");
    const detailImageCaption = document.getElementById("detailImageCaption");
    const detailPlaces = document.getElementById("detailPlaces");
    const detailCount = document.getElementById("detailCount");
    let mapFeatures = [];
    let selectedDistrict = "Matale";
    let mapSvg = null;
    let mapPaths = null;

    function updateDetails(name) {
        const item = districtInfo[name];
        if (!item) return;
        selectedDistrict = name;
        detailProvince.textContent = item.province + " Province";
        detailName.textContent = name;
        detailDescription.textContent = item.desc;
        detailImage.src = "https://images.unsplash.com/" + item.image + "?auto=format&fit=crop&w=1100&q=85";
        detailImage.alt = item.caption.toLowerCase() + " in " + name + " District, Sri Lanka";
        detailImageCaption.textContent = item.caption;
        detailPlaces.innerHTML = "";
        item.places.forEach(place => {
            const tag = document.createElement("span");
            tag.textContent = place;
            detailPlaces.appendChild(tag);
        });
        detailCount.textContent = String(item.places.length).padStart(2, "0") + " PICKS";
        if (mapPaths) {
            mapPaths.classed("is-selected", d => getDistrictName(d) === name);
            applyProvinceFilter();
        }
    }

    function getDistrictName(feature) {
        const p = feature.properties || {};
        const raw = p.ADM2_EN || p.shapeName || p.NAME_2 || p.name || p.NAME || p.district || "";
        return String(raw).replace(/\s+District$/i, "").trim();
    }

    function applyProvinceFilter() {
        if (!mapPaths) return;
        const province = provinceFilter.value;
        mapPaths.classed("is-muted", d => {
            const name = getDistrictName(d);
            return province !== "all" && districtInfo[name] && districtInfo[name].province !== province;
        });
    }



    function renderMap(geojson) {
        if (!window.d3 || !d3.geoMercator || !d3.geoPath) {
            throw new Error("Map drawing library unavailable");
        }

        // Fix GeoJSON polygon ring orientation for D3
        const correctedGeoJSON = JSON.parse(JSON.stringify(geojson));

        correctedGeoJSON.features.forEach(feature => {
            if (!feature.geometry) return;

            const geometry = feature.geometry;

            const polygons = geometry.type === "Polygon"
                ? [geometry.coordinates]
                : geometry.type === "MultiPolygon"
                    ? geometry.coordinates
                    : [];

            polygons.forEach(rings => {
                rings.forEach(ring => ring.reverse());
            });
        });

        // Keep only valid district features
        mapFeatures = correctedGeoJSON.features.filter(feature => {
            const name = getDistrictName(feature);

            return (
                name &&
                name !== "[unknown]" &&
                feature.geometry &&
                ["Polygon", "MultiPolygon"].includes(feature.geometry.type)
            );
        });

        if (mapFeatures.length !== 25) {
            console.warn("Expected 25 districts, found:", mapFeatures.length);
        }

        const width = 560;
        const height = 620;

        mapElement.innerHTML = "";

        const districtCollection = {
            type: "FeatureCollection",
            features: mapFeatures
        };

        // Fit the map using corrected district boundaries
        const projection = d3.geoMercator()
            .fitExtent(
                [[22, 18], [width - 22, height - 18]],
                districtCollection
            );

        const path = d3.geoPath().projection(projection);

        mapSvg = d3.select(mapElement)
            .append("svg")
            .attr("viewBox", `0 0 ${width} ${height}`)
            .attr("preserveAspectRatio", "xMidYMid meet")
            .attr("role", "img")
            .attr("aria-label", "Map showing the 25 districts of Sri Lanka");

        const mapGroup = mapSvg.append("g");

        mapPaths = mapGroup
            .selectAll("path")
            .data(mapFeatures)
            .join("path")
            .attr("class", d =>
                "district-shape" +
                (getDistrictName(d) === selectedDistrict ? " is-selected" : "")
            )
            .attr("d", d => path(d))
            .attr("tabindex", 0)
            .attr("role", "button")
            .attr("aria-label", d =>
                "Explore " + getDistrictName(d) + " District"
            )
            .on("click", (event, d) => {
                updateDetails(getDistrictName(d));
            })
            .on("keydown", (event, d) => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    updateDetails(getDistrictName(d));
                }
            });

        mapPaths.append("title")
            .text(d => getDistrictName(d));

        applyProvinceFilter();

        console.log("Map rendered successfully");
        console.log("Valid districts:", mapFeatures.length);
    }

    provinceFilter.addEventListener("change", () => {
        applyProvinceFilter();
        if (provinceFilter.value !== "all") {
            const first = mapFeatures.find(f => districtInfo[getDistrictName(f)]?.province === provinceFilter.value);
            if (first) updateDetails(getDistrictName(first));
        }
    });

    updateDetails(selectedDistrict);
    fetch(geoJsonUrl)
        .then(response => {
            if (!response.ok) throw new Error("District boundary data could not be loaded");
            return response.json();
        })
        .then(renderMap)
        .catch(() => {
            mapElement.innerHTML = '<div class="map-loading">The interactive map could not be initialized. Please reload the page. If the issue continues, check the browser console.<br><small>District information remains available through the province selector.</small></div>';
        });
})();



/* ========================================
   DESTINATIONS
   PINNED HORIZONTAL SCROLL STORYTELLING
======================================== */

(() => {

    const section = document.querySelector(".destinations-section");
    const sticky = document.querySelector(".destination-sticky");
    const viewport = document.querySelector(".destination-viewport");
    const slider = document.querySelector(".destination-slider");
    const track = document.querySelector(".destination-track");
    const progressFill = document.getElementById("destinationProgressFill");
    const currentCounter = document.getElementById("destinationCurrent");
    const prevBtn = document.querySelector('.destination-nav-btn[data-direction="previous"]');
    const nextBtn = document.querySelector('.destination-nav-btn[data-direction="next"]');

    if (!section || !sticky || !slider || !track) return;

    const slides = Array.from(track.querySelectorAll(".destination-card"));
    if (!slides.length) return;

    const desktopQuery = window.matchMedia("(min-width: 901px)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animationFrame = null;

    function isPinnedMode() {
        return desktopQuery.matches && !reducedMotionQuery.matches;
    }

    function updateScrollHints(progress, currentOffset, maxTravel) {
        const hasStart = maxTravel > 4 && currentOffset > 4;
        const hasEnd = maxTravel > 4 && currentOffset < maxTravel - 4;

        slider.classList.toggle("has-fade-start", hasStart);
        slider.classList.toggle("has-fade-end", hasEnd);

        if (progressFill) {
            const minFill = 1 / slides.length;
            const scale = minFill + (1 - minFill) * Math.max(0, Math.min(1, progress));
            progressFill.style.transform = `scaleX(${scale})`;
        }

        if (currentCounter) {
            const activeIdx = Math.min(
                slides.length - 1,
                Math.max(0, Math.round(progress * (slides.length - 1)))
            );
            currentCounter.textContent = String(activeIdx + 1).padStart(2, "0");
        }
    }

    function setupDestinationScroll() {
        const maxTravel = Math.max(0, track.scrollWidth - slider.clientWidth);

        if (!isPinnedMode()) {
            section.style.height = "auto";
            track.style.transform = "none";
            const progress = maxTravel > 0 ? slider.scrollLeft / maxTravel : 0;
            updateScrollHints(progress, slider.scrollLeft, maxTravel);
            return;
        }

        section.style.height = `${window.innerHeight + maxTravel}px`;
        updateDestinationPosition();
    }

    function updateDestinationPosition() {
        if (!isPinnedMode()) return;

        if (animationFrame) {
            cancelAnimationFrame(animationFrame);
        }

        animationFrame = requestAnimationFrame(() => {
            const sectionTop = section.getBoundingClientRect().top + window.scrollY;
            const scrollDistance = section.offsetHeight - sticky.offsetHeight;

            if (scrollDistance <= 0) return;

            const currentScroll = window.scrollY - sectionTop;
            const progress = Math.max(0, Math.min(1, currentScroll / scrollDistance));
            const maxTravel = Math.max(0, track.scrollWidth - slider.clientWidth);
            const translateX = maxTravel * progress;

            track.style.transform = `translate3d(${-translateX}px, 0, 0)`;
            updateScrollHints(progress, translateX, maxTravel);
        });
    }

    function stepCarousel(direction) {
        const maxTravel = Math.max(0, track.scrollWidth - slider.clientWidth);
        if (maxTravel <= 0) return;

        const cardStep = slides.length > 1
            ? slides[1].offsetLeft - slides[0].offsetLeft
            : slider.clientWidth;

        if (isPinnedMode()) {
            const sectionTop = section.getBoundingClientRect().top + window.scrollY;
            const scrollDistance = section.offsetHeight - sticky.offsetHeight;
            if (scrollDistance <= 0) return;

            const currentProgress = Math.max(
                0,
                Math.min(1, (window.scrollY - sectionTop) / scrollDistance)
            );
            const currentX = maxTravel * currentProgress;
            let targetX;

            if (direction === "next") {
                targetX = currentX >= maxTravel - 4 ? 0 : Math.min(maxTravel, currentX + cardStep);
            } else {
                targetX = currentX <= 4 ? maxTravel : Math.max(0, currentX - cardStep);
            }

            const targetScrollY = sectionTop + (targetX / maxTravel) * scrollDistance;
            window.scrollTo({ top: targetScrollY, behavior: "smooth" });
        } else {
            const currentX = slider.scrollLeft;
            let targetX;

            if (direction === "next") {
                targetX = currentX >= maxTravel - 4 ? 0 : Math.min(maxTravel, currentX + cardStep);
            } else {
                targetX = currentX <= 4 ? maxTravel : Math.max(0, currentX - cardStep);
            }

            slider.scrollTo({
                left: targetX,
                behavior: reducedMotionQuery.matches ? "auto" : "smooth"
            });
        }
    }

    if (prevBtn) {
        prevBtn.addEventListener("click", () => stepCarousel("previous"));
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", () => stepCarousel("next"));
    }

    (viewport || slider).addEventListener("keydown", (event) => {
        if (event.key === "ArrowRight") {
            event.preventDefault();
            stepCarousel("next");
        } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            stepCarousel("previous");
        }
    });

    slider.addEventListener(
        "scroll",
        () => {
            if (isPinnedMode()) return;
            const maxTravel = Math.max(0, track.scrollWidth - slider.clientWidth);
            const progress = maxTravel > 0 ? slider.scrollLeft / maxTravel : 0;
            updateScrollHints(progress, slider.scrollLeft, maxTravel);
        },
        { passive: true }
    );

    setupDestinationScroll();

    window.addEventListener("scroll", updateDestinationPosition, { passive: true });
    window.addEventListener("resize", setupDestinationScroll);
    desktopQuery.addEventListener("change", setupDestinationScroll);
    reducedMotionQuery.addEventListener("change", setupDestinationScroll);
    window.addEventListener("load", setupDestinationScroll);

    track.querySelectorAll("img").forEach((img) => {
        if (!img.complete) {
            img.addEventListener("load", setupDestinationScroll, { once: true });
        }
    });

})();


/* ========================================
   TRAVEL STATS COUNT-UP ANIMATION
======================================== */

(() => {

    const statsSection = document.querySelector(".travel-stats");

    if (!statsSection) return;

    const counters = statsSection.querySelectorAll(".stat-number");

    const animateCounter = (counter) => {

        const target = Number(counter.dataset.count);

        if (!Number.isFinite(target)) return;

        const duration = 1600;
        const startTime = performance.now();

        const update = (currentTime) => {

            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            const easedProgress = 1 - Math.pow(1 - progress, 4);

            counter.textContent = Math.floor(
                target * easedProgress
            ).toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                counter.textContent = target.toLocaleString();
            }

        };

        requestAnimationFrame(update);

    };

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                counters.forEach(animateCounter);

                observer.disconnect();

            }

        });

    }, {
        threshold: 0.4
    });

    observer.observe(statsSection);

})();

/* =========================================
   GUEST FEEDBACK - INFINITE VERTICAL LOOP
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    const track = document.querySelector(".feedback-track");

    if (!track) return;

    // Duplicate reviews for seamless scrolling
    const originalReviews = Array.from(track.children);

    originalReviews.forEach((review) => {
        const clone = review.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");

        // Remove duplicate IDs if any
        clone.removeAttribute("id");

        track.appendChild(clone);
    });
});
