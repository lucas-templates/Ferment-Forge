// Choose Your Craft Configurator
document.addEventListener('DOMContentLoaded', function() {
    const craftOptions = document.querySelectorAll('.craft-option');
    const fermentConfig = document.getElementById('ferment-config');
    const forgeConfig = document.getElementById('forge-config');

    // Handle craft selection
    craftOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove active class from all options
            craftOptions.forEach(opt => opt.classList.remove('active'));
            
            // Add active class to clicked option
            this.classList.add('active');
            
            // Show/hide config sections
            const craftType = this.getAttribute('data-craft');
            if (craftType === 'ferment') {
                fermentConfig.style.display = 'block';
                forgeConfig.style.display = 'none';
            } else {
                fermentConfig.style.display = 'none';
                forgeConfig.style.display = 'block';
            }
        });
    });

    // Handle kit selection buttons
    const craftButtons = document.querySelectorAll('.btn-craft');
    craftButtons.forEach(button => {
        button.addEventListener('click', function() {
            const configSection = this.closest('.craft-config');
            const selectedKit = configSection.querySelector('input[type="radio"]:checked');
            
            if (selectedKit) {
                const kitName = selectedKit.value;
                const kitLabel = selectedKit.nextElementSibling.textContent;
                
                // Show alert (in a real app, this would navigate to a checkout page)
                alert(`You've selected: ${kitLabel}\n\nThis would take you to the checkout page in a full implementation.`);
            }
        });
    });

    // Add some interactivity to gallery items
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const title = this.querySelector('h4').textContent;
            const author = this.querySelector('p').textContent;
            
            // In a real app, this would open a modal or navigate to a detail page
            console.log(`Viewing: ${title} ${author}`);
        });
    });
});

