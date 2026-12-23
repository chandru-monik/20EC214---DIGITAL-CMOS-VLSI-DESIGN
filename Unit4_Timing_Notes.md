# UNIT IV: TIMING ISSUES (8 Hours • CO4)

**Primary Textbooks:** Weste & Harris (4th Ed.) | Rabaey et al. (2nd Ed.)

## 1. Setup, Hold, Skew & Jitter
- **Setup Constraint:** $t_{pd} + t_{su} \le T_{clk} + t_{\text{skew}}$ (Setup Slack $= (T_{clk} + t_{\text{skew}}) - (t_{pd} + t_{su}) \ge 0$).
- **Hold Constraint:** $t_{cd} \ge t_h + t_{\text{skew}}$ (Hold Slack $= t_{cd} - (t_h + t_{\text{skew}}) \ge 0$).
- **Clock Skew:** Spatial difference in clock arrival time between registers.
- **Clock Jitter:** Temporal cycle-to-cycle variation of the clock edge.

## 2. Synchronization & PLL
- **2-Flip-Flop Synchronizer:** Reduces metastability failure probability at asynchronous clock-domain crossings.
- **Phase-Locked Loop (PLL):** Phase Detector + Charge Pump + Loop Filter + VCO + Divider for clock synthesis and zero-delay buffering.
