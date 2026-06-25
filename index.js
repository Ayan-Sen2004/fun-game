const yesBtn = document.getElementById('y_btn');
const noBtn = document.getElementById('n_btn');
function moveButton() {
            // Calculate random positions within the visible screen area
            // Subtracting button dimensions so it doesn't go off-screen
            const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
            const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
            // Apply new coordinates and force absolute position so it escapes the container
            noBtn.style.position = 'fixed'; 
            noBtn.style.left = `${x}px`;
            noBtn.style.top = `${y}px`;
        }
        // Trigger on desktop hover
        noBtn.addEventListener('mouseenter', moveButton);

        // Trigger on mobile tap/touch
        noBtn.addEventListener('touchstart', (e) => {
            e.preventDefault(); // Prevents accidental clicking on mobile
            moveButton();
        });

        // --- YES BUTTON EVENT ---
        yesBtn.addEventListener('click', () => {
            // A tiny delay ensures the user sees the "tap" animation before the alert pops up
            setTimeout(() => {
                alert("Yehheee... Now we are best Friends... ❤️🚀");
            }, 150); 
        });
