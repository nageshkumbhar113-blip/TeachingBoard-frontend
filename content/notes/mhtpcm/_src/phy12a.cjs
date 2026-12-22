// MHT-CET Physics Std XII notes, part 1: Rotational Dynamics … Superposition of Waves (8 lessons). Own words; laws as in
// the Balbharati Std XII Physics (English) book. Run: node phy12a.cjs
const { note, G } = require('./_kit_cet.cjs');
const { svg, ln, AR, tx, ci, rc, pa } = G;

note('cp12_rot', 'Rotational Dynamics', {
  sub: 'circular motion, banking, vertical circle, moment of inertia, angular momentum, rolling',
  focus: [['Banking, conical pendulum, vertical circle', ['cp_rot_bank', 'cp_rot_vcircle']], ['Moment of inertia and radius of gyration', ['cp_rot_mi', 'cp_rot_gyr']], ['Angular momentum conservation; rolling', ['cp_rot_amc', 'cp_rot_roll'], 2]],
  map: ['Uniform circular motion: centripetal force', 'Banking of roads and the conical pendulum', 'Vertical circle: speeds at top and bottom', 'Moment of inertia, parallel and perpendicular axes', 'Torque, angular momentum and its conservation', 'Rolling: kinetic energy shared between moving and turning'],
  defs: ['**Centripetal force** = mv²/r, always towards the centre; it changes only the direction of velocity.', '**Angular velocity** ω = θ/t (rad/s); v = rω.', '**Moment of inertia** I = Σ m r² — how hard a body is to turn about an axis.', '**Radius of gyration** K: I = M K²; K is the distance at which the whole mass could sit.', '**Torque** τ = r F sin θ = I α — the turning effect of a force.', '**Angular momentum** L = I ω; with no outside torque, L stays constant.'],
  steps: [
    { title: 'Banking and the conical pendulum', points: ['On a banked road with no friction, the normal force supplies the centripetal force: tan θ = v²/(r g).', 'With friction μ, the greatest safe speed is v² = r g (μ + tan θ)/(1 − μ tan θ).', 'Conical pendulum: the string makes angle θ with the vertical; tan θ = v²/(r g) and the period T = 2π√(L cos θ / g).'] },
    { title: 'The vertical circle', fig: [{ svg: svg(260, 200, AR + ci(130, 100, 70) + ci(130, 30, 8, 'f=#2e86de') + ci(130, 170, 8, 'f=#2e86de') + tx(145, 25, 'top: v² ≥ rg') + tx(145, 190, 'bottom: v² ≥ 5rg') + ln(130, 100, 130, 38, 'dash') + tx(134, 70, 'r')), say: 'At the top gravity alone can give the centripetal force; at the bottom the string must also lift the weight.' }],
      points: ['Least speed at the top: v = √(r g) (tension just zero).', 'Least speed at the bottom: v = √(5 r g).', 'Tension at the bottom − tension at the top = 6 m g (for a whole circle).'] },
    { title: 'Moment of inertia and rolling', table: ['Moment of inertia of common bodies (about the axis named)', ['Body', 'Axis', 'I'], [['Thin ring', 'through centre, ⊥ plane', 'M R²'], ['Disc', 'through centre, ⊥ plane', '½ M R²'], ['Solid sphere', 'diameter', '2/5 M R²'], ['Hollow sphere', 'diameter', '2/3 M R²'], ['Thin rod', 'centre, ⊥ length', 'M L²/12'], ['Thin rod', 'one end, ⊥ length', 'M L²/3']]],
      points: ['Parallel axes: I = I(cm) + M h². Perpendicular axes (flat body): Iz = Ix + Iy.', 'Rolling KE = ½ m v² (1 + K²/R²). Down a slope: v² = 2 g h / (1 + K²/R²) — the smaller K²/R², the faster it rolls.'] },
  ],
  formulas: [['Centripetal force', 'F = m v²/r = m r ω²', 'N'], ['Banking (no friction)', 'tan θ = v²/(r g)', 'θ = banking angle'], ['Vertical circle', 'v(top) ≥ √(rg), v(bottom) ≥ √(5rg)', 'm/s'], ['Moment of inertia', 'I = Σ m r² = M K²', 'kg m²'], ['Torque', 'τ = I α', 'N m'], ['Angular momentum', 'L = I ω, I₁ω₁ = I₂ω₂', 'kg m²/s'], ['Rotational KE', 'E = ½ I ω²', 'J'], ['Rolling KE', '½ m v² (1 + K²/R²)', 'J']],
  types: [['Safe speed on a banked road', 'angle of banking, radius, speed', 'tan θ = v²/rg'], ['Speed / tension in a vertical circle', 'string, top, bottom, just completes', '√(rg) at top, √(5rg) at bottom'], ['Moment of inertia about another axis', 'about the end, tangent, edge', 'parallel / perpendicular axis theorem'], ['Skater or turntable', 'arms pulled in, man walks to the centre', 'I₁ω₁ = I₂ω₂'], ['Which body reaches first', 'ring, disc, sphere rolling down', 'smaller K²/R² wins: solid sphere first']],
  solved: [['A road of radius 50 m is banked for 10 m/s (g = 10 m/s²). Angle?', 'tan θ = v²/rg = 100/500 = 0.2 → θ = tan⁻¹(0.2).'], ['A stone on a 1.6 m string just completes a vertical circle. Least speed at the top?', 'v = √(rg) = √(16) = 4 m/s.'], ['A skater spins at 2 rev/s; she halves her moment of inertia. New speed?', 'I₁ω₁ = I₂ω₂ → ω₂ = 2ω₁ = 4 rev/s.']],
  self: ['MI of a disc about a tangent in its plane, given ½MR² about its axis? [5/4 M R²]', 'Radius of gyration of a solid sphere about a diameter? [√(2/5) R]', 'Banking angle for v = 20 m/s, r = 40 m (g = 10)? [tan θ = 1, 45°]', 'Ratio of rotational to total KE of a rolling ring? [1 : 2]', 'Least speed at the bottom of a vertical circle of radius 2.5 m? [√125 ≈ 11.2 m/s]'],
  rev: ['F = m v²/r towards the centre; banking tan θ = v²/rg.', 'Vertical circle: √(rg) at top, √(5rg) at bottom, T(bottom) − T(top) = 6mg.', 'I = Σmr²; ring MR², disc ½MR², solid sphere 2/5 MR².', 'No outside torque → I ω constant.', 'Rolling: v² = 2gh/(1 + K²/R²).'],
  quick: [['Who rolls down first?', 'solid sphere (0.4) → disc (0.5) → hollow sphere (0.67) → ring (1): smaller K²/R² first.'], ['Rolling ring', 'half the KE is in turning.']],
  trap: ['Using sin θ in place of tan θ for banking.', 'Using √(5rg) at the top of the circle.', 'Forgetting M h² in the parallel axis theorem.', 'Taking ω in rev/s inside ½Iω² — change to rad/s (× 2π).'],
});

