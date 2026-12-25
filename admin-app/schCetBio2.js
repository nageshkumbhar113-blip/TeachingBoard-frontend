/* ════════════════════════════════════════
   schCetBio2.js — MHT-CET PCB Biology, Std XII chapters 9–15 (Control and Co-ordination, Human Health and Diseases,
   Enhancement of Food Production, Biotechnology, Organisms and Populations, Ecosystems and Energy Flow, Biodiversity)
   and the Std XI syllabus chapters (Biomolecules, Respiration and Energy Transfer, Human Nutrition, Excretion and
   Osmoregulation). Facts checked in the Balbharati English Std XI / XII books (E:\MHT CET PAPERS\books); own
   sentences. Numbers: 10% law, population density and growth rates, ATP and RQ, filtration, BMI-free diet sums.
════════════════════════════════════════ */
(function (root) {
  'use strict';
  const S = root.SCH, C = S && S.CETKIT; if (!C) return;
  const { q4, kind, bank } = C;

  /* ── 9. Control and Co-ordination ── */
  kind('cb_nerve', 'Control and co-ordination: neuron, impulse, synapse, brain, reflex, sense organs, endocrine glands', bank([
    ['The resting membrane potential of a neuron is about', '−70 mV', ['+70 mV', '−30 mV', '0 mV'], 'More Na⁺ outside and more K⁺ inside; the inside is negative.'],
    ['During depolarization of a neuron', 'Na⁺ ions rush into the axon', ['K⁺ ions rush in', 'Cl⁻ ions leave', 'the Na⁺–K⁺ pump stops for ever'], 'The inside becomes positive for a moment (action potential).'],
    ['In myelinated fibres the impulse jumps from node to node. This is called', 'saltatory conduction', ['synaptic delay', 'repolarization', 'summation'], 'It is faster than conduction in non-myelinated fibres.'],
    ['The neurotransmitter released at the neuromuscular junction is', 'acetylcholine', ['adrenaline only', 'dopamine', 'GABA'], 'Acetylcholinesterase breaks it down.'],
    ['The part of the brain that controls body balance and posture is the', 'cerebellum', ['medulla oblongata', 'hypothalamus', 'thalamus'], 'It co-ordinates voluntary movements.'],
    ['The part of the brain that controls body temperature, hunger and thirst is the', 'hypothalamus', ['cerebellum', 'pons', 'corpus callosum'], 'It also links the nervous and endocrine systems.'],
    ['The two cerebral hemispheres are joined by the', 'corpus callosum', ['pons', 'arbor vitae', 'medulla'], 'A thick band of nerve fibres.'],
    ['Cerebrospinal fluid is found between the', 'arachnoid and pia mater (and in the ventricles)', ['dura mater and skull', 'skin and skull', 'grey and white matter only'], 'It cushions the brain and gives it nutrients.'],
    ['The gland once thought vestigial but found to secrete melatonin is the', 'pineal gland', ['thymus', 'adrenal medulla', 'pituitary'], 'Melatonin controls the day–night rhythm.'],
    ['A hormone that is a modified amino acid is', 'adrenaline (epinephrine)', ['insulin', 'oestrogen', 'cortisol'], 'Thyroxine also comes from the amino acid tyrosine; steroids come from cholesterol.'],
    ['Diabetes insipidus is caused by a lack of', 'ADH (vasopressin)', ['insulin', 'thyroxine', 'glucagon'], 'Much dilute urine is passed.'],
    ['Cretinism in children is due to', 'hyposecretion of thyroxine', ['hypersecretion of growth hormone', 'lack of insulin', 'excess of cortisol'], 'Stunted growth and mental retardation.'],
    ['Addison\'s disease is caused by', 'hyposecretion of the adrenal cortex hormones', ['excess thyroxine', 'excess insulin', 'lack of ADH'], 'Bronze skin, low blood pressure, weakness.'],
    ['Alzheimer\'s disease is linked with', 'accumulation of amyloid proteins in the brain', ['loss of myelin only in the spinal cord', 'excess dopamine', 'trisomy 21'], 'Memory and thinking get worse with time.'],
    ['The light-sensitive cells of the retina for colour vision are the', 'cones', ['rods', 'bipolar cells', 'ganglion cells'], 'Rods work in dim light and contain rhodopsin.'],
    ['The organ of Corti, the receptor for hearing, lies in the', 'cochlea', ['semicircular canals', 'middle ear', 'Eustachian tube'], 'Semicircular canals are for balance.'],
  ]), { idea: 'Nerves carry fast electrical impulses (Na⁺ in, K⁺ out) and pass them chemically at synapses; hormones carry slow chemical messages in the blood.', easy: 'Cerebellum → balance; hypothalamus → temperature, hunger; medulla → breathing, heart. ADH lack → diabetes insipidus; thyroxine lack → cretinism.', trap: 'Diabetes insipidus (ADH) vs diabetes mellitus (insulin).', tip: 'Make two lists — "part of brain → job" and "hormone → disease" — the paper takes most questions from them.' });

  /* ── 10. Human Health and Diseases ── */
  kind('cb_health', 'Human health: immunity, antibodies, vaccines, diseases and their pathogens, cancer, addiction', bank([
    ['Any foreign substance that can start an immune response is called', 'an antigen', ['an antibody', 'an interferon', 'a toxoid'], 'Antibodies are made against antigens.'],
    ['An antibody molecule has', 'two heavy and two light chains', ['one heavy and one light chain', 'four heavy chains', 'only light chains'], 'The chains are joined by disulphide bonds (H₂L₂).'],
    ['The antibody that crosses the placenta is', 'IgG', ['IgA', 'IgM', 'IgE'], 'IgA is in colostrum; IgE in allergy.'],
    ['The antibody mainly involved in allergic reactions is', 'IgE', ['IgG', 'IgM', 'IgD'], 'It makes mast cells release histamine.'],
    ['Immunity got from a vaccine is', 'active acquired immunity', ['passive natural immunity', 'innate immunity', 'passive artificial immunity'], 'The body makes its own antibodies and memory cells.'],
    ['Immunity got by injecting ready-made antibodies (antiserum) is', 'passive immunity', ['active immunity', 'innate immunity', 'auto-immunity'], 'It acts at once but does not last long.'],
    ['Interferons are proteins produced by cells infected with', 'viruses', ['bacteria', 'fungi', 'worms'], 'They protect nearby cells from the virus.'],
    ['Malaria is caused by', 'Plasmodium, carried by the female Anopheles mosquito', ['a virus carried by Aedes', 'a bacterium carried by houseflies', 'Entamoeba in water'], 'The fever comes when RBCs burst and release haemozoin.'],
    ['Typhoid is caused by', 'Salmonella typhi', ['Plasmodium vivax', 'Streptococcus pneumoniae', 'a virus'], 'The Widal test confirms it.'],
    ['Dengue and chikungunya are spread by', 'the Aedes mosquito', ['the Anopheles mosquito', 'the Culex mosquito', 'houseflies'], 'Both are viral diseases.'],
    ['Elephantiasis (filariasis) is caused by', 'Wuchereria bancrofti, spread by Culex', ['Ascaris', 'Plasmodium', 'Trichophyton'], 'The lymph vessels of the legs swell.'],
    ['AIDS is caused by HIV, which mainly attacks', 'helper T cells', ['RBCs', 'B cells only', 'platelets'], 'The immune system becomes weak; ELISA is the test.'],
    ['Cancer cells differ from normal cells because they', 'have lost contact inhibition and divide without control', ['never divide', 'have no nucleus', 'always stay in one place'], 'Malignant tumours spread by metastasis.'],
    ['The spread of cancer cells to other parts of the body is called', 'metastasis', ['contact inhibition', 'apoptosis', 'differentiation'], 'This makes malignant tumours dangerous.'],
    ['The drug obtained from the latex of the poppy plant is', 'morphine (opioid)', ['cocaine', 'cannabinoid', 'nicotine'], 'Heroin (smack) is made from morphine.'],
    ['Ringworm is caused by', 'fungi like Microsporum and Trichophyton', ['a worm', 'a virus', 'a protozoan'], 'Dry scaly patches appear on the skin.'],
  ]), { idea: 'The body defends itself by innate barriers and acquired immunity (B cells → antibodies, T cells → cell killing); every disease has its own pathogen and carrier.', easy: 'Antibody H₂L₂. IgG crosses placenta, IgA in colostrum, IgE in allergy. Vaccine = active; antiserum = passive.', trap: 'Anopheles (malaria) vs Aedes (dengue) vs Culex (filariasis).', tip: 'Learn "disease → pathogen → carrier → test" as one line.' });

  /* ── 11. Enhancement of Food Production ── */
  kind('cb_food', 'Food production: plant breeding, tissue culture, SCP, animal husbandry, microbes in human welfare', bank([
    ['The purposeful manipulation of heredity of crops to get better plants is called', 'plant breeding', ['tissue culture', 'biofortification', 'apiculture'], 'Hybridization, selection, mutation breeding and polyploidy are its methods.'],
    ['Breeding crops with more vitamins and minerals is called', 'biofortification', ['emasculation', 'micropropagation', 'mutation breeding'], 'e.g. iron-fortified rice, vitamin A rich carrots.'],
    ['The capacity of a plant cell to grow into a whole plant is called', 'totipotency', ['somaclonal variation', 'heterosis', 'polyploidy'], 'It is the basis of plant tissue culture.'],
    ['A mass of undifferentiated cells in tissue culture is called', 'callus', ['explant', 'somatic hybrid', 'protoplast'], 'Auxin and cytokinin in the medium decide roots or shoots.'],
    ['Spirulina is used as', 'single cell protein (SCP)', ['a biofertilizer for rice only', 'a biocontrol agent', 'an antibiotic'], 'It is rich in protein, minerals and vitamins.'],
    ['The rearing of honey bees is called', 'apiculture', ['sericulture', 'pisciculture', 'lac culture'], 'Sericulture is silkworm rearing.'],
    ['Breeding between animals of the same breed is called', 'inbreeding', ['outcrossing', 'cross-breeding', 'interspecific hybridization'], 'It gives pure lines but may cause inbreeding depression.'],
    ['Lactobacillus converts milk into curd by producing', 'lactic acid', ['acetic acid', 'citric acid', 'ethanol'], 'It also adds vitamin B₁₂.'],
    ['Citric acid is commercially produced by', 'Aspergillus niger', ['Acetobacter aceti', 'Clostridium butylicum', 'Lactobacillus'], 'Acetic acid: Acetobacter; butyric acid: Clostridium.'],
    ['Statins, which lower blood cholesterol, are produced by the yeast', 'Monascus purpureus', ['Saccharomyces cerevisiae', 'Penicillium notatum', 'Lactobacillus'], 'Statins block an enzyme of cholesterol synthesis.'],
    ['Biogas mainly contains', 'methane', ['carbon monoxide', 'hydrogen sulphide only', 'oxygen'], 'Methanogens like Methanobacterium make it from dung.'],
    ['The spores of Bacillus thuringiensis are used to', 'kill caterpillars (butterfly larvae)', ['fix nitrogen', 'make curd', 'produce biogas'], 'Its Bt toxin kills insect larvae.'],
    ['Which of these is NOT a cyanobacterial biofertilizer?', 'Rhizobium', ['Anabaena', 'Nostoc', 'Oscillatoria'], 'Rhizobium is a symbiotic bacterium of legume root nodules.'],
    ['The activated sludge in sewage treatment is formed in the', 'secondary (biological) treatment', ['primary treatment', 'tertiary treatment only', 'chlorination tank'], 'Aerobic microbes form flocs that eat the organic matter.'],
  ]), { idea: 'More food comes from better crops (breeding, tissue culture), better animals (breeding, husbandry) and useful microbes.', easy: 'Totipotency → tissue culture; meristem → virus-free; Spirulina → SCP; Bt spores → kill caterpillars.', trap: 'Apiculture (bees) vs sericulture (silk) vs pisciculture (fish).', tip: 'Learn microbe → product pairs (Aspergillus → citric acid, Acetobacter → acetic acid, Monascus → statins).' });

  /* ── 12. Biotechnology ── */
  kind('cb_biotech', 'Biotechnology: tools (enzymes, vectors), PCR, gene cloning, transgenic organisms, gene therapy, biosafety', bank([
    ['Restriction enzymes are also called', 'molecular scissors', ['molecular glue', 'molecular taxis', 'gene guns'], 'They cut DNA at specific sequences. Ligase is the molecular glue.'],
    ['The restriction enzyme EcoRI was obtained from', 'Escherichia coli RY13', ['Bacillus amyloliquefaciens', 'Haemophilus influenzae', 'Thermus aquaticus'], 'E = Escherichia, co = coli, R = strain RY13, I = first enzyme found.'],
    ['The enzyme used to join DNA fragments is', 'DNA ligase', ['restriction endonuclease', 'Taq polymerase', 'reverse transcriptase'], 'It seals the sugar–phosphate backbone.'],
    ['The DNA polymerase used in PCR is', 'Taq polymerase, from Thermus aquaticus', ['DNA ligase from E. coli', 'RNA polymerase III', 'reverse transcriptase'], 'It works at the high temperature of the cycles.'],
    ['One PCR cycle takes about', '3 to 4 minutes', ['1 to 3 hours', '10 seconds', '1 day'], 'Denaturation, annealing and extension; after n cycles there are 2ⁿ copies.'],
    ['The three steps of a PCR cycle in order are', 'denaturation, annealing, extension', ['annealing, denaturation, extension', 'extension, annealing, denaturation', 'ligation, cutting, cloning'], 'About 90–98 °C, 40–60 °C and 70–75 °C.'],
    ['The DNA inserted into a vector in genetic engineering is called', 'foreign DNA (passenger DNA)', ['vector DNA', 'plasmid DNA', 'host DNA'], 'The vector is the vehicle that carries it.'],
    ['pBR322 is a', 'plasmid cloning vector', ['restriction enzyme', 'bacteriophage', 'transposon only'], 'It has ampicillin and tetracycline resistance genes.'],
    ['The Ti plasmid used to make transgenic plants comes from', 'Agrobacterium tumefaciens', ['Bacillus thuringiensis', 'E. coli', 'Rhizobium'], 'It naturally causes crown gall in plants.'],
    ['Bt cotton is resistant to', 'bollworms', ['viruses', 'drought', 'weeds'], 'The cry genes of Bacillus thuringiensis make the toxin.'],
    ['Golden rice is rich in', 'β-carotene (provitamin A)', ['iron', 'vitamin C', 'protein'], 'It helps fight vitamin A deficiency.'],
    ['A transgenic cow can give milk with', 'human alpha-lactalbumin and lactoferrin', ['human insulin crystals', 'Bt toxin', 'restriction enzymes'], 'Transgenic animals are used as bioreactors for useful proteins.'],
    ['The first disease treated by gene therapy was', 'ADA deficiency (SCID)', ['diabetes mellitus', 'haemophilia', 'sickle cell anaemia'], 'The ADA gene was put into the patient\'s lymphocytes (1990).'],
    ['The first biopatent was given for a genetically engineered bacterium used to clear oil spills. It was', 'Pseudomonas', ['Bacillus thuringiensis', 'Agrobacterium', 'E. coli'], 'A biopatent is a patent on a biological invention.'],
    ['The use of bioresources of a country by others without permission is called', 'biopiracy', ['biopatent', 'bioremediation', 'biosafety'], 'Basmati rice and turmeric are Indian examples.'],
    ['The separation of DNA fragments by size is done by', 'gel electrophoresis', ['PCR', 'centrifugation of cells', 'chromatography of proteins'], 'DNA moves to the positive electrode; small pieces move faster.'],
    ['Human insulin made by recombinant DNA technology is produced in', 'bacteria (E. coli) carrying the human insulin gene', ['cows only', 'virus particles', 'human liver cells in a lab'], 'The A and B chains are made separately and joined.'],
  ]), { idea: 'Cut a gene (restriction enzyme), paste it into a vector (ligase), put it into a host, select, and let it make the product.', easy: 'Scissors = restriction enzyme; glue = ligase; PCR = Taq; plant vector = Ti plasmid; Bt cotton → bollworm.', trap: 'Restriction enzyme (cuts) vs ligase (joins) — the paper swaps them.', tip: 'Questions are "which tool / which organism / which product" — a list of firsts and names answers most.' });

  /* ── 13. Organisms and Populations ── */
  kind('cb_pop', 'Populations: density, natality, mortality, growth rate, interactions, adaptations', (R, L) => {
    const f = R.ri(0, 3);
    if (f === 0) {
      const n = R.pick([20, 40, 60, 80, 100]), born = R.pick([4, 6, 8, 10, 12]);
      return q4(R, `A pond has ${n} frogs. In a year, ${born} new frogs are born. The birth rate is`, String(+(born / n).toFixed(2)) + ' per frog per year', [String(+(n / born).toFixed(2)) + ' per frog per year', String(born) + ' per frog per year', String(+(born / n * 2).toFixed(2)) + ' per frog per year'], ['Birth rate (natality) = births ÷ population.', `${born} ÷ ${n} = ${+(born / n).toFixed(2)}.`]);
    }
    if (f === 1) {
      const N = R.pick([200, 300, 500, 800, 1000]), b = R.pick([40, 60, 80, 100]), d = R.pick([10, 20, 30]), i = R.pick([0, 5, 10, 20]), e = R.pick([0, 5, 10]);
      const v = N + b + i - d - e;
      return q4(R, `A population of ${N} has, in one year, ${b} births, ${d} deaths, ${i} immigrants and ${e} emigrants. The population after the year is`, String(v), [String(N + b - d), String(N + b + d + i + e), String(N + b - d - i + e), String(N - b + d)].filter(x => x !== String(v)), ['New number = old number + (B + I) − (D + E).', `${N} + ${b} + ${i} − ${d} − ${e} = ${v}.`]);
    }
    if (f === 2) {
      const n = R.pick([40, 60, 80, 120, 200]), a = R.pick([2, 4, 5, 10]);
      return q4(R, `${n} plants of a species grow in a plot of ${a} m². The population density is`, `${+(n / a).toFixed(2)} plants per m²`, [`${+(a / n).toFixed(3)} plants per m²`, `${n * a} plants per m²`, `${n} plants per m²`], ['Density = number ÷ area.', `${n} ÷ ${a} = ${+(n / a).toFixed(2)} per m².`]);
    }
    const P = R.pick([['commensalism', 'one gains, the other is neither harmed nor helped', 'an orchid growing on a mango branch'], ['mutualism', 'both partners gain', 'lichen (alga + fungus)'], ['parasitism', 'one gains, the other is harmed', 'Cuscuta on a host plant'], ['amensalism', 'one is harmed, the other is not affected', 'Penicillium killing bacteria'], ['predation', 'one kills and eats the other', 'a tiger eating a deer']]);
    const all = ['commensalism', 'mutualism', 'parasitism', 'amensalism', 'predation'];
    return q4(R, `An interaction in which ${P[1]} — e.g. ${P[2]} — is called`, P[0], all.filter(x => x !== P[0]), ['(+,0) commensalism, (+,+) mutualism, (+,−) parasitism / predation, (−,0) amensalism.', `Here: ${P[1]} ⇒ ${P[0]}.`]);
  }, { idea: 'A population grows by births and immigration and falls by deaths and emigration; species living together gain (+), lose (−) or are not affected (0).', easy: 'New number = old number + B + I − D − E. Rates = number ÷ population. Signs: mutualism ++, commensalism +0, amensalism −0, parasitism +−.', trap: 'Adding emigrants instead of taking them away.', tip: 'For an interaction, write the two signs first — the name follows.' });

  /* ── 14. Ecosystems and Energy Flow ── */
  kind('cb_eco', 'Ecosystems: 10% law, food chains, pyramids, productivity, nutrient cycles, succession', (R, L) => {
    if (R.r() < 0.45) {
      const E = R.pick([1000, 10000, 20000, 50000, 100000]), lv = R.pick([[2, 'primary consumers'], [3, 'secondary consumers'], [4, 'tertiary consumers']]);
      const v = E / 10 ** (lv[0] - 1);
      return q4(R, `Producers in an ecosystem trap ${E} J of energy. By the 10% law, the energy available to the ${lv[1]} is`, `${v} J`, [`${v * 10} J`, `${v / 10} J`, `${E - v} J`, `${E / (lv[0] * 10)} J`].filter(x => x !== `${v} J`), ['Only about 10% passes to the next trophic level (Lindemann).', `${E} → ×0.1 for each step ⇒ ${v} J.`]);
    }
    return bank([
      ['The pyramid of energy is', 'always upright', ['always inverted', 'inverted in a pond', 'spindle-shaped in a tree'], 'Energy falls at every trophic level.'],
      ['The pyramid of biomass in a pond is', 'inverted', ['always upright', 'spindle-shaped', 'absent'], 'Small phytoplankton biomass supports more zooplankton biomass at a time.'],
      ['The pyramid of numbers in a tree ecosystem is', 'spindle-shaped (partly inverted)', ['always upright', 'fully inverted', 'linear'], 'One tree supports many insects, which support fewer birds.'],
      ['The rate of production of organic matter by producers is', 'gross primary productivity', ['net secondary productivity', 'standing crop', 'biomass'], 'NPP = GPP − respiration losses.'],
      ['The first organisms to colonize a bare rock are', 'lichens', ['mosses', 'grasses', 'trees'], 'Pioneer species of a xerosere.'],
      ['The final stable community of a succession is the', 'climax community', ['pioneer community', 'seral stage', 'ecotone'], 'It stays in balance with the climate.'],
      ['Ecological succession on land starting on bare rock is called', 'xerarch (xerosere)', ['hydrarch', 'secondary succession', 'halosere'], 'Hydrarch starts in water.'],
      ['The amount of moisture in an area decides', 'the pattern of ecological succession', ['the 10% law', 'the shape of the energy pyramid', 'the sulphur cycle'], 'Xeric, mesic or hydric conditions give different seres.'],
      ['The phosphorus cycle is a', 'sedimentary cycle', ['gaseous cycle', 'cycle with a large atmospheric pool', 'water-only cycle'], 'Rocks are the reservoir; carbon and nitrogen cycles are gaseous.'],
      ['The ten percent law of energy transfer was given by', 'Lindemann', ['Odum', 'Tansley', 'Darwin'], 'Tansley coined the word ecosystem.'],
      ['A limitation of ecological pyramids is that they', 'do not take into account a species that belongs to two trophic levels', ['always show energy correctly', 'include saprophytes fully', 'show food webs'], 'Pyramids assume simple food chains; decomposers are left out.'],
    ])(R, L);
  }, { idea: 'Energy flows one way and falls 90% at each step; matter cycles; communities change step by step to a climax.', easy: 'Energy at level n = producers × (0.1)ⁿ⁻¹. Energy pyramid always upright; pond biomass inverted; tree numbers spindle.', trap: 'Multiplying by 0.1 once too many (counting producers as a step).', tip: 'Count the steps from the producers: primary consumers = 1 step = 10%.' });

  /* ── 15. Biodiversity, Conservation and Environmental Issues ── */
  kind('cb_biodiv', 'Biodiversity and environment: levels, hotspots, conservation, pollution, global warming, ozone', bank([
    ['The current loss of species is estimated to be', '100 to 1000 times faster than the natural rate', ['the same as the natural rate', '2 times slower', '10 000 times slower'], 'Habitat loss is the main cause.'],
    ['The "evil quartet" of biodiversity loss includes habitat loss, over-exploitation, alien species invasion and', 'co-extinction', ['afforestation', 'biofertilizers', 'captive breeding'], 'When a host dies out, its parasites also die out.'],
    ['Biodiversity hotspots in India include the', 'Western Ghats and the Himalaya', ['Thar desert only', 'Deccan plateau only', 'Gangetic plains'], 'Indo-Burma and Sundaland also cover parts of India.'],
    ['National parks and wildlife sanctuaries are examples of', 'in situ conservation', ['ex situ conservation', 'cryopreservation', 'seed banks'], 'The species are protected in their natural home.'],
    ['Zoological parks, seed banks and botanical gardens are', 'ex situ conservation', ['in situ conservation', 'sacred groves', 'biosphere reserves'], 'The organisms are kept outside their habitat.'],
    ['The Red Data Book is maintained by the', 'IUCN', ['WHO', 'UNESCO', 'WWF only'], 'It lists threatened species.'],
    ['DDT increasing in concentration along a food chain is called', 'biomagnification', ['eutrophication', 'bioremediation', 'biodegradation'], 'Birds at the top lay thin-shelled eggs.'],
    ['The excess growth of algae in water rich in nutrients is called', 'eutrophication', ['biomagnification', 'acid rain', 'ozone depletion'], 'Dissolved oxygen falls and fish die.'],
    ['The main gas responsible for the greenhouse effect is', 'carbon dioxide', ['oxygen', 'nitrogen', 'argon'], 'Methane, CFCs and N₂O also add to it.'],
    ['Ozone in the stratosphere is mainly destroyed by', 'chlorofluorocarbons (CFCs)', ['carbon dioxide', 'oxygen', 'water vapour'], 'Cl atoms break ozone; the Montreal Protocol (1987) controls them.'],
    ['The thickness of the ozone layer is measured in', 'Dobson units', ['decibels', 'ppm of CO₂', 'Kelvin'], 'Ozone protects us from UV-B rays.'],
    ['The Biological Diversity Act of India was passed in', '2002', ['1972', '1986', '2010'], 'The Wildlife Protection Act is of 1972.'],
        ['Preservation of cells and tissues at −196 °C in liquid nitrogen is', 'cryopreservation', ['in situ conservation', 'sacred grove', 'afforestation'], 'Used for gametes and embryos of rare species.'],
  ]), { idea: 'Biodiversity (genetic, species, ecosystem) is falling fast; we save it in situ and ex situ, and pollution, warming and ozone loss threaten it.', easy: 'In situ = natural home (parks); ex situ = outside (zoos, seed banks). CFC → ozone hole; CO₂ → greenhouse; DDT → biomagnification.', trap: 'Biomagnification (rising up the food chain) vs eutrophication (algal bloom).', tip: 'Learn the years and names: Biological Diversity Act 2002, Montreal Protocol 1987, Dobson unit.' });

  /* ── Std XI: Biomolecules ── */
  kind('cb_x_biomol', 'Biomolecules (Std XI): carbohydrates, proteins, lipids, nucleic acids, enzymes', bank([
    ['Glucose and fructose are examples of', 'monosaccharides', ['disaccharides', 'polysaccharides', 'proteins'], 'Single sugar units; sucrose = glucose + fructose.'],
    ['The storage polysaccharide of animals is', 'glycogen', ['starch', 'cellulose', 'chitin'], 'Stored in the liver and muscles.'],
    ['The exoskeleton of insects is made of', 'chitin', ['cellulose', 'glycogen', 'keratin'], 'Chitin is a polysaccharide with nitrogen.'],
    ['Amino acids are joined in a protein by', 'peptide bonds', ['glycosidic bonds', 'ester bonds', 'phosphodiester bonds'], 'Glycosidic bonds join sugars; phosphodiester bonds join nucleotides.'],
    ['An enzyme that is a protein together with a non-protein part is a', 'holoenzyme (apoenzyme + cofactor)', ['coenzyme only', 'isozyme', 'ribozyme'], 'The protein part alone is the apoenzyme.'],
    ['The enzyme activity rises with substrate concentration until', 'all active sites are filled (Vmax)', ['the enzyme is destroyed at once', 'the pH becomes 7', 'the temperature is 0 °C'], 'The graph flattens at the maximum velocity.'],
    ['Km (Michaelis constant) is the substrate concentration at which the reaction rate is', 'half of the maximum', ['zero', 'maximum', 'double the maximum'], 'A low Km means high affinity of the enzyme for the substrate.'],
    ['A competitive inhibitor', 'resembles the substrate and binds the active site', ['binds only the allosteric site', 'destroys the enzyme permanently', 'raises Vmax'], 'Raising the substrate concentration can overcome it.'],
    ['Lecithin is an example of a', 'phospholipid', ['triglyceride', 'steroid', 'wax'], 'Phospholipids build cell membranes.'],
    ['Unsaturated fatty acids have', 'one or more C=C double bonds', ['no double bonds', 'only triple bonds', 'nitrogen in the chain'], 'Oils are rich in unsaturated fatty acids.'],
    ['The bond between a sugar and a nitrogen base in a nucleoside is the', 'N-glycosidic bond', ['peptide bond', 'hydrogen bond', 'ester bond'], 'Nucleoside + phosphate = nucleotide.'],
    ['Enzymes that join two molecules using ATP are', 'ligases', ['hydrolases', 'lyases', 'isomerases'], 'One of the six classes of enzymes (IUB).'],
  ]), { idea: 'The cell is built of carbohydrates, lipids, proteins and nucleic acids; enzymes (proteins) speed up its reactions.', easy: 'Bonds: glycosidic (sugars), peptide (amino acids), ester (lipids), phosphodiester (nucleic acids). Km = substrate at ½ Vmax.', trap: 'Competitive inhibitor (active site, like the substrate) vs non-competitive (another site).', tip: 'The enzyme graph question: rate rises, then flattens — the y-axis is the velocity of the reaction.' });

  /* ── Std XI: Respiration and Energy Transfer ── */
  kind('cb_x_resp', 'Respiration and energy transfer (Std XI): glycolysis, Krebs cycle, ETS, ATP count, RQ, fermentation', (R, L) => {
    if (R.r() < 0.35) {
      const S2 = R.pick([['glucose', 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O', 6, 6], ['tripalmitin (a fat)', '2C₅₁H₉₈O₆ + 145O₂ → 102CO₂ + 98H₂O', 102, 145], ['oxalic acid', '2(COOH)₂ + O₂ → 4CO₂ + 2H₂O', 4, 1], ['malic acid', 'C₄H₆O₅ + 3O₂ → 4CO₂ + 3H₂O', 4, 3]]);
      const v = +(S2[2] / S2[3]).toFixed(2);
      return q4(R, `${S2[1]}. The respiratory quotient (RQ) of ${S2[0]} is`, String(v), [String(+(S2[3] / S2[2]).toFixed(2)), '0', String(+(v + 0.3).toFixed(2)), String(+(v * 2).toFixed(2))].filter(x => x !== String(v)), ['RQ = volume of CO₂ given out ÷ volume of O₂ taken in.', `${S2[2]} ÷ ${S2[3]} = ${v}.`]);
    }
    return bank([
      ['The complete aerobic oxidation of one glucose molecule gives (as in the textbook)', '38 ATP', ['2 ATP', '36 ATP only in bacteria', '8 ATP'], '34 of them come through the electron transport system and 4 by substrate level phosphorylation.'],
      ['Glycolysis takes place in the', 'cytoplasm', ['mitochondrial matrix', 'inner mitochondrial membrane', 'nucleus'], 'Glucose → 2 pyruvate, net 2 ATP + 2 NADH.'],
      ['The Krebs cycle takes place in the', 'mitochondrial matrix', ['cytoplasm', 'outer mitochondrial membrane', 'chloroplast'], 'Also called the TCA or citric acid cycle.'],
      ['The first product of the Krebs cycle is', 'citric acid (6-carbon)', ['oxaloacetic acid', 'pyruvic acid', 'malic acid'], 'Acetyl CoA (2C) + oxaloacetate (4C) → citrate (6C).'],
      ['The final acceptor of electrons in the electron transport chain is', 'oxygen', ['NAD⁺', 'cytochrome c', 'FAD'], 'O₂ takes electrons and H⁺ to form water.'],
      ['ATP formed directly in a reaction of glycolysis or the Krebs cycle (not via ETS) is by', 'substrate level phosphorylation', ['oxidative phosphorylation', 'photophosphorylation', 'chemiosmosis'], 'Per glucose: 2 in glycolysis + 2 in the Krebs cycle = 4.'],
      ['The RQ of carbohydrates is', '1', ['0.7', '0.9', 'infinity'], 'Fats about 0.7, proteins about 0.9, organic acids more than 1.'],
      ['Alcoholic fermentation by yeast gives', 'ethyl alcohol and CO₂', ['lactic acid', 'acetic acid and O₂', 'pyruvic acid only'], 'Net gain only 2 ATP per glucose.'],
      ['In muscles during heavy exercise, pyruvate is changed into', 'lactic acid', ['ethanol', 'acetyl CoA only', 'citric acid'], 'Anaerobic respiration; it causes fatigue.'],
      ['ATP synthase (F₀–F₁ particle) is located in the', 'inner mitochondrial membrane', ['outer membrane', 'matrix', 'cytoplasm'], 'Protons flow back through F₀ and F₁ makes ATP (chemiosmosis).'],
    ])(R, L);
  }, { idea: 'Glucose is broken step by step: glycolysis (cytoplasm) → link reaction → Krebs cycle (matrix) → ETS (inner membrane), making ATP.', easy: '38 ATP per glucose (textbook). RQ = CO₂ ÷ O₂: sugar 1, fat 0.7, protein 0.9, acids > 1.', trap: 'Writing RQ as O₂ ÷ CO₂.', tip: 'For RQ, read the coefficients of CO₂ and O₂ from the equation and divide.' });

  /* ── Std XI: Human Nutrition ── */
  kind('cb_x_nutr', 'Human nutrition (Std XI): digestive system, enzymes, absorption, disorders', bank([
    ['Digestion of starch begins in the mouth by', 'salivary amylase (ptyalin)', ['pepsin', 'trypsin', 'lipase'], 'Starch → maltose.'],
    ['Pepsin is secreted as inactive pepsinogen and activated by', 'HCl in the stomach', ['bile salts', 'enterokinase', 'trypsin'], 'Pepsin breaks proteins into peptides.'],
    ['Trypsinogen is activated into trypsin by', 'enterokinase', ['HCl', 'bile', 'pepsin'], 'Enterokinase comes from the intestinal mucosa.'],
    ['Bile helps digestion by', 'emulsifying fats', ['digesting proteins', 'digesting starch', 'killing all bacteria'], 'Bile has no enzyme; bile salts break fat into droplets.'],
    ['The small intestine opens into the large intestine at the', 'ileocaecal junction', ['pyloric sphincter', 'cardiac sphincter', 'anus'], 'An ileocaecal valve prevents backflow.'],
    ['Fatty acids and glycerol are absorbed into the', 'lacteals (lymph vessels) of the villi', ['blood capillaries directly as glucose', 'stomach wall', 'large intestine only'], 'They form chylomicrons first.'],
    ['Kwashiorkor is caused by a lack of', 'proteins (with enough calories)', ['both proteins and calories', 'vitamin C', 'iodine'], 'Swollen belly and oedema.'],
    ['Marasmus, with loss of fat under the skin and prominent ribs, is caused by', 'a lack of both proteins and calories', ['a lack of vitamin D', 'too much protein', 'a lack of iodine'], 'It affects infants under one year.'],
    ['The largest gland of the human body is the', 'liver', ['pancreas', 'thyroid', 'salivary gland'], 'It makes bile and stores glycogen.'],
    ['Secretin stimulates the pancreas to release', 'bicarbonate-rich juice', ['insulin', 'bile', 'pepsin'], 'It neutralizes the acid chyme.'],
    ['The dental formula of an adult human is', '2123/2123', ['2023/2023', '2133/2133', '1223/1223'], 'Incisors 2, canine 1, premolars 2, molars 3 in each half jaw.'],
    ['Jaundice is a disorder in which', 'bile pigments are deposited and the skin and eyes turn yellow', ['the stomach makes too much acid', 'the gall bladder is removed', 'proteins are not digested'], 'Usually due to liver disease or blocked bile flow.'],
  ]), { idea: 'Food is broken by enzymes along the gut (mouth → stomach → small intestine) and absorbed in the villi.', easy: 'Amylase (mouth) → pepsin (stomach, HCl) → trypsin (activated by enterokinase) → absorption: sugars/amino acids to blood, fats to lacteals.', trap: 'Kwashiorkor (protein only) vs marasmus (protein + calories).', tip: 'Learn "enzyme → where → acts on → product" as a table.' });

  /* ── Std XI: Excretion and Osmoregulation ── */
  kind('cb_x_excr', 'Excretion and osmoregulation (Std XI): nitrogen wastes, nephron, urine formation, disorders', (R, L) => {
    if (R.r() < 0.3) {
      const gfr = R.pick([100, 110, 120, 125]), h = R.pick([1, 2, 6, 12, 24]);
      const v = +(gfr * 60 * h / 1000).toFixed(1);
      return q4(R, `The glomerular filtration rate of a person is ${gfr} ml per minute. The filtrate formed in ${h} hour(s) is`, `${v} L`, [`${+(gfr * h / 1000).toFixed(2)} L`, `${+(v * 10).toFixed(1)} L`, `${+(gfr * 60 * h / 100).toFixed(1)} L`], ['Volume = rate × time (1 h = 60 min).', `${gfr} × 60 × ${h} = ${gfr * 60 * h} ml = ${v} L (about 180 L a day at 125 ml/min).`]);
    }
    return bank([
      ['Animals that excrete urea are called', 'ureotelic', ['ammonotelic', 'uricotelic', 'guanotelic'], 'Mammals and frogs (adult) are ureotelic.'],
      ['Birds and reptiles are mostly', 'uricotelic', ['ammonotelic', 'ureotelic', 'aminotelic'], 'Uric acid saves water.'],
      ['Bony fishes living in water excrete mainly', 'ammonia (ammonotelic)', ['urea', 'uric acid', 'guanine'], 'Ammonia is very toxic but washes away easily.'],
      ['Urea is formed in the liver by the', 'ornithine (urea) cycle', ['Krebs cycle', 'Calvin cycle', 'Cori cycle'], 'Ammonia + CO₂ → urea.'],
      ['The glomerular filtration rate (GFR) in a healthy adult is about', '125 ml per minute', ['1.25 ml per minute', '12.5 L per minute', '500 ml per minute'], 'About 180 L of filtrate a day.'],
      ['Most of the useful substances of the filtrate are reabsorbed in the', 'proximal convoluted tubule', ['collecting duct only', 'Bowman\'s capsule', 'urinary bladder'], 'Glucose and amino acids are fully reabsorbed here.'],
      ['The counter-current mechanism that concentrates urine works in the', 'loop of Henle and vasa recta', ['glomerulus', 'ureter', 'Bowman\'s capsule'], 'It makes the medulla highly concentrated.'],
      ['ADH increases the reabsorption of water in the', 'distal tubule and collecting duct', ['glomerulus', 'loop of Henle only', 'urethra'], 'Less ADH → much dilute urine.'],
      ['Primary urine (glomerular filtrate) contains all of these EXCEPT', 'plasma proteins and blood cells', ['glucose', 'urea', 'salts'], 'Large molecules and cells cannot pass the filter.'],
      ['A urine output of less than 400 ml per day is called', 'oliguria', ['polyuria', 'anuria', 'glycosuria'], 'Anuria is almost no urine.'],
      ['The removal of wastes from the blood by a machine when kidneys fail is', 'haemodialysis', ['transplantation', 'micturition', 'ultrafiltration in the glomerulus'], 'Heparin is added to stop clotting.'],
      ['The hormone aldosterone increases reabsorption of', 'Na⁺ (and water) in the distal tubule', ['glucose', 'proteins', 'K⁺ into blood'], 'It comes from the adrenal cortex (renin–angiotensin system).'],
    ])(R, L);
  }, { idea: 'The kidney filters blood (glomerulus), takes back the useful part (tubules) and concentrates the rest (loop of Henle, ADH).', easy: 'Ammonia → water animals; urea → mammals; uric acid → birds, reptiles. GFR 125 ml/min ≈ 180 L/day. ADH → water reabsorption.', trap: 'Thinking glucose in the filtrate means disease — it is filtered and then fully reabsorbed.', tip: 'Follow the filtrate down the nephron: each part has one job; the paper asks which part does it.' });
})(this);
