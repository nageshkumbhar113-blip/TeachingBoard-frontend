// MHT-CET Physics Std XII notes, part 2: Current Electricity … Semiconductor Devices (8 lessons). Own words; laws as in
// the Balbharati Std XII Physics (English) book. Run: node phy12b.cjs
const { note, G } = require('./_kit_cet.cjs');
const { svg, ln, AR, tx, ci, rc, pa } = G;
const res = (x, y, w) => pa(`M${x} ${y} l${w / 12} -6 l${w / 6} 12 l${w / 6} -12 l${w / 6} 12 l${w / 6} -12 l${w / 6} 12 l${w / 12} -6`);

note('cp12_cur', 'Current Electricity', {
  sub: 'Kirchhoff laws, Wheatstone bridge, metre bridge, potentiometer, galvanometer as ammeter / voltmeter',
  focus: [['Wheatstone and metre bridge', ['cp_cur_bridge']], ['Potentiometer', ['cp_cur_potm']], ['Shunt and series resistance', ['cp_cur_shunt']]],
  map: ['Kirchhoff\'s current and voltage laws', 'Wheatstone bridge and its balance', 'Metre bridge: unknown resistance', 'Potentiometer: emf comparison, internal resistance', 'Galvanometer → ammeter (shunt) and voltmeter (series R)', 'Cells in series and parallel'],
  defs: ['**Kirchhoff current law**: the currents entering a junction = the currents leaving it (charge is conserved).', '**Kirchhoff voltage law**: around any closed loop Σ IR = Σ emf (energy is conserved).', '**Balanced Wheatstone bridge**: no current in the galvanometer when P/Q = R/S.', '**Potential gradient** k = V/L of the potentiometer wire.', '**Shunt**: a small resistance in parallel with a galvanometer.', '**Internal resistance** r: the resistance of the cell itself.'],
  steps: [
    { title: 'Wheatstone bridge', fig: [{ svg: svg(260, 200, pa('M130 20 L40 100 L130 180 L220 100 Z') + ci(130, 100, 14) + tx(124, 105, 'G') + ln(40, 100, 116, 100) + ln(144, 100, 220, 100) + tx(70, 55, 'P') + tx(180, 55, 'Q') + tx(70, 155, 'R') + tx(180, 155, 'S') + ln(130, 20, 130, 8) + ln(130, 180, 130, 195) + tx(140, 15, 'cell')), say: 'When P over Q equals R over S, no current flows through the galvanometer.' }],
      points: ['Balance: P/Q = R/S.', 'Metre bridge: X/R = l/(100 − l), l measured in cm from the end next to X.'] },
    { title: 'Potentiometer', points: ['V = k l: the balancing length is proportional to the voltage.', 'Comparing two cells: E₁/E₂ = l₁/l₂.', 'Internal resistance: r = R (l₁ − l₂)/l₂.', 'It draws no current at balance, so it measures true emf (better than a voltmeter).'] },
    { title: 'Galvanometer conversions', points: ['Into an ammeter: shunt S = Ig G / (I − Ig) in parallel.', 'Into a voltmeter: series R = V/Ig − G.', 'An ideal ammeter has zero resistance; an ideal voltmeter infinite.'] },
  ],
  formulas: [['Ohm', 'V = IR', 'V'], ['Bridge balance', 'P/Q = R/S', ''], ['Metre bridge', 'X = R l /(100 − l)', 'Ω'], ['Potentiometer', 'E₁/E₂ = l₁/l₂', ''], ['Internal resistance', 'r = R(l₁ − l₂)/l₂', 'Ω'], ['Shunt', 'S = IgG/(I − Ig)', 'Ω'], ['Voltmeter series R', 'R = V/Ig − G', 'Ω']],
  types: [['Unknown resistance', 'balance point at l cm', 'X/R = l/(100 − l)'], ['Ratio of emfs', 'balancing lengths', 'E₁/E₂ = l₁/l₂'], ['Shunt for an ammeter', 'galvanometer resistance, full-scale current', 'S = IgG/(I − Ig)'], ['Resistance for a voltmeter', 'range V', 'R = V/Ig − G']],
  solved: [['Metre bridge balances at 40 cm with R = 6 Ω in the right gap. X?', 'X = 6 × 40/60 = 4 Ω.'], ['Cells balance at 300 cm and 200 cm. E₁/E₂?', '3 : 2.'], ['G = 99 Ω, Ig = 10 mA, needed range 1 A. Shunt?', 'S = 0.01 × 99/0.99 = 1 Ω.']],
  self: ['Bridge P = 2, Q = 4, R = 3 Ω. S for balance? [6 Ω]', 'Balance length 60 cm with R = 10 Ω on the right. X? [15 Ω]', 'Ideal voltmeter resistance? [infinite]', 'G = 50 Ω, Ig = 2 mA, voltmeter of 10 V. Series R? [4950 Ω]', 'Why is a potentiometer better than a voltmeter for emf? [no current at balance]'],
  rev: ['Junction law (charge), loop law (energy).', 'Bridge P/Q = R/S; metre bridge X/R = l/(100 − l).', 'Potentiometer V ∝ l.', 'Ammeter: small shunt in parallel; voltmeter: big R in series.'],
  quick: [['Metre bridge', 'measure l from the side of the unknown resistance.'], ['Shunt', 'most of the current goes through the small shunt.']],
  trap: ['Measuring l from the wrong end of the metre bridge.', 'Putting the shunt in series.', 'Using a voltmeter reading as the emf.'],
});

