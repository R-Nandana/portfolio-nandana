/*!
* Start Bootstrap - Personal v1.0.1 (https://startbootstrap.com/template-overviews/personal)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-personal/blob/master/LICENSE)
*/
// Motions and small UI animations for the portfolio
// Adds: smooth scroll, reveal-on-scroll, hover lift for project cards, back-to-top button behavior

(function () {
	'use strict';

	// Small CSS injected so we don't have to edit the main stylesheet.
	// Keeps motions self-contained and low-risk.
	const injectedCSS = `
	/* Motion helpers injected by js/scripts.js */
	.reveal {
		opacity: 0;
		transform: translateY(16px);
		transition: opacity 550ms cubic-bezier(.2,.8,.2,1), transform 550ms cubic-bezier(.2,.8,.2,1);
		will-change: opacity, transform;
	}
	.reveal--visible {
		opacity: 1;
		transform: translateY(0);
	}
	.project-card {
		transition: transform 220ms ease, box-shadow 220ms ease;
		will-change: transform;
	}
	.project-card.lift {
		transform: translateY(-6px) scale(1.01);
		box-shadow: 0 10px 30px rgba(18, 25, 40, 0.08);
	}
	#toTop {
		position: fixed;
		right: 20px;
		bottom: 24px;
		width: 44px;
		height: 44px;
		border-radius: 50%;
		display: grid;
		place-items: center;
		background: rgba(30,48,243,0.95);
		color: #fff;
		opacity: 0;
		pointer-events: none;
		transform: translateY(8px);
		transition: opacity 260ms ease, transform 260ms ease;
		z-index: 9999;
	}
	#toTop.visible {
		opacity: 1;
		pointer-events: auto;
		transform: translateY(0);
	}
	`;

	function injectStyles(css) {
		if (document.getElementById('motions-styles')) return;
		const el = document.createElement('style');
		el.id = 'motions-styles';
		el.appendChild(document.createTextNode(css));
		document.head.appendChild(el);
	}

	// Small debounce helper
	function debounce(fn, wait) {
		let t;
		return function (...args) {
			clearTimeout(t);
			t = setTimeout(() => fn.apply(this, args), wait);
		};
	}

	document.addEventListener('DOMContentLoaded', function () {
		// Styles were moved to `css/motions.css`. Keep the injectStyles helper in case
		// you want runtime injection later, but do not inject duplicated CSS.

			// Parallax / pointer-based subtle motion for header blobs
			(function initBlobParallax(){
				const bg = document.querySelector('.animated-bg');
				if (!bg) return;
				const blobs = Array.from(bg.querySelectorAll('.blob'));
				let w = window.innerWidth, h = window.innerHeight;
				function onMove(e){
					const x = (e.clientX / w) - 0.5;
					const y = (e.clientY / h) - 0.5;
					blobs.forEach((b, i) => {
						const depth = (i + 1) * 6; // small multiplier
						const tx = -(x * depth);
						const ty = -(y * depth);
						b.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
					});
				}
				// Throttle pointer updates
				let raf = null;
				function handler(e){
					if (raf) return;
					raf = requestAnimationFrame(()=>{ onMove(e); raf=null; });
				}
				window.addEventListener('pointermove', handler);
				window.addEventListener('resize', ()=>{ w = window.innerWidth; h = window.innerHeight; });
			})();

		// 1) Smooth scroll for internal anchor links (works for <a href="#id">)
		document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
			anchor.addEventListener('click', function (e) {
				// allow external hashes like '#' or empty
				const href = this.getAttribute('href');
				if (!href || href === '#') return;
				const id = href.slice(1);
				const target = document.getElementById(id);
				if (target) {
					e.preventDefault();
					target.scrollIntoView({ behavior: 'smooth', block: 'start' });
					// update hash without jumping
					history.replaceState ? history.replaceState(null, '', '#' + id) : (location.hash = '#' + id);
				}
			});
		});

		// 2) Reveal-on-scroll for elements with .reveal
		const revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
		if (revealEls.length) {
			if ('IntersectionObserver' in window) {
				const io = new IntersectionObserver(function (entries, obs) {
					entries.forEach(function (entry) {
						if (entry.isIntersecting) {
							entry.target.classList.add('reveal--visible');
							obs.unobserve(entry.target);
						}
					});
				}, { threshold: 0.12 });
				revealEls.forEach(function (el) { io.observe(el); });
			} else {
				// fallback: reveal all
				revealEls.forEach(function (el) { el.classList.add('reveal--visible'); });
			}
		}

		// 3) Hover lift for project cards (elements with .project-card)
		document.querySelectorAll('.project-card').forEach(function (card) {
			card.addEventListener('mouseenter', function () { card.classList.add('lift'); });
			card.addEventListener('mouseleave', function () { card.classList.remove('lift'); });
			// support keyboard focus
			card.addEventListener('focusin', function () { card.classList.add('lift'); });
			card.addEventListener('focusout', function () { card.classList.remove('lift'); });
		});

		// 4) Back-to-top button behaviour (optional button with id="toTop")
		const toTop = document.getElementById('toTop');
		if (toTop) {
			toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
			const toggle = function () {
				if (window.scrollY > 420) toTop.classList.add('visible'); else toTop.classList.remove('visible');
			};
			toggle();
			window.addEventListener('scroll', debounce(toggle, 120));
		}

	});

})();
