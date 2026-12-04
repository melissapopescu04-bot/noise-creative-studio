const counters = document.querySelectorAll('.counter');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = Number(counter.getAttribute('data-target'));
            let current = 0;

            const updateCounter = () => {
               const increment = 1;

                if (current < target) {
                    current += increment;

                    if (current > target) {
                        current = target;
                    }

                    counter.textContent = current;
                    setTimeout(updateCounter, 180);
                }
            };

            updateCounter();
            observer.unobserve(counter);
        }
    });
});

counters.forEach(counter => {
    observer.observe(counter);
});