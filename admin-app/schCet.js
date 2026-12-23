/* ════════════════════════════════════════
   schCet.js — MHT-CET PCM (exam key 'mhtpcm'), English medium. Plan + sources: E:\MHT CET PAPERS\INDEX.md
   (official pattern cetcell syllabus 2027-28; Balbharati Std XI / XII English books; 2025 papers for PYQ forms).
   No AI. Loads after schNmms.js and before schStock.js (piece 'cet'); needs only the core pieces.

   Paper (State CET Cell, CBT, no negative): Paper I Mathematics 50 Q × 2 marks (10 Std XI + 40 Std XII), 90 min;
   Paper II Physics 50 + Chemistry 50 Q × 1 mark (10 + 40 each), 90 min. Std XI: only the listed chapters.
   PCB (Biology) comes later as its own exam key and reuses the Physics / Chemistry lessons of this file.

   Every kind is our own question form (the forms the 2025 papers repeat), numbers drawn so the answer is exact:
   steps say the law, put the numbers in, and the wrong options are the slips students really make (forgot the square
   root, used diameter for radius, forgot g, used °C for K …). The teacher (S.CET.TEACH → kindTeach.js) gives the
   idea, the quick way, the trap and how to attack the form. A lesson with no kind yet stays "soon".
   Adds: SCH.GROUPS.mhtpcm, SCH.PROFILE.mhtpcm, SCH.LESSON_INFO.mhtpcm, SCH.CET.
════════════════════════════════════════ */
(function (root) {
  'use strict';
  const S = root.SCH; if (!S || !S.T || !S.GROUPS) return;
  const OPT = ['A', 'B', 'C', 'D'];
  const C = S.CETKIT; if (!C) return;
  const { K, TEACH, fmt } = C;
  /* ═════════════ the lessons (paper order: Physics, Chemistry, Mathematics) ═════════════ */
  // [id, name, std, share (questions in a 50-Q section), kinds]
  const PHY = [
    ['cp12_rot', 'Rotational Dynamics', 12, 3, 'cp_rot_bank cp_rot_vcircle cp_rot_mi cp_rot_gyr cp_rot_amc cp_rot_roll'],
    ['cp12_flu', 'Mechanical Properties of Fluids', 12, 3, 'cp_flu_cap cp_flu_excess cp_flu_drops cp_flu_stokes cp_flu_flow'],
    ['cp12_ktg', 'Kinetic Theory of Gases and Radiation', 12, 2.5, 'cp_ktg_rms cp_ktg_rad cp_ktg_gamma'],
    ['cp12_thd', 'Thermodynamics', 12, 2.5, 'cp_th_first cp_th_work cp_th_engine'],
    ['cp12_osc', 'Oscillations', 12, 2.5, 'cp_osc_period cp_osc_vmax'], ['cp12_sow', 'Superposition of Waves', 12, 2.5, 'cp_sow_pipe cp_sow_beats'], ['cp12_wop', 'Wave Optics', 12, 2.5, 'cp_wop_ydse cp_wop_polar'],
    ['cp12_est', 'Electrostatics', 12, 2.5, 'cp_est_cap cp_est_gauss'], ['cp12_cur', 'Current Electricity', 12, 2.5, 'cp_cur_bridge cp_cur_potm cp_cur_shunt'], ['cp12_mfc', 'Magnetic Fields due to Electric Current', 12, 2.5, 'cp_mfc_field cp_mfc_charge'],
    ['cp12_mag', 'Magnetic Materials', 12, 2, 'cp_mag_mat'], ['cp12_emi', 'Electromagnetic Induction', 12, 2.5, 'cp_emi_emf'], ['cp12_acc', 'AC Circuits', 12, 2.5, 'cp_acc_basic'],
    ['cp12_dual', 'Dual Nature of Radiation and Matter', 12, 2.5, 'cp_dual_photo cp_dual_debroglie'], ['cp12_atom', 'Structure of Atoms and Nuclei', 12, 2.5, 'cp_atom_bohr cp_atom_decay'], ['cp12_semi', 'Semiconductor Devices', 12, 2, 'cp_semi_gate cp_semi_trans'],
    ['cp11_vec', 'Vectors (Std XI)', 11, 1, 'cp_v11_res'], ['cp11_err', 'Error Analysis (Std XI)', 11, 1, 'cp_e11_err'], ['cp11_mip', 'Motion in a Plane (Std XI)', 11, 1, 'cp_m11_proj'],
    ['cp11_lom', 'Laws of Motion (Std XI)', 11, 1, 'cp_l11_newton'], ['cp11_grav', 'Gravitation (Std XI)', 11, 1, 'cp_g11_grav'], ['cp11_thm', 'Thermal Properties of Matter (Std XI)', 11, 1, 'cp_t11_heat'],
    ['cp11_snd', 'Sound (Std XI)', 11, 1, 'cp_s11_sound'], ['cp11_opt', 'Optics (Std XI)', 11, 1, 'cp_o11_lens'], ['cp11_est', 'Electrostatics (Std XI)', 11, 1, 'cp_e11_coul'], ['cp11_semi', 'Semiconductors (Std XI)', 11, 1, 'cp_s11_semi'],
  ];
  const CHE = [
    ['cc12_sol', 'Solid State', 12, 2.5, 'cc_ss_cell cc_ss_defect'], ['cc12_soln', 'Solutions', 12, 2.5, 'cc_soln_coll cc_soln_raoult'], ['cc12_ion', 'Ionic Equilibria', 12, 2.5, 'cc_ion_ph cc_ion_ksp'], ['cc12_thd', 'Chemical Thermodynamics', 12, 2.5, 'cc_thd_first'],
    ['cc12_elec', 'Electrochemistry', 12, 2.5, 'cc_elec_cell'], ['cc12_kin', 'Chemical Kinetics', 12, 2.5, 'cc_kin_order'], ['cc12_p', 'Elements of Groups 16, 17 and 18', 12, 2.5, 'cc_p_block'],
    ['cc12_dfb', 'Transition and Inner Transition Elements', 12, 2.5, 'cc_dblock'], ['cc12_coord', 'Coordination Compounds', 12, 2.5, 'cc_coord'], ['cc12_hal', 'Halogen Derivatives', 12, 2.5, 'cc_halo'],
    ['cc12_alc', 'Alcohols, Phenols and Ethers', 12, 2.5, 'cc_alc'], ['cc12_ald', 'Aldehydes, Ketones and Carboxylic Acids', 12, 2.5, 'cc_ald'], ['cc12_amin', 'Amines', 12, 2.5, 'cc_amine'],
    ['cc12_bio', 'Biomolecules', 12, 2.5, 'cc_bio'], ['cc12_poly', 'Introduction to Polymer Chemistry', 12, 2.5, 'cc_poly'], ['cc12_green', 'Green Chemistry and Nanochemistry', 12, 2.5, 'cc_green'],
    ['cc11_basic', 'Some Basic Concepts of Chemistry (Std XI)', 11, 1, 'cc_x_mole'], ['cc11_atom', 'Structure of Atom (Std XI)', 11, 1, 'cc_x_atom'], ['cc11_bond', 'Chemical Bonding (Std XI)', 11, 1, 'cc_x_bond'],
    ['cc11_redox', 'Redox Reactions (Std XI)', 11, 1, 'cc_x_redox'], ['cc11_s', 'Elements of Group 1 and 2 (Std XI)', 11, 1, 'cc_x_sblock'], ['cc11_states', 'States of Matter: Gases and Liquids (Std XI)', 11, 1, 'cc_x_gas'],
    ['cc11_surf', 'Adsorption and Colloids (Std XI)', 11, 1, 'cc_x_surf'], ['cc11_hc', 'Hydrocarbons (Std XI)', 11, 1, 'cc_x_hc'], ['cc11_goc', 'Basic Principles of Organic Chemistry (Std XI)', 11, 1, 'cc_x_goc'],
    ['cc11_life', 'Chemistry in Everyday Life (Std XI)', 11, 1, 'cc_x_life'],
  ];
  const MAT = [
    ['cm12_logic', 'Mathematical Logic', 12, 3, 'cm_log_truth cm_log_neg cm_log_taut'], ['cm12_mat', 'Matrices', 12, 2.5, 'cm_mat_inv'], ['cm12_trig', 'Trigonometric Functions', 12, 3, 'cm_trig_pv cm_trig_gen'], ['cm12_pair', 'Pair of Straight Lines', 12, 2.5, 'cm_pair'],
    ['cm12_vec', 'Vectors', 12, 3, 'cm_vec'], ['cm12_3d', 'Line and Plane', 12, 3, 'cm_3d'], ['cm12_lpp', 'Linear Programming', 12, 2, 'cm_lpp'],
    ['cm12_diff', 'Differentiation', 12, 3, 'cm_diff'], ['cm12_aod', 'Applications of Derivatives', 12, 3, 'cm_aod'], ['cm12_int', 'Indefinite Integration', 12, 3, 'cm_int cm_int_sub'], ['cm12_dint', 'Definite Integration', 12, 3, 'cm_dint'],
    ['cm12_area', 'Application of Definite Integration', 12, 2, 'cm_area'], ['cm12_de', 'Differential Equations', 12, 2.5, 'cm_de cm_de_sol'], ['cm12_pd', 'Probability Distributions', 12, 2, 'cm_pd cm_pd2'], ['cm12_bin', 'Binomial Distribution', 12, 2, 'cm_bin'],
    ['cm11_trig2', 'Trigonometry II (Std XI)', 11, 1, 'cm_t11'], ['cm11_line', 'Straight Line (Std XI)', 11, 1, 'cm_l11'], ['cm11_circ', 'Circle (Std XI)', 11, 1, 'cm_c11'], ['cm11_prob', 'Probability (Std XI)', 11, 1, 'cm_p11'],
    ['cm11_cplx', 'Complex Numbers (Std XI)', 11, 1, 'cm_cx'], ['cm11_pc', 'Permutations and Combinations (Std XI)', 11, 1, 'cm_pc'], ['cm11_fun', 'Functions (Std XI)', 11, 1, 'cm_fn'],
    ['cm11_lim', 'Limits (Std XI)', 11, 1, 'cm_lim'], ['cm11_cont', 'Continuity (Std XI)', 11, 1, 'cm_cont'], ['cm11_conic', 'Conic Sections (Std XI)', 11, 1, 'cm_con'],
  ];

  // 🧬 Biology (MHT-CET PCB, owner 2026-12-23): Paper III Biology 100 Q × 1 mark (20 Std XI + 80 Std XII), 90 min
  const BIO = [
    ['cb12_repp', 'Reproduction in Lower and Higher Plants', 12, 6, 'cb_rep_pl'], ['cb12_repa', 'Reproduction in Lower and Higher Animals', 12, 6, 'cb_rep_an'],
    ['cb12_gen', 'Inheritance and Variation', 12, 6, 'cb_gen_cross cb_gen_facts'], ['cb12_mol', 'Molecular Basis of Inheritance', 12, 6, 'cb_dna_num cb_dna_facts'],
    ['cb12_evo', 'Origin and Evolution of Life', 12, 5, 'cb_evo_hw cb_evo_facts'], ['cb12_water', 'Plant Water Relation', 12, 5, 'cb_water_num cb_water_facts'],
    ['cb12_grow', 'Plant Growth and Mineral Nutrition', 12, 5, 'cb_growth'], ['cb12_resp', 'Respiration and Circulation', 12, 6, 'cb_circ_num cb_circ_facts'],
    ['cb12_ctrl', 'Control and Co-ordination', 12, 6, 'cb_nerve'], ['cb12_health', 'Human Health and Diseases', 12, 5, 'cb_health'],
    ['cb12_food', 'Enhancement of Food Production', 12, 5, 'cb_food'], ['cb12_btech', 'Biotechnology', 12, 5, 'cb_biotech'],
    ['cb12_pop', 'Organisms and Populations', 12, 5, 'cb_pop'], ['cb12_eco', 'Ecosystems and Energy Flow', 12, 5, 'cb_eco'],
    ['cb12_bdiv', 'Biodiversity, Conservation and Environmental Issues', 12, 4, 'cb_biodiv'],
    ['cb11_biomol', 'Biomolecules (Std XI)', 11, 5, 'cb_x_biomol'], ['cb11_resp', 'Respiration and Energy Transfer (Std XI)', 11, 5, 'cb_x_resp'],
    ['cb11_nutr', 'Human Nutrition (Std XI)', 11, 5, 'cb_x_nutr'], ['cb11_excr', 'Excretion and Osmoregulation (Std XI)', 11, 5, 'cb_x_excr'],
  ];

  for (const [k, { name, gen, w }] of Object.entries(K)) { S.T[k] = { name, gen: (R, L) => gen(R, L || 2) }; S.EN_TYPES && S.EN_TYPES.add(k); S.WEIGHT[k] = w; }
  const SUBJECTS = [['Physics', PHY], ['Chemistry', CHE], ['Mathematics', MAT]];
  const LESSONS = [], GROUP = {};
  for (const [sub, rows] of SUBJECTS) {
    GROUP[sub] = [];
    for (const [id, name, std, share, ks] of rows) {
      const want = ks.split(/\s+/).filter(Boolean), keys = want.filter(k => S.T[k]);
      LESSONS.push({ id, subject: sub, medium: 'en', name, name_en: name, std, share, keys, missing: want.filter(k => !S.T[k]), ready: keys.length > 0 });
      if (keys.length) GROUP[sub].push([name, keys]);
    }
  }
  S.GROUPS.mhtpcm = Object.fromEntries(Object.entries(GROUP).filter(([, ls]) => ls.length));
  S.LESSON_INFO = S.LESSON_INFO || {}; S.LESSON_INFO.mhtpcm = LESSONS;
  S.PROFILE = S.PROFILE || {};
  S.PROFILE.mhtpcm = {
    exam: 'mhtpcm', name: { mr: 'MHT-CET (PCM)', en: 'MHT-CET (PCM)' }, time: 180, neg: 0,
    subjects: { mr: SUBJECTS.map(s => s[0]), en: SUBJECTS.map(s => s[0]) },
    lang: { mr: 'English', en: 'English' },
    marks: { Mathematics: 2, '*': 1 },
    full: [{ subject: 'Physics', count: 50 }, { subject: 'Chemistry', count: 50 }, { subject: 'Mathematics', count: 50 }],
    halves: [[50, 50, 0], [0, 0, 50]],   // Paper II (Physics + Chemistry) and Paper I (Mathematics), 90 min each
    qualify: { each: 0, total: 0 }, lateOk: true, secPer: { '*': 72, Mathematics: 108 },
  };
  // 🧬 MHT-CET PCB (exam 'mhtpcb'): the same Physics and Chemistry lessons + Biology. Paper II (P + C) and Paper III (B).
  const SUBJ_B = [['Physics', PHY], ['Chemistry', CHE], ['Biology', BIO]], LESSONS_B = [], GROUP_B = {};
  for (const [sub, rows] of SUBJ_B) {
    GROUP_B[sub] = [];
    for (const [id, name, std, share, ks] of rows) {
      const want = ks.split(/\s+/).filter(Boolean), keys = want.filter(k => S.T[k]);
      LESSONS_B.push({ id, subject: sub, medium: 'en', name, name_en: name, std, share, keys, missing: want.filter(k => !S.T[k]), ready: keys.length > 0 });
      if (keys.length) GROUP_B[sub].push([name, keys]);
    }
  }
  S.GROUPS.mhtpcb = Object.fromEntries(Object.entries(GROUP_B).filter(([, ls]) => ls.length));
  S.LESSON_INFO.mhtpcb = LESSONS_B;
  S.PROFILE.mhtpcb = {
    exam: 'mhtpcb', name: { mr: 'MHT-CET (PCB)', en: 'MHT-CET (PCB)' }, time: 180, neg: 0,
    subjects: { mr: SUBJ_B.map(s => s[0]), en: SUBJ_B.map(s => s[0]) },
    lang: { mr: 'English', en: 'English' },
    marks: { '*': 1 },
    full: [{ subject: 'Physics', count: 50 }, { subject: 'Chemistry', count: 50 }, { subject: 'Biology', count: 100 }],
    halves: [[50, 50, 0], [0, 0, 100]],   // Paper II (Physics + Chemistry) and Paper III (Biology), 90 min each
    qualify: { each: 0, total: 0 }, lateOk: true, secPer: { '*': 54 },
  };
  S.CET = { TEACH, LESSONS, LESSONS_B, K: Object.keys(K), fmt };
})(this);