note('cp12_mfc', 'Magnetic Fields due to Electric Current', {
  sub: 'Biot–Savart, Ampere, fields of wire, loop, solenoid, force on charges, cyclotron, moving coil galvanometer',
  focus: [['Field of a wire, loop and solenoid', ['cp_mfc_field']], ['Force on a moving charge; cyclotron', ['cp_mfc_charge']]],
  map: ['Magnetic force on a moving charge: F = q v B sin θ', 'Circular path of a charge; cyclotron', 'Force on a current-carrying wire', 'Biot–Savart law', 'Fields: straight wire, circular loop, solenoid, toroid', 'Torque on a coil; moving coil galvanometer'],
  defs: ['**Lorentz force** F = q(E + v × B).', '**Biot–Savart law**: dB = (μ₀/4π) I dl sin θ / r².', '**Ampere\'s law**: the line integral of B around a closed loop = μ₀ I.', '**μ₀** = 4π × 10⁻⁷ T m/A.', '**Magnetic dipole moment** of a coil m = N I A.', 'Parallel currents attract; opposite currents repel.'],
  steps: [
    { title: 'Fields to remember', table: ['Magnetic field B', ['Source', 'Where', 'B'], [['Long straight wire', 'distance r', 'μ₀I/(2πr)'], ['Circular loop (N turns)', 'centre', 'μ₀NI/(2R)'], ['Solenoid', 'inside, n turns per metre', 'μ₀nI'], ['Toroid', 'inside, radius r', 'μ₀NI/(2πr)']]] },
    { title: 'Charges in a field', fig: [{ svg: svg(240, 170, ci(120, 85, 60, 'c=#2e86de') + ci(180, 85, 7, 'f=#c0392b') + AR + ln(180, 85, 180, 40, 'arr') + tx(186, 55, 'v') + ln(172, 85, 135, 85, 'arr') + tx(140, 78, 'F') + tx(20, 20, '× × × B into page') + tx(20, 165, 'r = mv/(qB)')), say: 'The magnetic force is always at right angles to the velocity, so the charge moves in a circle.' }],
      points: ['Radius r = mv/(qB); period T = 2πm/(qB) — independent of speed.', 'Cyclotron frequency f = qB/(2πm).', 'Force on a wire F = B I L sin θ; between two wires F/L = μ₀ I₁ I₂ /(2π d).'] },
  ],
  formulas: [['Force on charge', 'F = qvB sin θ', 'N'], ['Radius of path', 'r = mv/qB', 'm'], ['Cyclotron frequency', 'f = qB/2πm', 'Hz'], ['Straight wire', 'B = μ₀I/2πr', 'T'], ['Loop centre', 'B = μ₀NI/2R', 'T'], ['Solenoid', 'B = μ₀nI', 'T'], ['Torque on coil', 'τ = NIAB sin θ', 'N m']],
  types: [['Field of wire / loop / solenoid', 'distance, turns, current', 'use the table'], ['Radius or period of a charge', 'proton, electron in B', 'r = mv/qB, T = 2πm/qB'], ['Force between parallel wires', 'two currents, separation', 'μ₀I₁I₂/2πd per metre'], ['Torque on a coil', 'area, turns, angle', 'NIAB sin θ']],
  solved: [['Field 10 cm from a long wire with 5 A?', 'B = 2 × 10⁻⁷ × 5/0.1 = 10⁻⁵ T.'], ['Solenoid with 1000 turns/m and 2 A?', 'B = 4π × 10⁻⁷ × 1000 × 2 ≈ 2.5 × 10⁻³ T.'], ['Speed of a charge doubles in a uniform B. Radius? Period?', 'radius doubles; period unchanged.']],
  self: ['Field at the centre of a loop when the radius doubles? [halves]', 'Work done by the magnetic force on a charge? [zero]', 'Force on a charge moving along B? [zero]', 'Two parallel wires with currents in the same direction? [attract]', 'Unit of μ₀? [T m/A]'],
  rev: ['F = qvB sin θ ⊥ v (no work).', 'r = mv/qB; T = 2πm/qB.', 'Wire μ₀I/2πr; loop μ₀NI/2R; solenoid μ₀nI.'],
  quick: [['μ₀/2π', '= 2 × 10⁻⁷ — use it for wires.'], ['Speed and period', 'faster charge, bigger circle, same period.']],
  trap: ['Using 2πr for a loop (that is the straight wire formula).', 'Thinking the magnetic force speeds up a charge.', 'Using diameter in place of radius at the loop centre.'],
});

