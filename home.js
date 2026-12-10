const statistics = document.getElementById("home-statistics");
const numbers = document.querySelectorAll(".stat-number[data-target]");

// Animate statistics when they enter the viewport

if (statistics && numbers.length &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

    numbers.forEach(number => {
        number.textContent = "0";
    });

    function animateNumber(number) {

        const target = Number(number.dataset.target);
        const duration = 1500;
        const start = performance.now();

        function update(now) {

            const progress = Math.min(
                (now - start) / duration, 1
            );

            const eased = 1 - Math.pow(1 - progress, 3);

            number.textContent = Math.round(
                target * eased
            ).toLocaleString("en-GB");

            if (progress < 1) {
                requestAnimationFrame(update);
            }

        }

        requestAnimationFrame(update);

    }

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(entries => {

            if (entries[0].isIntersecting) {

                numbers.forEach(animateNumber);

                observer.disconnect();

            }

        }, { threshold: 0.25 });

        observer.observe(statistics);

    } else {

        numbers.forEach(animateNumber);

    }

}