note('cp12_flu', 'Mechanical Properties of Fluids', {
  sub: 'pressure, surface tension, capillarity, viscosity, Stokes, Bernoulli',
  focus: [['Capillary rise and surface energy', ['cp_flu_cap', 'cp_flu_excess', 'cp_flu_drops']], ['Viscosity: Stokes and terminal velocity', ['cp_flu_stokes']], ['Flow: continuity and Bernoulli', ['cp_flu_flow'], 2]],
  map: ['Pressure in a fluid: P = h ρ g', 'Surface tension and surface energy', 'Excess pressure in drops and bubbles', 'Angle of contact and capillary rise', 'Viscosity, Stokes law, terminal velocity', 'Equation of continuity and Bernoulli\'s equation'],
  defs: ['**Pressure** at depth h: P = P₀ + h ρ g.', '**Surface tension** T = force per unit length on a line in the surface (N/m) = surface energy per unit area (J/m²).', '**Angle of contact** θ: below 90° the liquid wets the glass and rises (water); above 90° it falls (mercury).', '**Viscosity** η: the liquid\'s inner friction; unit N s/m² (Pa s).', '**Terminal velocity**: the steady speed when weight = buoyancy + viscous drag.', '**Streamline flow**: every particle follows the path of the one before it.'],
  steps: [
    { title: 'Capillary rise', fig: [{ svg: svg(240, 190, rc(40, 120, 160, 60, 'f=#d6eaf8') + rc(105, 20, 30, 160) + rc(107, 55, 26, 123, 'f=#aed6f1') + pa('M107 55 Q120 68 133 55') + tx(145, 70, 'h') + ln(140, 58, 140, 120, 'dash') ), say: 'Water wets glass, so it climbs the thin tube until the weight of the column balances the pull of surface tension.' }],
      points: ['h = 2 T cos θ / (r ρ g): a thinner tube gives a higher rise (h ∝ 1/r).', 'If the tube is shorter than h, water does not overflow — it only changes the curve of its surface.'] },
    { title: 'Drops and bubbles', points: ['Excess pressure inside a drop = 2T/r; inside a soap bubble (two surfaces) = 4T/r.', 'Work to blow a bubble of radius r = T × 2 × 4πr² (two surfaces).', 'When n small drops join into one big drop, surface area falls and energy is released.'] },
    { title: 'Viscosity and flow', points: ['Stokes law: viscous force F = 6 π η r v.', 'Terminal velocity v = 2 r² (ρ − σ) g / (9 η): v ∝ r².', 'Continuity: A₁v₁ = A₂v₂ — the narrow part has the fast flow.', 'Bernoulli: P + ½ρv² + ρgh = constant along a streamline.'] },
  ],
  formulas: [['Pressure at depth', 'P = P₀ + hρg', 'Pa'], ['Surface tension', 'T = F/L = W/ΔA', 'N/m'], ['Excess pressure', 'drop 2T/r, bubble 4T/r', 'Pa'], ['Capillary rise', 'h = 2T cos θ / (r ρ g)', 'm'], ['Stokes law', 'F = 6πηrv', 'N'], ['Terminal velocity', 'v = 2r²(ρ − σ)g / 9η', 'm/s'], ['Continuity', 'A₁v₁ = A₂v₂', ''], ['Bernoulli', 'P + ½ρv² + ρgh = constant', 'Pa']],
  types: [['Rise in a capillary', 'radius, angle of contact, density', 'h = 2T cos θ / rρg'], ['Bubble or drop pressure', 'soap bubble, drop, excess', '4T/r bubble, 2T/r drop'], ['Drops merge / split', 'n drops coalesce, energy released', 'equal volume: R = n^(1/3) r'], ['Terminal velocity of a ball', 'falls through oil, glycerine', 'v ∝ r²'], ['Speed in a narrow pipe', 'area halves, speed?', 'A₁v₁ = A₂v₂']],
  solved: [['Water (T = 0.07 N/m, θ = 0) in a tube of radius 0.1 mm (g = 10). Rise?', 'h = 2 × 0.07 / (10⁻⁴ × 1000 × 10) = 0.14 m.'], ['Excess pressure in a soap bubble of radius 2 cm, T = 0.03 N/m?', '4T/r = 0.12/0.02 = 6 Pa.'], ['A sphere\'s terminal speed is 2 cm/s; a sphere of double radius?', 'v ∝ r² → 8 cm/s.']],
  self: ['Rise when the radius of the tube is halved? [doubles]', 'Excess pressure in a drop of radius 1 mm, T = 0.07 N/m? [140 Pa]', '27 drops merge; radius of the big drop? [3r]', 'Water flows at 2 m/s in a pipe; speed where the area is one-fourth? [8 m/s]', 'Unit of viscosity? [N s/m² or Pa s]'],
  rev: ['h = 2T cos θ / rρg; thinner tube, higher rise.', 'Drop 2T/r; bubble 4T/r.', 'F = 6πηrv; terminal v ∝ r².', 'A v constant; P + ½ρv² + ρgh constant.'],
  quick: [['n drops merge', 'big radius R = n^(1/3) r; energy released because the area falls.'], ['Bubble', 'two surfaces → double the drop values.']],
  trap: ['Using diameter in place of radius in h = 2T cos θ / rρg.', 'Using 2T/r for a soap bubble (it is 4T/r).', 'Forgetting that a shorter tube does not make water overflow.'],
});

