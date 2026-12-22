function addVerse() {
    const sidebarBottom = document.querySelector(".sidebar-bottom");
    if (!sidebarBottom) {
        // Retry if sidebar not yet rendered
        setTimeout(addVerse, 50);
        return;
    }

    if (sidebarBottom.querySelector(".sidebar-verse")) return;

    // Div wrapper
    const verseWrapper = document.createElement("div");
    verseWrapper.className = "sidebar-verse-wrapper w-100 d-flex justify-content-center mt-2";

    // Verse reference (tabindex lets keyboard and touch users open the popup)
    const verse = document.createElement("span");
    verse.className = "sidebar-verse";
    verse.tabIndex = 0;
    verse.textContent = "Colossians 1:13-14";
    verse.setAttribute("aria-describedby", "sidebar-verse-text");

    // Verse text, shown on hover, focus or tap (styled in assets/css/extrastyle.css)
    const verseText = document.createElement("span");
    verseText.id = "sidebar-verse-text";
    verseText.className = "sidebar-verse-text";
    verseText.setAttribute("role", "tooltip");
    verseText.textContent = "He has delivered us from the power of darkness and conveyed us into the kingdom of the Son of His love, in whom we have redemption through His blood, the forgiveness of sins.";

    verseWrapper.appendChild(verse);
    verseWrapper.appendChild(verseText);
    sidebarBottom.appendChild(verseWrapper);
}

// Start when DOM ready
document.addEventListener("DOMContentLoaded", addVerse);