note('cp12_mag', 'Magnetic Materials', {
  sub: 'bar magnet, magnetisation, susceptibility, dia-, para- and ferromagnetism, Curie law, hysteresis',
  focus: [['Kinds of magnetic materials and their properties', ['cp_mag_mat']]],
  map: ['Bar magnet as a dipole; torque in a field', 'Magnetisation M, intensity H, B = μ₀(H + M)', 'Susceptibility χ and permeability μr = 1 + χ', 'Diamagnetic, paramagnetic, ferromagnetic materials', 'Curie law and Curie temperature', 'Hysteresis; soft and hard magnetic materials'],
  defs: ['**Magnetisation** M = magnetic moment per unit volume.', '**Susceptibility** χ = M/H.', '**Relative permeability** μr = 1 + χ.', '**Diamagnetic**: χ small and negative; weakly pushed away (Bi, Cu, water).', '**Paramagnetic**: χ small and positive; weakly pulled (Al, Na, O₂); χ = C/T (Curie law).', '**Ferromagnetic**: χ very large and positive (Fe, Co, Ni); above the Curie temperature it becomes paramagnetic.'],
  steps: [
    { title: 'Compare the three kinds', table: ['Magnetic materials', ['Property', 'Dia', 'Para', 'Ferro'], [['χ', 'small, negative', 'small, positive', 'very large, positive'], ['μr', 'slightly less than 1', 'slightly more than 1', 'much more than 1'], ['In a non-uniform field', 'moves to the weaker part', 'moves to the stronger part', 'strongly pulled'], ['Effect of temperature', 'none', 'χ ∝ 1/T', 'becomes para above Curie T']]] },
    { title: 'Hysteresis', points: ['B lags behind H in a ferromagnet; the B–H loop area = energy lost per cycle.', 'Soft iron: narrow loop, small retentivity and coercivity — for transformer cores and electromagnets.', 'Steel: wide loop, large coercivity — for permanent magnets.'] },
  ],
  formulas: [['Field relation', 'B = μ₀(H + M)', 'T'], ['Susceptibility', 'χ = M/H', ''], ['Permeability', 'μr = 1 + χ', ''], ['Curie law', 'χ = C/T', ''], ['Torque on a magnet', 'τ = mB sin θ', 'N m']],
  types: [['Name the material', 'χ negative / small positive / huge', 'dia / para / ferro'], ['Curie law change', 'temperature doubled', 'χ halves'], ['Soft or hard magnet', 'transformer core, permanent magnet', 'soft iron / steel']],
  solved: [['χ of a paramagnet is 2 × 10⁻⁴ at 300 K. At 600 K?', 'χ ∝ 1/T → 10⁻⁴.'], ['χ = −10⁻⁵. Kind?', 'Negative → diamagnetic.'], ['Material for a transformer core?', 'soft iron (narrow hysteresis loop).']],
  self: ['μr of a diamagnet is? [slightly less than 1]', 'Example of a ferromagnet? [iron, cobalt, nickel]', 'Above the Curie temperature a ferromagnet becomes? [paramagnetic]', 'Area of the hysteresis loop gives? [energy lost per cycle]', 'Superconductors show which kind of magnetism? [perfect diamagnetism]'],
  rev: ['Dia χ < 0; para χ > 0 small, χ = C/T; ferro χ huge.', 'μr = 1 + χ.', 'Soft iron for cores, steel for permanent magnets.'],
  quick: [['Sign of χ', 'negative = dia; positive small = para; huge = ferro.']],
  trap: ['Giving diamagnets a positive χ.', 'Using steel for a transformer core.', 'Thinking temperature affects diamagnets.'],
});