note('cp12_ktg', 'Kinetic Theory of Gases and Radiation', {
  sub: 'pressure of a gas, rms speed, degrees of freedom, black body radiation, Stefan and Wien',
  focus: [['rms speed and kinetic energy of gas molecules', ['cp_ktg_rms']], ['Radiation: Stefan, Wien, Kirchhoff', ['cp_ktg_rad']], ['Degrees of freedom and γ', ['cp_ktg_gamma'], 2]],
  map: ['Ideal gas and its assumptions', 'Pressure from molecular collisions: P = ⅓ ρ c²', 'rms speed and temperature', 'Degrees of freedom, equipartition, Cp, Cv, γ', 'Heat radiation: absorptivity, emissivity, black body', 'Kirchhoff, Stefan–Boltzmann and Wien laws'],
  defs: ['**rms speed** = √(3RT/M) = √(3kT/m): grows with √T, falls with √M.', '**Mean KE per molecule** = 3/2 k T — depends only on temperature.', '**Degrees of freedom**: independent ways a molecule can hold energy; each gets ½ k T.', '**Perfect black body**: absorbs all radiation falling on it (a = 1).', '**Emissive power**: energy radiated per unit area per second.', '**Coefficients**: a + r + t = 1 (absorption, reflection, transmission).'],
  steps: [
    { title: 'Molecular speeds', points: ['P = ⅓ (N m / V) c² = ⅓ ρ c².', 'vrms ∝ √(T/M): double the kelvin temperature → speed × √2.', 'At the same T all gases have the same mean KE per molecule; the lighter gas moves faster.'] },
    { title: 'Heat capacities', table: ['Degrees of freedom (room temperature)', ['Gas', 'f', 'Cv', 'Cp', 'γ = Cp/Cv'], [['Monatomic (He)', '3', '3/2 R', '5/2 R', '5/3 ≈ 1.67'], ['Diatomic (O₂, N₂)', '5', '5/2 R', '7/2 R', '7/5 = 1.4'], ['Triatomic, non-linear', '6', '3 R', '4 R', '4/3 ≈ 1.33']]], points: ['Cp − Cv = R (Mayer).', 'γ = 1 + 2/f.'] },
    { title: 'Radiation laws', points: ['Kirchhoff: good absorbers are good emitters (a = e at a temperature).', 'Stefan–Boltzmann: E = σ T⁴ for a black body, E = e σ T⁴ for others; σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴.', 'Wien: λmax T = b, b = 2.898 × 10⁻³ m K — a hotter body glows at a shorter wavelength.'] },
  ],
  formulas: [['Pressure', 'P = ⅓ ρ c²', 'Pa'], ['rms speed', 'vrms = √(3RT/M)', 'm/s'], ['Mean KE', '3/2 k T per molecule', 'J'], ['Mayer', 'Cp − Cv = R', 'J/mol K'], ['γ', 'γ = 1 + 2/f', ''], ['Stefan', 'E = e σ T⁴', 'W/m²'], ['Wien', 'λmax T = b', 'm K']],
  types: [['rms speed ratio of two gases / temperatures', 'O₂ and H₂, T doubled', 'vrms ∝ √(T/M)'], ['Power radiated when T changes', 'temperature doubled', 'E ∝ T⁴'], ['Wavelength of peak emission', 'star, sun, λmax', 'λmax T = b'], ['γ of a gas', 'monatomic, diatomic', 'γ = 1 + 2/f']],
  solved: [['Temperature of a gas rises from 300 K to 1200 K. rms speed?', 'vrms ∝ √T → × √4 = × 2.'], ['A black body at 500 K radiates E. At 1000 K?', 'E ∝ T⁴ → 16 E.'], ['λmax = 0.5 μm for a star (b = 2.9 × 10⁻³ m K). T?', 'T = b/λ = 2.9 × 10⁻³ / 5 × 10⁻⁷ = 5800 K.']],
  self: ['Ratio of vrms of H₂ to O₂ at the same T? [4 : 1]', 'γ of a diatomic gas? [1.4]', 'If T doubles, λmax becomes? [half]', 'Mean KE of a molecule at T? [3/2 kT]', 'For a perfect black body, a = ? [1]'],
  rev: ['vrms = √(3RT/M) ∝ √(T/M).', 'KE per molecule 3/2 kT (only T).', 'γ: 1.67, 1.4, 1.33 for mono-, di-, tri-atomic.', 'E = eσT⁴; λmax T = b.'],
  quick: [['Speed ratio', 'vrms(1)/vrms(2) = √(M₂/M₁) at the same T.'], ['Radiation', 'T doubled → power × 16, λmax halved.']],
  trap: ['Using °C in place of kelvin in √T or T⁴.', 'Taking molar mass in g/mol inside √(3RT/M) — use kg/mol.', 'Thinking heavier gases have more KE at the same T.'],
});

