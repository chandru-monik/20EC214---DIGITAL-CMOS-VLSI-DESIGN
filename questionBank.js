const QUESTION_BANK = [
  {
    "id": "U1_Q1",
    "unit": 1,
    "unitName": "MOS Transistor & Processing Technology",
    "topic": "MOS Capacitor",
    "question": "In a p-type MOS capacitor with negative gate bias (V_GS < 0), which carriers accumulate at the Si-SiO2 interface?",
    "options": [
      "Holes",
      "Electrons",
      "Ionized donors",
      "Neutrons"
    ],
    "answer": 0,
    "explanation": "Negative gate voltage attracts majority carriers (holes) in a p-type substrate to the oxide interface.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U1_Q2",
    "unit": 1,
    "unitName": "MOS Transistor & Processing Technology",
    "topic": "MOS Capacitor (Applied)",
    "question": "[Unit 1 \u2013 MOS Capacitor] In a p-type MOS capacitor with negative gate bias (V_GS < 0), which carriers accumulate at the Si-SiO2 interface?",
    "options": [
      "Holes",
      "Electrons",
      "Ionized donors",
      "Neutrons"
    ],
    "answer": 0,
    "explanation": "Negative gate voltage attracts majority carriers (holes) in a p-type substrate to the oxide interface.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U1_Q3",
    "unit": 1,
    "unitName": "MOS Transistor & Processing Technology",
    "topic": "Depletion",
    "question": "When 0 < V_GS < V_TH in an NMOS transistor, the region beneath the gate oxide is in:",
    "options": [
      "Depletion",
      "Accumulation",
      "Strong inversion",
      "Avalanche breakdown"
    ],
    "answer": 0,
    "explanation": "Positive gate bias below V_TH repels holes, leaving negatively charged ionized acceptors (depletion region).",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U1_Q4",
    "unit": 1,
    "unitName": "MOS Transistor & Processing Technology",
    "topic": "Depletion (Applied)",
    "question": "[Unit 1 \u2013 Depletion] When 0 < V_GS < V_TH in an NMOS transistor, the region beneath the gate oxide is in:",
    "options": [
      "Depletion",
      "Accumulation",
      "Strong inversion",
      "Avalanche breakdown"
    ],
    "answer": 0,
    "explanation": "Positive gate bias below V_TH repels holes, leaving negatively charged ionized acceptors (depletion region).",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U1_Q5",
    "unit": 1,
    "unitName": "MOS Transistor & Processing Technology",
    "topic": "Inversion",
    "question": "Strong inversion in an NMOS transistor occurs when the surface potential reaches:",
    "options": [
      "2*phi_F",
      "phi_F",
      "0 V",
      "V_DD"
    ],
    "answer": 0,
    "explanation": "Strong inversion is defined when surface electron concentration equals bulk hole concentration, at phi_s = 2*phi_F.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U1_Q6",
    "unit": 1,
    "unitName": "MOS Transistor & Processing Technology",
    "topic": "Inversion (Applied)",
    "question": "[Unit 1 \u2013 Inversion] Strong inversion in an NMOS transistor occurs when the surface potential reaches:",
    "options": [
      "2*phi_F",
      "phi_F",
      "0 V",
      "V_DD"
    ],
    "answer": 0,
    "explanation": "Strong inversion is defined when surface electron concentration equals bulk hole concentration, at phi_s = 2*phi_F.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U1_Q7",
    "unit": 1,
    "unitName": "MOS Transistor & Processing Technology",
    "topic": "Linear Region",
    "question": "An NMOS transistor operates in the linear (triode) region when:",
    "options": [
      "V_GS > V_TH and V_DS < V_GS - V_TH",
      "V_GS <= V_TH",
      "V_GS > V_TH and V_DS >= V_GS - V_TH",
      "V_DS = 0 and V_GS = 0"
    ],
    "answer": 0,
    "explanation": "A continuous channel exists from source to drain when V_DS < V_ov = V_GS - V_TH.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U1_Q8",
    "unit": 1,
    "unitName": "MOS Transistor & Processing Technology",
    "topic": "Linear Region (Applied)",
    "question": "[Unit 1 \u2013 Linear Region] An NMOS transistor operates in the linear (triode) region when:",
    "options": [
      "V_GS > V_TH and V_DS < V_GS - V_TH",
      "V_GS <= V_TH",
      "V_GS > V_TH and V_DS >= V_GS - V_TH",
      "V_DS = 0 and V_GS = 0"
    ],
    "answer": 0,
    "explanation": "A continuous channel exists from source to drain when V_DS < V_ov = V_GS - V_TH.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U1_Q9",
    "unit": 1,
    "unitName": "MOS Transistor & Processing Technology",
    "topic": "Saturation",
    "question": "In saturation, the ideal long-channel NMOS drain current is:",
    "options": [
      "0.5 * k_n * (V_GS - V_TH)^2",
      "k_n * (V_GS - V_TH) * V_DS",
      "0",
      "k_n * V_DS^2"
    ],
    "answer": 0,
    "explanation": "In saturation, I_D depends quadratically on overdrive voltage (V_GS - V_TH).",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U1_Q10",
    "unit": 1,
    "unitName": "MOS Transistor & Processing Technology",
    "topic": "Saturation (Applied)",
    "question": "[Unit 1 \u2013 Saturation] In saturation, the ideal long-channel NMOS drain current is:",
    "options": [
      "0.5 * k_n * (V_GS - V_TH)^2",
      "k_n * (V_GS - V_TH) * V_DS",
      "0",
      "k_n * V_DS^2"
    ],
    "answer": 0,
    "explanation": "In saturation, I_D depends quadratically on overdrive voltage (V_GS - V_TH).",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U1_Q11",
    "unit": 1,
    "unitName": "MOS Transistor & Processing Technology",
    "topic": "Channel-Length Modulation",
    "question": "Channel-length modulation (lambda > 0) causes the saturation drain current to:",
    "options": [
      "Increase slightly with V_DS",
      "Drop to zero",
      "Become independent of V_GS",
      "Reverse direction"
    ],
    "answer": 0,
    "explanation": "I_D = 0.5*k_n*(V_GS-V_TH)^2*(1 + lambda*V_DS), giving finite output resistance r_o.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U1_Q12",
    "unit": 1,
    "unitName": "MOS Transistor & Processing Technology",
    "topic": "Channel-Length Modulation (Applied)",
    "question": "[Unit 1 \u2013 Channel-Length Modulation] Channel-length modulation (lambda > 0) causes the saturation drain current to:",
    "options": [
      "Increase slightly with V_DS",
      "Drop to zero",
      "Become independent of V_GS",
      "Reverse direction"
    ],
    "answer": 0,
    "explanation": "I_D = 0.5*k_n*(V_GS-V_TH)^2*(1 + lambda*V_DS), giving finite output resistance r_o.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U1_Q13",
    "unit": 1,
    "unitName": "MOS Transistor & Processing Technology",
    "topic": "Output Resistance",
    "question": "If lambda = 0.05 V^-1 and I_D,sat = 0.4 mA, what is the approximate output resistance r_o?",
    "options": [
      "50 kOhm",
      "20 kOhm",
      "5 kOhm",
      "200 kOhm"
    ],
    "answer": 0,
    "explanation": "r_o \u2248 1 / (lambda * I_D,sat) = 1 / (0.05 * 0.4e-3) = 50 kOhm.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U1_Q14",
    "unit": 1,
    "unitName": "MOS Transistor & Processing Technology",
    "topic": "Output Resistance (Applied)",
    "question": "[Unit 1 \u2013 Output Resistance] If lambda = 0.05 V^-1 and I_D,sat = 0.4 mA, what is the approximate output resistance r_o?",
    "options": [
      "50 kOhm",
      "20 kOhm",
      "5 kOhm",
      "200 kOhm"
    ],
    "answer": 0,
    "explanation": "r_o \u2248 1 / (lambda * I_D,sat) = 1 / (0.05 * 0.4e-3) = 50 kOhm.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U1_Q15",
    "unit": 1,
    "unitName": "MOS Transistor & Processing Technology",
    "topic": "Numerical Triode",
    "question": "For k_n = 0.2 mA/V^2, V_TH = 0.7 V, V_GS = 2.5 V, V_DS = 0.5 V (lambda=0), I_D is:",
    "options": [
      "0.155 mA",
      "0.324 mA",
      "0.000 mA",
      "0.500 mA"
    ],
    "answer": 0,
    "explanation": "V_ov = 1.8 V > V_DS = 0.5 V (Triode): I_D = 0.2 * (1.8*0.5 - 0.5*0.25) = 0.155 mA.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U1_Q16",
    "unit": 1,
    "unitName": "MOS Transistor & Processing Technology",
    "topic": "Numerical Triode (Applied)",
    "question": "[Unit 1 \u2013 Numerical Triode] For k_n = 0.2 mA/V^2, V_TH = 0.7 V, V_GS = 2.5 V, V_DS = 0.5 V (lambda=0), I_D is:",
    "options": [
      "0.155 mA",
      "0.324 mA",
      "0.000 mA",
      "0.500 mA"
    ],
    "answer": 0,
    "explanation": "V_ov = 1.8 V > V_DS = 0.5 V (Triode): I_D = 0.2 * (1.8*0.5 - 0.5*0.25) = 0.155 mA.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U1_Q17",
    "unit": 1,
    "unitName": "MOS Transistor & Processing Technology",
    "topic": "Numerical Saturation",
    "question": "For k_n = 0.2 mA/V^2, V_TH = 0.7 V, V_GS = 2.5 V, V_DS = 2.0 V (lambda=0), I_D is:",
    "options": [
      "0.324 mA",
      "0.155 mA",
      "0.648 mA",
      "0.100 mA"
    ],
    "answer": 0,
    "explanation": "V_ov = 1.8 V <= V_DS = 2.0 V (Saturation): I_D = 0.5 * 0.2 * (1.8)^2 = 0.324 mA.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U1_Q18",
    "unit": 1,
    "unitName": "MOS Transistor & Processing Technology",
    "topic": "Numerical Saturation (Applied)",
    "question": "[Unit 1 \u2013 Numerical Saturation] For k_n = 0.2 mA/V^2, V_TH = 0.7 V, V_GS = 2.5 V, V_DS = 2.0 V (lambda=0), I_D is:",
    "options": [
      "0.324 mA",
      "0.155 mA",
      "0.648 mA",
      "0.100 mA"
    ],
    "answer": 0,
    "explanation": "V_ov = 1.8 V <= V_DS = 2.0 V (Saturation): I_D = 0.5 * 0.2 * (1.8)^2 = 0.324 mA.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U1_Q19",
    "unit": 1,
    "unitName": "MOS Transistor & Processing Technology",
    "topic": "CMOS Fabrication",
    "question": "In an n-well CMOS process, PMOS transistors are fabricated inside:",
    "options": [
      "An n-well",
      "The p-substrate directly",
      "A p-well",
      "Poly-silicon"
    ],
    "answer": 0,
    "explanation": "PMOS requires an n-type body, which is provided by the n-well in a p-substrate process.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U1_Q20",
    "unit": 1,
    "unitName": "MOS Transistor & Processing Technology",
    "topic": "CMOS Fabrication (Applied)",
    "question": "[Unit 1 \u2013 CMOS Fabrication] In an n-well CMOS process, PMOS transistors are fabricated inside:",
    "options": [
      "An n-well",
      "The p-substrate directly",
      "A p-well",
      "Poly-silicon"
    ],
    "answer": 0,
    "explanation": "PMOS requires an n-type body, which is provided by the n-well in a p-substrate process.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U2_Q1",
    "unit": 2,
    "unitName": "CMOS Logic Structures",
    "topic": "CMOS Inverter",
    "question": "In a CMOS inverter, when V_in = V_DD, which transistor is in cutoff?",
    "options": [
      "PMOS",
      "NMOS",
      "Both",
      "Neither"
    ],
    "answer": 0,
    "explanation": "At V_in = V_DD, V_SG_p = 0 < |V_Tp|, so PMOS is in cutoff.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U2_Q2",
    "unit": 2,
    "unitName": "CMOS Logic Structures",
    "topic": "CMOS Inverter (Applied)",
    "question": "[Unit 2 \u2013 CMOS Inverter] In a CMOS inverter, when V_in = V_DD, which transistor is in cutoff?",
    "options": [
      "PMOS",
      "NMOS",
      "Both",
      "Neither"
    ],
    "answer": 0,
    "explanation": "At V_in = V_DD, V_SG_p = 0 < |V_Tp|, so PMOS is in cutoff.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U2_Q3",
    "unit": 2,
    "unitName": "CMOS Logic Structures",
    "topic": "CMOS VTC",
    "question": "The switching threshold V_M of a CMOS inverter is defined as the point where:",
    "options": [
      "V_in = V_out",
      "V_in = 0",
      "V_out = V_DD",
      "I_D = 0"
    ],
    "answer": 0,
    "explanation": "V_M is the intersection of the VTC with the unity-gain line V_out = V_in.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U2_Q4",
    "unit": 2,
    "unitName": "CMOS Logic Structures",
    "topic": "CMOS VTC (Applied)",
    "question": "[Unit 2 \u2013 CMOS VTC] The switching threshold V_M of a CMOS inverter is defined as the point where:",
    "options": [
      "V_in = V_out",
      "V_in = 0",
      "V_out = V_DD",
      "I_D = 0"
    ],
    "answer": 0,
    "explanation": "V_M is the intersection of the VTC with the unity-gain line V_out = V_in.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U2_Q5",
    "unit": 2,
    "unitName": "CMOS Logic Structures",
    "topic": "Noise Margins",
    "question": "Low-level noise margin NM_L is defined as:",
    "options": [
      "V_IL - V_OL",
      "V_OH - V_IH",
      "V_IH - V_IL",
      "V_DD - V_M"
    ],
    "answer": 0,
    "explanation": "NM_L = V_IL - V_OL and NM_H = V_OH - V_IH.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U2_Q6",
    "unit": 2,
    "unitName": "CMOS Logic Structures",
    "topic": "Noise Margins (Applied)",
    "question": "[Unit 2 \u2013 Noise Margins] Low-level noise margin NM_L is defined as:",
    "options": [
      "V_IL - V_OL",
      "V_OH - V_IH",
      "V_IH - V_IL",
      "V_DD - V_M"
    ],
    "answer": 0,
    "explanation": "NM_L = V_IL - V_OL and NM_H = V_OH - V_IH.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U2_Q7",
    "unit": 2,
    "unitName": "CMOS Logic Structures",
    "topic": "Dynamic Power",
    "question": "Dynamic power dissipation in CMOS is given by:",
    "options": [
      "alpha * C_L * V_DD^2 * f",
      "0.5 * C_L * V_DD",
      "V_DD * I_leak",
      "alpha * C_L * V_DD * f"
    ],
    "answer": 0,
    "explanation": "P_dyn = alpha * C_L * V_DD^2 * f_clk.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U2_Q8",
    "unit": 2,
    "unitName": "CMOS Logic Structures",
    "topic": "Dynamic Power (Applied)",
    "question": "[Unit 2 \u2013 Dynamic Power] Dynamic power dissipation in CMOS is given by:",
    "options": [
      "alpha * C_L * V_DD^2 * f",
      "0.5 * C_L * V_DD",
      "V_DD * I_leak",
      "alpha * C_L * V_DD * f"
    ],
    "answer": 0,
    "explanation": "P_dyn = alpha * C_L * V_DD^2 * f_clk.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U2_Q9",
    "unit": 2,
    "unitName": "CMOS Logic Structures",
    "topic": "Numerical Power",
    "question": "If alpha = 0.5, C_L = 10 pF, V_DD = 1.8 V, f = 100 MHz, P_dyn is:",
    "options": [
      "1.62 mW",
      "3.24 mW",
      "0.81 mW",
      "16.2 mW"
    ],
    "answer": 0,
    "explanation": "P_dyn = 0.5 * 10e-12 * 1.8^2 * 100e6 = 1.62 mW.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U2_Q10",
    "unit": 2,
    "unitName": "CMOS Logic Structures",
    "topic": "Numerical Power (Applied)",
    "question": "[Unit 2 \u2013 Numerical Power] If alpha = 0.5, C_L = 10 pF, V_DD = 1.8 V, f = 100 MHz, P_dyn is:",
    "options": [
      "1.62 mW",
      "3.24 mW",
      "0.81 mW",
      "16.2 mW"
    ],
    "answer": 0,
    "explanation": "P_dyn = 0.5 * 10e-12 * 1.8^2 * 100e6 = 1.62 mW.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U2_Q11",
    "unit": 2,
    "unitName": "CMOS Logic Structures",
    "topic": "Voltage Scaling",
    "question": "Halving V_DD in a CMOS circuit reduces dynamic power by a factor of:",
    "options": [
      "4",
      "2",
      "8",
      "16"
    ],
    "answer": 0,
    "explanation": "Because P_dyn is proportional to V_DD^2, halving V_DD reduces power by 2^2 = 4.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U2_Q12",
    "unit": 2,
    "unitName": "CMOS Logic Structures",
    "topic": "Voltage Scaling (Applied)",
    "question": "[Unit 2 \u2013 Voltage Scaling] Halving V_DD in a CMOS circuit reduces dynamic power by a factor of:",
    "options": [
      "4",
      "2",
      "8",
      "16"
    ],
    "answer": 0,
    "explanation": "Because P_dyn is proportional to V_DD^2, halving V_DD reduces power by 2^2 = 4.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U2_Q13",
    "unit": 2,
    "unitName": "CMOS Logic Structures",
    "topic": "CMOS NAND",
    "question": "In a 2-input CMOS NAND gate, the pull-down network (NMOS) consists of:",
    "options": [
      "Two NMOS in series",
      "Two NMOS in parallel",
      "Two PMOS in series",
      "One NMOS and one PMOS"
    ],
    "answer": 0,
    "explanation": "NAND pull-down conducts only when A AND B are 1, requiring series NMOS.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U2_Q14",
    "unit": 2,
    "unitName": "CMOS Logic Structures",
    "topic": "CMOS NAND (Applied)",
    "question": "[Unit 2 \u2013 CMOS NAND] In a 2-input CMOS NAND gate, the pull-down network (NMOS) consists of:",
    "options": [
      "Two NMOS in series",
      "Two NMOS in parallel",
      "Two PMOS in series",
      "One NMOS and one PMOS"
    ],
    "answer": 0,
    "explanation": "NAND pull-down conducts only when A AND B are 1, requiring series NMOS.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U2_Q15",
    "unit": 2,
    "unitName": "CMOS Logic Structures",
    "topic": "CMOS NOR",
    "question": "In a 2-input CMOS NOR gate, the pull-up network (PMOS) consists of:",
    "options": [
      "Two PMOS in series",
      "Two PMOS in parallel",
      "Two NMOS in series",
      "Two NMOS in parallel"
    ],
    "answer": 0,
    "explanation": "NOR pull-up conducts only when A=0 AND B=0, requiring series PMOS.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U2_Q16",
    "unit": 2,
    "unitName": "CMOS Logic Structures",
    "topic": "CMOS NOR (Applied)",
    "question": "[Unit 2 \u2013 CMOS NOR] In a 2-input CMOS NOR gate, the pull-up network (PMOS) consists of:",
    "options": [
      "Two PMOS in series",
      "Two PMOS in parallel",
      "Two NMOS in series",
      "Two NMOS in parallel"
    ],
    "answer": 0,
    "explanation": "NOR pull-up conducts only when A=0 AND B=0, requiring series PMOS.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U2_Q17",
    "unit": 2,
    "unitName": "CMOS Logic Structures",
    "topic": "Transmission Gate",
    "question": "A CMOS transmission gate passes both logic 0 and logic 1 without threshold drop because:",
    "options": [
      "It pairs NMOS and PMOS in parallel",
      "It uses two NMOS in series",
      "It uses a single PMOS",
      "It has no gate terminal"
    ],
    "answer": 0,
    "explanation": "NMOS passes strong 0s while PMOS passes strong 1s.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U2_Q18",
    "unit": 2,
    "unitName": "CMOS Logic Structures",
    "topic": "Transmission Gate (Applied)",
    "question": "[Unit 2 \u2013 Transmission Gate] A CMOS transmission gate passes both logic 0 and logic 1 without threshold drop because:",
    "options": [
      "It pairs NMOS and PMOS in parallel",
      "It uses two NMOS in series",
      "It uses a single PMOS",
      "It has no gate terminal"
    ],
    "answer": 0,
    "explanation": "NMOS passes strong 0s while PMOS passes strong 1s.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U2_Q19",
    "unit": 2,
    "unitName": "CMOS Logic Structures",
    "topic": "Static Power",
    "question": "In an ideal static CMOS gate in steady state, static power is:",
    "options": [
      "Zero (negligible leakage)",
      "Equal to P_dyn",
      "Maximum at V_in = 0",
      "Infinite"
    ],
    "answer": 0,
    "explanation": "One network (PUN or PDN) is always off in steady state, leaving only subthreshold leakage.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U2_Q20",
    "unit": 2,
    "unitName": "CMOS Logic Structures",
    "topic": "Static Power (Applied)",
    "question": "[Unit 2 \u2013 Static Power] In an ideal static CMOS gate in steady state, static power is:",
    "options": [
      "Zero (negligible leakage)",
      "Equal to P_dyn",
      "Maximum at V_in = 0",
      "Infinite"
    ],
    "answer": 0,
    "explanation": "One network (PUN or PDN) is always off in steady state, leaving only subthreshold leakage.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U3_Q1",
    "unit": 3,
    "unitName": "Design of Arithmetic Building Blocks",
    "topic": "Half Adder",
    "question": "The sum and carry outputs of a half adder are:",
    "options": [
      "Sum = A XOR B, Carry = A AND B",
      "Sum = A AND B, Carry = A XOR B",
      "Sum = A OR B, Carry = A AND B",
      "Sum = A XNOR B, Carry = A OR B"
    ],
    "answer": 0,
    "explanation": "A half adder computes Sum = A ^ B and Carry = A & B.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U3_Q2",
    "unit": 3,
    "unitName": "Design of Arithmetic Building Blocks",
    "topic": "Half Adder (Applied)",
    "question": "[Unit 3 \u2013 Half Adder] The sum and carry outputs of a half adder are:",
    "options": [
      "Sum = A XOR B, Carry = A AND B",
      "Sum = A AND B, Carry = A XOR B",
      "Sum = A OR B, Carry = A AND B",
      "Sum = A XNOR B, Carry = A OR B"
    ],
    "answer": 0,
    "explanation": "A half adder computes Sum = A ^ B and Carry = A & B.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U3_Q3",
    "unit": 3,
    "unitName": "Design of Arithmetic Building Blocks",
    "topic": "Full Adder",
    "question": "A full adder adds how many 1-bit inputs?",
    "options": [
      "3 (A, B, Cin)",
      "2 (A, B)",
      "4",
      "1"
    ],
    "answer": 0,
    "explanation": "A full adder adds A, B, and Carry-in (Cin).",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U3_Q4",
    "unit": 3,
    "unitName": "Design of Arithmetic Building Blocks",
    "topic": "Full Adder (Applied)",
    "question": "[Unit 3 \u2013 Full Adder] A full adder adds how many 1-bit inputs?",
    "options": [
      "3 (A, B, Cin)",
      "2 (A, B)",
      "4",
      "1"
    ],
    "answer": 0,
    "explanation": "A full adder adds A, B, and Carry-in (Cin).",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U3_Q5",
    "unit": 3,
    "unitName": "Design of Arithmetic Building Blocks",
    "topic": "Ripple Carry Adder",
    "question": "The worst-case delay of an N-bit Ripple Carry Adder scales as:",
    "options": [
      "O(N)",
      "O(log N)",
      "O(1)",
      "O(N^2)"
    ],
    "answer": 0,
    "explanation": "Carry ripples sequentially through all N full adders, giving O(N) delay.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U3_Q6",
    "unit": 3,
    "unitName": "Design of Arithmetic Building Blocks",
    "topic": "Ripple Carry Adder (Applied)",
    "question": "[Unit 3 \u2013 Ripple Carry Adder] The worst-case delay of an N-bit Ripple Carry Adder scales as:",
    "options": [
      "O(N)",
      "O(log N)",
      "O(1)",
      "O(N^2)"
    ],
    "answer": 0,
    "explanation": "Carry ripples sequentially through all N full adders, giving O(N) delay.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U3_Q7",
    "unit": 3,
    "unitName": "Design of Arithmetic Building Blocks",
    "topic": "Carry Look-Ahead",
    "question": "In a Carry Look-Ahead Adder, the propagate (P_i) and generate (G_i) signals are:",
    "options": [
      "P_i = A_i XOR B_i, G_i = A_i AND B_i",
      "P_i = A_i AND B_i, G_i = A_i XOR B_i",
      "P_i = A_i + B_i, G_i = A_i",
      "P_i = 1, G_i = 0"
    ],
    "answer": 0,
    "explanation": "G_i generates a carry regardless of Cin; P_i propagates Cin to Cout.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U3_Q8",
    "unit": 3,
    "unitName": "Design of Arithmetic Building Blocks",
    "topic": "Carry Look-Ahead (Applied)",
    "question": "[Unit 3 \u2013 Carry Look-Ahead] In a Carry Look-Ahead Adder, the propagate (P_i) and generate (G_i) signals are:",
    "options": [
      "P_i = A_i XOR B_i, G_i = A_i AND B_i",
      "P_i = A_i AND B_i, G_i = A_i XOR B_i",
      "P_i = A_i + B_i, G_i = A_i",
      "P_i = 1, G_i = 0"
    ],
    "answer": 0,
    "explanation": "G_i generates a carry regardless of Cin; P_i propagates Cin to Cout.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U3_Q9",
    "unit": 3,
    "unitName": "Design of Arithmetic Building Blocks",
    "topic": "Carry Select Adder",
    "question": "A Carry-Select Adder reduces delay by:",
    "options": [
      "Precomputing sums for Cin=0 and Cin=1 in parallel",
      "Removing all carry logic",
      "Using only half adders",
      "Serializing bits"
    ],
    "answer": 0,
    "explanation": "It computes both Cin=0 and Cin=1 cases and selects via a multiplexer.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U3_Q10",
    "unit": 3,
    "unitName": "Design of Arithmetic Building Blocks",
    "topic": "Carry Select Adder (Applied)",
    "question": "[Unit 3 \u2013 Carry Select Adder] A Carry-Select Adder reduces delay by:",
    "options": [
      "Precomputing sums for Cin=0 and Cin=1 in parallel",
      "Removing all carry logic",
      "Using only half adders",
      "Serializing bits"
    ],
    "answer": 0,
    "explanation": "It computes both Cin=0 and Cin=1 cases and selects via a multiplexer.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U3_Q11",
    "unit": 3,
    "unitName": "Design of Arithmetic Building Blocks",
    "topic": "Carry Bypass",
    "question": "A Carry-Bypass (Skip) Adder speeds up carry propagation when:",
    "options": [
      "All P_i in a block are 1",
      "All G_i are 0",
      "Cin is 0",
      "A = B = 0"
    ],
    "answer": 0,
    "explanation": "When block propagate P_block = P_0*P_1*...*P_k = 1, Cin bypasses the block.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U3_Q12",
    "unit": 3,
    "unitName": "Design of Arithmetic Building Blocks",
    "topic": "Carry Bypass (Applied)",
    "question": "[Unit 3 \u2013 Carry Bypass] A Carry-Bypass (Skip) Adder speeds up carry propagation when:",
    "options": [
      "All P_i in a block are 1",
      "All G_i are 0",
      "Cin is 0",
      "A = B = 0"
    ],
    "answer": 0,
    "explanation": "When block propagate P_block = P_0*P_1*...*P_k = 1, Cin bypasses the block.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U3_Q13",
    "unit": 3,
    "unitName": "Design of Arithmetic Building Blocks",
    "topic": "Barrel Shifter",
    "question": "A barrel shifter can shift or rotate an N-bit word by any amount in:",
    "options": [
      "1 clock cycle (O(1) stages)",
      "N clock cycles",
      "N^2 cycles",
      "2N cycles"
    ],
    "answer": 0,
    "explanation": "A barrel shifter uses a crossbar/mux array to shift in a single cycle.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U3_Q14",
    "unit": 3,
    "unitName": "Design of Arithmetic Building Blocks",
    "topic": "Barrel Shifter (Applied)",
    "question": "[Unit 3 \u2013 Barrel Shifter] A barrel shifter can shift or rotate an N-bit word by any amount in:",
    "options": [
      "1 clock cycle (O(1) stages)",
      "N clock cycles",
      "N^2 cycles",
      "2N cycles"
    ],
    "answer": 0,
    "explanation": "A barrel shifter uses a crossbar/mux array to shift in a single cycle.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U3_Q15",
    "unit": 3,
    "unitName": "Design of Arithmetic Building Blocks",
    "topic": "Logarithmic Shifter",
    "question": "An N-bit logarithmic shifter requires how many multiplexer stages?",
    "options": [
      "log2(N)",
      "N",
      "N/2",
      "N^2"
    ],
    "answer": 0,
    "explanation": "Each stage shifts by a power of 2 (1, 2, 4, ...), requiring log2(N) stages.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U3_Q16",
    "unit": 3,
    "unitName": "Design of Arithmetic Building Blocks",
    "topic": "Logarithmic Shifter (Applied)",
    "question": "[Unit 3 \u2013 Logarithmic Shifter] An N-bit logarithmic shifter requires how many multiplexer stages?",
    "options": [
      "log2(N)",
      "N",
      "N/2",
      "N^2"
    ],
    "answer": 0,
    "explanation": "Each stage shifts by a power of 2 (1, 2, 4, ...), requiring log2(N) stages.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U3_Q17",
    "unit": 3,
    "unitName": "Design of Arithmetic Building Blocks",
    "topic": "Multipliers",
    "question": "In an array multiplier, partial products are generated using:",
    "options": [
      "AND gates",
      "XOR gates",
      "OR gates",
      "Inverters"
    ],
    "answer": 0,
    "explanation": "1-bit binary multiplication A_i * B_j is implemented by an AND gate.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U3_Q18",
    "unit": 3,
    "unitName": "Design of Arithmetic Building Blocks",
    "topic": "Multipliers (Applied)",
    "question": "[Unit 3 \u2013 Multipliers] In an array multiplier, partial products are generated using:",
    "options": [
      "AND gates",
      "XOR gates",
      "OR gates",
      "Inverters"
    ],
    "answer": 0,
    "explanation": "1-bit binary multiplication A_i * B_j is implemented by an AND gate.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U3_Q19",
    "unit": 3,
    "unitName": "Design of Arithmetic Building Blocks",
    "topic": "2:1 MUX",
    "question": "A 2:1 Multiplexer with select S implements:",
    "options": [
      "Y = S*B + S_bar*A",
      "Y = A + B",
      "Y = A XOR B",
      "Y = S AND A"
    ],
    "answer": 0,
    "explanation": "When S=0, Y=A; when S=1, Y=B.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U3_Q20",
    "unit": 3,
    "unitName": "Design of Arithmetic Building Blocks",
    "topic": "2:1 MUX (Applied)",
    "question": "[Unit 3 \u2013 2:1 MUX] A 2:1 Multiplexer with select S implements:",
    "options": [
      "Y = S*B + S_bar*A",
      "Y = A + B",
      "Y = A XOR B",
      "Y = S AND A"
    ],
    "answer": 0,
    "explanation": "When S=0, Y=A; when S=1, Y=B.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U4_Q1",
    "unit": 4,
    "unitName": "Timing Issues",
    "topic": "Setup Time",
    "question": "Setup time (t_su) is the minimum time data must be stable:",
    "options": [
      "Before the active clock edge",
      "After the active clock edge",
      "During reset only",
      "Between two clocks"
    ],
    "answer": 0,
    "explanation": "Data must arrive and stabilize at least t_su before the capturing clock edge.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U4_Q2",
    "unit": 4,
    "unitName": "Timing Issues",
    "topic": "Setup Time (Applied)",
    "question": "[Unit 4 \u2013 Setup Time] Setup time (t_su) is the minimum time data must be stable:",
    "options": [
      "Before the active clock edge",
      "After the active clock edge",
      "During reset only",
      "Between two clocks"
    ],
    "answer": 0,
    "explanation": "Data must arrive and stabilize at least t_su before the capturing clock edge.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U4_Q3",
    "unit": 4,
    "unitName": "Timing Issues",
    "topic": "Hold Time",
    "question": "Hold time (t_h) is the minimum time data must remain stable:",
    "options": [
      "After the active clock edge",
      "Before the active clock edge",
      "Before reset",
      "During power-up"
    ],
    "answer": 0,
    "explanation": "Data must not change for at least t_h after the capturing clock edge.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U4_Q4",
    "unit": 4,
    "unitName": "Timing Issues",
    "topic": "Hold Time (Applied)",
    "question": "[Unit 4 \u2013 Hold Time] Hold time (t_h) is the minimum time data must remain stable:",
    "options": [
      "After the active clock edge",
      "Before the active clock edge",
      "Before reset",
      "During power-up"
    ],
    "answer": 0,
    "explanation": "Data must not change for at least t_h after the capturing clock edge.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U4_Q5",
    "unit": 4,
    "unitName": "Timing Issues",
    "topic": "Clock Skew",
    "question": "Clock skew is defined as:",
    "options": [
      "Spatial variation in clock arrival time between two registers",
      "Temporal cycle-to-cycle variation",
      "Power supply droop",
      "Gate oxide breakdown"
    ],
    "answer": 0,
    "explanation": "Skew is the fixed spatial difference T_clk2 - T_clk1.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U4_Q6",
    "unit": 4,
    "unitName": "Timing Issues",
    "topic": "Clock Skew (Applied)",
    "question": "[Unit 4 \u2013 Clock Skew] Clock skew is defined as:",
    "options": [
      "Spatial variation in clock arrival time between two registers",
      "Temporal cycle-to-cycle variation",
      "Power supply droop",
      "Gate oxide breakdown"
    ],
    "answer": 0,
    "explanation": "Skew is the fixed spatial difference T_clk2 - T_clk1.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U4_Q7",
    "unit": 4,
    "unitName": "Timing Issues",
    "topic": "Clock Jitter",
    "question": "Clock jitter is:",
    "options": [
      "Temporal variation of clock period/edge from ideal",
      "Spatial wire-length mismatch",
      "Static leakage",
      "Capacitive coupling only"
    ],
    "answer": 0,
    "explanation": "Jitter is cycle-to-cycle uncertainty in clock edge timing.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U4_Q8",
    "unit": 4,
    "unitName": "Timing Issues",
    "topic": "Clock Jitter (Applied)",
    "question": "[Unit 4 \u2013 Clock Jitter] Clock jitter is:",
    "options": [
      "Temporal variation of clock period/edge from ideal",
      "Spatial wire-length mismatch",
      "Static leakage",
      "Capacitive coupling only"
    ],
    "answer": 0,
    "explanation": "Jitter is cycle-to-cycle uncertainty in clock edge timing.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U4_Q9",
    "unit": 4,
    "unitName": "Timing Issues",
    "topic": "Setup Constraint",
    "question": "For a flip-flop path with period T_clk, t_pd, t_su, and positive skew t_skew, setup is met when:",
    "options": [
      "t_pd + t_su <= T_clk + t_skew",
      "t_pd >= t_h + t_skew",
      "T_clk = 0",
      "t_su > T_clk"
    ],
    "answer": 0,
    "explanation": "Data arrival (t_pd + t_su) must not exceed available time (T_clk + t_skew).",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U4_Q10",
    "unit": 4,
    "unitName": "Timing Issues",
    "topic": "Setup Constraint (Applied)",
    "question": "[Unit 4 \u2013 Setup Constraint] For a flip-flop path with period T_clk, t_pd, t_su, and positive skew t_skew, setup is met when:",
    "options": [
      "t_pd + t_su <= T_clk + t_skew",
      "t_pd >= t_h + t_skew",
      "T_clk = 0",
      "t_su > T_clk"
    ],
    "answer": 0,
    "explanation": "Data arrival (t_pd + t_su) must not exceed available time (T_clk + t_skew).",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U4_Q11",
    "unit": 4,
    "unitName": "Timing Issues",
    "topic": "Hold Constraint",
    "question": "Hold time is satisfied when:",
    "options": [
      "t_cd >= t_h + t_skew",
      "t_pd <= T_clk",
      "t_skew > T_clk",
      "t_h = 0"
    ],
    "answer": 0,
    "explanation": "Minimum contamination delay t_cd must exceed t_h + t_skew.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U4_Q12",
    "unit": 4,
    "unitName": "Timing Issues",
    "topic": "Hold Constraint (Applied)",
    "question": "[Unit 4 \u2013 Hold Constraint] Hold time is satisfied when:",
    "options": [
      "t_cd >= t_h + t_skew",
      "t_pd <= T_clk",
      "t_skew > T_clk",
      "t_h = 0"
    ],
    "answer": 0,
    "explanation": "Minimum contamination delay t_cd must exceed t_h + t_skew.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U4_Q13",
    "unit": 4,
    "unitName": "Timing Issues",
    "topic": "Numerical Setup",
    "question": "If T_clk = 10 ns, t_pd = 4 ns, t_su = 1.5 ns, t_skew = 0.5 ns, setup slack is:",
    "options": [
      "5.0 ns",
      "2.5 ns",
      "4.0 ns",
      "-1.0 ns"
    ],
    "answer": 0,
    "explanation": "Setup slack = (10 + 0.5) - (4 + 1.5) = 5.0 ns.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U4_Q14",
    "unit": 4,
    "unitName": "Timing Issues",
    "topic": "Numerical Setup (Applied)",
    "question": "[Unit 4 \u2013 Numerical Setup] If T_clk = 10 ns, t_pd = 4 ns, t_su = 1.5 ns, t_skew = 0.5 ns, setup slack is:",
    "options": [
      "5.0 ns",
      "2.5 ns",
      "4.0 ns",
      "-1.0 ns"
    ],
    "answer": 0,
    "explanation": "Setup slack = (10 + 0.5) - (4 + 1.5) = 5.0 ns.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U4_Q15",
    "unit": 4,
    "unitName": "Timing Issues",
    "topic": "Numerical Hold",
    "question": "If t_cd = 4 ns, t_h = 1.0 ns, t_skew = 0.5 ns, hold slack is:",
    "options": [
      "2.5 ns",
      "5.0 ns",
      "1.5 ns",
      "0.0 ns"
    ],
    "answer": 0,
    "explanation": "Hold slack = 4.0 - (1.0 + 0.5) = 2.5 ns.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U4_Q16",
    "unit": 4,
    "unitName": "Timing Issues",
    "topic": "Numerical Hold (Applied)",
    "question": "[Unit 4 \u2013 Numerical Hold] If t_cd = 4 ns, t_h = 1.0 ns, t_skew = 0.5 ns, hold slack is:",
    "options": [
      "2.5 ns",
      "5.0 ns",
      "1.5 ns",
      "0.0 ns"
    ],
    "answer": 0,
    "explanation": "Hold slack = 4.0 - (1.0 + 0.5) = 2.5 ns.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U4_Q17",
    "unit": 4,
    "unitName": "Timing Issues",
    "topic": "Synchronizer",
    "question": "A 2-flip-flop synchronizer is used at clock-domain crossings to:",
    "options": [
      "Reduce probability of metastability propagation",
      "Eliminate dynamic power",
      "Double clock frequency",
      "Remove setup time"
    ],
    "answer": 0,
    "explanation": "Two cascaded FFs give metastability one full clock cycle to resolve.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U4_Q18",
    "unit": 4,
    "unitName": "Timing Issues",
    "topic": "Synchronizer (Applied)",
    "question": "[Unit 4 \u2013 Synchronizer] A 2-flip-flop synchronizer is used at clock-domain crossings to:",
    "options": [
      "Reduce probability of metastability propagation",
      "Eliminate dynamic power",
      "Double clock frequency",
      "Remove setup time"
    ],
    "answer": 0,
    "explanation": "Two cascaded FFs give metastability one full clock cycle to resolve.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U4_Q19",
    "unit": 4,
    "unitName": "Timing Issues",
    "topic": "PLL",
    "question": "A Phase-Locked Loop (PLL) in VLSI is primarily used for:",
    "options": [
      "Clock synthesis and skew/phase synchronization",
      "SRAM cell storage",
      "NAND gate sizing",
      "Power gating"
    ],
    "answer": 0,
    "explanation": "PLLs multiply/divide clock frequencies and align phase.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U4_Q20",
    "unit": 4,
    "unitName": "Timing Issues",
    "topic": "PLL (Applied)",
    "question": "[Unit 4 \u2013 PLL] A Phase-Locked Loop (PLL) in VLSI is primarily used for:",
    "options": [
      "Clock synthesis and skew/phase synchronization",
      "SRAM cell storage",
      "NAND gate sizing",
      "Power gating"
    ],
    "answer": 0,
    "explanation": "PLLs multiply/divide clock frequencies and align phase.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U5_Q1",
    "unit": 5,
    "unitName": "Memory Array Subsystem",
    "topic": "6T SRAM",
    "question": "A standard 6T SRAM cell consists of:",
    "options": [
      "2 cross-coupled CMOS inverters (4T) + 2 access NMOS (2T)",
      "1 transistor + 1 capacitor",
      "6 PMOS transistors",
      "3 flip-flops"
    ],
    "answer": 0,
    "explanation": "4 transistors form the bistable latch and 2 NMOS act as wordline access transistors.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U5_Q2",
    "unit": 5,
    "unitName": "Memory Array Subsystem",
    "topic": "6T SRAM (Applied)",
    "question": "[Unit 5 \u2013 6T SRAM] A standard 6T SRAM cell consists of:",
    "options": [
      "2 cross-coupled CMOS inverters (4T) + 2 access NMOS (2T)",
      "1 transistor + 1 capacitor",
      "6 PMOS transistors",
      "3 flip-flops"
    ],
    "answer": 0,
    "explanation": "4 transistors form the bistable latch and 2 NMOS act as wordline access transistors.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U5_Q3",
    "unit": 5,
    "unitName": "Memory Array Subsystem",
    "topic": "SRAM Volatility",
    "question": "SRAM is:",
    "options": [
      "Volatile (retains data as long as power is applied, no refresh needed)",
      "Non-volatile",
      "Requires periodic refresh like DRAM",
      "Read-only"
    ],
    "answer": 0,
    "explanation": "Static RAM holds state via positive feedback without refresh, but loses data when powered off.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U5_Q4",
    "unit": 5,
    "unitName": "Memory Array Subsystem",
    "topic": "SRAM Volatility (Applied)",
    "question": "[Unit 5 \u2013 SRAM Volatility] SRAM is:",
    "options": [
      "Volatile (retains data as long as power is applied, no refresh needed)",
      "Non-volatile",
      "Requires periodic refresh like DRAM",
      "Read-only"
    ],
    "answer": 0,
    "explanation": "Static RAM holds state via positive feedback without refresh, but loses data when powered off.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U5_Q5",
    "unit": 5,
    "unitName": "Memory Array Subsystem",
    "topic": "DRAM Cell",
    "question": "A standard 1T1C DRAM cell stores a bit as:",
    "options": [
      "Electric charge on a storage capacitor",
      "Static bistable latch",
      "Floating-gate threshold shift",
      "Fuse link"
    ],
    "answer": 0,
    "explanation": "DRAM stores charge on a capacitor, which leaks and requires periodic refresh.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U5_Q6",
    "unit": 5,
    "unitName": "Memory Array Subsystem",
    "topic": "DRAM Cell (Applied)",
    "question": "[Unit 5 \u2013 DRAM Cell] A standard 1T1C DRAM cell stores a bit as:",
    "options": [
      "Electric charge on a storage capacitor",
      "Static bistable latch",
      "Floating-gate threshold shift",
      "Fuse link"
    ],
    "answer": 0,
    "explanation": "DRAM stores charge on a capacitor, which leaks and requires periodic refresh.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U5_Q7",
    "unit": 5,
    "unitName": "Memory Array Subsystem",
    "topic": "SRAM Read",
    "question": "Before an SRAM read operation, the bitlines BL and BL_bar are:",
    "options": [
      "Precharged to V_DD",
      "Grounded to 0 V",
      "Left floating at -V_DD",
      "Shorted to wordline"
    ],
    "answer": 0,
    "explanation": "Precharging BL and BL_bar to V_DD allows the cell to pull one side slightly down.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U5_Q8",
    "unit": 5,
    "unitName": "Memory Array Subsystem",
    "topic": "SRAM Read (Applied)",
    "question": "[Unit 5 \u2013 SRAM Read] Before an SRAM read operation, the bitlines BL and BL_bar are:",
    "options": [
      "Precharged to V_DD",
      "Grounded to 0 V",
      "Left floating at -V_DD",
      "Shorted to wordline"
    ],
    "answer": 0,
    "explanation": "Precharging BL and BL_bar to V_DD allows the cell to pull one side slightly down.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U5_Q9",
    "unit": 5,
    "unitName": "Memory Array Subsystem",
    "topic": "Sense Amplifier",
    "question": "The primary role of a sense amplifier in SRAM/DRAM is to:",
    "options": [
      "Amplify small differential bitline voltage swings into full logic levels",
      "Generate the clock",
      "Decode row addresses",
      "Refresh Flash memory"
    ],
    "answer": 0,
    "explanation": "Sense amplifiers speed up reads by detecting ~50-100 mV differentials.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U5_Q10",
    "unit": 5,
    "unitName": "Memory Array Subsystem",
    "topic": "Sense Amplifier (Applied)",
    "question": "[Unit 5 \u2013 Sense Amplifier] The primary role of a sense amplifier in SRAM/DRAM is to:",
    "options": [
      "Amplify small differential bitline voltage swings into full logic levels",
      "Generate the clock",
      "Decode row addresses",
      "Refresh Flash memory"
    ],
    "answer": 0,
    "explanation": "Sense amplifiers speed up reads by detecting ~50-100 mV differentials.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U5_Q11",
    "unit": 5,
    "unitName": "Memory Array Subsystem",
    "topic": "Row Decoder",
    "question": "An N-bit row address decoder selects how many wordlines?",
    "options": [
      "1 out of 2^N wordlines",
      "All 2^N wordlines",
      "N wordlines",
      "2 wordlines"
    ],
    "answer": 0,
    "explanation": "A row decoder activates exactly one wordline for a given N-bit address.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U5_Q12",
    "unit": 5,
    "unitName": "Memory Array Subsystem",
    "topic": "Row Decoder (Applied)",
    "question": "[Unit 5 \u2013 Row Decoder] An N-bit row address decoder selects how many wordlines?",
    "options": [
      "1 out of 2^N wordlines",
      "All 2^N wordlines",
      "N wordlines",
      "2 wordlines"
    ],
    "answer": 0,
    "explanation": "A row decoder activates exactly one wordline for a given N-bit address.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U5_Q13",
    "unit": 5,
    "unitName": "Memory Array Subsystem",
    "topic": "Flash Memory",
    "question": "Flash memory is non-volatile because it stores charge on a:",
    "options": [
      "Floating gate",
      "Bitline capacitor",
      "6T latch",
      "Clock tree"
    ],
    "answer": 0,
    "explanation": "Trapped electrons on an insulated floating gate shift V_TH even without power.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U5_Q14",
    "unit": 5,
    "unitName": "Memory Array Subsystem",
    "topic": "Flash Memory (Applied)",
    "question": "[Unit 5 \u2013 Flash Memory] Flash memory is non-volatile because it stores charge on a:",
    "options": [
      "Floating gate",
      "Bitline capacitor",
      "6T latch",
      "Clock tree"
    ],
    "answer": 0,
    "explanation": "Trapped electrons on an insulated floating gate shift V_TH even without power.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U5_Q15",
    "unit": 5,
    "unitName": "Memory Array Subsystem",
    "topic": "NAND vs NOR Flash",
    "question": "Compared to NOR Flash, NAND Flash offers:",
    "options": [
      "Higher density and lower cost per bit",
      "Faster random byte access",
      "Zero wear-out",
      "Volatile storage"
    ],
    "answer": 0,
    "explanation": "NAND Flash connects cells in series, achieving much higher density.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U5_Q16",
    "unit": 5,
    "unitName": "Memory Array Subsystem",
    "topic": "NAND vs NOR Flash (Applied)",
    "question": "[Unit 5 \u2013 NAND vs NOR Flash] Compared to NOR Flash, NAND Flash offers:",
    "options": [
      "Higher density and lower cost per bit",
      "Faster random byte access",
      "Zero wear-out",
      "Volatile storage"
    ],
    "answer": 0,
    "explanation": "NAND Flash connects cells in series, achieving much higher density.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U5_Q17",
    "unit": 5,
    "unitName": "Memory Array Subsystem",
    "topic": "Multiported SRAM",
    "question": "A register file with 2 read ports and 1 write port typically uses:",
    "options": [
      "Additional access transistors and dedicated bitlines/wordlines",
      "A single 1T1C cell",
      "No decoders",
      "External DRAM"
    ],
    "answer": 0,
    "explanation": "Multiported SRAM adds wordlines/bitlines per port for simultaneous access.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U5_Q18",
    "unit": 5,
    "unitName": "Memory Array Subsystem",
    "topic": "Multiported SRAM (Applied)",
    "question": "[Unit 5 \u2013 Multiported SRAM] A register file with 2 read ports and 1 write port typically uses:",
    "options": [
      "Additional access transistors and dedicated bitlines/wordlines",
      "A single 1T1C cell",
      "No decoders",
      "External DRAM"
    ],
    "answer": 0,
    "explanation": "Multiported SRAM adds wordlines/bitlines per port for simultaneous access.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  },
  {
    "id": "U5_Q19",
    "unit": 5,
    "unitName": "Memory Array Subsystem",
    "topic": "Memory Hierarchy",
    "question": "In a standard memory hierarchy, which is fastest and smallest?",
    "options": [
      "CPU Registers / L1 SRAM Cache",
      "Main DRAM",
      "NAND Flash SSD",
      "Magnetic Disk"
    ],
    "answer": 0,
    "explanation": "SRAM caches are closest to the CPU and fastest, followed by DRAM and Flash.",
    "difficulty": "Medium",
    "type": "Conceptual/Numerical",
    "marks": 1
  },
  {
    "id": "U5_Q20",
    "unit": 5,
    "unitName": "Memory Array Subsystem",
    "topic": "Memory Hierarchy (Applied)",
    "question": "[Unit 5 \u2013 Memory Hierarchy] In a standard memory hierarchy, which is fastest and smallest?",
    "options": [
      "CPU Registers / L1 SRAM Cache",
      "Main DRAM",
      "NAND Flash SSD",
      "Magnetic Disk"
    ],
    "answer": 0,
    "explanation": "SRAM caches are closest to the CPU and fastest, followed by DRAM and Flash.",
    "difficulty": "Application",
    "type": "Application",
    "marks": 1
  }
];
