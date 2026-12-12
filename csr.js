
function upDate(previewPic) {
    console.log('Image selected:', previewPic.alt);

    var imageDiv = document.getElementById('image');

    imageDiv.style.backgroundImage = 'url(' + previewPic.src + ')';
    imageDiv.textContent = previewPic.alt;
}

function undo() {
    console.log('Image reset');

    var imageDiv = document.getElementById('image');

    imageDiv.style.backgroundImage = "url('')";
    imageDiv.textContent = 'Hover over an image below to display here.';
}

// Add tabindex to all gallery images
function addTabIndex() {
    console.log('Adding tabindex attributes');

    var images = document.querySelectorAll('.preview');

    for (var i = 0; i < images.length; i++) {
        images[i].setAttribute('tabindex', '0');
    }
}

// Run when the page loads
window.onload = addTabIndex;
