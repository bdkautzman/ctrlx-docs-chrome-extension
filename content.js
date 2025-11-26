const observer = new MutationObserver((mutations) => {
    const el = document.querySelector(".objectlist-filter th:nth-child(2) .input-group .form-control")
    if (el !== null) {
        el.value = "English"
        const ev = new Event('change', {bubbles: true});
        el.dispatchEvent(ev)
    }
});

observer.observe(document.body, {childList: true, subtree: true});