/*
 * The bridge between the game engine and the Svelte panels.
 *
 * The engine keeps the game state to itself (it changes every frame and is saved as JSON).
 * Once per frame it writes what the panels show into this view: ready-made strings and
 * flags in the player's language. The panels only read the view and call the engine
 * through IGameApi, so they never touch game state directly.
 */

export type Tone = '' | 'ok' | 'bad';

export interface IFloat {
	id: number;
	text: string;
	neg: boolean;
	x: number;
	y: number;
}

export interface ICodeButton {
	c: string;
	label: string;
	key: string;
	hidden: boolean;
	disabled: boolean;
	hit: Tone;
}

export interface IRuleRow {
	cat: string;
	label: string;
	bad: boolean;
	options: { k: string; label: string; on: boolean }[];
}

/** A paragraph of the game's copy (may hold <b>); `have` sets it off as a highlight. */
export interface INote {
	html: string;
	have: boolean;
}

export interface IBig {
	value: string;
	label: string;
	red: boolean;
}

/** The revenue-per-minute curve of one era, with the moments upgrades were bought. */
export interface ITimeline {
	era: number;
	eraName: string;
	title: string;
	w: number;
	h: number;
	area: string;
	line: string;
	base: { x1: number; x2: number; y: number };
	ticks: { x: number; y: number; anchor: string; label: string }[];
	marks: { x: number; y1: number; y2: number; cy: number; ty: number; n: number }[];
	label: { x: number; y: number; text: string };
	legend: { n: number; t: string; name: string }[];
}

export interface IChoice {
	id: string;
	name: string;
	price: string;
	desc: string;
	disabled: boolean;
	specs: [string, string][];
}

export type IModal =
	| {
			kind: 'reviewAsk';
			kick: string;
			title: string;
			p: string;
			who: string;
			haveLabel: string;
			have: string;
			choices: { i: number; name: string; desc: string; disabled: boolean }[];
	  }
	| {
			kind: 'reviewRes';
			kick: string;
			title: string;
			big: IBig[];
			notes: INote[];
			timeline: ITimeline | null;
			next: string;
	  }
	| {
			kind: 'choice';
			kick: string;
			title: string;
			p: string;
			two: boolean;
			pick: 'sheet' | 'pkg' | 'erp' | 'agent' | 'heim';
			choices: IChoice[];
	  }
	| {
			kind: 'end';
			kick: string;
			title: string;
			notes: INote[];
			table: {
				head: string[];
				rows: {
					name: string;
					sub: string;
					rate: string;
					errors: string;
					bad: boolean;
					why: string;
					ok: boolean;
				}[];
			} | null;
			big: IBig[];
			timelines: ITimeline[];
			tlLabel: string;
			brand: string;
			small: string;
			pilot: { href: string; label: string } | null;
			share: string;
			buttons: { act: 'more' | 'again' | 'retry6'; label: string; ghost: boolean }[];
	  };

export interface IUpView {
	id: string;
	name: string;
	desc: string;
	cost: string;
	fx: string;
	/** "×3" for repeatable upgrades already bought, else empty */
	count: string;
	disabled: boolean;
	/** highlighted until bought: an upgrade the player should notice */
	isNew: boolean;
	/** appeared during the era (not at its start): flashes once */
	fresh: boolean;
}

export interface IOwnedView {
	id: string;
	label: string;
}

export interface IGameView {
	title: string;
	era: string;
	mus: boolean;
	snd: boolean;
	musLabel: string;
	sndLabel: string;
	shareLabel: string;

	goalLabel: string;
	done: string;
	goal: string;
	/** share of the era that has passed, 0 to 100 */
	meter: number;
	hours: string;
	clients: string;
	tray: string;
	rate: string;
	fines: string;
	hoursLabel: string;
	clientsLabel: string;
	trayLabel: string;
	rateLabel: string;
	finesLabel: string;

	shopOpen: boolean;
	shopShown: boolean;
	shopLabel: string;
	shopSub: string;
	shopCan: boolean;
	/** goes up each time more upgrades become affordable: the bar pops */
	shopPop: number;
	pausedLabel: string;
	boughtLabel: string;
	ups: IUpView[];
	owned: IOwnedView[];

