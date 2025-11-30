// Progress tracking functionality
document.addEventListener('DOMContentLoaded', function() {
    // Get all checkboxes
    const checkboxes = document.querySelectorAll('.step-checkbox');
    const progressBar = document.getElementById('progressBar');
    const progressCount = document.getElementById('progressCount');
    const totalSteps = document.getElementById('totalSteps');
    
    if (checkboxes.length > 0 && progressBar && progressCount && totalSteps) {
        // Set total steps
        totalSteps.textContent = checkboxes.length;
        
        // Load saved progress from localStorage
        loadProgress();
        
        // Add event listeners to checkboxes
        checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', function() {
                saveProgress();
                updateProgressBar();
            });
        });
        
        // Initial progress bar update
        updateProgressBar();
    }
    
    function updateProgressBar() {
        const checked = document.querySelectorAll('.step-checkbox:checked').length;
        const total = checkboxes.length;
        const percentage = (checked / total) * 100;
        
        progressBar.style.width = percentage + '%';
        progressCount.textContent = checked;
        
        // Add completion animation
        if (checked === total) {
            progressBar.style.background = 'linear-gradient(90deg, #10b981, #059669)';
            showCompletionMessage();
        } else {
            progressBar.style.background = 'linear-gradient(90deg, #0064B1, #004d8a)';
        }
    }
    
    function saveProgress() {
        const progress = {};
        checkboxes.forEach(checkbox => {
            progress[checkbox.id] = checkbox.checked;
        });
        localStorage.setItem('figmaTutorialProgress', JSON.stringify(progress));
    }
    
    function loadProgress() {
        const saved = localStorage.getItem('figmaTutorialProgress');
        if (saved) {
            const progress = JSON.parse(saved);
            checkboxes.forEach(checkbox => {
                if (progress[checkbox.id]) {
                    checkbox.checked = true;
                }
            });
        }
    }
    
    function showCompletionMessage() {
        const completionBox = document.querySelector('.completion-box');
        if (completionBox && !completionBox.classList.contains('animate')) {
            completionBox.classList.add('animate');
            completionBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add "Back to Top" button
    createBackToTopButton();
});

function createBackToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '↑';
    button.className = 'back-to-top';
    button.title = 'Back to top';
    document.body.appendChild(button);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            button.classList.add('visible');
        } else {
            button.classList.remove('visible');
        }
    });
    
    // Scroll to top on click
    button.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Reset progress function (for testing or user reset)
function resetProgress() {
    if (confirm('Are you sure you want to reset your progress? This cannot be undone.')) {
        localStorage.removeItem('figmaTutorialProgress');
        document.querySelectorAll('.step-checkbox').forEach(checkbox => {
            checkbox.checked = false;
        });
        location.reload();
    }
}

// Print-friendly version
function printTutorial() {
    window.print();
}