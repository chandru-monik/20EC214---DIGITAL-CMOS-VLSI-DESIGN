# UNIT V: MEMORY ARRAY SUBSYSTEM (8 Hours • CO5)

**Primary Textbooks:** Weste & Harris (4th Ed.) | Rabaey et al. (2nd Ed.)

## 1. SRAM (6T Cell & Periphery)
- **6T SRAM Cell:** 2 cross-coupled CMOS inverters (4T) + 2 NMOS access transistors (2T). Volatile, no refresh needed.
- **Read Operation:** Precharge $BL, \overline{BL}$ to $V_{DD}$; assert $WL=1$; sense differential voltage via **Sense Amplifier**.
- **Row & Column Circuitry:** Row decoder activates 1 of $2^N$ wordlines; column mux/sense-amp/write-driver handles bitlines.

## 2. DRAM, ROM & Flash
- **1T1C DRAM:** Stores charge on a capacitor; requires periodic refresh.
- **ROM & Flash:** Programmable ROMs, NAND ROMs (high density, series cells), and **Flash Memory** (non-volatile floating-gate charge storage).