note('cp12_thd', 'Thermodynamics', {
  sub: 'first law, work, processes, heat engines and refrigerators',
  focus: [['First law and processes', ['cp_th_first']], ['Work done by a gas', ['cp_th_work']], ['Heat engine and refrigerator', ['cp_th_engine'], 2]],
  map: ['Thermal equilibrium and the zeroth law', 'Internal energy, heat and work', 'First law: ΔU = Q − W (work done BY the gas)', 'Isothermal, adiabatic, isobaric, isochoric processes', 'P–V diagrams: work = area', 'Heat engine, refrigerator, second law, Carnot'],
  defs: ['**Zeroth law**: two bodies each in equilibrium with a third are in equilibrium with each other.', '**First law (physics book)**: Q = ΔU + W, W = work done BY the system.', '**Isothermal**: T constant, ΔU = 0, Q = W.', '**Adiabatic**: Q = 0, P V^γ = constant.', '**Efficiency** of an engine η = W/QH = 1 − QC/QH.', '**Coefficient of performance** of a refrigerator K = QC/W.'],
  steps: [
    { title: 'Work on a P–V diagram', fig: [{ svg: svg(260, 190, AR + ln(30, 170, 250, 170, 'arr') + ln(30, 170, 30, 10, 'arr') + tx(240, 186, 'V') + tx(10, 20, 'P') + pa('M70 50 Q120 120 200 140', 'c=#c0392b') + ln(70, 50, 70, 170, 'dash') + ln(200, 140, 200, 170, 'dash') + pa('M70 170 L70 50 Q120 120 200 140 L200 170 Z', 'f=#fadbd8') + tx(110, 160, 'W = area')), say: 'The work done by a gas is the area under its curve on the P–V graph.' }],
      points: ['Isobaric work W = P ΔV; isochoric W = 0.', 'Isothermal work W = 2.303 n R T log₁₀(V₂/V₁).', 'Cyclic process: ΔU = 0, net work = area inside the loop.'] },
    { title: 'Engines and refrigerators', points: ['Carnot engine: η = 1 − TC/TH (kelvin) — no engine between the same temperatures does better.', 'Refrigerator (Carnot): K = TC/(TH − TC).', 'Second law: heat does not flow by itself from cold to hot; no engine turns all heat into work.'] },
  ],
  formulas: [['First law', 'Q = ΔU + W', 'J'], ['Isobaric work', 'W = P(V₂ − V₁)', 'J'], ['Isothermal work', 'W = 2.303 nRT log(V₂/V₁)', 'J'], ['Adiabatic', 'PV^γ = constant', ''], ['Engine efficiency', 'η = 1 − QC/QH = 1 − TC/TH', ''], ['Refrigerator', 'K = QC/W = TC/(TH − TC)', '']],
  types: [['Change in internal energy', 'heat given, work done', 'ΔU = Q − W'], ['Efficiency of a Carnot engine', 'source and sink temperatures', '1 − TC/TH in kelvin'], ['Work from a P–V graph', 'area, cycle, loop', 'area under / inside'], ['COP of a refrigerator', 'freezer, room temperature', 'TC/(TH − TC)']],
  solved: [['A gas gets 500 J of heat and does 200 J of work. ΔU?', 'ΔU = Q − W = 300 J.'], ['Carnot engine between 527 °C and 127 °C. η?', 'TH = 800 K, TC = 400 K → η = 1 − 400/800 = 50%.'], ['Gas expands at 2 × 10⁵ Pa from 1 L to 3 L. Work?', 'W = PΔV = 2 × 10⁵ × 2 × 10⁻³ = 400 J.']],
  self: ['ΔU in an isothermal process of an ideal gas? [0]', 'Q in an adiabatic process? [0]', 'Carnot η between 300 K and 600 K? [50%]', 'Net work in a cycle equals? [area of the loop]', 'COP of a Carnot refrigerator between 250 K and 300 K? [5]'],
  rev: ['Q = ΔU + W (W by the gas).', 'Isothermal ΔU = 0; adiabatic Q = 0; isochoric W = 0.', 'Work = area under P–V.', 'η = 1 − TC/TH; K = TC/(TH − TC).'],
  quick: [['Signs', 'heat in +, work BY gas +; the chemistry book writes W = −PΔV (work ON the system) — same physics.'], ['Efficiency', 'always change °C to K first.']],
  trap: ['Using °C in the Carnot formula.', 'Mixing the physics sign (W by gas) with the chemistry sign (W on system).', 'Thinking η can be 100%.'],
});