note('cp12_emi', 'Electromagnetic Induction', {
  sub: 'Faraday and Lenz laws, motional emf, self and mutual induction, energy in an inductor, generator, transformer',
  focus: [['Induced emf: Faraday, motional, inductors', ['cp_emi_emf']]],
  map: ['Magnetic flux Φ = BA cos θ', 'Faraday\'s law and Lenz\'s law', 'Motional emf e = Blv', 'Eddy currents', 'Self and mutual inductance; energy ½LI²', 'AC generator and transformer'],
  defs: ['**Flux** Φ = B A cos θ, unit weber.', '**Faraday**: e = −N dΦ/dt.', '**Lenz**: the induced current opposes the change that makes it (energy is conserved).', '**Self inductance** L: e = −L dI/dt; unit henry.', '**Mutual inductance** M: e₂ = −M dI₁/dt.', '**Transformer**: Vs/Vp = Ns/Np = Ip/Is (ideal).'],
  steps: [
    { title: 'Motional emf', fig: [{ svg: svg(260, 160, ln(30, 30, 230, 30, 'w=3') + ln(30, 130, 230, 130, 'w=3') + ln(30, 30, 30, 130, 'w=3') + ln(160, 25, 160, 135, 'c=#c0392b w=5') + AR + ln(165, 80, 215, 80, 'arr') + tx(205, 72, 'v') + tx(150, 150, 'rod, length l') + tx(60, 85, '× × B ×')), say: 'A rod sliding on rails cuts the field lines; the emf is B l v.' }],
      points: ['e = B l v; the current I = Blv/R and the force needed to keep it moving F = B²l²v/R.', 'Rotating rod: e = ½ B ω l².', 'Coil of N turns rotating at ω: e₀ = N B A ω.'] },
    { title: 'Inductors and transformers', points: ['Solenoid L = μ₀ N² A / l.', 'Energy stored U = ½ L I².', 'Transformer: step-up has Ns > Np; losses come from eddy currents (reduce with laminated cores), hysteresis and copper resistance.'] },
  ],
  formulas: [['Faraday', 'e = −N dΦ/dt', 'V'], ['Motional', 'e = Blv', 'V'], ['Rotating rod', 'e = ½Bωl²', 'V'], ['Self induction', 'e = −L dI/dt', 'V'], ['Energy', 'U = ½LI²', 'J'], ['Generator peak', 'e₀ = NBAω', 'V'], ['Transformer', 'Vs/Vp = Ns/Np', '']],
  types: [['emf from a flux change', 'flux changes from Φ₁ to Φ₂ in t', 'N ΔΦ/Δt'], ['Rod on rails', 'B, length, speed', 'Blv'], ['Energy in a coil', 'L and I', '½LI²'], ['Transformer turns / current', 'step up / step down', 'V ∝ N, I ∝ 1/N']],
  solved: [['Flux in a 100-turn coil falls from 0.5 to 0.1 Wb in 0.2 s. emf?', 'e = 100 × 0.4/0.2 = 200 V.'], ['Rod 0.5 m moves at 4 m/s across 0.2 T. emf?', 'e = 0.2 × 0.5 × 4 = 0.4 V.'], ['L = 2 H, I = 3 A. Energy?', '½ × 2 × 9 = 9 J.']],
  self: ['Unit of inductance? [henry]', 'Law that gives the direction of induced current? [Lenz]', 'Step-up transformer 1:10 with 220 V in; output? [2200 V]', 'Why laminate a transformer core? [to cut eddy currents]', 'Current doubles in a coil; stored energy? [4 times]'],
  rev: ['e = −N dΦ/dt; Lenz gives the direction.', 'e = Blv; ½Bωl² for a rotating rod.', 'U = ½LI².', 'Vs/Vp = Ns/Np = Ip/Is.'],
  quick: [['Lenz', 'the induced current always fights the change.'], ['Transformer', 'voltage up means current down by the same ratio.']],
  trap: ['Forgetting N in Faraday\'s law.', 'Thinking a transformer works on DC.', 'Writing ½LI (forgetting the square).'],
});

