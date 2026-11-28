/*
 * The bridge between the game engine and the Svelte panels.
 *
 * The engine keeps the game state to itself (it changes every frame and is saved as JSON).
 * Once per frame it writes what the panels show into this view: ready-made strings and
 * flags in the player's language. The panels only read the view and call the engine
 * through IGameApi, so they never touch game state directly.
 */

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
}

export interface IGameApi {
	setLang: (lang: string) => void;
	destroy: () => void;
	buy: (id: string) => void;
	shop: (open: boolean) => void;
	toggleMusic: () => void;
	toggleSound: () => void;
	share: () => void;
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
		owned: []
	});
	return view;
}
