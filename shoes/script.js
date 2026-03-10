// Function to show the modal
window.onload = function() {
    if (!sessionStorage.getItem('modalShown')) {
        setTimeout(() => {
            document.getElementById('newsletter-modal').style.display = 'flex';
        }, 3000); // 3-second delay for better UX
    }
};

// Function to close the modal
function closeModal() {
    document.getElementById('newsletter-modal').style.display = 'none';
    sessionStorage.setItem('modalShown', 'true'); // Save state so it doesn't pop up again
}

// Parallax Effect (Keep the existing code from before)
document.addEventListener("mousemove", (e) => {
    const shoes = document.querySelectorAll('.floating-shoe');
    const x = (window.innerWidth / 2 - e.pageX) / 20;
    const y = (window.innerHeight / 2 - e.pageY) / 20;

    shoes.forEach((shoe, index) => {
        const speed = (index + 1) * 0.7;
        shoe.style.transform = `translate(${x * speed}px, ${y * speed}px) rotate(${x/2}deg)`;
    });
});
// ShoeDataService.js
const ShoeDataService = {
  getShoeDetails: function() {
    return {
      title: "REDEFINE THE GROUND YOU WALK ON",
      description: "Experience bio-fabricated comfort and 3D-scanned precision.",
      videoUrl: "https://path-to-your-animation.mp4",
      accentColor: "#00e5ff"
    };
  },

  init: function() {
    const data = this.getShoeDetails();
    const videoElement = document.getElementById('shoe-animation');
    
    // Inject video source dynamically
    if (videoElement) {
      videoElement.querySelector('source').src = data.videoUrl;
      videoElement.load();
    }
    
    console.log("Shoe Animation Service Initialized.");
  }
};

// Initialize the service when the page loads
document.addEventListener('DOMContentLoaded', () => {
  ShoeDataService.init();
});
// Shoe Service Controller
const ShoeService = {
    // Function to change the shoe video/animation source
    updateHeroVideo: function(newVideoPath) {
        const videoElement = document.querySelector('.shoe-video');
        const source = videoElement.querySelector('source');
        
        if (videoElement && source) {
            source.src = newVideoPath;
            videoElement.load(); // Reloads the video with the new source
            videoElement.play();
        }
    }
};

// Example usage: Initialize any video-related logic on load
document.addEventListener('DOMContentLoaded', () => {
    console.log("SOLESPHERE Animation Service Active");
});