note('cp12_acc', 'AC Circuits', {
  sub: 'rms values, reactance, impedance, LCR circuit, resonance, power factor',
  focus: [['Reactance, impedance, resonance, rms', ['cp_acc_basic']]],
  map: ['AC: e = e₀ sin ωt; rms and mean values', 'Pure R, L and C circuits; phase', 'Reactances XL = ωL, XC = 1/ωC', 'Series LCR: impedance and phase angle', 'Resonance and sharpness (Q factor)', 'Power, power factor, wattless current'],
  defs: ['**rms value** Irms = I₀/√2 ≈ 0.707 I₀ (what meters show).', '**Inductive reactance** XL = ωL = 2πfL.', '**Capacitive reactance** XC = 1/(ωC).', '**Impedance** Z = √(R² + (XL − XC)²).', '**Resonance**: XL = XC, Z = R (smallest), current largest; f₀ = 1/(2π√(LC)).', '**Power factor** cos φ = R/Z.'],
  steps: [
    { title: 'Phase in pure circuits', table: ['Current and voltage', ['Circuit', 'Phase', 'Average power'], [['Pure R', 'in phase', 'Vrms Irms'], ['Pure L', 'current lags voltage by 90°', 'zero'], ['Pure C', 'current leads voltage by 90°', 'zero']]] },
    { title: 'Series LCR', points: ['tan φ = (XL − XC)/R.', 'At resonance the circuit behaves like a pure resistor.', 'Q factor = ω₀L/R: a large Q gives a sharp resonance.', 'Average power P = Vrms Irms cos φ.'] },
  ],
  formulas: [['rms', 'Irms = I₀/√2', 'A'], ['Reactances', 'XL = ωL, XC = 1/ωC', 'Ω'], ['Impedance', 'Z = √(R² + (XL − XC)²)', 'Ω'], ['Resonance', 'f₀ = 1/2π√(LC)', 'Hz'], ['Power', 'P = VrmsIrms cos φ', 'W'], ['Q factor', 'Q = ω₀L/R', '']],
  types: [['rms or peak value', '220 V mains, peak?', 'peak = rms × √2'], ['Resonant frequency', 'L and C given', '1/2π√(LC)'], ['Impedance and current', 'R, XL, XC', 'Z, then I = V/Z'], ['Power factor', 'R and Z', 'cos φ = R/Z']],
  solved: [['Mains 220 V rms. Peak?', '220 × 1.414 ≈ 311 V.'], ['R = 3 Ω, XL = 8 Ω, XC = 4 Ω. Z?', 'Z = √(9 + 16) = 5 Ω.'], ['L = 1 H, C = 1 μF. f₀?', 'f₀ = 1/(2π × 10⁻³) ≈ 159 Hz.']],
  self: ['Power factor of a pure inductor? [zero]', 'XC when frequency doubles? [halves]', 'Impedance at resonance? [R]', 'Phase of current in a capacitor? [leads by 90°]', 'Irms when I₀ = 10√2 A? [10 A]'],
  rev: ['rms = peak/√2.', 'XL = ωL, XC = 1/ωC.', 'Z = √(R² + (XL − XC)²); resonance XL = XC.', 'P = VI cos φ.'],
  quick: [['Frequency effect', 'XL grows with f, XC falls with f.'], ['Wattless current', 'pure L or C: power factor 0.']],
  trap: ['Adding R, XL and XC directly.', 'Using the peak value where rms is asked.', 'Giving the capacitor current a lag.'],
});

