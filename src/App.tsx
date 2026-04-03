import {
	ArrowRightIcon,
	BlocksIcon,
	BotIcon,
	Code2Icon,
	GlobeIcon,
	MailIcon,
	MoonIcon,
	SunIcon,
	WorkflowIcon,
} from "lucide-react";
import { useEffect, useState } from "react";

import { InteractiveBackground } from "@/components/InteractiveBackground";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

type ThemeMode = "dark" | "light";
type Locale = "zh" | "en";

const THEME_STORAGE_KEY = "idao-site-theme";
const LOCALE_STORAGE_KEY = "idao-site-locale";

const navigationItems = [
	{ key: "hero", href: "#hero" },
	{ key: "projects", href: "#projects" },
	{ key: "stack", href: "#stack" },
	{ key: "contact", href: "#contact" },
] as const;

type NavigationKey = (typeof navigationItems)[number]["key"];
type NavigationHref = (typeof navigationItems)[number]["href"];

const workflowIcons = [BlocksIcon, BotIcon, Code2Icon] as const;

const localizedContent = {
	zh: {
		brand: {
			name: "iDao技术魔方",
			slogan: "玩转技术魔方，创造数字未来",
		},
		navigation: {
			hero: "首页",
			projects: "项目矩阵",
			stack: "能力栈",
			contact: "联系",
		} satisfies Record<NavigationKey, string>,
		actions: {
			toggleToLight: "切换浅色",
			toggleToDark: "切换深色",
			language: "语言",
			switchToEnglish: "切换英文",
			switchToChinese: "切换中文",
			viewProjects: "查看项目矩阵",
			visitSite: "访问官网",
			contact: "联系合作",
			github: "GitHub",
			view: "查看",
			emailContact: "邮件联系",
			siteEntry: "官网入口",
			githubOrg: "GitHub 组织",
		},
		hero: {
			badges: ["IDAO CUBE", "设计 × AI × 工程"],
			eyebrow: "数字基建 / 产品实验 / 自动化工作流",
			title: "iDao技术魔方",
			subtitle: "玩转技术魔方，创造数字未来。",
			description:
				"围绕 AI 应用、前端工程、自动化工作流持续构建可复用能力，把内容表达、工具实验与工程实现拼接成真正可运行的页面与产品原型。",
		},
		signals: [
			{ label: "公开组织", value: "GitHub / idao-cube" },
			{ label: "对外入口", value: "www.idao.fun" },
			{ label: "协作方式", value: "AI × Design × Engineering" },
		],
		discoverability: {
			title: "核心能力与技术探索",
			description:
				"融合人工智能与前端工程，构建智能化工作流与下一代产品原型，通过真实项目落地前沿技术。",
			items: [
				{
					title: "AI 驱动的 Web 应用",
					description:
						"结合大语言模型 (LLM) 与现代前端框架，打造自然语言交互与生成式 UI 体验，探索空间智能与感知边界。",
				},
				{
					title: "工程化与自动化工作流",
					description:
						"从脚本工具到研发链路提效，探索基于 Node.js/TypeScript 的效率基建与自动化编排方案。",
				},
				{
					title: "设计、工程与 AI 的交叉创新",
					description:
						"关注用户体验 (UX) 与视觉表达，通过技术手段让创意落地为高质量的交互原型与 GitHub 开源项目。",
				},
			],
		},
		topology: {
			title: "系统拓扑",
			description:
				"从智能体机制、空间智能到工程化底座，梳理 iDao 当前关注的核心技术切面，以及它们之间的协同关系。",
			clusterOneLabel: "核心 / 01",
			status: "进行中",
			layers: [
				{
					title: "智能体机制",
					description:
						"将目标、上下文与执行单元组织为可调度、可协同的运行体系，让复杂任务具备持续推进的能力。",
				},
				{
					title: "空间智能",
					description:
						"把三维场景、界面结构与生成能力结合为具备感知、反馈与表达的 AI 应用形态。",
				},
			],
			clusterTwoLabel: "核心 / 02",
			clusterTwoTitle: "工程化底座",
			flow: ["原型系统", "交付链路"],
		},
		projects: {
			title: "项目矩阵",
			description: "来自 iDao-cube 公开仓库的几个切面。",
			badge: "持续公开演进",
			items: [
				{
					title: "humanizer-zh",
					description: "去除文本 AI 味，输出更自然、更像人写的中文表达。",
					url: "https://github.com/idao-cube/humanizer-zh",
					status: "文本智能",
				},
				{
					title: "bunclaw",
					description: "基于 Bun 的本地 Agent 控制面，面向高效自动化协作。",
					url: "https://github.com/idao-cube/bunclaw",
					status: "Agent 工程",
				},
				{
					title: "demo",
					description: "实验验证与快速原型集合，用于思路落地和迭代演示。",
					url: "https://github.com/idao-cube/demo",
					status: "原型实验",
				},
			],
		},
		stack: {
			title: "能力栈",
			description: "技术魔方不是单点工具，而是多块能力模块之间的可组合关系。",
			groups: [
				{
					title: "界面与交付",
					items: ["TypeScript", "React", "Vite", "shadcn/ui", "Tailwind CSS"],
				},
				{
					title: "智能与自动化",
					items: ["AI Agent", "Bun", "内容自动化"],
				},
			],
			footer: "用页面设计承接技术表达，用工程方法承接想法落地。",
		},
		workflow: {
			title: "工作流切面",
			description: "把设计、AI 和工程连接成更短的实现路径。",
			items: [
				{
					title: "设计表达",
					description: "用克制层级组织复杂信息，让技术内容保持清晰的空间秩序。",
				},
				{
					title: "AI 应用",
					description:
						"把生成、协作与自动化编排进真实产品工作流，而不是停留在演示层。",
				},
				{
					title: "工程落地",
					description: "从原型、实现到交付页面，持续保持模块化与可复用能力。",
				},
			],
		},
		contact: {
			title: "连接 iDao 技术魔方",
			description:
				"如果你关心 AI 应用、前端表达、自动化协作，可以从公开入口继续往下探索。",
			name: "iDao技术魔方",
			email: "mail@idao.fun",
		},
		footer: {
			copyrightName: "iDao技术魔方",
			slogan: "玩转技术魔方，创造数字未来",
		},
	},
	en: {
		brand: {
			name: "iDao Tech Cube",
			slogan: "Play the tech cube, shape the digital future",
		},
		navigation: {
			hero: "Home",
			projects: "Project Matrix",
			stack: "Capability Stack",
			contact: "Contact",
		} satisfies Record<NavigationKey, string>,
		actions: {
			toggleToLight: "Switch to light",
			toggleToDark: "Switch to dark",
			language: "Language",
			switchToEnglish: "Switch to English",
			switchToChinese: "Switch to Chinese",
			viewProjects: "Explore Project Matrix",
			visitSite: "Visit Website",
			contact: "Contact Us",
			github: "GitHub",
			view: "View",
			emailContact: "Email",
			siteEntry: "Website",
			githubOrg: "GitHub Org",
		},
		hero: {
			badges: ["IDAO CUBE", "Design × AI × Engineering"],
			eyebrow:
				"Digital Infrastructure / Product Experiments / Automated Workflows",
			title: "iDao Tech Cube",
			subtitle: "Play the tech cube, shape the digital future.",
			description:
				"We keep assembling reusable capabilities around AI applications, frontend engineering, and automated workflows, turning content expression, tool experiments, and engineering execution into pages and product prototypes that truly run.",
		},
		signals: [
			{ label: "Public Org", value: "GitHub / idao-cube" },
			{ label: "Public Portal", value: "www.idao.fun" },
			{ label: "Collaboration", value: "AI × Design × Engineering" },
		],
		discoverability: {
			title: "Core Capabilities & Technical Exploration",
			description:
				"Fusing AI and frontend engineering to build intelligent workflows and next-generation product prototypes, turning cutting-edge tech into real-world applications.",
			items: [
				{
					title: "AI-Driven Web Applications",
					description:
						"Integrating Large Language Models (LLMs) with modern frontend frameworks to craft natural language interactions, generative UI experiences, and spatial intelligence.",
				},
				{
					title: "Engineering & Automated Workflows",
					description:
						"Exploring efficiency infrastructure and automation orchestration based on Node.js/TypeScript, from scripting tools to R&D pipeline enhancements.",
				},
				{
					title: "Design, Engineering & AI Intersection",
					description:
						"Focusing on UX and visual expression, leveraging technology to turn creative ideas into high-quality interactive prototypes and public GitHub open-source projects.",
				},
			],
		},
		topology: {
			title: "System Topology",
			description:
				"Unfolding Agent principles, 3D AI applications, and engineering chains like a spatial installation, this section frames the technical cross-section from perception and generation to production.",
			clusterOneLabel: "Core / 01",
			status: "Active",
			layers: [
				{
					title: "Cognitive Agents",
					description:
						"Recompose goals, context, and execution units into an orchestrated collaboration system so complex work can keep flowing across multiple nodes.",
				},
				{
					title: "Synthetic Space",
					description:
						"Layer 3D scenes, interface structures, and generative capabilities into AI applications with a sharper sense of space.",
				},
			],
			clusterTwoLabel: "Core / 02",
			clusterTwoTitle: "Production Matrix",
			flow: ["Speculative Loop", "Release Framework"],
		},
		projects: {
			title: "Project Matrix",
			description: "A few slices from the public repositories under iDao-cube.",
			badge: "Evolving in public",
			items: [
				{
					title: "humanizer-zh",
					description:
						"Removes obvious AI tone and produces Chinese writing that feels more natural and human.",
					url: "https://github.com/idao-cube/humanizer-zh",
					status: "Writing Intelligence",
				},
				{
					title: "bunclaw",
					description:
						"A Bun-based local agent control plane built for efficient automated collaboration.",
					url: "https://github.com/idao-cube/bunclaw",
					status: "Agent Engineering",
				},
				{
					title: "demo",
					description:
						"A collection of experiments and rapid prototypes used to validate ideas and iterate in public.",
					url: "https://github.com/idao-cube/demo",
					status: "Prototype Lab",
				},
			],
		},
		stack: {
			title: "Capability Stack",
			description:
				"The tech cube is not a single tool, but a composable relationship among multiple capability modules.",
			groups: [
				{
					title: "Interface & Delivery",
					items: ["TypeScript", "React", "Vite", "shadcn/ui", "Tailwind CSS"],
				},
				{
					title: "Intelligence & Automation",
					items: ["AI Agent", "Bun", "Content Automation"],
				},
			],
			footer:
				"Use page design to carry technical expression, and engineering methods to carry ideas into delivery.",
		},
		workflow: {
			title: "Workflow Cross-section",
			description:
				"Link design, AI, and engineering into a shorter implementation path.",
			items: [
				{
					title: "Design Expression",
					description:
						"Organize complex information with restrained hierarchy so technical content keeps a clear spatial order.",
				},
				{
					title: "AI Applications",
					description:
						"Place generation, collaboration, and automation inside real product workflows instead of leaving them at the demo layer.",
				},
				{
					title: "Engineering Delivery",
					description:
						"Keep modularity and reusability intact from prototype to implementation to shipped pages.",
				},
			],
		},
		contact: {
			title: "Connect with iDao Tech Cube",
			description:
				"If you care about AI products, frontend expression, and automated collaboration, continue exploring through the public entry points below.",
			name: "iDao Tech Cube",
			email: "mail@idao.fun",
		},
		footer: {
			copyrightName: "iDao Tech Cube",
			slogan: "Play the tech cube, shape the digital future",
		},
	},
} as const;

