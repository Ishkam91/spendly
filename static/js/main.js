// main.js — students will add JavaScript here as features are built

// "See how it works" video modal ------------------------------------
(function () {
    const openTriggers = document.querySelectorAll("[data-video-modal-open]");
    let activeModal = null;

    function openModal(modal) {
        activeModal = modal;
        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    function closeModal(modal) {
        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
        activeModal = null;
    }

    openTriggers.forEach((trigger) => {
        trigger.addEventListener("click", () => {
            const modal = document.getElementById(trigger.dataset.videoModalOpen);
            if (modal) openModal(modal);
        });
    });

    document.querySelectorAll("[data-video-modal-close]").forEach((closer) => {
        closer.addEventListener("click", () => {
            const modal = closer.closest(".video-modal");
            if (modal) closeModal(modal);
        });
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && activeModal) closeModal(activeModal);
    });
})();
