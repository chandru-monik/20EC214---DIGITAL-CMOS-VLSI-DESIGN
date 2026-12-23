# UNIT II: CMOS LOGIC STRUCTURES (11 Hours • CO2)

**Primary Textbooks:** Weste & Harris (4th Ed.) | Rabaey et al. (2nd Ed.)

## 1. CMOS Inverter & DC Characteristics
- **Switching Threshold ($V_M$):** Point where $V_{in} = V_{out}$ and both NMOS & PMOS are in saturation:
  $$V_M = \frac{V_{THn} + \sqrt{k_p/k_n}(V_{DD} + V_{THp})}{1 + \sqrt{k_p/k_n}}$$
  For symmetric sizing ($k_n = k_p$, $V_{THn} = |V_{THp}|$), $V_M = V_{DD}/2$.
- **Noise Margins:** $NM_L = V_{IL} - V_{OL}$, $NM_H = V_{OH} - V_{IH}$, where $V_{IL}, V_{IH}$ are the unity-gain points ($\frac{dV_{out}}{dV_{in}} = -1$).

## 2. Combinational & Sequential Logic
- **Complementary CMOS:** Pull-Up Network (PMOS, dual of PDN) + Pull-Down Network (NMOS). Zero steady-state static power.
- **Pass-Transistor & Transmission Gate:** NMOS passes strong `0` (weak `1` at $V_{DD}-V_{THn}$); parallel NMOS+PMOS Transmission Gate passes both `0` and `1` rail-to-rail.
- **Dynamic Logic:** Precharge ($\phi=0$) + Evaluate ($\phi=1$); faster and smaller area, but sensitive to charge sharing and leakage.
- **Sequential:** Static/Dynamic latches, Pulse registers, Sense-Amplifier-Based Registers, and Pipelining.

## 3. Exam Questions (CO2)
- **Part A:** Define $V_M$, $V_{IL}$, and $V_{IH}$.
- **Part B:** Why is $(W/L)_p \approx 2.5 (W/L)_n$ used in a symmetric CMOS inverter?
- **Part C:** Derive $V_M$ for a CMOS inverter and explain the 5 VTC operating regions.