note('cp12_osc', 'Oscillations', {
  sub: 'simple harmonic motion, pendulum, spring, energy, damping',
  focus: [['Period of pendulum and spring', ['cp_osc_period']], ['Speed, acceleration and energy in SHM', ['cp_osc_vmax']]],
  map: ['Periodic and oscillatory motion', 'SHM: a = −ω² x', 'Displacement, velocity, acceleration', 'Simple pendulum and spring–mass system', 'Energy in SHM', 'Damped and forced oscillations, resonance'],
  defs: ['**SHM**: acceleration ∝ displacement, directed towards the mean position: a = −ω² x.', '**Amplitude** A: the largest displacement.', '**Period** T = 2π/ω; **frequency** n = 1/T.', '**Phase**: tells where the particle is in its cycle.', '**Resonance**: a forced oscillation with the driving frequency equal to the natural frequency gives the largest amplitude.', '**Damping**: amplitude dies out because of friction.'],
  steps: [
    { title: 'Equations of SHM', points: ['x = A sin(ωt + α).', 'v = ω √(A² − x²): largest (Aω) at the mean position, zero at the ends.', 'a = −ω² x: largest (Aω²) at the ends, zero at the mean position.'] },
    { title: 'Pendulum and spring', fig: [{ svg: svg(260, 170, ln(20, 10, 120, 10, 'w=3') + ln(70, 10, 110, 120) + ci(110, 128, 9, 'f=#2e86de') + ln(70, 10, 70, 130, 'dash') + tx(80, 80, 'L') + ln(150, 10, 250, 10, 'w=3') + pa('M200 10 l8 8 l-16 8 l16 8 l-16 8 l16 8 l-16 8 l8 8') + rc(185, 74, 30, 25, 'f=#f5b041') + tx(222, 92, 'm')), say: 'A pendulum swings with T = 2π√(L/g); a mass on a spring with T = 2π√(m/k).' }],
      points: ['Simple pendulum T = 2π√(L/g) — independent of the mass.', 'Spring T = 2π√(m/k). Springs in series: 1/k = 1/k₁ + 1/k₂; in parallel: k = k₁ + k₂.', 'Seconds pendulum: T = 2 s, L ≈ 1 m.'] },
    { title: 'Energy', points: ['Total energy E = ½ m ω² A² stays constant.', 'KE = ½ m ω² (A² − x²); PE = ½ m ω² x².', 'KE = PE at x = A/√2.'] },
  ],
  formulas: [['Displacement', 'x = A sin(ωt + α)', 'm'], ['Velocity', 'v = ω√(A² − x²)', 'm/s'], ['Acceleration', 'a = −ω² x', 'm/s²'], ['Pendulum', 'T = 2π√(L/g)', 's'], ['Spring', 'T = 2π√(m/k)', 's'], ['Energy', 'E = ½ m ω² A²', 'J']],
  types: [['Period when length / mass changes', 'pendulum made 4 times longer', 'T ∝ √L, T ∝ √m'], ['Maximum speed or acceleration', 'amplitude and period given', 'Aω, Aω²'], ['Where KE = PE', 'displacement for equal energies', 'x = A/√2'], ['Springs joined', 'series / parallel', 'combine k first']],
  solved: [['Length of a pendulum is made 4 times. Period?', 'T ∝ √L → 2 T.'], ['SHM with A = 0.1 m, T = 0.2π s. Maximum speed?', 'ω = 2π/T = 10 rad/s → vmax = Aω = 1 m/s.'], ['A 1 kg mass on a spring k = 100 N/m. Period?', 'T = 2π√(1/100) = 0.2π s ≈ 0.63 s.']],
  self: ['Period of a pendulum on a planet with g/4? [2 T]', 'Speed at the mean position? [Aω]', 'Acceleration at the extreme? [Aω²]', 'Two equal springs in series; period of the same mass? [√2 T]', 'Displacement where KE = PE? [A/√2]'],
  rev: ['a = −ω²x; v = ω√(A² − x²).', 'T = 2π√(L/g), T = 2π√(m/k).', 'E = ½mω²A² constant.', 'Resonance: driving = natural frequency.'],
  quick: [['Pendulum', 'mass does not change T; only L and g.'], ['Springs', 'series like resistors in parallel; parallel like resistors in series.']],
  trap: ['Saying a heavier bob changes the period.', 'Putting the maximum speed at the extreme position.', 'Adding spring constants in series.'],
});

