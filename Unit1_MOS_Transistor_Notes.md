# UNIT I: MOS TRANSISTOR AND PROCESSING TECHNOLOGY (10 Hours • CO1)

**Course:** 20EC214 – Digital CMOS VLSI Circuits  
**Faculty:** Mr. R. Chandru, AP (Sl.G), ECE, SREC, Coimbatore  
**Primary Textbooks:**  
- **T1:** Neil H. E. Weste & David Harris, *CMOS VLSI Design: A Circuits and Systems Perspective*, 4th Ed., Pearson.  
- **T2:** Jan M. Rabaey, Anantha Chandrakasan & B. Nikolic, *Digital Integrated Circuits: A Design Perspective*, 2nd Ed., Pearson.  

---

## 1. Learning Objectives (CO1)
- Interpret MOS capacitor operating modes (Accumulation, Depletion, Inversion).
- Derive long-channel MOSFET $I$–$V$ equations from first principles.
- Estimate RC delay, logical effort, and dynamic/static power.
- Understand CMOS fabrication, design rules, and stick/layout principles.

---

## 2. Step-by-Step Derivation: Long-Channel MOSFET Drain Current ($I_D$)
**Assumptions:** Gradual-channel approximation ($|E_y| \gg |E_x|$), constant mobility $\mu_n$, negligible diffusion current, long channel ($L \gg \text{depletion widths}$).

1. **Gate-to-Channel Capacitance per unit area:** $C_{ox} = \frac{\varepsilon_{ox}}{t_{ox}}\ (\text{F/m}^2)$.
2. **Inversion Charge Density at position $x$:** $Q_{inv}(x) = -C_{ox}\,[V_{GS} - V_{TH} - V(x)]$ for $V_{GS} \ge V_{TH}$.
3. **Carrier Drift Velocity:** $v_n(x) = -\mu_n E_x(x) = \mu_n \frac{dV(x)}{dx}$.
4. **Drain Current:** $I_D = -W \cdot Q_{inv}(x) \cdot v_n(x) = \mu_n C_{ox} W \,[V_{GS} - V_{TH} - V(x)] \frac{dV}{dx}$.
5. **Integrate from Source ($x=0, V=0$) to Drain ($x=L, V=V_{DS}$):**
   $$\int_0^L I_D\,dx = \mu_n C_{ox} W \int_0^{V_{DS}} [V_{GS} - V_{TH} - V]\,dV$$
   $$I_D = \mu_n C_{ox} \frac{W}{L} \left[(V_{GS} - V_{TH})V_{DS} - \frac{V_{DS}^2}{2}\right] \quad \text{(Linear / Triode, } V_{DS} < V_{GS} - V_{TH}\text{)}$$
6. **Saturation ($V_{DS} \ge V_{GS} - V_{TH}$):** Pinch-off occurs at $V_{DS,\text{sat}} = V_{GS} - V_{TH}$:
   $$I_D = \frac{1}{2} k_n (V_{GS} - V_{TH})^2 (1 + \lambda V_{DS}), \quad k_n = \mu_n C_{ox} \frac{W}{L}$$

---

## 3. Solved Numerical Examples
- **Example 1 (Triode vs Saturation):** Given $k_n = 0.2\text{ mA/V}^2$, $V_{TH} = 0.7\text{ V}$, $\lambda = 0.05\text{ V}^{-1}$, $V_{GS} = 2.5\text{ V}$:
  - At $V_{DS} = 0.5\text{ V} < V_{OV} (1.8\text{ V})$ → **Triode:** $I_D = 0.2(1.8 \times 0.5 - 0.125)(1 + 0.025) = \mathbf{0.1589\text{ mA}}$.
  - At $V_{DS} = 2.0\text{ V} \ge V_{OV} (1.8\text{ V})$ → **Saturation:** $I_D = 0.5(0.2)(1.8)^2(1 + 0.1) = \mathbf{0.3564\text{ mA}}$.
- **Example 2 (Dynamic Power):** $\alpha = 0.5$, $C_L = 10\text{ pF}$, $V_{DD} = 1.8\text{ V}$, $f = 100\text{ MHz}$ → $P_{\text{dyn}} = 0.5 \times 10^{-11} \times 3.24 \times 10^8 = \mathbf{1.62\text{ mW}}$.

---

## 4. Examination Questions (CO1)
- **Part A (1 Mark):** Define threshold voltage $V_{TH}$. What is DIBL?
- **Part B (2 Marks):** Distinguish between accumulation, depletion, and inversion.
- **Part C (Long Answer):** Derive the long-channel MOSFET $I$–$V$ equations in linear and saturation regions with channel-length modulation.
