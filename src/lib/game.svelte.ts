export type Player = 'X' | 'O';
export type Cell = Player | null;

export class Game {
	board = $state<Cell[]>(Array(9).fill(null));
	turn = $state<Player>('X');
	
	scores = $state({
		basic: { X: 0, O: 0, Draws: 0 },
		advanced: { X: 0, O: 0, Draws: 0 }
	});
	mode = $state<'basic' | 'advanced'>('basic');
	xMoves = $state<number[]>([]);
	oMoves = $state<number[]>([]);

	constructor() {
		this.loadScores();
	}

	winningCombo = $derived.by(() => {
		const lines = [
			[0, 1, 2],
			[3, 4, 5],
			[6, 7, 8],
			[0, 3, 6],
			[1, 4, 7],
			[2, 5, 8],
			[0, 4, 8],
			[2, 4, 6]
		];

		for (const line of lines) {
			const [a, b, c] = line;
			if (this.board[a] && this.board[a] === this.board[b] && this.board[a] === this.board[c]) {
				return line;
			}
		}
		return null;
	});

	winner = $derived(this.winningCombo ? this.board[this.winningCombo[0]] : null);
	isDraw = $derived(!this.winner && this.mode === 'basic' && this.board.every((cell: Cell) => cell !== null));

	makeMove(index: number) {
		if (this.board[index] || this.winner) return;

		// FIFO Logic for Advanced Mode
		if (this.mode === 'advanced') {
			const currentMoves = this.turn === 'X' ? this.xMoves : this.oMoves;
			if (currentMoves.length >= 3) {
				const removedIndex = currentMoves.shift();
				if (removedIndex !== undefined) {
					this.board[removedIndex] = null;
				}
			}
			currentMoves.push(index);
		}

		this.board[index] = this.turn;
		
		if (this.checkWin(this.turn)) {
			this.scores[this.mode][this.turn]++;
			this.saveScores();
		} else if (this.mode === 'basic' && this.board.every(cell => cell !== null)) {
			this.scores.basic.Draws++;
			this.saveScores();
		} else {
			this.turn = this.turn === 'X' ? 'O' : 'X';
		}
	}

	toggleMode() {
		this.mode = this.mode === 'basic' ? 'advanced' : 'basic';
		this.reset();
	}

	checkWin(player: Player): boolean {
		const lines = [
			[0, 1, 2], [3, 4, 5], [6, 7, 8],
			[0, 3, 6], [1, 4, 7], [2, 5, 8],
			[0, 4, 8], [2, 4, 6]
		];
		return lines.some(([a, b, c]) => 
			this.board[a] === player && this.board[b] === player && this.board[c] === player
		);
	}

	reset() {
		this.board = Array(9).fill(null);
		this.turn = 'X';
		this.xMoves = [];
		this.oMoves = [];
	}

	loadScores() {
		if (typeof localStorage !== 'undefined') {
			const saved = localStorage.getItem('xo_scores');
			if (saved) {
				const parsed = JSON.parse(saved);
				// Simple migration check: if it has 'basic' key, use it, else reset/default
				if (parsed.basic && parsed.advanced) {
					this.scores = parsed;
				}
			}
		}
	}

	saveScores() {
		if (typeof localStorage !== 'undefined') {
			localStorage.setItem('xo_scores', JSON.stringify(this.scores));
		}
	}

	clearScores(mode: 'basic' | 'advanced') {
		this.scores[mode] = { X: 0, O: 0, Draws: 0 };
		this.saveScores();
	}
}
