export class Theme {
	isDark = $state(true);

	constructor() {
		if (typeof localStorage !== 'undefined') {
			const saved = localStorage.getItem('theme');
			if (saved) {
				this.isDark = saved === 'dark';
			} else {
				this.isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
			}
		}
	}

	toggle() {
		this.isDark = !this.isDark;
	}
}

export const theme = new Theme();
