 function toggleFaq(el) {
            const item = el.parentElement,
                was = item.classList.contains('open');
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
            if (!was) item.classList.add('open');
        }

        function openTab(idx) {
            const tabs = document.querySelectorAll('.form-tab');
            const panels = document.querySelectorAll('.form-panel');
            tabs.forEach(t => t.classList.remove('active'));
            panels.forEach(p => p.classList.remove('active'));
            tabs[idx].classList.add('active');
            document.getElementById('tab' + idx).classList.add('active');
            document.getElementById('apply').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }

        function handleSubmit(e, msgId) {
            e.preventDefault();
            document.getElementById(msgId).style.display = 'block';
            e.target.querySelectorAll('input,textarea,button').forEach(el => el.disabled = true);
        }
        const obs = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    e.target.classList.add('revealed');
                    obs.unobserve(e.target);
                }
            });
        }, {
            threshold: 0.07
        });
        document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
        const secs = document.querySelectorAll('section[id]');
        window.addEventListener('scroll', () => {
            let cur = '';
            secs.forEach(s => {
                if (window.scrollY >= s.offsetTop - 90) cur = s.id;
            });
            document.querySelectorAll('.nav-links a').forEach(a => {
                a.style.color = a.getAttribute('href') === '#' + cur ? '#fff' : '';
            });
        });