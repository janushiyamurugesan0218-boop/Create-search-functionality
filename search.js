document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('search-input');
    const directoryList = document.getElementById('directory-list');
    const listItems = directoryList.getElementsByClassName('list-item');
    const emptyStateNotice = document.getElementById('empty-state-notice');

    // 1. Cache the original raw string data text array mapping structures
    const itemsDatasetArray = Array.from(listItems).map(item => item.textContent);

    // 2. Real-Time Input Interceptor Event Loop Function
    searchInput.addEventListener('input', (e) => {
        const queryText = e.target.value.trim().toLowerCase();
        let activeMatchCounter = 0;

        // Loop through item array configurations elements references
        for (let i = 0; i < listItems.length; i++) {
            const currentItemDOM = listItems[i];
            const originalRawText = itemsDatasetArray[i];

            if (queryText === '') {
                // If search path is blank, drop custom text layouts changes and show the element
                currentItemDOM.innerHTML = originalRawText;
                currentItemDOM.style.display = 'block';
                activeMatchCounter++;
            } 
            else if (originalRawText.toLowerCase().includes(queryText)) {
                // Match Found: Display row layout element tracking blocks
                currentItemDOM.style.display = 'block';
                activeMatchCounter++;

                // 3. Optional: Inject highlighting marks wrapping text matches dynamically
                const matchRegexPattern = new RegExp(`(${escapeRegExp(queryText)})`, 'gi');
                currentItemDOM.innerHTML = originalRawText.replace(matchRegexPattern, '<mark>$1</mark>');
            } 
            else {
                // No match: Hide layout tree row from view grid
                currentItemDOM.style.display = 'none';
            }
        }

        // 4. Toggle empty layout notification visibility bounds
        if (activeMatchCounter === 0) {
            emptyStateNotice.style.display = 'block';
        } else {
            emptyStateNotice.style.display = 'none';
        }
    });

    // Helper utility to safely parse user query inputs without breaking internal Regex constraints
    function escapeRegExp(string) {
        return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }
});