note('cp12_dual', 'Dual Nature of Radiation and Matter', {
  sub: 'photoelectric effect, Einstein equation, stopping potential, de Broglie waves',
  focus: [['Photoelectric effect', ['cp_dual_photo']], ['de Broglie wavelength', ['cp_dual_debroglie']]],
  map: ['Photoelectric effect and its observations', 'Work function and threshold frequency', 'Einstein\'s equation', 'Stopping potential and graphs', 'Photon: energy and momentum', 'de Broglie waves; Davisson–Germer'],
  defs: ['**Photon energy** E = hν = hc/λ.', '**Work function** φ₀ = h ν₀: least energy to free an electron.', '**Einstein**: hν = φ₀ + KEmax.', '**Stopping potential** V₀: e V₀ = KEmax.', '**de Broglie wavelength** λ = h/p = h/mv.', 'Electron accelerated through V volts: λ = 1.227/√V nm.'],
  steps: [
    { title: 'Photoelectric graphs', fig: [{ svg: svg(260, 170, AR + ln(30, 150, 250, 150, 'arr') + ln(40, 160, 40, 15, 'arr') + tx(240, 166, 'ν') + tx(10, 20, 'KE') + ln(90, 150, 220, 40, 'c=#c0392b') + tx(80, 166, 'ν₀') + tx(175, 125, 'slope = h')), say: 'Maximum kinetic energy rises in a straight line with frequency; the line starts at the threshold frequency and its slope is h.' }],
      points: ['Below ν₀ no electron comes out, however bright the light.', 'Brighter light (same ν): more electrons, same KEmax.', 'Higher ν: larger KEmax and larger stopping potential.'] },
    { title: 'Matter waves', points: ['λ = h/√(2mK) for a particle of kinetic energy K.', 'For the same KE, the heavier particle has the shorter wavelength.', 'Davisson and Germer showed electron diffraction — proof of matter waves.'] },
  ],
  formulas: [['Photon', 'E = hν = hc/λ', 'J'], ['Einstein', 'hν = φ₀ + KEmax', 'J'], ['Stopping potential', 'eV₀ = KEmax', 'V'], ['de Broglie', 'λ = h/mv = h/√(2mK)', 'm'], ['Electron through V', 'λ = 1.227/√V', 'nm'], ['Useful', 'hc ≈ 1240 eV nm', '']],
  types: [['KE or stopping potential', 'wavelength and work function', 'hc/λ − φ₀'], ['Threshold wavelength', 'work function given', 'λ₀ = hc/φ₀'], ['de Broglie wavelength', 'electron through V volts', '1.227/√V nm'], ['Effect of intensity', 'brighter light', 'more current, same KE']],
  solved: [['Light of 248 nm on a metal of φ₀ = 3 eV. KEmax?', 'E = 1240/248 = 5 eV → KE = 2 eV, V₀ = 2 V.'], ['Threshold wavelength for φ₀ = 2.48 eV?', 'λ₀ = 1240/2.48 = 500 nm.'], ['Electron through 100 V. λ?', '1.227/10 ≈ 0.123 nm.']],
  self: ['Intensity doubled at the same ν: KEmax? [same]', 'Slope of the V₀–ν graph? [h/e]', 'Voltage made 4 times; electron λ? [halves]', 'Photon of 1240 nm has energy? [1 eV]', 'Proton and electron with equal KE: shorter λ? [proton]'],
  rev: ['hν = φ₀ + KEmax; eV₀ = KEmax.', 'Intensity → number; frequency → energy.', 'λ = h/p; electron 1.227/√V nm.'],
  quick: [['1240 rule', 'E(eV) = 1240/λ(nm).']],
  trap: ['Saying brighter light gives faster electrons.', 'Forgetting to change nm to m when not using 1240.', 'Using the frequency in place of the threshold frequency.'],
});