	/** keycaps on the buttons: only with a keyboard and a mouse or trackpad */
	keys: boolean;
	sceneLabel: string;
	intro: {
		show: boolean;
		k: string;
		h: string;
		p: string;
		start: string;
		jump: string;
		titles: string[];
	};
	eraOv: { show: boolean; k: string; h: string; p: string };
	banner: {
		show: boolean;
		warn: boolean;
		html: string;
		btn: '' | 'fix' | 'swap';
		btnLabel: string;
		btnDisabled: boolean;
		/** a dated law change: the game pauses and shows it as a dialog */
		pause: boolean;
		/** a short lock after the dialog opens, so a tap or key meant for the game doesn't close it */
		ready: boolean;
		okLabel: string;
		laterLabel: string;
	};
	hint: { show: boolean; text: string };
	floats: IFloat[];
	acts: { two: boolean; evon: boolean };
	tap: { shown: boolean; label: string; dots: number; on: number; disabled: boolean };
	fill: { shown: boolean; label: string; sub: string; on: boolean; disabled: boolean; cd: number };
	codes: {
		shown: boolean;
		kick: string;
		text: string;
		res: string;
		tone: Tone;
		cols: number;
		buttons: ICodeButton[];
	};
	rules: { shown: boolean; kick: string; rows: IRuleRow[]; note: string };
	todo: {
		shown: boolean;
		kick: string;
		sup: string;
		verdict: string;
		verdictCls: string;
		why: string;
		res: string;
		tone: Tone;
		handle: string;
		force: string;
		disabled: boolean;
		note: string;
	};
	ev: {
		shown: boolean;
		kick: string;
		text: string;
		agent: string;
		res: string;
		tone: Tone;
		ok: string;
		bad: string;
		disabled: boolean;
	};
	chk: {
		shown: boolean;
		kick: string;
		sup: string;
		agent: string;
		why: string;
		res: string;
		tone: Tone;
		ok: string;
		bad: string;
		disabled: boolean;
		note: string;
	};
	foot: { note: string; reset: string };
	share: {
		title: string;
		heading: string;
		native: string;
		copy: string;
		mail: string;
		game: string;
		url: string;
	};
	modal: IModal | null;
	/** goes up each time a modal opens: its content is mounted fresh */
	modalSeq: number;
}

export interface IGameApi {
	setLang: (lang: string) => void;
	destroy: () => void;
	buy: (id: string) => void;
	shop: (open: boolean) => void;
	toggleMusic: () => void;
	toggleSound: () => void;
	start: () => void;
	startAt: (era: number) => void;
	tap: () => void;
	fillDown: () => void;
	fillUp: () => void;
	code: (c: string) => void;
	rule: (cat: string, k: string) => void;
	handle: () => void;
	force: () => void;
	judge: (ok: boolean) => void;
	judgeEvent: (ok: boolean) => void;
	bannerAction: () => void;
	/** closes the pausing dialog and resumes the game */
	noteOk: () => void;
	review: (lunch: number) => void;
	pick: (kind: 'sheet' | 'pkg' | 'erp' | 'agent' | 'heim', id: string) => void;
	act: (a: 'next' | 'more' | 'again' | 'retry6') => void;
	reset: () => void;
}

export function createView(): IGameView {
	const view = $state<IGameView>({
		title: '',
		era: '',
		mus: true,
		snd: true,
		musLabel: '',
		sndLabel: '',
		shareLabel: '',
		goalLabel: '',
		done: '',
		goal: '',
		meter: 0,
		hours: '',
		clients: '',
		tray: '',
		rate: '',
		fines: '',
		hoursLabel: '',
		clientsLabel: '',
		trayLabel: '',
		rateLabel: '',
		finesLabel: '',
		shopOpen: false,
		shopShown: false,
		shopLabel: '',
		shopSub: '',
		shopCan: false,
		shopPop: 0,
		pausedLabel: '',
		boughtLabel: '',
		ups: [],
		owned: [],
		keys: false,
		sceneLabel: '',
		intro: { show: false, k: '', h: '', p: '', start: '', jump: '', titles: [] },
		eraOv: { show: false, k: '', h: '', p: '' },
		banner: {
			show: false,
			warn: false,
			html: '',
			btn: '',
			btnLabel: '',
			btnDisabled: false,
			pause: false,
			ready: false,
			okLabel: '',
			laterLabel: ''
		},
		hint: { show: false, text: '' },
		floats: [],
		acts: { two: false, evon: false },
		tap: { shown: true, label: '', dots: 0, on: 0, disabled: false },
		fill: { shown: false, label: '', sub: '', on: false, disabled: false, cd: 100 },
		codes: { shown: false, kick: '', text: '', res: '', tone: '', cols: 3, buttons: [] },
		rules: { shown: false, kick: '', rows: [], note: '' },
		todo: {
			shown: false,
			kick: '',
			sup: '',
			verdict: '',
			verdictCls: '',
			why: '',
			res: '',
			tone: '',
			handle: '',
			force: '',
			disabled: true,
			note: ''
		},
		ev: {
			shown: false,
			kick: '',
			text: '',
			agent: '',
			res: '',
			tone: '',
			ok: '',
			bad: '',
			disabled: true
		},
		chk: {
			shown: false,
			kick: '',
			sup: '',
			agent: '',
			why: '',
			res: '',
			tone: '',
			ok: '',
			bad: '',
			disabled: true,
			note: ''
		},
		foot: { note: '', reset: '' },
		share: { title: '', heading: '', native: '', copy: '', mail: '', game: '', url: '' },
		modal: null,
		modalSeq: 0
	});
	return view;
}
