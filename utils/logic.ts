export const calculatePayout = (bet: number, mode: '3:2' | '6:5'): number => {
  if (mode === '3:2') {
    return bet * 1.5;
  } else {
    // 6:5 Logic
    // "Every 5$ pays 1$ extra" -> 5 pays 6 (1.2x)
    // "if its not whole number, but it is 3 or 4 it will pay half. For example 3 pays 3,5. 9 pays 10,5 and so on"
    
    // Formula derivation:
    // Base payout = Bet
    // Bonus = Floor(Bet / 5) * 1
    // Remainder = Bet % 5
    // If remainder >= 3 (i.e. 3 or 4), add 0.5
    
    const base = bet;
    const bonus = Math.floor(bet / 5);
    const remainder = bet % 5;
    const extra = remainder >= 3 ? 0.5 : 0;
    
    return base + bonus + extra;
  }
};
