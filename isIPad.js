function isIPad() {
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;

    // Check for "iPad" in old user agents
    if (/iPad/i.test(userAgent)) {
        return true;
    }

    // Check for "iPhone", "iPad", or "iPod" in general user agent
    if (/iPhone|iPad|iPod/i.test(userAgent)) {
        // Exclude Windows phones
        return !window.MSStream;
    }

    // Check for iPadOS (MacIntel platform with touch events)
    if (navigator.maxTouchPoints > 0 && /MacIntel/.test(navigator.platform)) {
        return true;
    }

    return false;
}

// Example usage:
if (isIPad()) {
    ;
} else {
    console.log("This is not an iPad.");
}
