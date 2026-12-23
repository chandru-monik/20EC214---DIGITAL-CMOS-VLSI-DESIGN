# UNIT III: DESIGN OF ARITHMETIC BUILDING BLOCKS (8 Hours • CO3)

**Primary Textbooks:** Weste & Harris (4th Ed.) | Rabaey et al. (2nd Ed.)

## 1. Adders
- **Full Adder:** $S = A \oplus B \oplus C_{in}$, $C_{out} = AB + C_{in}(A \oplus B)$.
- **Ripple-Carry Adder (RCA):** $O(N)$ worst-case delay ($t_{RCA} \approx (N-1)t_{carry} + t_{sum}$).
- **Carry-Bypass (Skip) Adder:** Block propagate $P_{\text{block}} = P_0 P_1 \cdots P_{k-1}$; bypasses carry when $P_{\text{block}} = 1$.
- **Carry-Select Adder (Linear & Square-Root):** Precomputes $C_{in}=0$ and $C_{in}=1$ sums in parallel; square-root sizing balances block arrival times to $O(\sqrt{N})$.
- **Carry Look-Ahead Adder (CLA):** $G_i = A_i B_i$, $P_i = A_i \oplus B_i$, $C_{i+1} = G_i + P_i C_i$ → $O(\log N)$ delay.

## 2. Multipliers & Shifters
- **Array Multiplier:** Partial products via AND gates, summed via Carry-Save / Ripple adders.
- **Barrel Shifter:** Single-cycle $O(1)$ shift/rotate using crossbar/mux array.
- **Logarithmic Shifter:** $\log_2(N)$ stages shifting by powers of 2 ($1, 2, 4, \dots$).
