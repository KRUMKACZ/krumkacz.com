(() => {
    const navigation = document.querySelector(".navigation-fixed-top");
    const menu = document.querySelector("#main-navigation");
    const toggle = document.querySelector(".menu-toggle");
    if (!navigation || !menu || !toggle) return;
    const sync = () => {
        const scrolled = window.scrollY > 0;
        navigation.classList.toggle("navigation-transparent", scrolled);
        menu.classList.toggle("navbarScroll", scrolled);
    };
    const setOpen = (open) => {
        menu.classList.toggle("is-open", open);
        toggle.setAttribute("aria-expanded", String(open));
    };
    toggle.addEventListener("click", () => setOpen(!menu.classList.contains("is-open")));
    menu.addEventListener("click", (event) => {
        if (event.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menu.classList.contains("is-open")) {
            setOpen(false);
            toggle.focus();
        }
    });
    window.matchMedia("(min-width: 992px)").addEventListener("change", () => setOpen(false));
    window.addEventListener("scroll", sync, { passive: true });
    sync();
})();