note('cp12_sow', 'Superposition of Waves', {
  sub: 'progressive and stationary waves, strings, air columns, beats, end correction',
  focus: [['Pipes and strings: harmonics', ['cp_sow_pipe']], ['Beats', ['cp_sow_beats']]],
  map: ['Progressive wave: y = A sin 2π(nt − x/λ)', 'Superposition and interference', 'Stationary waves: nodes and antinodes', 'Strings: harmonics and the laws of vibrating strings', 'Air columns: closed and open pipes, end correction', 'Beats'],
  defs: ['**Wave speed** v = n λ.', '**Node**: point of zero amplitude in a stationary wave; **antinode**: largest amplitude.', 'Node to next node = λ/2; node to antinode = λ/4.', '**Fundamental**: the lowest frequency of a string or pipe.', '**Overtones**: the higher frequencies; harmonics are their multiples of the fundamental.', '**Beats**: rise and fall of loudness from two close frequencies; beat frequency = n₁ − n₂.'],
  steps: [
    { title: 'Air columns', fig: [{ svg: svg(280, 150, rc(20, 20, 110, 40) + ln(20, 20, 20, 60, 'w=5') + pa('M20 40 Q90 38 130 22 M20 40 Q90 42 130 58', 'c=#2e86de') + tx(20, 80, 'closed: λ/4 = L') + rc(150, 20, 110, 40) + pa('M150 22 Q180 30 205 40 Q230 30 260 22 M150 58 Q180 50 205 40 Q230 50 260 58', 'c=#2e86de') + tx(150, 80, 'open: λ/2 = L') + tx(20, 115, 'closed pipe: n, 3n, 5n … (odd only)') + tx(20, 135, 'open pipe: n, 2n, 3n … (all)')), say: 'A closed end is a node and an open end an antinode — so a closed pipe holds only odd harmonics.' }],
      points: ['Closed pipe: n = v/4L, then 3n, 5n …', 'Open pipe: n = v/2L, then 2n, 3n …', 'End correction e ≈ 0.3 d: closed pipe uses L + e, open pipe L + 2e.'] },
    { title: 'Strings and beats', points: ['String fixed at both ends: n = (1/2L)√(T/m), with all harmonics.', 'Laws: n ∝ 1/L, n ∝ √T, n ∝ 1/√m.', 'Beats: waxing and waning of loudness; beats per second = difference of the two frequencies.', 'Loading a fork (wax) lowers its frequency; filing raises it.'] },
  ],
  formulas: [['Wave speed', 'v = nλ', 'm/s'], ['Closed pipe', 'n = (2p − 1) v / 4L', 'Hz'], ['Open pipe', 'n = p v / 2L', 'Hz'], ['String', 'n = (p/2L)√(T/m)', 'Hz'], ['Beats', 'beats/s = n₁ − n₂', 'Hz'], ['End correction', 'e = 0.3 d', 'm']],
  types: [['Fundamental of a pipe', 'open / closed, length, speed of sound', 'v/2L or v/4L'], ['Which harmonics are present', 'closed pipe, odd', 'closed: odd only'], ['Unknown frequency from beats', 'fork loaded / filed, beats change', 'n = n₀ ± beats, then test with loading'], ['String frequency', 'tension made 4 times', 'n ∝ √T']],
  solved: [['Closed pipe 0.25 m long, v = 340 m/s. Fundamental?', 'n = v/4L = 340/1 = 340 Hz.'], ['Open pipe of 0.5 m, v = 340 m/s. Second harmonic?', 'n₁ = 340/1 = 340 Hz → 680 Hz.'], ['Forks of 256 Hz and 260 Hz. Beats?', '4 per second.']],
  self: ['Ratio of fundamentals of open and closed pipes of the same length? [2 : 1]', 'Distance between two nodes? [λ/2]', 'Tension made 4 times; string frequency? [doubles]', 'Third harmonic of a closed pipe of fundamental 200 Hz? [600 Hz]', 'A fork gives 4 beats with 256 Hz; loading it gives 6 beats. Its frequency? [260 Hz]'],
  rev: ['Closed pipe odd harmonics, v/4L; open pipe all, v/2L.', 'String n = (1/2L)√(T/m).', 'Beats = difference of frequencies.', 'Node–node λ/2, node–antinode λ/4.'],
  quick: [['Loading test', 'loading lowers n: if beats increase, the fork was below the other one.'], ['Same length', 'open pipe fundamental = 2 × closed pipe fundamental.']],
  trap: ['Giving even harmonics to a closed pipe.', 'Forgetting the end correction when the diameter is given.', 'Thinking loading a fork raises its frequency.'],
});

