# AJS TRADING PRO — Ranking and Instrument Rules

1. NIFTY 50 हमेशा पहले।
2. BANK NIFTY हमेशा दूसरे।
3. इनके बाद configured 11 equity stocks score/status ranking में।
4. RUNNING setups ऊपर; confirmed/active score next; TARGET ACHIEVED उसके बाद; failed/SL HIT नीचे; WAITING सबसे नीचे।
5. TOP PICK केवल visual highlight है; index-first order नहीं बदलता।
6. B1-only mode: B2/B3 disabled. B1 fail होने पर उस instrument में उसी trading day re-entry नहीं।

कुल configured universe: 13 instruments (2 indices + 11 stocks)। Scores technical setup-strength हैं, statistically validated win probability नहीं।


## V3 update: B2 and all-card High/Low
- B2 enabled for every instrument. It activates opposite to B1 after B1 fails or is invalidated.
- B2 uses a completed 5-minute breakout/breakdown candle followed by confirmation on the immediately next completed 5-minute candle.
- Stocks allow B1 and B2 only; indices retain B1/B2/B3.
- Every card displays Opening Range High/Low and current-session Day High/Low.
- Locked Entry/SL/Target values remain visible after a trade reaches SL HIT or TARGET ACHIEVED.