note('cp12_atom', 'Structure of Atoms and Nuclei', {
  sub: 'Bohr model, hydrogen spectrum, nuclear size, mass defect, binding energy, radioactive decay',
  focus: [['Bohr model and spectral lines', ['cp_atom_bohr']], ['Radioactive decay and half-life', ['cp_atom_decay']]],
  map: ['Rutherford model and its limits', 'Bohr\'s postulates; radius, speed, energy', 'Hydrogen spectrum: Lyman, Balmer, Paschen', 'Nucleus: size R = R₀A^(1/3), mass defect, binding energy', 'Radioactivity: α, β, γ and the decay law', 'Fission and fusion'],
  defs: ['**Bohr energy** Eₙ = −13.6/n² eV (hydrogen); radius rₙ = 0.53 n² Å.', '**Angular momentum** is quantised: m v r = n h/2π.', '**Rydberg**: 1/λ = R (1/n₁² − 1/n₂²), R = 1.097 × 10⁷ m⁻¹.', '**Mass defect** Δm = (mass of separate nucleons) − (mass of nucleus).', '**Binding energy** = Δm c²; 1 u = 931.5 MeV.', '**Half-life** T½ = 0.693/λ; mean life τ = 1/λ.'],
  steps: [
    { title: 'Energy levels of hydrogen', fig: [{ svg: svg(330, 190, ln(40, 170, 220, 170) + tx(225, 174, 'n=1  −13.6 eV') + ln(40, 90, 220, 90) + tx(225, 94, 'n=2  −3.4') + ln(40, 55, 220, 55) + tx(225, 59, 'n=3  −1.51') + ln(40, 38, 220, 38) + tx(225, 42, 'n=4  −0.85') + AR + ln(70, 90, 70, 168, 'arr') + tx(50, 130, 'Lyman') + ln(140, 55, 140, 88, 'arr') + tx(148, 78, 'Balmer')), say: 'Jumps down to n equal 1 give the Lyman series (ultraviolet); to n equal 2 the Balmer series (visible).' }],
      points: ['Lyman → n = 1 (UV); Balmer → n = 2 (visible); Paschen → n = 3 (infrared).', 'Ionisation energy of hydrogen = 13.6 eV.'] },
    { title: 'Decay', points: ['N = N₀ e^(−λt); after n half-lives N = N₀/2ⁿ.', 'α decay: A − 4, Z − 2. β⁻ decay: A same, Z + 1. γ: no change in A or Z.', 'Fission splits a heavy nucleus; fusion joins light nuclei — both release energy because binding energy per nucleon rises.'] },
  ],
  formulas: [['Energy', 'Eₙ = −13.6/n² eV', 'eV'], ['Radius', 'rₙ = 0.53 n² Å', 'Å'], ['Rydberg', '1/λ = R(1/n₁² − 1/n₂²)', 'm⁻¹'], ['Nuclear radius', 'R = R₀A^(1/3)', 'fm'], ['Binding energy', 'BE = Δm × 931.5 MeV', 'MeV'], ['Decay', 'N = N₀/2ⁿ, T½ = 0.693/λ', '']],
  types: [['Energy / radius of an orbit', 'n given', '−13.6/n², 0.53n²'], ['Wavelength of a line', 'transition n₂ → n₁', 'Rydberg'], ['Amount left after time t', 'half-life given', 'N₀/2ⁿ'], ['Daughter nucleus', 'α and β emissions', 'A − 4, Z − 2 per α; Z + 1 per β']],
  solved: [['Energy of hydrogen in n = 3?', '−13.6/9 = −1.51 eV.'], ['T½ = 5 days. Fraction left after 20 days?', '4 half-lives → 1/16.'], ['²³⁸U emits one α. New A and Z?', '234 and 90.']],
  self: ['Radius of n = 2 orbit in terms of n = 1? [4 times]', 'Series in the visible region? [Balmer]', 'Mean life when λ = 0.1 per s? [10 s]', 'Mass number change in β decay? [none]', 'Ionisation energy of H? [13.6 eV]'],
  rev: ['Eₙ = −13.6/n² eV; rₙ ∝ n².', 'Lyman n=1, Balmer n=2, Paschen n=3.', 'N = N₀/2ⁿ; T½ = 0.693/λ.', 'α: A−4, Z−2; β⁻: Z+1.'],
  quick: [['Half-lives', 'count them: t/T½, then divide by 2 that many times.']],
  trap: ['Writing the energy as positive.', 'Changing A in β decay.', 'Mixing mean life (1/λ) with half-life (0.693/λ).'],
});