note('cp12_wop', 'Wave Optics', {
  sub: 'Huygens principle, interference, Young\'s double slit, diffraction, polarisation, resolving power',
  focus: [["Young's double slit: fringe width", ['cp_wop_ydse']], ['Polarisation: Brewster and Malus', ['cp_wop_polar']]],
  map: ['Wavefronts and Huygens principle', 'Reflection and refraction by wavefronts', 'Interference and Young\'s experiment', 'Fringe width and the effect of a medium', 'Diffraction at a single slit', 'Polarisation, Brewster\'s law, Malus\' law, resolving power'],
  defs: ['**Wavefront**: the surface of points vibrating in the same phase.', '**Coherent sources**: same frequency and a constant phase difference.', '**Path difference** for a bright fringe = nλ; for a dark fringe = (2n − 1)λ/2.', '**Fringe width** β = λD/d.', '**Polarised light**: vibrations in one plane only.', '**Brewster angle**: tan iB = n; the reflected and refracted rays are then at 90°.'],
  steps: [
    { title: "Young's double slit", fig: [{ svg: svg(280, 170, ln(60, 20, 60, 70, 'w=4') + ln(60, 80, 60, 90, 'w=4') + ln(60, 100, 60, 150, 'w=4') + ln(250, 15, 250, 155, 'w=3') + ln(60, 75, 250, 60, 'c=#c0392b') + ln(60, 95, 250, 60, 'c=#2e86de') + tx(30, 90, 'd') + tx(150, 154, 'D', 'mid') + ln(60, 160, 250, 160, 'dash') + tx(255, 60, 'P')), say: 'Light from two close slits meets on the screen; equal paths give a bright fringe.' }],
      points: ['β = λD/d: wider fringes for longer λ, farther screen, closer slits.', 'In a medium of refractive index μ: β becomes β/μ.', 'Intensity: I = 4 I₀ cos²(φ/2).'] },
    { title: 'Diffraction, polarisation, resolving', points: ['Single slit: first minimum at a sin θ = λ; the central maximum is twice as wide as the others.', 'Malus: I = I₀ cos² θ. Unpolarised light through one polaroid: I₀/2.', 'Brewster: tan iB = μ.', 'Resolving power of a telescope ∝ D/λ; of a microscope ∝ 2μ sin θ / λ.'] },
  ],
  formulas: [['Fringe width', 'β = λD/d', 'm'], ['Bright fringe position', 'y = nλD/d', 'm'], ['Dark fringe position', 'y = (2n − 1)λD/2d', 'm'], ['Single slit minimum', 'a sin θ = nλ', ''], ['Malus', 'I = I₀ cos²θ', ''], ['Brewster', 'tan iB = μ', '']],
  types: [['Fringe width / position', 'slit gap, screen distance, wavelength', 'β = λD/d'], ['Experiment in water', 'whole apparatus in liquid', 'β/μ'], ['Polariser and analyser', 'angle between axes', 'I = I₀cos²θ'], ['Polarising angle', 'refractive index given', 'tan iB = μ']],
  solved: [['λ = 600 nm, D = 1 m, d = 1 mm. β?', 'β = 6 × 10⁻⁷ × 1 / 10⁻³ = 0.6 mm.'], ['Polariser and analyser at 60°. Intensity?', 'I = I₀ cos²60° = I₀/4.'], ['Brewster angle for μ = √3?', 'tan iB = √3 → 60°.']],
  self: ['d is halved; β becomes? [double]', 'Apparatus in water (μ = 4/3); β = 0.6 mm becomes? [0.45 mm]', 'Unpolarised light through one polaroid? [I₀/2]', 'Path difference for the 2nd dark fringe? [3λ/2]', 'Angle between reflected and refracted rays at the Brewster angle? [90°]'],
  rev: ['β = λD/d; in a medium β/μ.', 'Bright nλ, dark (2n − 1)λ/2.', 'Malus I₀cos²θ; Brewster tan iB = μ.'],
  quick: [['Fringes in a liquid', 'divide by μ (λ shrinks).'], ['Two polaroids', 'first halves, second gives cos²θ of that.']],
  trap: ['Using millimetres and nanometres without changing to metres.', 'Forgetting the first polaroid halves unpolarised light.', 'Using sin in Brewster\'s law.'],
});

