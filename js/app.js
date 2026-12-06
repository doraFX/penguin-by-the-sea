(function () {
	'use strict';

	document.addEventListener('DOMContentLoaded', () => {
		const { createApp, ref, computed, onMounted, onUnmounted } = Vue;

		const chapters = [
			{ id: 'sec-01', num: '01', title: '那时候的街道' },
			{ id: 'sec-02', num: '02', title: '一年四季' },
			{ id: 'sec-03', num: '03', title: '正在加载的新世界' },
			{ id: 'sec-04', num: '04', title: '漫长的夏日' },
			{ id: 'sec-05', num: '05', title: '没赶上的' },
			{ id: 'sec-06', num: '06', title: '漫长的傍晚' },
			{ id: 'sec-07', num: '07', title: '海边' },
		];

		const startYearReels = [
			['4', '5', '6', '7', '8', '9', '0', '1', '2'],
			['2', '3', '4', '5', '6', '7', '8', '9', '0'],
			['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
			['9', '0', '1', '2', '3', '4', '5', '6', '7', '8'],
		];

		const endYearReels = [
			['4', '5', '6', '7', '8', '9', '0', '1', '2'],
			['2', '3', '4', '5', '6', '7', '8', '9', '0'],
			['2', '3', '4', '5', '6', '7', '8', '9', '0', '1'],
			['9', '0', '1', '2', '3', '4', '5', '6', '7', '8'],
		];

		const streetFrames = [
			{
				src: 'img/s1-kiosk.webp',
				title: '街边的报刊亭',
				note: '玻璃柜里摆满零食和杂志，窗口前总有人弯着腰。',
				wide: false,
			},
			{
				src: 'img/s1-tram.webp',
				title: '驶过路口的电车',
				note: '树荫下的轨道，车铃由远及近。',
				wide: true,
			},
			{
				src: 'img/s1-mall.webp',
				title: '刚刚开业的商场',
				note: '橱窗贴满海报，门口支起了遮阳伞。',
				wide: true,
			},
			{
				src: 'img/s1-square.webp',
				title: '修剪整齐的绿化带',
				note: '环形的广场，草坪一直铺到街口。',
				wide: false,
			},
			{
				src: 'img/s1-column.webp',
				title: '海滨广场的白石柱',
				note: '立在海边广场中央的高柱，抬头就能看见。',
				wide: true,
			},
			{
				src: 'img/s1-street.webp',
				title: '沿街的店铺',
				note: '牌楼下的老街，招牌一块挨着一块。',
				wide: false,
			},
			{
				src: 'img/s1-commute.webp',
				title: '路口的车流',
				note: '下班的时间，路上的车排成了长队。',
				wide: false,
			},
		];

		const seasonPanes = [
			{
				key: 'jan',
				month: '1月',
				label: '北国寒冬',
				src: 'img/s2-winter.webp',
			},
			{
				key: 'apr',
				month: '4月',
				label: '春暖花开',
				src: 'img/s2-march.webp',
			},
			{
				key: 'may',
				month: '5月',
				label: '槐花飘香',
				src: 'img/s2-may.webp',
			},
			{
				key: 'jul',
				month: '7月',
				label: '盛夏蝉鸣',
				src: 'img/s2-july.webp',
			},
			{
				key: 'sep',
				month: '10月',
				label: '藤间硕果',
				src: 'img/s2-october.webp',
			},
			{
				key: 'nov',
				month: '11月',
				label: '金色深秋',
				src: 'img/seasons-autumn.webp',
			},
		];

		const missedPhotos = [
			{ src: 'img/01.webp', alt: '坐在课桌前低头看书的小企鹅', caption: '把最好的时间给了考试' },
			{ src: 'img/02.webp', alt: '抱着白色信封的小企鹅', caption: '未曾说出口的心事' },
			{ src: 'img/03.webp', alt: '仰头争执的小企鹅与两只成年企鹅', caption: '把最坏的脾气给了最亲的人' },
		];

		const popItems = [
			{ slug: 'qq-zone', title: 'QQ空间' },
			{ slug: 'smartisan', title: 'Smartisan' },
			{ slug: 'luo-yonghao', title: '罗永浩' },
			{ slug: 'flyme', title: 'Flyme' },
			{ slug: 'green-tongue', title: '绿舌头雪糕' },
			{ slug: 'red-alert-2', title: '红色警戒2' },
			{ slug: 'harry-potter', title: '哈利波特' },
			{ slug: 'cs16', title: 'CS 1.6' },
			{ slug: 'gta-sa', title: '圣安地列斯' },
			{ slug: '4399', title: '4399' },
			{ slug: 'computer-mall', title: '电脑城' },
			{ slug: 'need-for-speed', title: '极品飞车' },
			{ slug: 'beat-up-kids', title: '狂扁小朋友' },
			{ slug: 'fireboy-watergirl', title: '森林冰火人' },
			{ slug: 'transformers', title: '变形金刚' },
			{ slug: 'iron-man', title: '钢铁侠' },
			{ slug: 'gta-iv', title: 'GTA IV' },
			{ slug: 'avatar', title: '阿凡达' },
			{ slug: 'plants-vs-zombies', title: '植物大战僵尸' },
			{ slug: 'qq-farm', title: 'QQ农场' },
			{ slug: 'seer', title: '赛尔号' },
			{ slug: 'i-apartment', title: '爱情公寓' },
			{ slug: 'sanguosha', title: '三国杀' },
			{ slug: 'doomsday-2012', title: '末日传说' },
			{ slug: 'angry-birds', title: '愤怒的小鸟' },
			{ slug: 'iphone-4', title: 'iPhone 4' },
			{ slug: 'roco-kingdom', title: '洛克王国' },
			{ slug: 'rage-comic', title: '暴走漫画' },
			{ slug: 'minecraft', title: 'Minecraft' },
			{ slug: 'fast-furious', title: '速度与激情' },
			{ slug: 'titanic', title: '泰坦尼克号' },
			{ slug: 'avengers', title: '复仇者联盟' },
			{ slug: 'gangnam-style', title: '江南style' },
			{ slug: 'temple-run', title: '神庙逃亡' },
			{ slug: 'voice-of-china', title: '中国好声音' },
			{ slug: 'ski-safari', title: '滑雪大冒险' },
			{ slug: 'baozou-big-event', title: '暴走大事件' },
			{ slug: 'iron-man-3', title: '钢铁侠3' },
			{ slug: 'pacific-rim', title: '环太平洋' },
			{ slug: 'gta-v', title: 'GTA V' },
			{ slug: 'iphone-6', title: 'iPhone 6' },
			{ slug: 'little-apple', title: '小苹果' },
			{ slug: 'guichu', title: '鬼畜文化' },
			{ slug: 'wolf-warrior', title: '战狼' },
			{ slug: 'faded', title: 'faded' },
			{ slug: 'nanniang', title: '香香软软的小男娘' },
			{ slug: 'despacito', title: 'despacito' },
			{ slug: 'kung-fu-panda', title: '功夫熊猫' },
			{ slug: 'zootopia', title: '疯狂动物城' },
			{ slug: 'jurassic-world', title: '侏罗纪世界' },
			{ slug: '2012-movie', title: '2012' },
			{ slug: 'the-day-after-tomorrow', title: '后天' },
			{ slug: 'stand-by-me-doraemon', title: '哆啦A梦' },
			{ slug: 'gold-miner', title: '黄金矿工' },
			{ slug: 'contra', title: '魂斗罗' },
			{ slug: 'mole-manor', title: '摩尔庄园' },
			{ slug: 'q-pet-brawl', title: 'Q宠大乱斗' },
			{ slug: 'qq-pet', title: 'QQ宠物' },
			{ slug: 'fruit-ninja', title: '水果忍者' },
			{ slug: 'wheres-my-water', title: '小鳄鱼爱洗澡' },
			{ slug: 'cut-the-rope', title: '割绳子' },
			{ slug: 'talking-tom', title: '会说话的汤姆猫' },
			{ slug: 'subway-surfers', title: '地铁跑酷' },
			{ slug: 'flappy-bird', title: 'flappy bird' },
			{ slug: 'see-you-again', title: 'See You Again' },
			{ slug: 'moves-like-jagger', title: 'Moves Like Jagger' },
			{ slug: 'gentleman', title: 'Gentleman' },
			{ slug: 'windows-xp', title: 'Windows XP' },
			{ slug: 'windows-7', title: 'Windows 7' },
			{ slug: 'meizu-mx4', title: '魅族MX4' },
			{ slug: 'xiaomi', title: '小米' },
			{ slug: 'miui', title: 'MIUI' },
			{ slug: 'samsung-galaxy', title: '三星Galaxy' },
			{ slug: 'baidu-tieba', title: '百度贴吧' },
			{ slug: 'youku', title: '优酷' },
			{ slug: 'tudou', title: '土豆网' },
			{ slug: 'baofeng', title: '暴风影音' },
			{ slug: 'chen-rui', title: '陈睿' },
			{ slug: 'lei-jun-are-you-ok', title: '雷军Are You OK' },
			{ slug: 'jin-ke-la', title: '金坷垃' },
			{ slug: 'gamersky', title: '游民星空' },
			{ slug: 'duowan-minecraft', title: '多玩我的世界盒子' },
			{ slug: 'want-want-ice-pops', title: '旺旺碎冰冰' },
			{ slug: 'cornello', title: '可爱多' },
			{ slug: 'oishi', title: '上好佳' },
			{ slug: 'weilong', title: '卫龙' },
			{ slug: 'oh-potato', title: '呀土豆' },
			{ slug: 'haoduoyu', title: '好多鱼' },
			{ slug: 'chupa-chups', title: '真知棒' },
			{ slug: 'big-babol', title: '比巴卜' },
			{ slug: 'nutri-express', title: '营养快线' },
			{ slug: 'qoo', title: '酷儿' },
			{ slug: 'minute-maid-orange', title: '果粒橙' },
			{ slug: 'iced-black-tea', title: '冰红茶' },
			{ slug: 'mizone', title: '脉动' },
			{ slug: 'burger-king', title: '汉堡王' },
			{ slug: 'mcdonalds', title: '麦当劳' },
			{ slug: 'conveyor-hotpot', title: '旋转小火锅' },
			{ slug: 'walmart', title: '沃尔玛' },
			{ slug: 'imax', title: 'IMAX' },
			{ slug: 'wanda-plaza', title: '万达广场' },
			{ slug: 'mentos', title: '曼妥思' },
			{ slug: 'little-raccoon', title: '小浣熊' },
		];

		const app = createApp({
			setup() {
				const isDark = ref(false);
				const isNavySection = ref(false);
				const activeId = ref('');
				const currentYear = new Date().getFullYear();
				const lightbox = ref({ open: false, src: '', caption: '', year: '' });

				// Section 01: film rail (from index_v2)
				const railRef = ref(null);
				const railProgress = ref(0);
				const railAtStart = ref(true);
				const railAtEnd = ref(false);
				let railDrag = { active: false, startX: 0, startScroll: 0, moved: false };

				function updateRailState() {
					const el = railRef.value;
					if (!el) return;
					const max = el.scrollWidth - el.clientWidth;
					railProgress.value = max > 0 ? el.scrollLeft / max : 0;
					railAtStart.value = el.scrollLeft <= 4;
					railAtEnd.value = el.scrollLeft >= max - 4;
				}

				function scrollRail(dir) {
					const el = railRef.value;
					if (!el) return;
					const step = Math.max(280, el.clientWidth * 0.62);
					el.scrollBy({ left: dir * step, behavior: 'smooth' });
				}

				function onRailPointerDown(e) {
					const el = railRef.value;
					if (!el || e.pointerType === 'touch') return;
					railDrag = { active: true, startX: e.clientX, startScroll: el.scrollLeft, moved: false };
					el.classList.add('is-dragging');
					el.setPointerCapture?.(e.pointerId);
				}

				function onRailPointerMove(e) {
					const el = railRef.value;
					if (!el || !railDrag.active) return;
					const dx = e.clientX - railDrag.startX;
					if (Math.abs(dx) > 3) railDrag.moved = true;
					el.scrollLeft = railDrag.startScroll - dx;
				}

				function onRailPointerUp() {
					const el = railRef.value;
					railDrag.active = false;
					el?.classList.remove('is-dragging');
				}

				function onRailClick(e) {
					if (railDrag.moved) {
						e.preventDefault();
						e.stopPropagation();
						railDrag.moved = false;
					}
				}

				function openRailPhoto(src, caption) {
					if (railDrag.moved) {
						railDrag.moved = false;
						return;
					}
					openLightbox(src, caption, '');
				}

				/* ---------- Section 02: six-pane window (3 rows x 2 cols) ---------- */
				const activePaneKey = ref('jan');
				const activePane = computed(
					() => seasonPanes.find((p) => p.key === activePaneKey.value) || seasonPanes[0]
				);

				function paneRowClass(index) {
					const activeIndex = seasonPanes.findIndex((p) => p.key === activePaneKey.value);
					return { 'is-active': Math.floor(activeIndex / 2) === index };
				}

				/* ---------- Section 03: photo-wall marquee (from index_v2) ---------- */
				const MOBILE_POP_PER_ROW = 18;
				const MOBILE_BRIDGE_COUNT = 6;
				const mobilePopQuery = window.matchMedia ? window.matchMedia('(max-width: 767px)') : null;
				const isMobilePop = ref(mobilePopQuery ? mobilePopQuery.matches : false);

				function shuffleList(list) {
					const arr = [...list];
					for (let i = arr.length - 1; i > 0; i--) {
						const j = Math.floor(Math.random() * (i + 1));
						[arr[i], arr[j]] = [arr[j], arr[i]];
					}
					return arr;
				}

				function buildPopRows(mobile) {
					const shuffled = shuffleList(popItems);
					if (mobile) {
						return [0, 1, 2].map((i) =>
							shuffled.slice(i * MOBILE_POP_PER_ROW, (i + 1) * MOBILE_POP_PER_ROW)
						);
					}
					const rowSize = Math.ceil(shuffled.length / 3);
					return [0, 1, 2].map((i) => shuffled.slice(i * rowSize, (i + 1) * rowSize));
				}

				const popRows = ref(buildPopRows(isMobilePop.value));
				const popLoaded = ref({});
				const broken = ref({});
				let popPreloadStarted = false;
				const popQueue = [];
				const popInFlight = new Set();
				let popActiveWorkers = 0;
				const POP_CONCURRENCY = 6;

				function markBroken(slug) {
					broken.value = { ...broken.value, [slug]: true };
				}

				function popSrc(item) {
					return 'img/pop/' + item.slug + '.webp';
				}

				function pumpPopQueue() {
					while (popActiveWorkers < POP_CONCURRENCY && popQueue.length > 0) {
						const item = popQueue.shift();
						if (!item || popLoaded.value[item.slug] || broken.value[item.slug] || popInFlight.has(item.slug)) {
							continue;
						}
						popInFlight.add(item.slug);
						popActiveWorkers++;
						loadPopImage(item, 0);
					}
				}

				function loadPopImage(item, attempt) {
					const img = new Image();
					img.decoding = 'async';
					const finish = (ok) => {
						if (!ok && attempt < 1) {
							setTimeout(() => loadPopImage(item, attempt + 1), 350);
							return;
						}
						popInFlight.delete(item.slug);
						popActiveWorkers--;
						if (ok) {
							popLoaded.value = { ...popLoaded.value, [item.slug]: true };
						} else {
							markBroken(item.slug);
						}
						pumpPopQueue();
					};
					img.onload = () => finish(true);
					img.onerror = () => finish(false);
					img.src = popSrc(item);
				}

				function enqueuePopItems(items) {
					for (const item of items) {
						if (!item || popLoaded.value[item.slug] || broken.value[item.slug] || popInFlight.has(item.slug)) {
							continue;
						}
						if (!popQueue.some((q) => q.slug === item.slug)) {
							popQueue.push(item);
						}
					}
					if (popPreloadStarted) {
						pumpPopQueue();
					}
				}

				function enqueueInterleavedRows(rows) {
					const maxLen = Math.max(...rows.map((r) => r.length));
					const ordered = [];
					for (let c = 0; c < maxLen; c++) {
						for (let r = 0; r < rows.length; r++) {
							if (rows[r][c]) ordered.push(rows[r][c]);
						}
					}
					enqueuePopItems(ordered);
				}

				function startPopPreload() {
					if (popPreloadStarted) return;
					popPreloadStarted = true;
					enqueueInterleavedRows(popRows.value);
					pumpPopQueue();
				}

				function onPopRowIteration(rowIndex) {
					if (!isMobilePop.value) return;
					const currentRow = popRows.value[rowIndex];
					if (!currentRow || currentRow.length <= MOBILE_BRIDGE_COUNT) return;

					const bridge = currentRow.slice(0, MOBILE_BRIDGE_COUNT);
					const usedSlugs = new Set();
					popRows.value.forEach((row) => row.forEach((it) => usedSlugs.add(it.slug)));

					const need = MOBILE_POP_PER_ROW - MOBILE_BRIDGE_COUNT;
					let candidates = shuffleList(popItems.filter((it) => !usedSlugs.has(it.slug)));
					if (candidates.length < need) {
						const bridgeSlugs = new Set(bridge.map((it) => it.slug));
						candidates = shuffleList(popItems.filter((it) => !bridgeSlugs.has(it.slug)));
					}
					const nextTail = candidates.slice(0, need);
					popRows.value = popRows.value.map((row, idx) =>
						idx === rowIndex ? [...bridge, ...nextTail] : row
					);
					enqueuePopItems(nextTail);
				}

				function onMobilePopChange(e) {
					if (isMobilePop.value === e.matches) return;
					isMobilePop.value = e.matches;
					popRows.value = buildPopRows(e.matches);
					if (popPreloadStarted) {
						enqueueInterleavedRows(popRows.value);
					}
				}

				function openLightbox(src, caption, year) {
					lightbox.value = { open: true, src, caption, year };
					document.body.style.overflow = 'hidden';
				}

				function closeLightbox() {
					lightbox.value.open = false;
					document.body.style.overflow = '';
				}

				function onKeydown(e) {
					if (e.key === 'Escape' && lightbox.value.open) {
						closeLightbox();
						return;
					}
					const el = railRef.value;
					if (!el) return;
					const rect = el.getBoundingClientRect();
					if (rect.top < window.innerHeight && rect.bottom > 0) {
						if (e.key === 'ArrowRight') scrollRail(1);
						if (e.key === 'ArrowLeft') scrollRail(-1);
					}
				}

				const activeChapter = computed(() => chapters.find((c) => c.id === activeId.value) || null);

				function applyTheme(dark) {
					isDark.value = dark;
					document.documentElement.classList.toggle('dark', dark);
					try {
						localStorage.setItem('theme', dark ? 'dark' : 'light');
					} catch {}
				}

				function toggleTheme() {
					applyTheme(!isDark.value);
				}

				const leaveVideoEnded = ref(false);
				const leaveVideoFading = ref(false);
				let leaveVideoReplaying = false;

				function scrollToTop() {
					window.scrollTo({ top: 0, behavior: 'smooth' });
				}

				function onLeaveVideoEnded() {
					leaveVideoEnded.value = true;
				}

				function replayLeaveVideo() {
					const leaveVideo = document.getElementById('pbts-leave-video');
					if (!leaveVideo || leaveVideoReplaying) return;
					leaveVideoReplaying = true;
					leaveVideoEnded.value = false;
					leaveVideoFading.value = true;

					setTimeout(() => {
						let revealed = false;
						const reveal = () => {
							if (revealed) return;
							revealed = true;
							leaveVideoFading.value = false;
							leaveVideoReplaying = false;
						};
						leaveVideo.addEventListener('seeked', reveal, { once: true });
						leaveVideo.muted = true;
						leaveVideo.currentTime = 0;
						const p = leaveVideo.play();
						if (p && typeof p.catch === 'function') p.catch(() => {});
						setTimeout(reveal, 180);
					}, 300);
				}

				let triggers = [];

				function playHeroEntrance() {
					const hero = document.querySelector('.pbts-hero');
					const heroVideo = document.getElementById('pbts-hero-video');
					if (heroVideo) {
						heroVideo.muted = true;
						heroVideo.currentTime = 0;
						const p = heroVideo.play();
						if (p && typeof p.catch === 'function') p.catch(() => {});
					}

					if (hero && window.SeaHero?.play) {
						window.SeaHero.play(hero);
					}

					const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
					if (!window.gsap) return;
					const gsap = window.gsap;

					if (!reduced) {
						gsap.fromTo(
							'.sea-hero__title',
							{ opacity: 0 },
							{ opacity: 1, duration: 0.5, ease: 'power2.out' }
						);
						gsap.fromTo(
							'.pbts-hero__years',
							{ opacity: 0, y: 14, filter: 'blur(6px)' },
							{ opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.4, delay: 0.08, ease: 'power3.out' }
						);
						document.querySelectorAll('.pbts-odo-reel').forEach((reel, idx) => {
							const last = reel.lastElementChild;
							const targetY = last ? -last.offsetTop : 0;
							gsap.fromTo(
								reel,
								{ y: 0 },
								{
									y: targetY,
									duration: 2.2 + idx * 0.14,
									delay: 0.12 + idx * 0.08,
									ease: 'power4.out',
								}
							);
						});
					} else {
						gsap.set(['.pbts-hero__years', '.sea-hero__title'], { opacity: 1 });
						document.querySelectorAll('.pbts-odo-reel').forEach((reel) => {
							const last = reel.lastElementChild;
							if (last) reel.style.transform = `translateY(${-last.offsetTop}px)`;
						});
					}
				}

				let motionInitialized = false;

				function initMotion() {
					if (motionInitialized) return;
					motionInitialized = true;

					const hero = document.querySelector('.pbts-hero');
					const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
					if (!window.gsap) return;
					const gsap = window.gsap;
					if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

					if (!window.ScrollTrigger) return;
					const ScrollTrigger = window.ScrollTrigger;

					if (!reduced) {
						const hm = document.querySelector('.pbts-hero__media');
						if (hm && hero) {
							gsap.to(hm, {
								yPercent: 10,
								ease: 'none',
								scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
							});
						}
					}

					chapters.forEach((ch) => {
						const el = document.getElementById(ch.id);
						if (!el) return;
						triggers.push(
							ScrollTrigger.create({
								trigger: el,
								start: 'top 48%',
								end: 'bottom 48%',
								onEnter: () => {
									activeId.value = ch.id;
								},
								onEnterBack: () => {
									activeId.value = ch.id;
								},
								onLeaveBack: () => {
									if (ch.id === 'sec-01') activeId.value = '';
								},
							})
						);
					});

					const sec06 = document.getElementById('sec-06');
					if (sec06) {
						triggers.push(
							ScrollTrigger.create({
								trigger: sec06,
								start: 'top 64px',
								end: 'bottom 64px',
								onEnter: () => (isNavySection.value = true),
								onEnterBack: () => (isNavySection.value = true),
								onLeave: () => (isNavySection.value = false),
								onLeaveBack: () => (isNavySection.value = false),
							})
						);
					}

					if (!reduced) {
						const revealEls = gsap.utils.toArray('[data-reveal]');
						gsap.set(revealEls, { opacity: 0, y: 24 });
						const batchTriggers = ScrollTrigger.batch(revealEls, {
							start: 'top 90%',
							once: true,
							onEnter: (batch) => {
								gsap.to(batch, {
									opacity: 1,
									y: 0,
									duration: 0.85,
									stagger: 0.08,
									ease: 'power3.out',
									clearProps: 'transform,opacity',
								});
							},
						});
						triggers.push(...batchTriggers);

						let refreshTimer = null;
						const scheduleRefresh = () => {
							clearTimeout(refreshTimer);
							refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 120);
						};
						document.querySelectorAll('main img:not(.pbts-pop img)').forEach((img) => {
							if (!img.complete) img.addEventListener('load', scheduleRefresh, { once: true });
						});
						window.addEventListener('load', scheduleRefresh, { once: true });
					}

					const popEl = document.querySelector('.pbts-pop');
					if (popEl && 'IntersectionObserver' in window) {
						const popObserver = new IntersectionObserver(
							(entries) => {
								popEl.classList.toggle('is-paused', !entries[0].isIntersecting);
							},
							{ rootMargin: '200px 0px' }
						);
						popObserver.observe(popEl);

						const popPreloadObserver = new IntersectionObserver(
							(entries) => {
								if (entries[0].isIntersecting) {
									startPopPreload();
									popPreloadObserver.disconnect();
								}
							},
							{ rootMargin: '1200px 0px' }
						);
						popPreloadObserver.observe(popEl);
					} else {
						startPopPreload();
					}

					const leaveVideo = document.getElementById('pbts-leave-video');
					if (leaveVideo && 'IntersectionObserver' in window) {
						let leavePlayed = false;
						const leaveObserver = new IntersectionObserver(
							(entries) => {
								if (entries[0].isIntersecting && !leavePlayed) {
									leavePlayed = true;
									leaveVideo.muted = true;
									const p = leaveVideo.play();
									if (p && typeof p.catch === 'function') p.catch(() => {});
									leaveObserver.disconnect();
								}
							},
							{ threshold: 0.25 }
						);
						leaveObserver.observe(leaveVideo);
					}
				}

				function waitForEntryAssets() {
					const bar = document.getElementById('pbts-loader-bar');
					const setProgress = (p) => {
						if (bar) bar.style.transform = `scaleX(${Math.min(1, Math.max(0.12, p))})`;
					};

					const minDelay = new Promise((r) => setTimeout(r, 620));
					const fontsReady = document.fonts ? document.fonts.ready.catch(() => {}) : Promise.resolve();

					const videoEl = document.getElementById('pbts-hero-video');
					if (videoEl) {
						videoEl.pause();
						videoEl.currentTime = 0;
					}
					const videoReady = new Promise((resolve) => {
						if (!videoEl || videoEl.readyState >= 3) return resolve();
						const done = () => {
							videoEl.removeEventListener('canplay', done);
							videoEl.removeEventListener('loadeddata', done);
							videoEl.removeEventListener('error', done);
							resolve();
						};
						videoEl.addEventListener('canplay', done, { once: true });
						videoEl.addEventListener('loadeddata', done, { once: true });
						videoEl.addEventListener('error', done, { once: true });
						setTimeout(done, 4200);
					});

					setProgress(0.42);
					fontsReady.then(() => setProgress(0.68));
					videoReady.then(() => setProgress(0.92));

					return Promise.all([minDelay, fontsReady, videoReady]).then(() => {
						setProgress(1);
					});
				}

				function runPageEnterTransition() {
					const loader = document.getElementById('pbts-loader');
					const heroMedia = document.querySelector('.pbts-hero__media');
					const headerEl = document.querySelector('header');
					const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

					if (reduced || !window.gsap) {
						document.documentElement.classList.remove('pbts-loading');
						document.documentElement.classList.add('pbts-entered');
						if (loader) loader.classList.add('is-done');
						initMotion();
						playHeroEntrance();
						if (window.ScrollTrigger) window.ScrollTrigger.refresh();
						return;
					}

					const gsap = window.gsap;

					// Start hero video + animations synchronously from opacity:0 before revealing,
					// so there is zero flash of static pre-animation state.
					if (heroMedia) {
						gsap.fromTo(
							heroMedia,
							{ scale: 1.06, opacity: 0.85 },
							{
								scale: 1,
								opacity: 1,
								duration: 1.15,
								ease: 'power3.out',
								clearProps: 'scale,opacity',
							}
						);
					}
					if (headerEl) {
						gsap.fromTo(
							headerEl,
							{ opacity: 0, y: -6 },
							{
								opacity: 1,
								y: 0,
								duration: 0.65,
								delay: 0.08,
								ease: 'power2.out',
								clearProps: 'transform,opacity',
							}
						);
					}

					playHeroEntrance();
					document.documentElement.classList.remove('pbts-loading');
					document.documentElement.classList.add('pbts-entered');
					if (loader) loader.classList.add('is-done');
					initMotion();
					if (window.ScrollTrigger) window.ScrollTrigger.refresh();
				}

				onMounted(() => {
					let stored = null;
					try {
						stored = localStorage.getItem('theme');
					} catch {}
					const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
					applyTheme(stored ? stored === 'dark' : prefersDark);
					window.addEventListener('keydown', onKeydown);
					window.addEventListener('resize', updateRailState);
					mobilePopQuery?.addEventListener?.('change', onMobilePopChange);
					requestAnimationFrame(() => {
						updateRailState();
						waitForEntryAssets().then(runPageEnterTransition);
					});
				});

				onUnmounted(() => {
					window.removeEventListener('keydown', onKeydown);
					window.removeEventListener('resize', updateRailState);
					mobilePopQuery?.removeEventListener?.('change', onMobilePopChange);
					triggers.forEach((t) => t.kill());
				});

				return {
					isDark,
					isNavySection,
					activeChapter,
					currentYear,
					startYearReels,
					endYearReels,
					popRows,
					popLoaded,
					isMobilePop,
					broken,
					markBroken,
					popSrc,
					onPopRowIteration,
					missedPhotos,
					lightbox,
					streetFrames,
					railRef,
					railProgress,
					railAtStart,
					railAtEnd,
					updateRailState,
					scrollRail,
					onRailPointerDown,
					onRailPointerMove,
					onRailPointerUp,
					onRailClick,
					openRailPhoto,
					seasonPanes,
					activePaneKey,
					activePane,
					paneRowClass,
					openLightbox,
					closeLightbox,
					toggleTheme,
					scrollToTop,
					leaveVideoEnded,
					leaveVideoFading,
					onLeaveVideoEnded,
					replayLeaveVideo,
				};
			},
		});

		app.mount('#app');
	});
})();
