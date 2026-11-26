/*
 * Archived logo effect: Kinetic Scatter / Disperse
 *
 * Standalone reference copy of the original Davi Placco logo interaction.
 * The active implementation currently lives inline in index.html.
 */
(function initKineticBrandLogoLegacy() {
    const brandLogos = document.querySelectorAll('.brand-logo');
    const randomBetween = (min, max) => Math.random() * (max - min) + min;

    brandLogos.forEach((logo) => {
        const wrap = document.createElement('div');
        wrap.className = 'flex items-center relative gap-1.5';

        const firstName = document.createElement('div');
        firstName.className = 'flex text-white font-extralight tracking-[0.15em]';
        'DAVI'.split('').forEach((char) => {
            const span = document.createElement('span');
            span.className = 'frag-chr inline-block transition-all duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)]';
            span.textContent = char;
            span.style.setProperty('--tx', `${randomBetween(-35, 35)}px`);
            span.style.setProperty('--ty', `${randomBetween(-35, 35)}px`);
            span.style.setProperty('--tr', `${randomBetween(-60, 60)}deg`);
            firstName.appendChild(span);
        });

        const lastName = document.createElement('div');
        lastName.className = 'flex font-black tracking-tight';
        'PLACCO'.split('').forEach((char, index, chars) => {
            const span = document.createElement('span');
            const percentage = index * (100 / (chars.length - 1));
            span.className = 'frag-chr inline-block text-transparent bg-clip-text transition-all duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)]';
            span.style.backgroundImage = 'linear-gradient(to right, #0052ff, #93c5fd)';
            span.style.webkitBackgroundClip = 'text';
            span.style.backgroundSize = `${chars.length * 100}% 100%`;
            span.style.backgroundPosition = `${percentage}% 0`;
            span.textContent = char;
            span.style.setProperty('--tx', `${randomBetween(-35, 35)}px`);
            span.style.setProperty('--ty', `${randomBetween(-35, 35)}px`);
            span.style.setProperty('--tr', `${randomBetween(-60, 60)}deg`);
            lastName.appendChild(span);
        });

        wrap.append(firstName, lastName);
        logo.appendChild(wrap);

        logo.addEventListener('mouseenter', () => {
            logo.querySelectorAll('.frag-chr').forEach((element, index) => {
                const delay = index * 12;
                element.style.transitionDelay = `${delay}ms`;
                element.style.transform = `translate(${randomBetween(-40, 40)}px, ${randomBetween(-40, 40)}px) rotate(${randomBetween(-60, 60)}deg) scale(1.4)`;
                element.style.opacity = '0.35';
                element.style.filter = 'blur(4px)';
            });
        });

        logo.addEventListener('mouseleave', () => {
            const characters = logo.querySelectorAll('.frag-chr');
            characters.forEach((element, index) => {
                element.style.transitionDelay = `${(characters.length - 1 - index) * 12}ms`;
                element.style.transform = 'none';
                element.style.opacity = '1';
                element.style.filter = 'none';
            });
        });
    });
})();