note('cp12_est', 'Electrostatics', {
  sub: 'Gauss\'s law, potential, capacitors, energy, dielectrics',
  focus: [['Capacitors: combination, energy, dielectric', ['cp_est_cap']], ["Gauss's law and fields", ['cp_est_gauss']]],
  map: ['Electric flux and Gauss\'s law', 'Fields of a sphere, line charge and sheet', 'Potential and potential energy', 'Capacitors and capacitance', 'Series and parallel combinations', 'Energy stored; effect of a dielectric'],
  defs: ['**Electric flux** Φ = E A cos θ.', '**Gauss\'s law**: total flux through a closed surface = q/ε₀.', '**Potential** V = W/q₀; V = kq/r for a point charge.', '**Capacitance** C = Q/V; unit farad.', '**Dielectric constant** k = C(with dielectric)/C(air).', '**Equipotential surface**: no work is done moving a charge on it.'],
  steps: [
    { title: 'Parallel plate capacitor', fig: [{ svg: svg(240, 150, ln(70, 20, 70, 130, 'w=5') + ln(170, 20, 170, 130, 'w=5') + tx(36, 75, '+Q') + tx(178, 75, '−Q') + AR + ln(80, 45, 160, 45, 'arr') + ln(80, 75, 160, 75, 'arr') + ln(80, 105, 160, 105, 'arr') + tx(120, 145, 'd', 'mid') + tx(100, 15, 'area A')), say: 'Equal and opposite charges on two plates give a uniform field between them.' }],
      points: ['C = ε₀ A / d; with a dielectric filling the gap, C = k ε₀ A / d.', 'Field between plates E = σ/ε₀ = V/d.'] },
    { title: 'Combinations and energy', points: ['Series: 1/C = 1/C₁ + 1/C₂ (same charge on each).', 'Parallel: C = C₁ + C₂ (same voltage).', 'Energy U = ½ C V² = Q²/(2C) = ½ Q V.', 'Battery kept on: inserting a dielectric raises C, Q and U k times. Battery removed: Q fixed, V and U fall k times.'] },
    { title: "Fields from Gauss's law", points: ['Charged spherical shell: E = kq/r² outside, 0 inside.', 'Long line charge: E = λ/(2πε₀ r).', 'Infinite sheet: E = σ/(2ε₀), independent of distance.'] },
  ],
  formulas: [['Gauss', 'Φ = q/ε₀', 'N m²/C'], ['Point charge potential', 'V = kq/r', 'V'], ['Parallel plate', 'C = kε₀A/d', 'F'], ['Series', '1/C = Σ 1/Cᵢ', ''], ['Parallel', 'C = Σ Cᵢ', ''], ['Energy', 'U = ½CV² = Q²/2C', 'J']],
  types: [['Equivalent capacitance', 'series, parallel, network', 'combine step by step'], ['Energy stored', 'charged to V', '½CV²'], ['Dielectric inserted', 'battery on / off', 'on: V fixed; off: Q fixed'], ['Flux through a surface', 'charge inside a cube / sphere', 'q/ε₀ (one face: q/6ε₀)']],
  solved: [['Two 6 μF capacitors in series?', '1/C = 1/6 + 1/6 → C = 3 μF.'], ['A 10 μF capacitor at 100 V. Energy?', '½ × 10⁻⁵ × 10⁴ = 0.05 J.'], ['A charge q at the centre of a cube. Flux through one face?', 'q/(6ε₀).']],
  self: ['Three 3 μF in parallel? [9 μF]', 'Field inside a charged conducting sphere? [zero]', 'Dielectric k = 4 put in with the battery removed; energy? [falls to ¼]', 'Field of an infinite sheet? [σ/2ε₀]', 'Plate gap doubled; C? [halved]'],
  rev: ['Φ = q/ε₀; shell field 0 inside.', 'C = kε₀A/d; series reciprocal, parallel add.', 'U = ½CV²; battery on → V fixed, off → Q fixed.'],
  quick: [['Equal capacitors', 'n in series: C/n; n in parallel: nC.'], ['Cube face', 'charge at centre → each face q/6ε₀.']],
  trap: ['Adding capacitors in series directly (that is for parallel).', 'Forgetting whether the battery stays connected when a dielectric goes in.', 'Using μF without × 10⁻⁶ in the energy.'],
});