note('cp12_semi', 'Semiconductor Devices', {
  sub: 'p-n junction, rectifiers, Zener, LED, photodiode, solar cell, transistor, logic gates',
  focus: [['Logic gates and truth tables', ['cp_semi_gate']], ['Transistor: α, β, gain', ['cp_semi_trans']]],
  map: ['p-n junction: depletion layer and barrier', 'Forward and reverse bias', 'Half-wave and full-wave rectifiers', 'Zener diode as a voltage regulator', 'LED, photodiode, solar cell', 'Transistor (CE) and logic gates'],
  defs: ['**Forward bias**: p to +, n to −; the barrier falls and current flows.', '**Reverse bias**: the barrier rises; only a tiny current.', '**Rectifier**: changes AC to DC.', '**Zener diode**: used in reverse breakdown to keep the voltage steady.', '**Transistor gains**: α = IC/IE (< 1), β = IC/IB; β = α/(1 − α).', '**IE = IB + IC**.'],
  steps: [
    { title: 'Logic gates', table: ['Truth tables (A, B → Y)', ['A B', 'AND', 'OR', 'NAND', 'NOR', 'XOR'], [['0 0', '0', '0', '1', '1', '0'], ['0 1', '0', '1', '1', '0', '1'], ['1 0', '0', '1', '1', '0', '1'], ['1 1', '1', '1', '0', '0', '0']]],
      points: ['NOT gives the opposite of the input.', 'NAND and NOR are universal gates — any gate can be built from them.'] },
    { title: 'Rectifiers and the transistor', points: ['Half-wave: output frequency = input frequency; full-wave: twice the input frequency.', 'In a CE amplifier the output is 180° out of phase with the input.', 'Voltage gain Av = β × (RL/Rin).'] },
  ],
  formulas: [['Transistor currents', 'IE = IB + IC', 'A'], ['α', 'α = IC/IE', ''], ['β', 'β = IC/IB = α/(1 − α)', ''], ['Voltage gain', 'Av = β RL/Rin', ''], ['Full-wave ripple', 'f(out) = 2 f(in)', 'Hz']],
  types: [['Output of a gate combination', 'inputs and gates drawn', 'go gate by gate with a truth table'], ['β from α (or back)', 'α = 0.98', 'β = α/(1 − α)'], ['Base / collector current', 'IE and β given', 'IE = IB + IC'], ['Rectifier output frequency', '50 Hz input, full wave', '100 Hz']],
  solved: [['α = 0.98. β?', 'β = 0.98/0.02 = 49.'], ['IB = 20 μA, β = 100. IC?', 'IC = 2 mA.'], ['Inputs A = 1, B = 1 to NAND?', 'AND gives 1 → NAND gives 0.']],
  self: ['Universal gates? [NAND and NOR]', 'Output frequency of a half-wave rectifier on 50 Hz? [50 Hz]', 'Bias for an LED to glow? [forward]', 'Zener diode works in? [reverse breakdown]', 'Phase of CE output? [180°]'],
  rev: ['Forward bias conducts; reverse blocks.', 'Full-wave output at 2f.', 'β = α/(1 − α); IE = IB + IC.', 'NAND, NOR universal.'],
  quick: [['NAND', 'output 0 only when all inputs are 1.'], ['NOR', 'output 1 only when all inputs are 0.']],
  trap: ['Giving the full-wave output the input frequency.', 'Mixing IB and IE in β.', 'Forgetting a photodiode works in reverse bias.'],
});