function SEOHead({ locale }: { locale: Locale }) {
	const content = localizedContent[locale];

	const siteUrl = "https://www.idao.fun";

	const seo = {
		zh: {
			title: `${content.brand.name} | 设计 × AI × 工程`,
			description:
				"iDao技术魔方致力于数字基建、产品实验与自动化工作流。通过 AI Agent 机制、前端工程化与空间智能，将设计表达与技术落地深度结合，创造持续演进的数字未来。",
			keywords:
				"iDao技术魔方, idao-cube, 前端工程化, AI应用开发, 自动化工作流, 智能体机制, AI Agent, 空间智能交互, React/TypeScript全栈, humanizer-zh, bunclaw",
			longtail:
				"如何结合 AI 与前端工程, 本地 Agent 工作流编排, 设计 AI 工程跨界协作",
		},
		en: {
			title: `${content.brand.name} | Design × AI × Engineering`,
			description:
				"iDao Tech Cube builds digital infrastructure, product experiments, and automated workflows. Integrating Cognitive Agents, frontend engineering, and Synthetic Space to shape the digital future.",
			keywords:
				"iDao Tech Cube, idao-cube, Frontend Engineering, AI Applications, Automated Workflows, Cognitive Agents, Synthetic Space, AI Agent collaboration, React TypeScript stack",
			longtail:
				"building AI frontend applications, local agent workflow orchestration, design and engineering cross-collaboration",
		},
	}[locale];

	// JSON-LD for Organization & WebSite
	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "Organization",
		name: content.brand.name,
		url: siteUrl,
		email: content.contact.email,
		slogan: content.brand.slogan,
		sameAs: ["https://github.com/idao-cube"],
		description: seo.description,
		contactPoint: {
			"@type": "ContactPoint",
			email: "mail@idao.fun",
			contactType: "customer support",
		},
	};

	const currentUrl = `${siteUrl}/?lang=${locale}`;

	return (
		<>
			<title>{seo.title}</title>
			<meta name="description" content={seo.description} />
			<meta name="keywords" content={`${seo.keywords}, ${seo.longtail}`} />
			<meta name="author" content={content.brand.name} />

			<link rel="canonical" href={currentUrl} />
			<link rel="alternate" hrefLang="zh" href={`${siteUrl}/?lang=zh`} />
			<link rel="alternate" hrefLang="en" href={`${siteUrl}/?lang=en`} />
			<link rel="alternate" hrefLang="x-default" href={siteUrl} />

			<meta property="og:type" content="website" />
			<meta property="og:url" content={currentUrl} />
			<meta property="og:title" content={seo.title} />
			<meta property="og:description" content={seo.description} />
			<meta property="og:site_name" content={content.brand.name} />

			<meta name="twitter:card" content="summary_large_image" />
			<meta name="twitter:title" content={seo.title} />
			<meta name="twitter:description" content={seo.description} />

			<script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
		</>
	);
}

