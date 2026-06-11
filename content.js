chrome.storage.local.get(["DocFilterEnabled"]).then((result) => {
    DocFilterEnabled = (result.DocFilterEnabled != null) ? result.DocFilterEnabled : false;
    if (DocFilterEnabled) {
        // Filter documentation
        const observer1 = new MutationObserver((mutations) => {
            // Sets language when browsing manual section 
            const el = document.querySelector(".objectlist-filter th:nth-child(2) .input-group .form-control")
            if (el !== null) {
                el.value = "English"
                const ev = new Event('change', {bubbles: true});
                el.dispatchEvent(ev);
            };
        });
        observer1.observe(document.body, {childList: true, subtree: true});
    }
});

chrome.storage.local.get(["SearchFilterEnabled"]).then((result) => {
    SearchFilterEnabled = (result.SearchFilterEnabled != null) ? result.SearchFilterEnabled : false;
    if (SearchFilterEnabled) {
        const observer2 = new MutationObserver((mutations) => {
            // Sets language when searching
            const el2 = document.querySelector("div[title='English'] div span");
            if (el2 !== null) {
                if (el2.classList.contains('glyphicon-unchecked')) {
                    el2.click();
                }
            };
        });
        observer2.observe(document.body, {childList: true, subtree: true});
    }
});

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// // Update extension GUI
// const docFilterCheck = document.getElementById('checkDocFilter');
// docFilterCheck.addEventListener('change', (e) => {
//     if (e.target.checked){
//         DocFilterEnabled = true;
//     }else {
//         DocFilterEnabled = false;
//     }
//     chrome.storage.local.set({ "DocFilterEnabled": DocFilterEnabled });
// });

// const searchFilterCheck = document.getElementById('checkSearchFilter');
// searchFilterCheck.addEventListener('change', (e) => {
//     console.log("user interaction");
//     if (e.target.checked){
//         DocFilterEnabled = true;
//     }else {
//         DocFilterEnabled = false;
//     }
//     chrome.storage.local.set({ "DocFilterEnabled": DocFilterEnabled });
// });




////////////// OLD OBSERVER //////////////////////
// // Filter documentation
// const observer1 = new MutationObserver((mutations) => {
//     // Sets language when browsing manual section 
//     const el = document.querySelector(".objectlist-filter th:nth-child(2) .input-group .form-control")
//     if (el !== null) {
//         el.value = "English"
//         const ev = new Event('change', {bubbles: true});
//         el.dispatchEvent(ev);
//     };

//     // Sets language when searching
//     const el2 = document.querySelector("div[title='English'] div span");
//     if (el2 !== null) {
//         // console.log("Found the English option: ");
//         // console.log(el2);
//         if (el2.classList.contains('glyphicon-unchecked')) {
//             el2.click();
//         }
//     };
// });

// observer1.observe(document.body, {childList: true, subtree: true});