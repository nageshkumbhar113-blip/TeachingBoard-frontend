/* ════════════════════════════════════════
   schCetChe2.js — MHT-CET Chemistry, Std XII inorganic and organic chapters (Groups 16–18, d- and f-block,
   Coordination Compounds, Halogen Derivatives, Alcohols / Phenols / Ethers, Aldehydes / Ketones / Acids, Amines,
   Biomolecules, Polymers, Green Chemistry and Nanochemistry). Every fact is checked in the Balbharati English Std XII
   book (E:\MHT CET PAPERS\books\12_chemistry_en); the sentences are our own. Numbers where the chapter has a law:
   spin-only μ = √(n(n + 2)) BM, oxidation state / coordination number / EAN of a complex, % atom economy.
════════════════════════════════════════ */
(function (root) {
  'use strict';
  const S = root.SCH, C = S && S.CETKIT; if (!C) return;
  const { fmt, q4, qn, pick, kind } = C;
  // a fact bank: rows [question, right, [wrong…], why]
  const { bank } = C;

  /* ── Elements of Groups 16, 17 and 18 ── */
  kind('cc_p_block', 'Groups 16–18: trends, oxoacids, interhalogens, xenon compounds', bank([
    ['The acidic strength of the hydrogen halides increases in the order', 'HF < HCl < HBr < HI', ['HI < HBr < HCl < HF', 'HCl < HF < HBr < HI', 'HF < HBr < HCl < HI'], 'The H–X bond gets weaker from HF to HI, so H⁺ leaves more easily.'],
    ['The thermal stability of the hydrogen halides decreases in the order', 'HF > HCl > HBr > HI', ['HI > HBr > HCl > HF', 'HCl > HF > HBr > HI', 'HBr > HI > HCl > HF'], 'Stability follows the H–X bond enthalpy, which falls down the group.'],
    ['From H₂O to H₂Te, the acidic character of the hydrides', 'increases while thermal stability decreases', ['decreases while thermal stability increases', 'and thermal stability both increase', 'and thermal stability both decrease'], 'The H–E bond enthalpy falls down group 16.'],
    ['The bond dissociation enthalpy of F₂ is lower than that of Cl₂ because', 'of strong lone pair–lone pair repulsion in the small F₂ molecule', ['F is less electronegative than Cl', 'F₂ has a double bond', 'F atoms are larger than Cl atoms'], 'The lone pairs of the two small F atoms are close and repel each other.'],
    ['The catalyst used in the contact process (2SO₂ + O₂ → 2SO₃) is', 'V₂O₅', ['Fe', 'Pt only at room temperature', 'MnO₂'], 'SO₂ is oxidised by O₂ over vanadium pentoxide.'],
    ['The shape of XeF₄ is', 'square planar', ['tetrahedral', 'linear', 'distorted octahedral'], 'XeF₂ linear, XeF₄ square planar, XeF₆ distorted octahedral, XeO₃ trigonal pyramidal.'],
    ['The shape of XeF₂ is', 'linear', ['bent', 'square planar', 'trigonal planar'], 'Three lone pairs sit around the equator; the two F atoms are opposite.'],
    ['The shape of XeO₃ is', 'trigonal pyramidal', ['trigonal planar', 'T-shaped', 'tetrahedral'], 'Three bonds and one lone pair on Xe.'],
    ['The oxidation state of xenon in XeF₆ is', '+6', ['+4', '+2', '+8'], 'Each F is −1: Xe = +6.'],
    ['Which of these is the strongest acid?', 'HClO₄', ['HClO', 'HClO₂', 'HClO₃'], 'More O atoms on Cl spread the negative charge of the anion — HClO₄ is a very strong acid.'],
    ['The noble gases do not react with hydrogen because', 'they have a stable (completely filled) electronic configuration', ['they are metals', 'their atoms are very small', 'they are liquids'], 'ns² np⁶ outer shells make them chemically inert.'],
    ['SO₂ dissolves in water to give', 'sulfurous acid, H₂SO₃', ['sulfuric acid, H₂SO₄', 'hydrogen sulfide', 'thiosulfuric acid'], 'SO₂ + H₂O → H₂SO₃.'],
    ['Oxygen has a much lower melting point than sulfur because', 'O₂ is a small molecule with weak van der Waals forces, while sulfur forms large S₈ molecules', ['oxygen is a metal', 'sulfur has hydrogen bonding', 'O₂ has a triple bond'], 'Larger molecules have larger van der Waals attractions.'],
  ]), { idea: 'Down a group the atoms get bigger: bonds to H get weaker (more acidic, less stable) and metallic character grows.', easy: 'Acid strength of HX: HF < HCl < HBr < HI; stability the other way. Xenon fluorides: XeF₂ line, XeF₄ square, XeF₆ distorted octahedron.', trap: 'Thinking HF is the strongest acid because F is most electronegative.', tip: 'Ask which bond breaks — the weaker bond gives the stronger acid.' });

  /* ── Transition and Inner Transition Elements ── */
  kind('cc_dblock', 'd- and f-block: spin-only magnetic moment, oxidation states, lanthanoid contraction', (R, L) => {
    if (R.r() < 0.55) {
      const ION = [['Sc³⁺', 0], ['Ti³⁺', 1], ['V³⁺', 2], ['Cr³⁺', 3], ['Mn²⁺', 5], ['Fe³⁺', 5], ['Fe²⁺', 4], ['Co²⁺', 3], ['Ni²⁺', 2], ['Cu²⁺', 1], ['Zn²⁺', 0], ['Mn³⁺', 4], ['Co³⁺', 4]];
      const [ion, n] = pick(R, ION.filter(x => x[1] > 0)), mu = Math.sqrt(n * (n + 2));
      return qn(R, `The spin-only magnetic moment of ${ion} (free ion) is`, mu, 'BM', [Math.sqrt((n + 1) * (n + 3)), Math.sqrt(n * (n + 1)), n, Math.sqrt((n - 1) * (n + 1)) || 1.41],
        [`Count the unpaired d electrons of ${ion}: n = ${n}.`, `μ = √(n(n + 2)) = √(${n} × ${n + 2}) = ${fmt(mu)} BM.`]);
    }
    return bank([
      ['The gradual decrease in the size of the lanthanoid atoms and ions with increasing atomic number is called', 'lanthanoid contraction', ['actinoid contraction', 'inert pair effect', 'shielding effect'], '4f electrons shield the nuclear charge poorly, so the size falls steadily.'],
      ['The common oxidation state of the lanthanoids is', '+3', ['+2', '+4', '+1'], 'All lanthanoids show +3; a few also show +2 or +4.'],
      ['Compounds formed when small atoms like H, C or N are trapped in the spaces of a metal lattice are called', 'interstitial compounds', ['coordination compounds', 'alloys of noble gases', 'ionic compounds'], 'Example: steel (C in iron).'],
      ['Which ion is colourless?', 'Zn²⁺', ['Cu²⁺', 'Fe³⁺', 'Ni²⁺'], 'Zn²⁺ is d¹⁰: no d–d transition, so no colour.'],
      ['The oxidation state of Mn in KMnO₄ is', '+7', ['+6', '+4', '+2'], 'K +1, four O −8 ⇒ Mn = +7.'],
      ['The oxidation state of Cr in K₂Cr₂O₇ is', '+6', ['+3', '+7', '+12'], '2K = +2, 7O = −14 ⇒ 2Cr = +12 ⇒ Cr = +6.'],
      ['Transition metals and their compounds are good catalysts mainly because', 'they show variable oxidation states and give surfaces for reaction', ['they are very light', 'they have no d electrons', 'they are noble gases'], 'They change oxidation state easily and adsorb the reactants.'],
    ])(R, L);
  }, { idea: 'In the d-block the inner d orbitals fill; unpaired d electrons make the ions coloured and magnetic.', easy: 'μ = √(n(n + 2)) BM: n = 1 → 1.73, 2 → 2.83, 3 → 3.87, 4 → 4.90, 5 → 5.92.', trap: 'Counting the 4s electrons — a transition-metal ion loses its 4s electrons first.', tip: 'Write the ion as [Ar] 3dˣ, then fill 5 boxes one by one (Hund) and count single arrows.' });

  /* ── Coordination Compounds ── */
  kind('cc_coord', 'Complexes: oxidation state, coordination number, EAN, ligands', (R, L) => {
    const CX = [
      ['K₄[Fe(CN)₆]', 'Fe', 26, 2, 6], ['K₃[Fe(CN)₆]', 'Fe', 26, 3, 6], ['[Co(NH₃)₆]Cl₃', 'Co', 27, 3, 6], ['[Ni(CO)₄]', 'Ni', 28, 0, 4], ['[Cu(NH₃)₄]SO₄', 'Cu', 29, 2, 4],
      ['[Pt(NH₃)₂Cl₂]', 'Pt', 78, 2, 4], ['[Co(en)₃]Cl₃', 'Co', 27, 3, 6], ['[Cr(H₂O)₄Cl₂]Cl', 'Cr', 24, 3, 6], ['Na₃[Co(NO₂)₆]', 'Co', 27, 3, 6], ['K[Ag(CN)₂]', 'Ag', 47, 1, 2], ['[Zn(NH₃)₄]²⁺', 'Zn', 30, 2, 4]];
    const [f, M, Z, ox, cn] = pick(R, CX), g = R.ri(0, 3);
    if (g === 0) return q4(R, `The oxidation state of ${M} in ${f} is`, ox === 0 ? '0' : '+' + ox, ['0', '+1', '+2', '+3', '+4', '+6'], [`The charges of the ions and ligands outside / inside add up to zero; neutral ligands (NH₃, H₂O, CO, en) count 0, CN⁻, Cl⁻, NO₂⁻ count −1.`, `${M} = ${ox === 0 ? '0' : '+' + ox}.`]);
    if (g === 1) return q4(R, `The coordination number of ${M} in ${f} is`, String(cn), ['2', '3', '4', '6', '8'], [`Count the donor atoms around the metal${/en/.test(f) ? ' (en is bidentate: each en gives 2)' : ''}.`, `Coordination number = ${cn}.`]);
    if (g === 2) { const ean = Z - ox + 2 * cn;
      return qn(R, `The effective atomic number (EAN) of ${M} in ${f} is (Z of ${M} = ${Z})`, ean, '', [Z + ox + 2 * cn, Z - ox + cn, Z + 2 * cn], [`EAN = Z − oxidation state + 2 × coordination number.`, `EAN = ${Z} − ${ox} + 2 × ${cn} = ${ean}.`]); }
    return bank([
      ['A ligand that can bind through either of two different atoms (like NO₂⁻ or SCN⁻) is called', 'ambidentate', ['bidentate', 'chelating', 'hexadentate'], 'NO₂⁻ binds through N (nitro) or O (nitrito).'],
      ['Ethylenediamine (en) is a', 'bidentate ligand', ['monodentate ligand', 'tridentate ligand', 'hexadentate ligand'], 'Its two N atoms both donate to the metal.'],
      ['EDTA⁴⁻ is a', 'hexadentate ligand', ['bidentate ligand', 'tetradentate ligand', 'monodentate ligand'], 'Two N and four O donor atoms.'],
      ['A ring formed when a polydentate ligand binds a metal is called a', 'chelate', ['isomer', 'double salt', 'lattice'], 'Chelates are more stable than complexes of similar monodentate ligands.'],
      ['The IUPAC name of K₄[Fe(CN)₆] is', 'potassium hexacyanoferrate(II)', ['potassium hexacyanoiron(II)', 'potassium hexacyanoferrate(III)', 'tetrapotassium ferrocyanide(VI)'], 'An anionic complex ends in -ate; Fe is +2.'],
      ['Square planar complexes of the type [MA₂B₂] show', 'cis–trans (geometrical) isomerism', ['optical isomerism only', 'no isomerism', 'linkage isomerism only'], 'The two A can be side by side (cis) or opposite (trans).'],
    ])(R, L);
  }, { idea: 'A complex is a metal ion holding ligands by coordinate bonds; the ligands donate the electron pairs.', easy: 'Oxidation state: total charge − ligand charges. Coordination number = number of donor ATOMS (en counts 2). EAN = Z − ox + 2·CN; 36 (Kr) means EAN rule obeyed.', trap: 'Counting en as 1, or forgetting the charge of the counter-ions outside the bracket.', tip: 'Split the formula: ions outside [ ] first, then the charge left on [ ].' });

  /* ── Halogen Derivatives ── */
  kind('cc_halo', 'Halogen derivatives: named reactions, SN1 / SN2, tests', bank([
    ['Alkyl iodides are prepared by heating alkyl chlorides or bromides with NaI in dry acetone. This is the', 'Finkelstein reaction', ['Wurtz reaction', 'Sandmeyer reaction', 'Williamson synthesis'], 'NaCl / NaBr do not dissolve in acetone, so the reaction goes forward.'],
    ['Aryl halides are made from benzenediazonium salts with CuCl / HCl or CuBr / HBr. This is the', 'Sandmeyer reaction', ['Finkelstein reaction', 'Friedel–Crafts reaction', 'Reimer–Tiemann reaction'], 'Cu(I) salts replace N₂ by the halogen.'],
    ['Alkyl halides react with sodium in dry ether to give higher alkanes. This is the', 'Wurtz reaction', ['Kolbe reaction', 'Finkelstein reaction', 'Fittig reaction of phenols'], '2RX + 2Na → R–R + 2NaX.'],
    ['An SN2 reaction at a chiral carbon gives', 'inversion of configuration', ['racemisation', 'retention of configuration', 'no product'], 'The nucleophile attacks from the back side.'],
    ['An SN1 reaction at a chiral carbon mostly gives', 'racemisation', ['complete inversion', 'complete retention', 'an alkene only'], 'The planar carbocation is attacked from both faces.'],
    ['The order of reactivity of alkyl halides in SN1 reactions is', '3° > 2° > 1°', ['1° > 2° > 3°', '2° > 1° > 3°', 'all equal'], 'SN1 goes through a carbocation; 3° carbocations are most stable.'],
    ['The order of reactivity of alkyl halides in SN2 reactions is', '1° > 2° > 3°', ['3° > 2° > 1°', '2° > 3° > 1°', 'all equal'], 'Bulky groups block the back-side attack.'],
    ['Lucas reagent is', 'conc. HCl + anhydrous ZnCl₂', ['NaI in acetone', 'alcoholic KOH', 'Br₂ in CCl₄'], 'It changes alcohols to alkyl chlorides; tertiary alcohols react fastest.'],
    ['Alkyl halides with alcoholic KOH mainly give', 'alkenes (dehydrohalogenation)', ['alcohols', 'ethers', 'alkanes'], 'Alcoholic KOH removes HX (β-elimination).'],
    ['Alkyl halides with aqueous KOH mainly give', 'alcohols', ['alkenes', 'alkynes', 'aldehydes'], 'OH⁻ replaces X (substitution).'],
  ]), { idea: 'The C–X bond is polar: nucleophiles attack the carbon (substitution) or bases pull off H and X (elimination).', easy: 'SN2: 1° fastest, one step, inversion. SN1: 3° fastest, carbocation, racemisation. Aqueous KOH → alcohol; alcoholic KOH → alkene.', trap: 'Swapping the products of aqueous and alcoholic KOH.', tip: 'Ask: is the carbon crowded (SN1) or open (SN2)?' });

  /* ── Alcohols, Phenols and Ethers ── */
  kind('cc_alc', 'Alcohols, phenols, ethers: reactions and tests', bank([
    ['Phenol with chloroform in aqueous NaOH (then acid) gives salicylaldehyde. This is the', 'Reimer–Tiemann reaction', ['Kolbe reaction', 'Williamson synthesis', 'Cannizzaro reaction'], 'A –CHO group enters at the ortho position.'],
    ['Sodium phenoxide heated with CO₂ under pressure (then acid) gives salicylic acid. This is the', 'Kolbe reaction', ['Reimer–Tiemann reaction', 'Rosenmund reduction', 'Etard reaction'], 'CO₂ enters at the ortho position as –COOH.'],
    ['An alkyl halide treated with sodium alkoxide gives an ether. This is the', 'Williamson synthesis', ['Wurtz reaction', 'Kolbe reaction', 'Stephen reaction'], 'R–X + R′O⁻Na⁺ → R–O–R′ + NaX.'],
    ['With Lucas reagent at room temperature, turbidity appears at once with', 'a tertiary alcohol', ['a primary alcohol', 'methanol', 'phenol'], '3° alcohols form the carbocation fastest.'],
    ['Phenol is more acidic than ethanol because', 'the phenoxide ion is stabilised by resonance', ['phenol has more H atoms', 'ethanol is an ionic compound', 'phenol is a gas'], 'The negative charge spreads into the ring.'],
    ['Phenol with bromine water gives', 'a white precipitate of 2,4,6-tribromophenol', ['bromobenzene', 'no reaction', 'a blue colour'], 'The –OH group makes the ring very reactive at o- and p- positions.'],
    ['Ethers are less reactive than alcohols mainly because', 'they have no O–H bond', ['they are ionic', 'they have a C=O bond', 'they are aromatic'], 'Without O–H there is no acidic H and no easy reaction with Na.'],
    ['Primary alcohols on oxidation first give', 'aldehydes', ['ketones', 'ethers', 'alkanes'], 'Further oxidation gives carboxylic acids; 2° alcohols give ketones.'],
  ]), { idea: 'The –OH group decides the chemistry: alcohols lose H₂O or H; phenols are acidic because their anion is spread over the ring.', easy: 'Phenol + CHCl₃/NaOH → salicylaldehyde (Reimer–Tiemann); phenoxide + CO₂ → salicylic acid (Kolbe); RX + RONa → ether (Williamson).', trap: 'Mixing the products of Reimer–Tiemann (–CHO) and Kolbe (–COOH).', tip: 'Lucas: 3° at once, 2° in a few minutes, 1° no turbidity at room temperature.' });

  /* ── Aldehydes, Ketones and Carboxylic Acids ── */
  kind('cc_ald', 'Carbonyl compounds and acids: named reactions and tests', bank([
    ['Acyl chloride with H₂ over Pd / BaSO₄ gives an aldehyde. This is the', 'Rosenmund reduction', ['Stephen reaction', 'Clemmensen reduction', 'Cannizzaro reaction'], 'BaSO₄ poisons the Pd so the aldehyde is not reduced further.'],
    ['A nitrile reduced with SnCl₂ / HCl and then hydrolysed gives an aldehyde. This is the', 'Stephen reaction', ['Rosenmund reduction', 'Etard reaction', 'Hofmann degradation'], 'The imine formed is hydrolysed to the aldehyde.'],
    ['Toluene with chromyl chloride (CrO₂Cl₂) gives benzaldehyde. This is the', 'Etard reaction', ['Stephen reaction', 'Kolbe reaction', 'Gattermann reaction'], 'The methyl group is oxidised only up to –CHO.'],
    ['Aldehydes with no α-hydrogen (like HCHO, C₆H₅CHO) with conc. NaOH give an alcohol and an acid salt. This is the', 'Cannizzaro reaction', ['aldol condensation', 'Clemmensen reduction', 'haloform reaction'], 'One molecule is reduced and the other oxidised (disproportionation).'],
    ['Aldol condensation takes place with aldehydes or ketones that have', 'at least one α-hydrogen', ['no α-hydrogen', 'a benzene ring only', 'a halogen atom'], 'Dilute alkali removes the α-H to make the carbanion.'],
    ['A carbonyl group is changed to –CH₂– with zinc amalgam and conc. HCl. This is the', 'Clemmensen reduction', ['Wolff–Kishner reduction', 'Rosenmund reduction', 'Stephen reaction'], 'Wolff–Kishner uses hydrazine and KOH in ethylene glycol instead.'],
    ['Tollens\' reagent gives a silver mirror with', 'aldehydes', ['ketones', 'ethers', 'alkanes'], 'Aldehydes are oxidised; Ag⁺ is reduced to silver.'],
    ['With Fehling solution, aliphatic aldehydes give', 'a red-brown precipitate of Cu₂O', ['a silver mirror', 'a white precipitate', 'a violet colour'], 'Cu²⁺ is reduced to copper(I) oxide.'],
    ['The haloform (iodoform) test is given by compounds with', 'a CH₃–CO– group (or CH₃–CH(OH)–)', ['any –OH group', 'a benzene ring', 'a –COOH group only'], 'The methyl group is turned into CHI₃ (yellow).'],
    ['Carboxylic acids have higher boiling points than alcohols of similar mass because', 'they form hydrogen-bonded dimers', ['they are ionic', 'they have no H bonds', 'they are lighter'], 'Two acid molecules hold each other by two H bonds.'],
  ]), { idea: 'The C=O group is polar: nucleophiles add at C; an α-H next to C=O is slightly acidic.', easy: 'With α-H → aldol; without α-H + conc. NaOH → Cannizzaro. Aldehydes reduce Tollens and Fehling; ketones do not.', trap: 'Giving Cannizzaro to acetaldehyde (it has α-H — it gives aldol).', tip: 'Count the H atoms on the carbon next to C=O first.' });

  /* ── Amines ── */
  kind('cc_amine', 'Amines: preparation, basicity, tests', bank([
    ['An amide with Br₂ and NaOH gives a primary amine with one carbon atom less. This is the', 'Hofmann degradation (bromamide reaction)', ['Gabriel phthalimide synthesis', 'carbylamine reaction', 'Sandmeyer reaction'], 'R–CONH₂ → R–NH₂: the C=O carbon is lost as CO₃²⁻.'],
    ['Gabriel phthalimide synthesis is used to prepare', 'primary amines only', ['secondary amines', 'tertiary amines', 'aromatic amines like aniline'], 'Phthalimide gives one N–H to alkylate, so only R–NH₂ forms.'],
    ['Heating with chloroform and alcoholic KOH gives a foul-smelling isocyanide only with', 'primary amines', ['secondary amines', 'tertiary amines', 'amides'], 'This carbylamine test identifies 1° amines.'],
    ['In Hinsberg\'s test, a sulfonamide insoluble in alkali is formed by', 'a secondary amine', ['a primary amine', 'a tertiary amine', 'ammonia'], 'The sulfonamide of a 2° amine has no acidic H on N.'],
    ['The reagent in Hinsberg\'s test is', 'benzenesulfonyl chloride', ['acetyl chloride', 'chloroform', 'nitrous acid'], 'It reacts with 1° and 2° amines, not with 3°.'],
    ['Aniline is a weaker base than methylamine because', 'the lone pair on N is spread into the benzene ring', ['aniline has no lone pair', 'methyl group pulls electrons', 'aniline is ionic'], 'Resonance makes the lone pair less available.'],
    ['Aniline with NaNO₂ / HCl at 273–278 K gives', 'benzenediazonium chloride', ['phenol', 'nitrobenzene', 'benzamide'], 'Diazotisation needs cold conditions; the salt decomposes when warm.'],
    ['Tertiary amines do not react with benzenesulfonyl chloride because', 'they have no H atom on nitrogen', ['they are not basic', 'they are gases', 'they are aromatic'], 'The reaction replaces an N–H hydrogen.'],
  ]), { idea: 'Amines are bases because of the lone pair on N; anything that pulls the lone pair away makes them weaker bases.', easy: 'Hofmann: one C less; Gabriel: 1° only; carbylamine: 1° only (bad smell); Hinsberg: 2° gives the insoluble sulfonamide.', trap: 'Thinking Gabriel can make aniline (aryl halides do not react).', tip: 'For a test, ask how many H atoms are on N.' });

  /* ── Biomolecules ── */
  kind('cc_bio', 'Biomolecules: carbohydrates, proteins, nucleic acids', bank([
    ['Glucose is', 'an aldohexose', ['a ketohexose', 'an aldopentose', 'a disaccharide'], 'Six carbons and an aldehyde group.'],
    ['Fructose is', 'a ketohexose', ['an aldohexose', 'a ketopentose', 'a polysaccharide'], 'Six carbons and a ketone group.'],
    ['Sucrose on hydrolysis gives', 'glucose and fructose', ['two molecules of glucose', 'glucose and galactose', 'only fructose'], 'Sucrose = glucose + fructose joined by a glycosidic link.'],
    ['The link that joins two monosaccharide units is called', 'a glycosidic linkage', ['a peptide bond', 'a hydrogen bond', 'an ester linkage'], 'It is an ether-type C–O–C link through oxygen.'],
    ['The link between two amino acids in a protein is', 'the peptide bond (–CO–NH–)', ['the glycosidic bond', 'the phosphodiester bond', 'the ionic bond'], 'The –COOH of one amino acid joins the –NH₂ of the next.'],
    ['The base present in RNA but not in DNA is', 'uracil', ['thymine', 'adenine', 'guanine'], 'DNA has A, G, C, T; RNA has A, G, C, U.'],
    ['The sugar present in DNA is', '2-deoxyribose', ['ribose', 'glucose', 'fructose'], 'DNA = deoxyribonucleic acid.'],
    ['Biological catalysts are called', 'enzymes', ['hormones', 'vitamins', 'nucleotides'], 'Enzymes are proteins that speed up reactions in the body.'],
  ]), { idea: 'Big molecules of life are built from small units: sugars (carbohydrates), amino acids (proteins), nucleotides (nucleic acids).', easy: 'Glucose aldo, fructose keto; sucrose = glucose + fructose; DNA has T and deoxyribose, RNA has U and ribose.', trap: 'Saying RNA has thymine.', tip: 'Name the unit first, then the link: glycosidic (sugars), peptide (proteins).' });

  /* ── Introduction to Polymer Chemistry ── */
  kind('cc_poly', 'Polymers: monomers, kinds, examples', bank([
    ['Nylon 6,6 is made from', 'hexamethylenediamine and adipic acid', ['caprolactam', 'ethylene glycol and terephthalic acid', 'phenol and formaldehyde'], 'Both monomers have 6 carbons — hence 6,6.'],
    ['Nylon 6 is made from', 'caprolactam', ['adipic acid', 'styrene', 'isoprene'], 'Ring-opening polymerisation of ε-caprolactam.'],
    ['Terylene (a polyester) is made from', 'ethylene glycol and terephthalic acid', ['hexamethylenediamine and adipic acid', 'butadiene and styrene', 'chloroprene'], 'An ester link forms between –OH and –COOH.'],
    ['Buna-S is made from', '1,3-butadiene and styrene', ['isoprene', 'chloroprene', 'acrylonitrile only'], 'Bu (butadiene) + Na (sodium catalyst) + S (styrene).'],
    ['The monomer of natural rubber is', 'isoprene', ['chloroprene', 'styrene', 'ethene'], 'Natural rubber is a polymer of isoprene (2-methyl-1,3-butadiene).'],
    ['Neoprene is a polymer of', 'chloroprene', ['isoprene', 'styrene', 'propene'], 'Chloroprene = 2-chloro-1,3-butadiene.'],
    ['Bakelite is made from', 'phenol and formaldehyde', ['urea and formaldehyde', 'melamine and formaldehyde', 'ethene and propene'], 'A phenol–formaldehyde resin, a thermosetting polymer.'],
    ['Teflon is a polymer of', 'tetrafluoroethene', ['vinyl chloride', 'ethene', 'acrylonitrile'], 'CF₂=CF₂ gives –(CF₂–CF₂)ₙ–.'],
    ['PHBV is an example of', 'a biodegradable polymer', ['a natural rubber', 'a thermosetting resin', 'an inorganic polymer'], 'Bacteria in the soil break it down.'],
    ['Polymers that become hard on heating and cannot be softened again are called', 'thermosetting polymers', ['thermoplastics', 'elastomers', 'fibres'], 'Cross-links form on heating (bakelite, melamine).'],
  ]), { idea: 'A polymer is a chain of many repeating units (monomers); addition polymers join C=C units, condensation polymers lose a small molecule like H₂O.', easy: 'Nylon 6,6 = diamine + adipic acid; Nylon 6 = caprolactam; Terylene = glycol + terephthalic acid; Buna-S = butadiene + styrene.', trap: 'Mixing up nylon 6 (one monomer) and nylon 6,6 (two monomers).', tip: 'Read the name: it often tells the monomer (poly-vinyl chloride = vinyl chloride).' });

  /* ── Green Chemistry and Nanochemistry ── */
  kind('cc_green', 'Green chemistry (atom economy) and nanochemistry', (R, L) => {
    if (R.r() < 0.5) {
      const RX = [
        ['CH₃CH₂CH₂CH₂OH + NaBr + H₂SO₄ → CH₃CH₂CH₂CH₂Br + NaHSO₄ + H₂O', 137, 74 + 103 + 98, '1-bromobutane'],
        ['CaCO₃ → CaO + CO₂', 56, 100, 'CaO'], ['C₂H₅OH → C₂H₄ + H₂O', 28, 46, 'ethene'],
        ['CH₂=CH₂ + H₂ → CH₃CH₃', 30, 30, 'ethane'], ['CH₂=CH₂ + Br₂ → BrCH₂CH₂Br', 188, 188, '1,2-dibromoethane']];
      const [eq, p, r, name] = pick(R, RX), e = p / r * 100;
      return qn(R, `For ${eq}, with ${name} as the desired product (formula weights: product ${p}, all reactants ${r}), the % atom economy is`, e, '%', [e === 100 ? 50 : 100, e / 2, e === 100 ? 75 : 100 - e, e === 100 ? 25 : r / (p + r) * 100], [`% atom economy = formula weight of the desired product / sum of formula weights of all reactants × 100.`, `= ${p} / ${r} × 100 = ${fmt(e)}%.`]);
    }
    return bank([
      ['The nanoscale is', '1–100 nm', ['1–100 μm', '100–1000 nm', '0.1–1 nm only'], 'One nanometre is 10⁻⁹ m.'],
      ['The term green chemistry was coined by', 'Paul T. Anastas', ['Michael Faraday', 'Dmitri Mendeleev', 'Linus Pauling'], 'He set out the principles of green chemistry.'],
      ['A green solvent that can replace CH₂Cl₂ or CCl₄ is', 'supercritical CO₂ (or water)', ['benzene', 'chloroform', 'carbon tetrachloride'], 'Water and supercritical CO₂ are safe solvents.'],
      ['Good atom economy means', 'most atoms of the reactants end up in the desired product', ['the reaction is very fast', 'a catalyst is not needed', 'the yield is always 100%'], 'Few atoms are wasted as by-products.'],
      ['Addition reactions such as H₂ adding to ethene have an atom economy of', '100%', ['50%', '0%', 'less than 25%'], 'All reactant atoms go into the single product.'],
    ])(R, L);
  }, { idea: 'Green chemistry designs reactions that waste less and harm less; atom economy measures how many reactant atoms reach the product.', easy: '% atom economy = (FW of desired product / Σ FW of all reactants) × 100; additions give 100%.', trap: 'Dividing by the product weights instead of the reactant weights.', tip: 'Add ALL reactants, including reagents like NaBr and H₂SO₄.' });
})(this);
