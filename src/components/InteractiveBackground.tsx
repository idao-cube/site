import { useEffect, useRef } from "react";

type PointerState = {
	x: number;
	y: number;
	active: boolean;
};

class Particle {
	x: number;
	y: number;
	vx: number;
	vy: number;
	size: number;

	constructor(width: number, height: number) {
		this.x = Math.random() * width;
		this.y = Math.random() * height;
		this.vx = (Math.random() - 0.5) * 0.28;
		this.vy = (Math.random() - 0.5) * 0.28;
		this.size = Math.random() * 1.35 + 0.55;
	}

	update(
		width: number,
		height: number,
		pointer: PointerState,
		isReducedMotion: boolean,
	) {
		if (isReducedMotion) {
			return;
		}

		this.x += this.vx;
		this.y += this.vy;

		if (this.x <= 0 || this.x >= width) {
			this.vx *= -1;
			this.x = Math.min(Math.max(this.x, 0), width);
		}

		if (this.y <= 0 || this.y >= height) {
			this.vy *= -1;
			this.y = Math.min(Math.max(this.y, 0), height);
		}

		if (!pointer.active) {
			return;
		}

		const dx = pointer.x - this.x;
		const dy = pointer.y - this.y;
		const distance = Math.hypot(dx, dy);

		if (distance < 180 && distance > 0.001) {
			const force = ((180 - distance) / 180) * 0.022;
			this.x -= (dx / distance) * force * 20;
			this.y -= (dy / distance) * force * 20;
		}
	}

	draw(ctx: CanvasRenderingContext2D) {
		ctx.beginPath();
		ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
		ctx.fill();
	}
}

export function InteractiveBackground() {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) {
			return;
		}

		const ctx = canvas.getContext("2d");
		if (!ctx) {
			return;
		}

		let animationFrameId = 0;
		let width = 0;
		let height = 0;
		let devicePixelRatio = 1;
		let particles: Particle[] = [];
		let isReducedMotion = false;
		let foregroundColor = "#ffffff";

		const reducedMotionQuery = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		);
		const pointer: PointerState = { x: 0, y: 0, active: false };

		const syncThemeTokens = () => {
			const rootStyles = getComputedStyle(document.documentElement);
			foregroundColor =
				rootStyles.getPropertyValue("--foreground").trim() || "#ffffff";
		};

		const syncReducedMotion = () => {
			isReducedMotion = reducedMotionQuery.matches;
		};

		const initParticles = () => {
			particles = [];
			const particleCount = Math.min(
				Math.max(Math.floor((width * height) / 22000), 28),
				74,
			);

			for (let index = 0; index < particleCount; index += 1) {
				particles.push(new Particle(width, height));
			}
		};

		const draw = () => {
			ctx.clearRect(0, 0, width, height);
			ctx.save();

			const vignette = ctx.createRadialGradient(
				width * 0.5,
				height * 0.2,
				0,
				width * 0.5,
				height * 0.2,
				Math.max(width, height) * 0.82,
			);
			vignette.addColorStop(0, foregroundColor);
			vignette.addColorStop(1, "transparent");
			ctx.globalAlpha = 0.035;
			ctx.fillStyle = vignette;
			ctx.fillRect(0, 0, width, height);

			ctx.fillStyle = foregroundColor;

			particles.forEach((particle) => {
				particle.update(width, height, pointer, isReducedMotion);
				ctx.globalAlpha = isReducedMotion ? 0.12 : 0.18;
				particle.draw(ctx);
			});

			for (let i = 0; i < particles.length; i += 1) {
				for (let j = i + 1; j < particles.length; j += 1) {
					const dx = particles[i].x - particles[j].x;
					const dy = particles[i].y - particles[j].y;
					const distance = Math.hypot(dx, dy);

					if (distance >= 132) {
						continue;
					}

					ctx.beginPath();
					ctx.globalAlpha =
						((132 - distance) / 132) * (isReducedMotion ? 0.08 : 0.14);
					ctx.strokeStyle = foregroundColor;
					ctx.lineWidth = distance < 64 ? 0.8 : 0.6;
					ctx.moveTo(particles[i].x, particles[i].y);
					ctx.lineTo(particles[j].x, particles[j].y);
					ctx.stroke();
				}
			}

			if (pointer.active && !isReducedMotion) {
				const pointerGlow = ctx.createRadialGradient(
					pointer.x,
					pointer.y,
					0,
					pointer.x,
					pointer.y,
					220,
				);
				pointerGlow.addColorStop(0, foregroundColor);
				pointerGlow.addColorStop(1, "transparent");
				ctx.globalAlpha = 0.08;
				ctx.fillStyle = pointerGlow;
				ctx.beginPath();
				ctx.arc(pointer.x, pointer.y, 220, 0, Math.PI * 2);
				ctx.fill();

				particles.forEach((particle) => {
					const dx = particle.x - pointer.x;
					const dy = particle.y - pointer.y;
					const distance = Math.hypot(dx, dy);

					if (distance >= 170) {
						return;
					}

					ctx.beginPath();
					ctx.globalAlpha = ((170 - distance) / 170) * 0.18;
					ctx.strokeStyle = foregroundColor;
					ctx.lineWidth = 0.9;
					ctx.moveTo(particle.x, particle.y);
					ctx.lineTo(pointer.x, pointer.y);
					ctx.stroke();
				});
			}

			ctx.restore();

			if (!isReducedMotion) {
				animationFrameId = window.requestAnimationFrame(draw);
			}
		};

		const scheduleDraw = () => {
			window.cancelAnimationFrame(animationFrameId);

			if (isReducedMotion) {
				draw();
				return;
			}

			animationFrameId = window.requestAnimationFrame(draw);
		};

		const handlePointerMove = (event: MouseEvent) => {
			pointer.x = event.clientX;
			pointer.y = event.clientY;
			pointer.active = true;
		};

		const handlePointerLeave = () => {
			pointer.active = false;
		};

		const handleResize = () => {
			width = window.innerWidth;
			height = window.innerHeight;
			devicePixelRatio = Math.min(window.devicePixelRatio || 1, 2);
			canvas.width = Math.floor(width * devicePixelRatio);
			canvas.height = Math.floor(height * devicePixelRatio);
			canvas.style.width = `${width}px`;
			canvas.style.height = `${height}px`;
			ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
			initParticles();
			scheduleDraw();
		};

		const handleReducedMotionChange = () => {
			syncReducedMotion();
			scheduleDraw();
		};

		const handleThemeMutation = () => {
			syncThemeTokens();
			scheduleDraw();
		};

		const themeObserver = new MutationObserver(handleThemeMutation);

		syncThemeTokens();
		syncReducedMotion();

		themeObserver.observe(document.documentElement, {
			attributes: true,
			attributeFilter: ["class", "style"],
		});
		reducedMotionQuery.addEventListener("change", handleReducedMotionChange);
		window.addEventListener("mousemove", handlePointerMove);
		window.addEventListener("mouseleave", handlePointerLeave);
		window.addEventListener("resize", handleResize);

		handleResize();

		return () => {
			themeObserver.disconnect();
			reducedMotionQuery.removeEventListener(
				"change",
				handleReducedMotionChange,
			);
			window.removeEventListener("mousemove", handlePointerMove);
			window.removeEventListener("mouseleave", handlePointerLeave);
			window.removeEventListener("resize", handleResize);
			window.cancelAnimationFrame(animationFrameId);
		};
	}, []);

	return (
		<div aria-hidden="true" className="site-background">
			<canvas ref={canvasRef} className="block h-full w-full opacity-90" />
		</div>
	);
}