function getInitialTheme(): ThemeMode {
	if (typeof window === "undefined") {
		return "dark";
	}

	const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);

	if (savedTheme === "light" || savedTheme === "dark") {
		return savedTheme;
	}

	return window.matchMedia("(prefers-color-scheme: dark)").matches
		? "dark"
		: "light";
}

function getInitialLocale(): Locale {
	if (typeof window === "undefined") {
		return "zh";
	}

	const params = new URLSearchParams(window.location.search);
	const langParam = params.get("lang");
	if (langParam === "zh" || langParam === "en") {
		return langParam;
	}

	const savedLocale = window.localStorage.getItem(LOCALE_STORAGE_KEY);

	if (savedLocale === "zh" || savedLocale === "en") {
		return savedLocale;
	}

	return "zh";
}

function App() {
	const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
	const [locale, setLocale] = useState<Locale>(getInitialLocale);
	const [isScrolled, setIsScrolled] = useState(false);
	const [activeSection, setActiveSection] = useState<NavigationHref>("#hero");

	const content = localizedContent[locale];

	useEffect(() => {
		document.documentElement.classList.toggle("dark", theme === "dark");
		document.documentElement.style.colorScheme = theme;
		window.localStorage.setItem(THEME_STORAGE_KEY, theme);
	}, [theme]);

	useEffect(() => {
		document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
		window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);

		const url = new URL(window.location.href);
		if (url.searchParams.get("lang") !== locale) {
			url.searchParams.set("lang", locale);
			window.history.replaceState({}, "", url);
		}
	}, [locale]);

	useEffect(() => {
		const handleScroll = () => {
			setIsScrolled(window.scrollY > 30);
		};

		handleScroll();
		window.addEventListener("scroll", handleScroll, { passive: true });

		return () => {
			window.removeEventListener("scroll", handleScroll);
		};
	}, []);

	useEffect(() => {
		const sections = Array.from(
			document.querySelectorAll<HTMLElement>("[data-3d-section]"),
		);
		const settleTimers = new Map<HTMLElement, number>();

		if (!("IntersectionObserver" in window)) {
			sections.forEach((section) => {
				section.setAttribute("data-in-view", "true");
				section.setAttribute("data-settled", "true");
			});
			return;
		}

		const depthObserver = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					const target = entry.target;

					if (!(target instanceof HTMLElement)) {
						return;
					}

					const existingTimer = settleTimers.get(target);

					if (existingTimer) {
						window.clearTimeout(existingTimer);
						settleTimers.delete(target);
					}

					target.setAttribute(
						"data-in-view",
						entry.isIntersecting ? "true" : "false",
					);

					if (entry.isIntersecting) {
						target.setAttribute("data-settled", "false");
						const settleId = window.setTimeout(() => {
							target.setAttribute("data-settled", "true");
							settleTimers.delete(target);
						}, 780);
						settleTimers.set(target, settleId);
					} else {
						target.setAttribute("data-settled", "false");
					}
				});
			},
			{
				rootMargin: "0px 0px -12% 0px",
				threshold: 0.16,
			},
		);

		const activeObserver = new IntersectionObserver(
			(entries) => {
				const visibleSections = entries
					.filter(
						(entry) =>
							entry.isIntersecting && entry.target instanceof HTMLElement,
					)
					.sort(
						(entryA, entryB) =>
							entryB.intersectionRatio - entryA.intersectionRatio,
					);

				const currentSection = visibleSections[0]?.target;

				if (!(currentSection instanceof HTMLElement) || !currentSection.id) {
					return;
				}

				setActiveSection(`#${currentSection.id}` as NavigationHref);
			},
			{
				rootMargin: "-42% 0px -42% 0px",
				threshold: [0.1, 0.25, 0.45, 0.7],
			},
		);

		sections.forEach((section) => {
			depthObserver.observe(section);
			activeObserver.observe(section);
		});

		return () => {
			settleTimers.forEach((settleId) => {
				window.clearTimeout(settleId);
			});
			depthObserver.disconnect();
			activeObserver.disconnect();
		};
	}, []);

	const nextThemeLabel =
		theme === "dark"
			? content.actions.toggleToLight
			: content.actions.toggleToDark;
	const nextLocaleLabel =
		locale === "zh"
			? content.actions.switchToEnglish
			: content.actions.switchToChinese;

	return (
		<div className="relative isolate min-h-screen w-full overflow-x-clip">
			<SEOHead locale={locale} />
			<InteractiveBackground />
			<header className="nav-shell fixed inset-x-0 top-0 z-50 w-full px-2 py-3 md:px-4 lg:px-5">
				<div
					className={cn(
						"nav-liquid rounded-[1.5rem] md:rounded-[2rem] border px-3 py-2.5 transition-[background-color,border-color,box-shadow,transform] duration-300 md:px-6 md:py-3 lg:px-7",
						isScrolled && "nav-liquid--scrolled",
					)}
				>
					<div className="mx-auto flex w-full max-w-[calc(100vw-1rem)] flex-col gap-2 lg:max-w-none">
						<div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-2.5 md:grid md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-4">
							<div className="group flex items-center gap-2.5 md:gap-3">
								<Avatar className="size-8 border border-border/70 bg-background/80 md:size-10">
									<AvatarFallback>魔</AvatarFallback>
								</Avatar>
								<div className="flex min-w-0 flex-col gap-0 md:gap-0.5">
									<p className="text-sm font-medium text-foreground transition-[letter-spacing] duration-300 group-hover:tracking-[0.02em]">
										{content.brand.name}
									</p>
									<p className="hidden truncate text-xs text-muted-foreground sm:block">
										{content.brand.slogan}
									</p>
								</div>
							</div>

							<nav className="order-last flex w-full flex-wrap items-center justify-center gap-1 text-sm text-muted-foreground md:order-none md:w-auto md:px-4">
								{navigationItems.map((item) => (
									<a
										aria-current={
											activeSection === item.href ? "page" : undefined
										}
										key={item.href}
										className={cn(
											"nav-anchor rounded-full px-3 py-2 transition-colors hover:text-foreground",
											activeSection === item.href
												? "nav-anchor--active text-foreground"
												: "text-muted-foreground",
										)}
										href={item.href}
									>
										{content.navigation[item.key]}
									</a>
								))}
							</nav>

							<div className="flex flex-nowrap items-center gap-1.5 md:justify-end md:gap-2">
								<Button
									aria-label={nextLocaleLabel}
									className="nav-icon-toggle lang-toggle"
									size="sm"
									variant="outline"
									onClick={() => {
										setLocale((currentLocale) =>
											currentLocale === "zh" ? "en" : "zh",
										);
									}}
								>
									<GlobeIcon className="size-[0.95rem]" />
									<span className="sr-only">{nextLocaleLabel}</span>
								</Button>

								<Button
									aria-label={nextThemeLabel}
									className="nav-icon-toggle"
									size="sm"
									variant="outline"
									onClick={() => {
										setTheme((currentTheme) =>
											currentTheme === "dark" ? "light" : "dark",
										);
									}}
								>
									{theme === "dark" ? (
										<SunIcon className="size-[0.95rem]" />
									) : (
										<MoonIcon className="size-[0.95rem]" />
									)}
									<span className="sr-only">{nextThemeLabel}</span>
								</Button>

								<a
									className="inline-flex"
									href="https://github.com/idao-cube"
									rel="noreferrer"
									target="_blank"
								>
									<Button
										className="h-9 min-h-0 px-3 text-xs md:h-auto md:min-h-11 md:px-4 md:text-sm"
										size="sm"
									>
										{content.actions.github}
										<ArrowRightIcon
											className="size-3.5 md:size-4"
											data-icon="inline-end"
										/>
									</Button>
								</a>
							</div>
						</div>
					</div>
				</div>
			</header>

			<main className="perspective-root relative z-10 mx-auto flex min-h-[calc(100vh-2rem)] w-full max-w-6xl flex-col gap-5 px-3 pb-5 pt-28 md:gap-10 md:px-6 md:pt-28">
				<section
					id="hero"
					className="section-depth scroll-mt-28"
					data-3d-section
					data-in-view="true"
				>
					<div className="flex flex-col gap-4 md:gap-6">
						<Card className="hero-card relative overflow-hidden border-border/40 bg-card/84 shadow-none text-center">
							<div aria-hidden="true" className="hero-card-glow" />
							<CardHeader className="flex flex-col items-center gap-4 px-4 pt-10 md:gap-6 md:px-10 md:pt-16">
								<div className="flex flex-wrap items-center justify-center gap-1.5 md:gap-2">
									{content.hero.badges.map((badge) => (
										<Badge
											key={badge}
											variant="outline"
											className="text-[10px] md:text-xs"
										>
											{badge}
										</Badge>
									))}
								</div>

								<div className="flex flex-col items-center gap-3 md:gap-5">
									<p className="text-[11px] font-medium uppercase tracking-[0.1em] text-muted-foreground md:text-sm">
										{content.hero.eyebrow}
									</p>
									<div className="flex flex-col items-center gap-2 md:gap-3">
										<h1 className="max-w-4xl text-balance bg-linear-to-b from-foreground to-foreground/72 bg-clip-text text-5xl leading-[1.1] font-bold tracking-[-0.02em] text-transparent sm:text-6xl md:text-7xl lg:text-[5.5rem]">
											{content.hero.title}
										</h1>
										<p className="max-w-2xl text-balance text-lg font-medium text-foreground md:text-2xl">
											{content.hero.subtitle}
										</p>
									</div>
									<p className="max-w-2xl text-balance text-sm leading-relaxed text-muted-foreground md:text-lg">
										{content.hero.description}
									</p>
								</div>
							</CardHeader>

							<CardContent className="flex flex-col items-center gap-6 px-4 pb-10 md:gap-8 md:px-10 md:pb-16">
								<div className="flex w-full flex-col justify-center gap-2 sm:w-auto sm:flex-row sm:flex-wrap md:gap-3">
									<a className="inline-flex w-full sm:w-auto" href="#projects">
										<Button className="h-10 w-full sm:w-auto md:h-11" size="lg">
											{content.actions.viewProjects}
											<ArrowRightIcon
												className="size-4"
												data-icon="inline-end"
											/>
										</Button>
									</a>
									<a
										className="inline-flex w-full sm:w-auto"
										href="https://www.idao.fun"
										rel="noreferrer"
										target="_blank"
									>
										<Button
											className="h-10 w-full sm:w-auto md:h-11"
											size="lg"
											variant="outline"
										>
											<GlobeIcon className="size-4" data-icon="inline-start" />
											{content.actions.visitSite}
										</Button>
									</a>
									<a
										className="inline-flex w-full sm:w-auto"
										href="mailto:mail@idao.fun"
									>
										<Button
											className="h-10 w-full sm:w-auto md:h-11"
											size="lg"
											variant="secondary"
										>
											<MailIcon className="size-4" data-icon="inline-start" />
											{content.actions.contact}
										</Button>
									</a>
								</div>

								<div className="mt-4 grid w-full max-w-4xl gap-3 border-t border-border/30 pt-6 sm:grid-cols-3 md:mt-8 md:gap-4 md:pt-8 text-left">
									{content.signals.map((item) => (
										<div
											key={item.label}
											className="signal-rail flex min-w-0 flex-col gap-1 border-border/40 pt-2.5 md:gap-1.5 md:pt-0"
										>
											<span className="text-[10px] uppercase tracking-[0.24em] text-muted-foreground md:text-xs">
												{item.label}
											</span>
											<span className="text-xs font-medium break-words text-foreground md:text-sm">
												{item.value}
											</span>
										</div>
									))}
								</div>
							</CardContent>
						</Card>

						<Card className="overflow-hidden border-border/40 bg-card/84 shadow-none">
							<CardHeader className="gap-1.5 px-5 pt-6 text-center md:px-10 md:pt-10">
								<CardTitle className="text-2xl font-bold tracking-tight md:text-3xl">
									{content.topology.title}
								</CardTitle>
								<CardDescription className="mx-auto max-w-2xl text-base text-balance text-muted-foreground">
									{content.topology.description}
								</CardDescription>
							</CardHeader>
							<CardContent className="px-5 pb-6 md:px-10 md:pb-10">
								<div className="tech-stage mx-auto grid max-w-5xl gap-4 rounded-[calc(var(--radius)*1.8)] bg-background/60 p-4 md:grid-cols-2 md:p-6">
									<div className="tech-plane flex h-full flex-col justify-between rounded-[calc(var(--radius)*1.6)] border border-border/40 bg-card/90 p-5 md:p-6">
										<div className="flex items-center justify-between gap-3">
											<span className="text-xs uppercase tracking-[0.24em] text-muted-foreground">
												{content.topology.clusterOneLabel}
											</span>
											<Badge className="gap-1.5" variant="outline">
												<span aria-hidden="true" className="pulse-dot" />
												{content.topology.status}
											</Badge>
										</div>
										<div className="grid gap-3 pt-6">
											{content.topology.layers.map((layer) => (
												<div
													key={layer.title}
													className="rounded-2xl bg-muted/40 p-4"
												>
													<p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">
														{layer.title}
													</p>
													<p className="pt-2 text-sm text-foreground">
														{layer.description}
													</p>
												</div>
											))}
										</div>
									</div>

									<div className="tech-plane tech-plane-secondary flex h-full flex-col rounded-[calc(var(--radius)*1.6)] border border-border/35 bg-card/80 p-5 md:p-6">
										<div className="flex items-center justify-between gap-3">
											<span className="text-xs uppercase tracking-[0.24em] text-muted-foreground">
												{content.topology.clusterTwoLabel}
											</span>
											<span className="text-sm font-medium text-foreground">
												{content.topology.clusterTwoTitle}
											</span>
										</div>
										<div className="grid gap-3 pt-6 mt-auto">
											<div className="flex items-center justify-between rounded-2xl bg-muted/40 px-4 py-3">
												<span className="text-sm font-medium text-foreground">
													{content.topology.flow[0]}
												</span>
												<ArrowRightIcon className="size-4 text-muted-foreground" />
											</div>
											<div className="flex items-center justify-between rounded-2xl bg-muted/40 px-4 py-3">
												<span className="text-sm font-medium text-foreground">
													{content.topology.flow[1]}
												</span>
												<WorkflowIcon className="size-4 text-muted-foreground" />
											</div>
										</div>
									</div>

									<div
										aria-hidden="true"
										className="tech-axis hidden md:block"
									/>
								</div>
							</CardContent>
						</Card>
					</div>
				</section>

				<section
					id="discoverability"
					className="section-depth scroll-mt-20"
					data-3d-section
				>
					<div className="flex flex-col gap-4 md:gap-6">
						<div className="flex flex-col gap-1.5 md:items-center md:text-center">
							<h2 className="text-3xl font-bold tracking-tight md:text-4xl">
								{content.discoverability.title}
							</h2>
							<p className="max-w-3xl text-base text-muted-foreground md:mx-auto md:text-lg">
								{content.discoverability.description}
							</p>
						</div>
						<div className="grid gap-3 sm:grid-cols-3 sm:gap-4 md:mt-2">
							{content.discoverability.items.map((item) => (
								<Card
									key={item.title}
									className="flex flex-col border-border/40 bg-card/82 shadow-none"
								>
									<CardHeader className="gap-1.5 px-5 pt-5">
										<CardTitle className="text-lg leading-tight">
											{item.title}
										</CardTitle>
									</CardHeader>
									<CardContent className="px-5 pb-5">
										<p className="text-sm leading-relaxed text-muted-foreground">
											{item.description}
										</p>
									</CardContent>
								</Card>
							))}
						</div>
					</div>
				</section>

				<section
					id="projects"
					className="section-depth scroll-mt-20"
					data-3d-section
				>
					<div className="flex flex-col gap-4">
						<div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-5">
							<div className="flex flex-col gap-1.5">
								<h2 className="text-3xl font-bold tracking-tight md:text-4xl">
									{content.projects.title}
								</h2>
								<p className="text-base text-muted-foreground md:text-lg">
									{content.projects.description}
								</p>
							</div>
							<Badge className="w-fit" variant="outline">
								{content.projects.badge}
							</Badge>
						</div>
						<div className="grid gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3">
							{content.projects.items.map((project) => (
								<a
									key={project.title}
									className="project-link group block h-full"
									href={project.url}
									rel="noreferrer"
									target="_blank"
								>
									<Card
										className="flex h-full min-h-[10rem] flex-col border-border/40 bg-card/82 shadow-none transition-[border-color,background-color,transform] duration-300 group-hover:-translate-y-1 group-hover:border-foreground/20 group-hover:bg-card"
										size="sm"
									>
										<CardHeader className="gap-1.5 px-5 pt-5">
											<CardTitle>{project.title}</CardTitle>
											<CardDescription>{project.description}</CardDescription>
										</CardHeader>
										<CardFooter className="mt-auto justify-between gap-3 px-5 pb-5">
											<Badge variant="secondary">{project.status}</Badge>
											<span className="inline-flex items-center gap-1 text-sm font-medium text-foreground/84 transition-transform duration-300 group-hover:translate-x-0.5">
												{content.actions.view}
												<ArrowRightIcon className="project-arrow size-4" />
											</span>
										</CardFooter>
									</Card>
								</a>
							))}
						</div>
					</div>
				</section>

				<section
					id="stack"
					className="section-depth scroll-mt-32"
					data-3d-section
				>
					<div className="grid gap-4 lg:grid-cols-[0.92fr_1.08fr]">
						<Card className="border-border/40 bg-card/82 shadow-none">
							<CardHeader className="gap-1.5 px-5 pt-5 md:px-6 md:pt-6">
								<CardTitle className="text-3xl font-bold tracking-tight md:text-4xl">
									{content.stack.title}
								</CardTitle>
								<CardDescription className="text-base md:text-lg">
									{content.stack.description}
								</CardDescription>
							</CardHeader>
							<CardContent className="grid gap-4 px-5 md:px-6">
								{content.stack.groups.map((group) => (
									<div key={group.title} className="flex flex-col gap-2.5">
										<p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
											{group.title}
										</p>
										<div className="flex flex-wrap gap-2">
											{group.items.map((item) => (
												<Badge key={item} variant="outline">
													{item}
												</Badge>
											))}
										</div>
									</div>
								))}
							</CardContent>
							<CardFooter className="px-5 pt-2 pb-5 md:px-6 md:pb-6">
								<p className="text-sm leading-6 text-muted-foreground">
									{content.stack.footer}
								</p>
							</CardFooter>
						</Card>

						<Card className="border-border/40 bg-card/82 shadow-none">
							<CardHeader className="gap-1.5 px-5 pt-5 md:px-6 md:pt-6">
								<CardTitle className="text-3xl font-bold tracking-tight md:text-4xl">
									{content.workflow.title}
								</CardTitle>
								<CardDescription className="text-base md:text-lg">
									{content.workflow.description}
								</CardDescription>
							</CardHeader>
							<CardContent className="grid gap-3 px-5 pb-5 md:grid-cols-3 md:px-6 md:pb-6">
								{content.workflow.items.map((item, index) => {
									const Icon = workflowIcons[index];

									return (
										<div
											key={item.title}
											className="workflow-line group flex flex-col gap-2.5 py-1"
										>
											<div className="flex items-center gap-2">
												<Icon className="workflow-line__icon text-muted-foreground transition-transform duration-300 group-hover:scale-110 group-hover:text-foreground" />
												<p className="text-sm font-medium text-foreground transition-colors duration-300 group-hover:text-foreground">
													{item.title}
												</p>
											</div>
											<p className="text-sm leading-6 text-muted-foreground">
												{item.description}
											</p>
										</div>
									);
								})}
							</CardContent>
						</Card>
					</div>
				</section>

				<section
					id="contact"
					className="section-depth scroll-mt-32"
					data-3d-section
				>
					<Card className="border-border/40 bg-card/82 shadow-none">
						<CardHeader className="gap-1.5 px-5 pt-5 md:px-6 md:pt-6">
							<CardTitle className="text-3xl font-bold tracking-tight md:text-4xl">
								{content.contact.title}
							</CardTitle>
							<CardDescription className="text-base md:text-lg">
								{content.contact.description}
							</CardDescription>
						</CardHeader>
						<CardContent className="grid gap-4 px-5 pb-5 md:grid-cols-[0.88fr_1.12fr] md:items-center md:px-6 md:pb-6">
							<div className="contact-chip group flex min-w-0 items-center gap-4 rounded-2xl bg-muted/40 px-5 py-5">
								<Avatar className="size-12">
									<AvatarFallback>iD</AvatarFallback>
								</Avatar>
								<div className="flex min-w-0 flex-col gap-1">
									<p className="text-sm font-medium text-foreground">
										{content.contact.name}
									</p>
									<p className="break-all text-sm text-muted-foreground">
										{content.contact.email}
									</p>
								</div>
							</div>

							<div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
								<a className="inline-flex w-full" href="mailto:mail@idao.fun">
									<Button className="w-full" size="lg">
										<MailIcon data-icon="inline-start" />
										{content.actions.emailContact}
									</Button>
								</a>
								<a
									className="inline-flex w-full"
									href="https://www.idao.fun"
									rel="noreferrer"
									target="_blank"
								>
									<Button className="w-full" size="lg" variant="outline">
										<GlobeIcon data-icon="inline-start" />
										{content.actions.siteEntry}
									</Button>
								</a>
								<a
									className="inline-flex w-full"
									href="https://github.com/idao-cube"
									rel="noreferrer"
									target="_blank"
								>
									<Button className="w-full" size="lg" variant="ghost">
										{content.actions.githubOrg}
										<ArrowRightIcon data-icon="inline-end" />
									</Button>
								</a>
							</div>
						</CardContent>
					</Card>
				</section>

				<div aria-hidden="true" className="kinetic-separator" />

				<footer className="flex flex-col gap-2 pb-2 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
					<span>
						© {new Date().getFullYear()} {content.footer.copyrightName}
					</span>
					<span>{content.footer.slogan}</span>
				</footer>
			</main>
		</div>
	);
}

export default App;
