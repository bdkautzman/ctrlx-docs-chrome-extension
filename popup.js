// Set filter option for documents
const docFilterCheck = document.getElementById('checkDocFilter');
chrome.storage.local.get(['DocFilterEnabled']).then((result) => {
    docFilterCheck.checked = (result.DocFilterEnabled !== undefined) ? result.DocFilterEnabled : false;
});
docFilterCheck.addEventListener('change', (e) => {   
    chrome.storage.local.set({ DocFilterEnabled: e.target.checked });
    window.location.reload();
});

// Set filter option for search results
const searchFilterCheck = document.getElementById('checkSearchFilter');
chrome.storage.local.get(['SearchFilterEnabled']).then((result) => {
    searchFilterCheck.checked = (result.SearchFilterEnabled !== undefined) ? result.SearchFilterEnabled : false;
});
searchFilterCheck.addEventListener('change', (e) => {   
    chrome.storage.local.set({ SearchFilterEnabled: e.target.checked });
});