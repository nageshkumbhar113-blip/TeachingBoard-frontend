/* ════════════════════════════════════════
   schCetBio.js — MHT-CET PCB Biology, Std XII chapters 1–8 (Reproduction in plants / animals, Inheritance and
   Variation, Molecular Basis of Inheritance, Origin and Evolution of Life, Plant Water Relation, Plant Growth and
   Mineral Nutrition, Respiration and Circulation). Every fact is checked in the Balbharati English Std XII book
   (E:\MHT CET PAPERS\books\12_biology_en); the sentences are our own. Numbers where the chapter has a rule:
   Mendel's ratios, test cross, blood groups, sex-linked crosses, Chargaff, DNA length / turns, codons → amino acids,
   Hardy-Weinberg, water potential, cardiac output, lung volumes.
════════════════════════════════════════ */
(function (root) {
  'use strict';
  const S = root.SCH, C = S && S.CETKIT; if (!C) return;
  const { q4, kind, bank } = C;
  const pc = x => `${+x.toFixed(2)}%`;

  /* ── 1. Reproduction in Lower and Higher Plants ── */
  kind('cb_rep_pl', 'Reproduction in plants: vegetative propagation, gametophytes, pollination, double fertilization, seeds', bank([
    ['In angiosperms, the female gametophyte (embryo sac) is', '7-celled and 8-nucleate', ['8-celled and 8-nucleate', '7-celled and 7-nucleate', '4-celled and 8-nucleate'], 'Egg apparatus (3 cells) + 3 antipodals + 1 central cell with 2 polar nuclei = 7 cells, 8 nuclei.'],
    ['Double fertilization was discovered by', 'Nawaschin', ['Strasburger', 'Maheshwari', 'Amici'], 'S. G. Nawaschin (1898) saw one male gamete fuse with the egg and the other with the polar nuclei.'],
    ['The fusion of a male gamete with the two polar nuclei (secondary nucleus) is called', 'triple fusion', ['syngamy', 'apomixis', 'polyembryony'], 'It forms the triploid primary endosperm nucleus.'],
    ['The ploidy of the endosperm in angiosperms is', 'triploid (3n)', ['diploid (2n)', 'haploid (n)', 'tetraploid (4n)'], 'Two polar nuclei (n + n) + one male gamete (n) = 3n.'],
    ['The development of a fruit without fertilization is called', 'parthenocarpy', ['parthenogenesis', 'polyembryony', 'apomixis'], 'Parthenocarpic fruits are seedless, e.g. banana.'],
    ['Pollination by bats is called', 'chiropterophily', ['ornithophily', 'entomophily', 'malacophily'], 'Bird = ornithophily, insect = entomophily, snail = malacophily, bat = chiropterophily.'],
    ['Pollination by birds is called', 'ornithophily', ['chiropterophily', 'anemophily', 'hydrophily'], 'Ornithophilous flowers are large, brightly coloured and give much nectar.'],
    ['The growth of the pollen tube towards the egg is guided by the secretions of the', 'synergids (filiform apparatus)', ['antipodal cells', 'polar nuclei', 'nucellus only'], 'The filiform apparatus of the synergids directs the pollen tube.'],
    ['The occurrence of more than one embryo in a seed is called', 'polyembryony', ['parthenocarpy', 'apogamy', 'double fertilization'], 'Common in citrus (orange); extra embryos may come from the nucellus.'],
    ['A true fruit develops from the', 'ovary only', ['thalamus', 'calyx and ovary', 'ovule only'], 'A false fruit (apple) has the thalamus also in the fleshy part.'],
    ['The prevention of self-pollination by the pistil rejecting pollen of the same flower is called', 'self-incompatibility', ['emasculation', 'dichogamy', 'heterostyly'], 'It is a genetic mechanism that stops pollen germination or pollen tube growth.'],
    ['In the artificial vegetative propagation of rose, the common method is', 'cutting', ['tuber', 'bulb', 'rhizome'], 'Stem cuttings root easily in rose, sugarcane and Bougainvillea.'],
    ['The microspore mother cell is', 'diploid and gives four haploid microspores by meiosis', ['haploid and gives four pollen by mitosis', 'diploid and gives two pollen grains', 'triploid like the endosperm'], 'Meiosis in each microspore mother cell gives a tetrad of microspores.'],
    ['The outer wall of the pollen grain (exine) is made of', 'sporopollenin', ['cellulose', 'pectin', 'lignin'], 'Sporopollenin resists heat, acids and alkalis, so pollen keeps as fossils.'],
    ['The germ pore of a pollen grain is a place where', 'the exine is absent', ['the intine is absent', 'the generative cell lies', 'the vegetative nucleus lies'], 'The pollen tube comes out through the germ pore.'],
    ['In most angiosperms the embryo sac develops by the', 'monosporic (Polygonum) type', ['bisporic type', 'tetrasporic type', 'free nuclear type'], 'Only one of the four megaspores (the chalazal one) stays functional.'],
    ['Coconut water is an example of', 'free-nuclear endosperm', ['cellular endosperm', 'perisperm', 'helobial endosperm'], 'The water is endosperm with free nuclei; the white kernel is cellular endosperm.'],
    ['A persistent remains of the nucellus in a seed is called', 'perisperm', ['endosperm', 'pericarp', 'scutellum'], 'Black pepper and beet have perisperm.'],
  ]), { idea: 'A flower makes male (pollen) and female (embryo sac) gametophytes; pollen reaches the stigma; two male gametes do double fertilization — embryo (2n) and endosperm (3n).', easy: 'Embryo sac: 7 cells, 8 nuclei. Syngamy + triple fusion = double fertilization. Endosperm 3n, embryo 2n.', trap: 'Mixing up parthenocarpy (fruit without fertilization) and parthenogenesis (embryo from an unfertilized egg).', tip: 'The paper asks names — pollination by bat / bird / snail, the cells of the embryo sac, and the ploidy of each part.' });

  /* ── 2. Reproduction in Lower and Higher Animals ── */
  kind('cb_rep_an', 'Reproduction in animals: gametogenesis, menstrual cycle, fertilization, embryo, birth control', bank([
    ['The sperm is stored and matured in the', 'epididymis', ['vas deferens', 'seminal vesicle', 'urethra'], 'Sperms gain motility while passing through the epididymis.'],
    ['Fructose for the energy of sperms comes mainly from the', 'seminal vesicles', ['prostate gland', 'Cowper\'s glands', 'testis'], 'The seminal fluid with fructose provides energy for sperm movement.'],
    ['The Sertoli cells of the testis', 'nourish the developing sperms', ['secrete testosterone', 'form the acrosome', 'make the seminal fluid'], 'Testosterone comes from the Leydig (interstitial) cells.'],
    ['Testosterone is secreted by the', 'Leydig (interstitial) cells', ['Sertoli cells', 'spermatogonia', 'epididymis'], 'LH (ICSH) stimulates the Leydig cells.'],
    ['One primary spermatocyte gives', 'four sperms', ['one sperm', 'two sperms', 'eight sperms'], 'Meiosis I gives 2 secondary spermatocytes; meiosis II gives 4 spermatids → 4 sperms.'],
    ['One primary oocyte gives', 'one ovum and polar bodies', ['four ova', 'two ova', 'one ovum and no polar body'], 'Unequal division in oogenesis puts most of the cytoplasm in one cell.'],
    ['The hormone that causes ovulation is', 'LH (luteinizing hormone)', ['FSH', 'progesterone', 'oxytocin'], 'An LH surge around day 14 makes the Graafian follicle burst.'],
    ['After ovulation the empty Graafian follicle becomes the', 'corpus luteum, which secretes progesterone', ['corpus albicans, which secretes estrogen', 'zona pellucida', 'morula'], 'Progesterone keeps the endometrium ready for implantation.'],
    ['Fertilization in humans normally takes place in the', 'ampullary region of the fallopian tube', ['uterus', 'cervix', 'ovary'], 'The zygote then moves towards the uterus while it divides.'],
    ['The blastocyst stage is reached about', 'the 5th day after fertilization', ['the 14th day', 'the 1st day', 'the 28th day'], 'Implantation starts around day 7.'],
    ['The hormone detected in a pregnancy test is', 'hCG (human chorionic gonadotropin)', ['FSH', 'oxytocin', 'prolactin'], 'hCG from the chorion keeps the corpus luteum active.'],
    ['Milk ejection from the mammary glands is caused by', 'oxytocin', ['prolactin', 'progesterone', 'relaxin'], 'Prolactin makes milk; oxytocin pushes it out.'],
    ['The first milk, rich in antibodies, is called', 'colostrum', ['lactose', 'chyme', 'casein'], 'Colostrum gives the newborn IgA antibodies.'],
    ['The acrosome of the sperm is formed from the', 'Golgi body', ['mitochondria', 'centriole', 'nucleus'], 'Its enzymes (hyaluronidase) dissolve the egg coverings.'],
    ['Copper-T is a method of contraception that', 'is an intra-uterine device', ['is a hormonal pill', 'is a surgical method', 'is a barrier on the penis'], 'Copper ions reduce sperm motility and fertilizing power.'],
    ['Vasectomy is the surgical cutting and tying of the', 'vas deferens', ['fallopian tube', 'urethra', 'epididymis'], 'Tubectomy is the same for the fallopian tubes.'],
    ['In ZIFT (zygote intra-fallopian transfer), the zygote formed by IVF is transferred into the', 'fallopian tube', ['ovary', 'vagina', 'cervix'], 'Used when a blocked fallopian tube stops fertilization inside the body.'],
    ['The menstrual phase of the cycle is caused by a fall in', 'progesterone and estrogen', ['FSH only', 'oxytocin', 'hCG rise'], 'Without fertilization the corpus luteum degenerates and the endometrium breaks down.'],
  ]), { idea: 'Gametes form by meiosis (spermatogenesis: 4 sperms; oogenesis: 1 ovum); hormones (FSH, LH, estrogen, progesterone) run the cycle; fertilization in the fallopian tube; the embryo implants in the uterus.', easy: 'Leydig → testosterone, Sertoli → nourish. LH surge → ovulation. Corpus luteum → progesterone. Oxytocin → milk ejection and labour.', trap: 'Prolactin makes milk, oxytocin ejects it — the paper swaps them.', tip: 'Learn "which cell / gland makes what" as pairs; most questions are one such pair.' });

  /* ── 3. Inheritance and Variation ── */
  kind('cb_gen_cross', 'Mendel\'s crosses: monohybrid, dihybrid, test cross — ratios and fractions', (R, L) => {
    const f = R.ri(0, 4);
    if (f === 0) {   // monohybrid F2
      const w = R.pick([['tall', 'dwarf', 'T', 't'], ['round seed', 'wrinkled seed', 'R', 'r'], ['yellow seed', 'green seed', 'Y', 'y'], ['violet flower', 'white flower', 'V', 'v']]);
      const ask = R.pick(['pheno', 'geno', 'pure']);
      if (ask === 'pheno') return q4(R, `In pea, ${w[0]} (${w[2]}) is dominant over ${w[1]} (${w[3]}). A heterozygous ${w[0]} plant is selfed. The phenotypic ratio in F₂ is`, `3 ${w[0]} : 1 ${w[1]}`, [`1 ${w[0]} : 2 : 1 ${w[1]}`, `1 ${w[0]} : 1 ${w[1]}`, `9 : 3 : 3 : 1`, `all ${w[0]}`], [`${w[2]}${w[3]} × ${w[2]}${w[3]} → 1 ${w[2]}${w[2]} : 2 ${w[2]}${w[3]} : 1 ${w[3]}${w[3]}.`, `${w[2]}${w[2]} and ${w[2]}${w[3]} look ${w[0]} ⇒ 3 : 1.`]);
      if (ask === 'geno') return q4(R, `${w[2]}${w[3]} × ${w[2]}${w[3]} (pea, ${w[0]} dominant). The genotypic ratio of the offspring is`, `1 ${w[2]}${w[2]} : 2 ${w[2]}${w[3]} : 1 ${w[3]}${w[3]}`, [`3 ${w[2]}${w[3]} : 1 ${w[3]}${w[3]}`, `1 ${w[2]}${w[2]} : 1 ${w[3]}${w[3]}`, `2 ${w[2]}${w[2]} : 1 ${w[2]}${w[3]} : 1 ${w[3]}${w[3]}`], [`Each parent gives ${w[2]} or ${w[3]} with equal chance (½ each).`, `Checker board: ${w[2]}${w[2]} ¼, ${w[2]}${w[3]} ½, ${w[3]}${w[3]} ¼.`]);
      const n = R.pick([400, 800, 1200, 1600, 2000]);
      return q4(R, `A heterozygous ${w[0]} pea plant is selfed and gives ${n} offspring. How many of them are expected to be homozygous ${w[0]}?`, String(n / 4), [String(n * 3 / 4), String(n / 2), String(n / 8), String(n)], [`Only ${w[2]}${w[2]} is homozygous ${w[0]}: ¼ of the offspring.`, `${n} × ¼ = ${n / 4}.`]);
    }
    if (f === 1) {   // dihybrid fractions
      const n = R.pick([160, 320, 640, 800, 1600]);
      const ask = R.pick([['both dominant', 9], ['one dominant + one recessive (round green)', 3], ['both recessive', 1]]);
      return q4(R, `RrYy × RrYy (round, yellow dominant). Out of ${n} F₂ seeds, the expected number with ${ask[0]} traits is`, String(n * ask[1] / 16), [9, 3, 1, 4, 6].filter(x => x !== ask[1]).map(x => String(n * x / 16)), ['Dihybrid F₂ ratio 9 : 3 : 3 : 1 (16 parts).', `${ask[1]}/16 × ${n} = ${n * ask[1] / 16}.`]);
    }
    if (f === 2) {   // test cross
      const het = R.r() < 0.5;
      return q4(R, `A tall pea plant is crossed with a dwarf plant (tt) and the offspring are ${het ? '50% tall and 50% dwarf' : 'all tall'}. The genotype of the tall parent is`, het ? 'Tt' : 'TT', het ? ['TT', 'tt', 'TtTt'] : ['Tt', 'tt', 'TTt'], [`A cross with the recessive parent is a test cross.`, het ? 'A 1 : 1 result means the tall plant gave both T and t ⇒ Tt.' : 'All tall means every gamete of the tall plant carried T ⇒ TT.']);
    }
    if (f === 3) {   // ABO blood groups
      const P = R.pick([['A (IᴬIᵒ)', 'B (IᴮIᵒ)', 'A, B, AB and O', ['only AB', 'only A and B', 'A and B only, never O']], ['AB', 'O', 'A and B', ['AB and O', 'A, B, AB and O', 'only AB']], ['A (IᴬIᴬ)', 'B (IᴮIᴮ)', 'only AB', ['A and B', 'A, B, AB and O', 'only O']], ['AB', 'AB', 'A, B and AB', ['only AB', 'A, B, AB and O', 'A and B only']]]);
      return q4(R, `A man of blood group ${P[0]} and a woman of blood group ${P[1]} can have children of blood group(s)`, P[2], P[3], ['Iᴬ and Iᴮ are codominant; Iᵒ is recessive.', `Write each parent's gametes and combine them: the children can be ${P[2]}.`]);
    }
    // sex-linked: colour blindness
    const p = R.pick([['a carrier woman', 'a normal man', '50% of the sons', ['all the sons', 'none of the sons', '50% of the daughters']], ['a colour-blind man', 'a normal (non-carrier) woman', 'none of the children, but all daughters are carriers', ['all the sons', '50% of the sons', 'all the daughters']], ['a colour-blind woman', 'a normal man', 'all the sons', ['50% of the sons', 'none of the sons', 'all the daughters']]]);
    return q4(R, `Colour blindness is X-linked recessive. If ${p[0]} marries ${p[1]}, colour blindness is expected in`, p[2], p[3], ['A son takes his X from the mother; a daughter takes one X from each parent.', `So the result is: ${p[2]}.`]);
  }, { idea: 'Each parent passes one allele of each gene; combine the gametes in a checker board and count.', easy: 'Monohybrid F₂ 3 : 1 (1 : 2 : 1); dihybrid 9 : 3 : 3 : 1; test cross 1 : 1 means heterozygous; X-linked: sons get the X of the mother.', trap: 'Giving the genotypic ratio (1 : 2 : 1) when the phenotypic ratio (3 : 1) is asked.', tip: 'Write the gametes first (T, t); a 4-box or 16-box checker board is faster than guessing.' });
  kind('cb_gen_facts', 'Inheritance: terms, linkage, chromosomes, sex determination, disorders', bank([
    ['The 9 : 3 : 3 : 1 ratio of a dihybrid cross shows that', 'the two pairs of genes assort independently', ['the genes are completely linked', 'there is incomplete dominance', 'there is codominance'], 'Mendel\'s law of independent assortment.'],
    ['In Mirabilis jalapa (four o’clock plant), red × white gives pink F₁. This is', 'incomplete dominance', ['codominance', 'complete dominance', 'epistasis'], 'F₂ phenotypic ratio = genotypic ratio = 1 : 2 : 1.'],
    ['ABO blood groups show', 'codominance and multiple alleles', ['incomplete dominance only', 'polygenic inheritance', 'sex-linked inheritance'], 'Iᴬ and Iᴮ both show in AB; three alleles exist for one gene.'],
    ['Sex in honey bees is decided by', 'haplo-diploidy: males come from unfertilized eggs', ['XX–XY type', 'ZW–ZZ type', 'XX–XO type'], 'Drones are haploid; queens and workers are diploid.'],
    ['In birds, the female is', 'ZW (heterogametic)', ['ZZ (homogametic)', 'XX', 'XO'], 'The female decides the sex of the chick in birds.'],
    ['Down\'s syndrome is caused by', 'trisomy of chromosome 21', ['monosomy of the X chromosome', 'XXY', 'a deletion in chromosome 5'], 'Total 47 chromosomes.'],
    ['Turner\'s syndrome has the chromosome condition', '44 + XO', ['44 + XXY', '45 + XX', '44 + XYY'], 'A female with one X missing: 45 chromosomes.'],
    ['Klinefelter\'s syndrome has the chromosome condition', '44 + XXY', ['44 + XO', '45 + XY', '44 + XX'], 'A male with an extra X: 47 chromosomes.'],
    ['Haemophilia is', 'an X-linked recessive disorder', ['an autosomal dominant disorder', 'a Y-linked disorder', 'caused by trisomy'], 'Mostly males suffer; women are usually carriers.'],
    ['A gene present only on the Y chromosome is called', 'holandric', ['hologynic', 'autosomal', 'codominant'], 'Hypertrichosis of the ear is the example.'],
    ['Linked genes tend to be inherited together because', 'they lie close together on the same chromosome', ['they lie on different chromosomes', 'they are always recessive', 'they never cross over'], 'Crossing over separates them — less often when closer.'],
    ['The frequency of crossing over between two genes is', 'more when the genes are farther apart', ['more when the genes are closer', 'the same for all gene pairs', 'zero in females'], 'This is how a chromosome map is made (1% = 1 map unit).'],
    ['Skin colour in humans is an example of', 'polygenic inheritance', ['multiple alleles', 'incomplete dominance', 'sex-linked inheritance'], 'Several genes add their effects to one trait.'],
    ['Phenylketonuria is', 'an autosomal recessive metabolic disorder', ['an X-linked dominant disorder', 'a chromosomal disorder', 'caused by an extra chromosome'], 'The enzyme that changes phenylalanine is missing.'],
    ['A cross of the F₁ with either parent is called', 'a back cross', ['a reciprocal cross', 'a test cross with the dominant parent only', 'a monohybrid F₂'], 'A back cross with the recessive parent is the test cross.'],
    ['The chromosomal theory of inheritance was given by', 'Sutton and Boveri', ['Mendel', 'Morgan and Bridges', 'Watson and Crick'], 'Genes are on chromosomes, which pair and separate in meiosis.'],
  ]), { idea: 'Genes sit on chromosomes; their behaviour in meiosis explains Mendel\'s laws, linkage and sex determination.', easy: 'Incomplete dominance → 1 : 2 : 1; codominance → both show (AB); Down 21 trisomy; Turner XO; Klinefelter XXY.', trap: 'Codominance (both traits show) vs incomplete dominance (a blend).', tip: 'Chromosome counts: Down 47, Turner 45, Klinefelter 47 — the paper asks the karyotype.' });

  /* ── 4. Molecular Basis of Inheritance ── */
  kind('cb_dna_num', 'DNA numbers: Chargaff\'s rule, length and turns, mRNA, codons and amino acids', (R, L) => {
    const f = R.ri(0, 3);
    if (f === 0) {
      const A = R.pick([15, 18, 20, 22, 24, 26, 28, 30, 32, 35]), G = 50 - A, which = R.pick(['G', 'C', 'T']);
      const v = which === 'T' ? A : G;
      return q4(R, `A double-stranded DNA has ${A}% adenine. The percentage of ${which === 'G' ? 'guanine' : which === 'C' ? 'cytosine' : 'thymine'} is`, pc(v), [pc(100 - A), pc(A / 2), pc(50 - A / 2), pc(which === 'T' ? G : A)], [`A = T and G = C (Chargaff), so A + G = 50%.`, which === 'T' ? `T = A = ${A}%.` : `G = C = 50 − ${A} = ${G}%.`]);
    }
    if (f === 1) {
      const bp = R.pick([100, 200, 500, 1000, 2000, 3000, 5000]), ask = R.r() < 0.5;
      if (ask) return q4(R, `A DNA double helix has ${bp} base pairs. Its length is (distance between base pairs 0.34 nm)`, `${+(bp * 0.34).toFixed(2)} nm`, [`${+(bp * 0.34 / 2).toFixed(2)} nm`, `${+(bp * 3.4).toFixed(2)} nm`, `${+(bp * 0.34 * 2).toFixed(2)} nm`], ['Length = number of base pairs × 0.34 nm.', `${bp} × 0.34 = ${+(bp * 0.34).toFixed(2)} nm.`]);
      return q4(R, `A B-DNA molecule has ${bp} base pairs. The number of complete turns of the helix is (10 base pairs per turn)`, String(bp / 10), [String(bp / 20), String(bp / 5), String(bp * 2 / 10 + 1), String(bp)], ['One turn = 10 base pairs = 3.4 nm.', `${bp} ÷ 10 = ${bp / 10} turns.`]);
    }
    if (f === 2) {
      const B = ['A', 'T', 'G', 'C'], comp = { A: 'U', T: 'A', G: 'C', C: 'G' }, dcomp = { A: 'T', T: 'A', G: 'C', C: 'G' };
      const s = Array.from({ length: 9 }, () => R.pick(B)).join(''), m = s.split('').map(x => comp[x]).join('');
      return q4(R, `The template strand of a DNA reads 3′-${s}-5′. The mRNA made from it reads`, `5′-${m}-3′`, [`5′-${s.split('').map(x => dcomp[x]).join('')}-3′`, `5′-${s.replace(/T/g, 'U')}-3′`, `5′-${m.split('').reverse().join('')}-3′`], ['mRNA is complementary to the template: A → U, T → A, G → C, C → G.', 'Uracil takes the place of thymine in RNA.']);
    }
    const aa = R.pick([50, 100, 120, 150, 200, 300]);
    return q4(R, `A mature mRNA has a coding part of ${aa * 3 + 3} nucleotides from the start codon AUG up to and including the stop codon. The polypeptide has`, `${aa} amino acids`, [`${aa + 1} amino acids`, `${(aa * 3 + 3)} amino acids`, `${aa * 3} amino acids`], ['Three nucleotides = one codon = one amino acid.', `${aa * 3 + 3} ÷ 3 = ${aa + 1} codons; the stop codon adds no amino acid ⇒ ${aa}.`]);
  }, { idea: 'Base pairing (A–T, G–C; A–U in RNA) and the triplet code give every number in this chapter.', easy: 'A = T, G = C ⇒ A + G = 50%. Length = bp × 0.34 nm; 10 bp a turn. Amino acids = codons − 1 (stop).', trap: 'Counting the stop codon as an amino acid, or writing T in mRNA.', tip: 'For a % question, write A + G = 50 first; for an mRNA question, change T to U last.' });
  kind('cb_dna_facts', 'Molecular basis: DNA as genetic material, replication, transcription, lac operon, HGP, fingerprinting', bank([
    ['Griffith\'s experiment with Streptococcus pneumoniae showed', 'transformation of R-strain bacteria by heat-killed S-strain', ['that DNA is replicated semi-conservatively', 'the lac operon', 'that proteins carry heredity'], 'The mouse died after live R + heat-killed S were injected.'],
    ['Hershey and Chase proved that DNA is the genetic material using', 'bacteriophages labelled with ³²P and ³⁵S', ['pea plants', 'Neurospora', 'E. coli with ¹⁵N'], 'Only radioactive phosphorus (DNA) went into the bacteria.'],
    ['Meselson and Stahl showed that DNA replication is', 'semi-conservative', ['conservative', 'dispersive', 'random'], 'They used ¹⁵N and ¹⁴N with E. coli and density gradient centrifugation.'],
    ['The enzyme that joins Okazaki fragments is', 'DNA ligase', ['helicase', 'primase', 'topoisomerase'], 'Okazaki fragments form on the lagging strand.'],
    ['The enzyme that unwinds the DNA double helix at the replication fork is', 'helicase', ['ligase', 'DNA polymerase III', 'reverse transcriptase'], 'SSB proteins keep the separated strands apart.'],
    ['The nucleosome core is an octamer of', 'histones H2A, H2B, H3 and H4 (two each)', ['histone H1 only', 'non-histone proteins', 'H1 and H3 only'], 'About 146 bp of DNA wind round it; H1 sits on the linker.'],
    ['In the lac operon, the inducer is', 'lactose (allolactose)', ['glucose', 'the repressor', 'galactosidase'], 'The inducer binds the repressor, so the operator is freed.'],
    ['The structural genes of the lac operon are', 'z, y and a', ['i, p and o', 'p, o and z', 'only z'], 'z → β-galactosidase, y → permease, a → transacetylase.'],
    ['The start codon AUG codes for', 'methionine', ['tryptophan', 'no amino acid', 'phenylalanine'], 'UAA, UAG and UGA are stop codons.'],
    ['The genetic code is described as degenerate because', 'one amino acid may have more than one codon', ['one codon codes for many amino acids', 'it has no stop codon', 'it differs in every organism'], 'e.g. glycine: GGU, GGC, GGA, GGG.'],
    ['The coding parts of a eukaryotic gene are called', 'exons', ['introns', 'operators', 'promoters'], 'Introns are removed by splicing.'],
    ['The removal of introns and joining of exons is called', 'splicing', ['capping', 'tailing', 'translation'], 'Capping (5′) and poly-A tailing (3′) also happen to hnRNA.'],
    ['DNA fingerprinting was developed by', 'Alec Jeffreys', ['Watson and Crick', 'Griffith', 'Lalji Singh only'], 'It uses VNTRs (variable number tandem repeats).'],
    ['DNA fingerprinting is based on', 'VNTRs (repetitive DNA)', ['exons of all genes', 'mRNA', 'ribosomal proteins'], 'The number of repeats differs from person to person.'],
    ['The human genome has about', '3 × 10⁹ base pairs', ['3 × 10⁶ base pairs', '4.6 × 10⁶ base pairs', '3 × 10¹² base pairs'], 'The Human Genome Project mapped it.'],
    ['The anticodon is present on', 'tRNA', ['mRNA', 'rRNA', 'DNA'], 'tRNA brings the amino acid and pairs with the codon.'],
    ['In prokaryotes, transcription is done by', 'a single RNA polymerase', ['three RNA polymerases', 'DNA polymerase', 'reverse transcriptase'], 'Eukaryotes have RNA polymerase I, II and III.'],
  ]), { idea: 'Experiments proved DNA is the genetic material; it copies itself semi-conservatively and is read DNA → mRNA → protein.', easy: 'Griffith → transformation; Hershey-Chase → ³²P in DNA; Meselson-Stahl → semi-conservative. Lac operon: z y a; inducer lactose.', trap: 'Thinking the repressor binds lactose to switch genes OFF — lactose frees the operator (switch ON).', tip: 'Match scientist ↔ experiment ↔ result; most questions are one such match.' });

  /* ── 5. Origin and Evolution of Life ── */
  kind('cb_evo_hw', 'Hardy-Weinberg: allele and genotype frequencies', (R, L) => {
    const q = R.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6]), p = +(1 - q).toFixed(2), ask = R.pick(['carrier', 'dom', 'p']);
    const q2 = +(q * q).toFixed(4);
    if (ask === 'carrier') return q4(R, `In a population in Hardy-Weinberg equilibrium, ${+(q2 * 100).toFixed(2)}% of people show a recessive trait. The frequency of heterozygotes (carriers) is`, String(+(2 * p * q).toFixed(4)), [String(+(p * q).toFixed(4)), String(q), String(+(p * p).toFixed(4)), String(+(1 - q2).toFixed(4))], [`q² = ${q2} ⇒ q = ${q}, p = 1 − q = ${p}.`, `2pq = 2 × ${p} × ${q} = ${+(2 * p * q).toFixed(4)}.`]);
    if (ask === 'dom') return q4(R, `If the frequency of the recessive allele is ${q}, the frequency of homozygous dominant individuals (Hardy-Weinberg) is`, String(+(p * p).toFixed(4)), [String(p), String(+(2 * p * q).toFixed(4)), String(q2), String(+(1 - q2).toFixed(4))], [`p = 1 − ${q} = ${p}.`, `p² = ${+(p * p).toFixed(4)}.`]);
    return q4(R, `In a population, the frequency of homozygous recessive individuals is ${q2}. The frequency of the dominant allele p is`, String(p), [String(q), String(+(1 - q2).toFixed(4)), String(+(p * p).toFixed(4)), String(+(2 * p * q).toFixed(4))], [`q = √${q2} = ${q}.`, `p = 1 − q = ${p}.`]);
  }, { idea: 'In a large random-mating population with no evolution, p + q = 1 and p² + 2pq + q² = 1.', easy: 'Start from the recessive: q² → q = √q² → p = 1 − q → 2pq carriers.', trap: 'Using q² as q, i.e. forgetting the square root.', tip: 'The % with the recessive trait is always q² — take its square root first.' });
  kind('cb_evo_facts', 'Origin and evolution: chemical evolution, Darwin, evidences, mechanisms, speciation, human evolution', bank([
    ['The Miller-Urey experiment produced', 'amino acids from CH₄, NH₃, H₂ and water vapour with electric sparks', ['DNA from proteins', 'living cells from soup', 'ozone from oxygen'], 'It supported the Oparin-Haldane idea of chemical evolution.'],
    ['Organs with the same origin but different functions are called', 'homologous organs', ['analogous organs', 'vestigial organs', 'atavistic organs'], 'Forelimbs of man, whale and bat — divergent evolution.'],
    ['The wings of a butterfly and of a bird are', 'analogous organs', ['homologous organs', 'vestigial organs', 'fossils'], 'Same function, different origin — convergent evolution.'],
    ['Darwin\'s finches of the Galapagos are an example of', 'adaptive radiation', ['convergent evolution', 'industrial melanism', 'genetic drift only'], 'One ancestor gave many species, each suited to its food.'],
    ['Industrial melanism in the peppered moth is an example of', 'natural selection', ['use and disuse', 'mutation without selection', 'artificial selection'], 'Dark moths survived better on soot-covered trees.'],
    ['The theory of inheritance of acquired characters was given by', 'Lamarck', ['Darwin', 'de Vries', 'Weismann'], 'Weismann cut the tails of mice to test it.'],
    ['The mutation theory was proposed by', 'Hugo de Vries, working on Oenothera', ['Darwin, working on finches', 'Lamarck, on giraffe', 'Mendel, on pea'], 'He saw sudden large changes (saltation).'],
    ['A change in allele frequency by chance in a small population is called', 'genetic drift', ['gene flow', 'natural selection', 'mutation'], 'Founder effect and bottleneck effect are kinds of it.'],
    ['Speciation caused by a geographical barrier is called', 'allopatric speciation', ['sympatric speciation', 'parapatric speciation', 'artificial speciation'], 'Sympatric speciation happens in the same area.'],
    ['The vermiform appendix in humans is', 'a vestigial organ', ['a homologous organ of the wing', 'an analogous organ', 'an atavism'], 'Reduced, functionless organs are evidences of evolution.'],
    ['The prehistoric man who used hides and buried his dead was', 'Neanderthal man', ['Australopithecus', 'Ramapithecus', 'Dryopithecus'], 'Its cranial capacity was about 1400 cc.'],
    ['The fossil human nicknamed "handy man", who made tools from stones, is', 'Homo habilis', ['Homo erectus', 'Dryopithecus', 'Neanderthal man'], 'Its fossils come from the Olduvai Gorge, Tanzania.'],
    ['Pongidae includes', 'the great apes — gorilla, chimpanzee, orangutan', ['monkeys of the New World', 'only humans', 'lemurs and tarsiers'], 'Humans are in Hominidae.'],
    ['The Hardy-Weinberg equilibrium is disturbed by', 'mutation, gene flow, genetic drift and natural selection', ['random mating only', 'large population size', 'no migration'], 'These are the forces of evolution.'],
    ['The idea that life came from pre-existing life is called', 'biogenesis', ['abiogenesis', 'panspermia', 'special creation'], 'The theory of biogenesis replaced the theory of spontaneous generation.'],
    ['Coacervates, according to Oparin, are', 'colloidal droplets of organic molecules that could form the first cells', ['the first viruses', 'fossils of bacteria', 'ozone layers'], 'Fox called similar bodies microspheres.'],
  ]), { idea: 'Life began by chemical evolution; species change by variation and natural selection, drift and isolation.', easy: 'Homologous = same origin (divergent); analogous = same function (convergent). Darwin → natural selection; Lamarck → acquired characters; de Vries → mutation.', trap: 'Calling bird and butterfly wings homologous.', tip: 'Pair each scientist with his idea and example — that is half the chapter\'s questions.' });

  /* ── 6. Plant Water Relation ── */
  kind('cb_water_num', 'Water potential: ψw = ψs + ψp and the direction of water movement', (R, L) => {
    const s1 = -R.pick([0.4, 0.6, 0.8, 1.0, 1.2, 1.5]), p1 = R.pick([0.2, 0.3, 0.4, 0.5]), s2 = -R.pick([0.6, 0.9, 1.4, 1.6, 2.0]), p2 = R.pick([0.1, 0.2, 0.3, 0.6]);
    const w1 = +(s1 + p1).toFixed(2), w2 = +(s2 + p2).toFixed(2);
    if (w1 === w2) return null;
    const f = R.r() < 0.5;
    const t = x => `${x < 0 ? '−' : ''}${Math.abs(x)} MPa`;
    if (f) return q4(R, `A plant cell has osmotic (solute) potential ${t(s1)} and pressure potential ${t(p1)}. Its water potential is`, t(w1), [t(+(s1 - p1).toFixed(2)), t(+(-s1 + p1).toFixed(2)), t(+(p1 - s1 * 2).toFixed(2))], ['ψw = ψs + ψp.', `${t(s1)} + ${t(p1)} = ${t(w1)}.`]);
    const to = w1 > w2 ? 'from cell A to cell B' : 'from cell B to cell A';
    return q4(R, `Cell A: ψs = ${t(s1)}, ψp = ${t(p1)}. Cell B: ψs = ${t(s2)}, ψp = ${t(p2)}. Water moves`, to, [w1 > w2 ? 'from cell B to cell A' : 'from cell A to cell B', 'in neither direction', 'both ways equally'], [`ψw(A) = ${t(w1)}, ψw(B) = ${t(w2)}.`, 'Water moves from higher (less negative) to lower water potential.']);
  }, { idea: 'Water moves from a place of higher water potential to lower; ψw of a cell = solute potential + pressure potential.', easy: 'Pure water ψw = 0; solutes make it negative; wall pressure adds.', trap: 'Thinking water moves to the "higher" (larger number) — with negatives, −0.3 is higher than −0.8.', tip: 'Work out both ψw values, then water goes towards the more negative one.' });
  kind('cb_water_facts', 'Plant water relation: absorption, ascent of sap, transpiration, translocation', bank([
    ['Water available to plants for absorption is', 'capillary water', ['hygroscopic water', 'gravitational water', 'combined water'], 'Gravitational water drains away; hygroscopic water is held too tightly.'],
    ['The swelling of dry seeds in water is due to', 'imbibition', ['plasmolysis', 'transpiration', 'guttation'], 'Hydrophilic colloids (cellulose, starch) take up water.'],
    ['The loss of water as liquid drops through hydathodes is called', 'guttation', ['transpiration', 'bleeding', 'imbibition'], 'It is seen in grass tips early in the morning.'],
    ['The most accepted theory of the ascent of sap is the', 'cohesion-tension (transpiration pull) theory', ['root pressure theory', 'vital force theory', 'capillary theory'], 'Given by Dixon and Joly.'],
    ['The movement of water through cell walls and intercellular spaces is the', 'apoplast pathway', ['symplast pathway', 'vacuolar pathway', 'phloem pathway'], 'The Casparian strip of the endodermis blocks it.'],
    ['The Casparian strips of the endodermis are made of', 'suberin', ['cellulose', 'lignin only', 'pectin'], 'They force water to pass through the living cells.'],
    ['Stomata open when the guard cells', 'become turgid as K⁺ ions enter', ['lose K⁺ ions', 'become flaccid', 'lose water to subsidiary cells'], 'The K⁺ pump theory explains opening in light.'],
    ['Water constitutes about', '90 to 95% of most plant cells and tissues', ['10 to 20%', '40 to 50%', '60 to 65%'], 'Water is the medium of all life processes.'],
    ['Food (sucrose) moves in the phloem by', 'mass flow (pressure flow, Münch)', ['transpiration pull', 'root pressure', 'diffusion through xylem'], 'Sugar enters the sieve tube at the source and leaves at the sink.'],
    ['Plasmolysis occurs when a cell is placed in a', 'hypertonic solution', ['hypotonic solution', 'isotonic solution', 'pure water'], 'Water leaves the cell; the protoplast shrinks.'],
    ['The pressure exerted by the protoplast on the cell wall is', 'turgor pressure', ['wall pressure', 'osmotic pressure of soil', 'diffusion pressure deficit'], 'The wall presses back equally (wall pressure).'],
    ['Root pressure is shown by', 'bleeding from a cut stem and guttation', ['wilting at noon', 'plasmolysis', 'closing of stomata'], 'It is a positive pressure developed in the root xylem.'],
    ['Antitranspirants such as phenyl mercuric acetate', 'close stomata and reduce transpiration', ['open the stomata', 'raise root pressure', 'stop photosynthesis completely'], 'Used to cut water loss in transplanted seedlings.'],
  ]), { idea: 'Roots take water by osmosis and imbibition; transpiration pulls a continuous water column up the xylem; phloem carries food by mass flow.', easy: 'Capillary water is the useful water; cohesion-tension lifts it; guttation = drops through hydathodes.', trap: 'Guttation (liquid, hydathodes) vs transpiration (vapour, stomata).', tip: 'Questions ask "which water / which theory / which tissue" — learn the one-word answers.' });

  /* ── 7. Plant Growth and Mineral Nutrition ── */
  kind('cb_growth', 'Plant growth: phases, growth curve, hormones, photoperiodism, vernalization, minerals, nitrogen cycle', bank([
    ['The plant hormone that causes cell elongation and apical dominance is', 'auxin (IAA)', ['cytokinin', 'abscisic acid', 'ethylene'], 'Removing the shoot tip (pinching) breaks apical dominance.'],
    ['The hormone that causes bolting in rosette plants and breaks seed dormancy is', 'gibberellin', ['auxin', 'ethylene', 'abscisic acid'], 'GA also makes grapes larger.'],
    ['Cytokinins', 'promote cell division and delay senescence', ['cause leaf fall', 'close stomata', 'ripen fruits'], 'The Richmond-Lang effect: leaves stay green longer.'],
    ['The gaseous plant hormone that ripens fruits is', 'ethylene', ['auxin', 'gibberellin', 'cytokinin'], 'Ethephon releases ethylene.'],
    ['The stress hormone that closes stomata in drought is', 'abscisic acid', ['gibberellin', 'cytokinin', 'IAA'], 'ABA also keeps seeds and buds dormant.'],
    ['The S-shaped growth curve is called the', 'sigmoid curve', ['J-shaped curve', 'bell curve', 'linear curve'], 'Lag, log (exponential) and stationary phases.'],
    ['An increase in the size of a leaf is an example of', 'quantitative growth', ['qualitative growth', 'differentiation only', 'dedifferentiation'], 'Qualitative growth is development (e.g. flowering).'],
    ['Flowering in response to the relative length of day and night is called', 'photoperiodism', ['vernalization', 'phototropism', 'thigmotropism'], 'Garner and Allard (1920) coined the term.'],
    ['A short-day plant flowers when', 'the dark period is longer than a critical length', ['the day is longer than 14 hours always', 'it gets a cold treatment', 'it gets no light at all'], 'It is really a long-night plant.'],
    ['The cold treatment that hastens flowering is called', 'vernalization', ['photoperiodism', 'stratification of fruits', 'scarification'], 'The stimulus (vernalin) is received by the shoot tip.'],
    ['The pigment that receives the light stimulus in photoperiodism is', 'phytochrome', ['chlorophyll a', 'carotene', 'florigen'], 'Pr and Pfr forms change into each other with red and far-red light.'],
    ['The conversion of ammonia into nitrites and nitrates by bacteria is', 'nitrification', ['denitrification', 'ammonification', 'nitrogen fixation'], 'Nitrosomonas: NH₃ → NO₂⁻; Nitrobacter: NO₂⁻ → NO₃⁻.'],
    ['Denitrification is done by', 'Pseudomonas denitrificans, Bacillus and Paracoccus', ['Rhizobium', 'Nitrosomonas', 'Azotobacter'], 'Nitrates go back to nitrogen gas.'],
    ['Elements needed in large amounts (more than 10 mmol per kg dry matter) are', 'macronutrients like N, P, K, Ca, Mg, S', ['micronutrients like Fe, Mn, Zn', 'only C, H and O', 'only trace elements'], 'Micronutrients are needed in small amounts.'],
    ['The loss of the ability to divide by cells as they mature is called', 'differentiation', ['dedifferentiation', 'redifferentiation', 'plasticity'], 'Dedifferentiation: mature cells divide again (cambium, callus).'],
  ]), { idea: 'Growth is a permanent increase; five hormones control it; light (photoperiod) and cold (vernalization) start flowering; nitrogen enters plants through fixation and nitrification.', easy: 'Auxin → elongation, apical dominance. GA → bolting. Cytokinin → division. Ethylene → ripening. ABA → stress, dormancy.', trap: 'Thinking short-day plants need a short day — they need a long uninterrupted night.', tip: 'Learn one job per hormone; the paper gives the job and asks the hormone.' });

  /* ── 8. Respiration and Circulation ── */
  kind('cb_circ_num', 'Respiration and circulation numbers: cardiac output, pulse pressure, lung volumes, cardiac cycle', (R, L) => {
    const f = R.ri(0, 3);
    if (f === 0) {
      const sv = R.pick([60, 65, 70, 75, 80]), hr = R.pick([60, 70, 72, 75, 80, 90]);
      return q4(R, `The stroke volume of a person is ${sv} ml and the heart rate is ${hr} beats per minute. The cardiac output is`, `${sv * hr} ml per minute`, [`${sv + hr} ml per minute`, `${Math.round(sv * hr / 60)} ml per minute`, `${sv * hr * 2} ml per minute`], ['Cardiac output = stroke volume × heart rate.', `${sv} × ${hr} = ${sv * hr} ml/min (about ${+(sv * hr / 1000).toFixed(1)} L).`]);
    }
    if (f === 1) {
      const s = R.pick([110, 120, 130, 140]), d = R.pick([70, 80, 90]);
      return q4(R, `The blood pressure of a person is ${s}/${d} mm Hg. The pulse pressure is`, `${s - d} mm Hg`, [`${s + d} mm Hg`, `${Math.round((s + d) / 2)} mm Hg`, `${d} mm Hg`], ['Pulse pressure = systolic − diastolic.', `${s} − ${d} = ${s - d} mm Hg.`]);
    }
    if (f === 2) {
      const tv = 500, irv = R.pick([2000, 2500, 3000]), erv = R.pick([1000, 1100]);
      return q4(R, `TV = ${tv} ml, IRV = ${irv} ml and ERV = ${erv} ml. The vital capacity is`, `${tv + irv + erv} ml`, [`${irv + erv} ml`, `${tv + irv} ml`, `${tv + irv + erv + 1200} ml`], ['Vital capacity = TV + IRV + ERV.', `${tv} + ${irv} + ${erv} = ${tv + irv + erv} ml.`]);
    }
    const hr = R.pick([60, 72, 75, 80, 100, 120]), t = +(60 / hr).toFixed(2);
    return q4(R, `If the heart beats ${hr} times a minute, the duration of one cardiac cycle is`, `${t} s`, [`${+(hr / 60).toFixed(2)} s`, `${+(t / 2).toFixed(2)} s`, `${+(t * 2).toFixed(2)} s`], ['One cycle = 60 s ÷ beats per minute.', `60 ÷ ${hr} = ${t} s (0.8 s at 72 per minute).`]);
  }, { idea: 'The heart pumps a stroke volume each beat; the lungs hold volumes that add up to capacities.', easy: 'CO = SV × HR (70 × 72 ≈ 5 L/min). Pulse pressure = 120 − 80 = 40. VC = TV + IRV + ERV.', trap: 'Adding residual volume to vital capacity — RV cannot be breathed out.', tip: 'Write the formula, put the numbers; the wrong options are the sum, the average or ÷ 60.' });
  kind('cb_circ_facts', 'Respiration and circulation: breathing, transport of gases, blood, heart, blood vessels, lymph, disorders', bank([
    ['The pacemaker of the heart is the', 'SA node', ['AV node', 'bundle of His', 'Purkinje fibres'], 'It starts each beat — the heart is myogenic.'],
    ['Most CO₂ is carried in the blood as', 'bicarbonate ions in the plasma', ['carbaminohaemoglobin', 'dissolved CO₂', 'carbonic anhydrase'], 'About 70% as HCO₃⁻; carbonic anhydrase in RBCs speeds it.'],
    ['The movement of chloride ions into the RBCs to balance the bicarbonate going out is called', 'chloride shift (Hamburger\'s phenomenon)', ['Bohr effect', 'Haldane effect', 'osmoregulation'], 'It keeps the RBC electrically neutral.'],
    ['The shift of the oxygen dissociation curve to the right by more CO₂ (lower pH) is the', 'Bohr effect', ['Haldane effect', 'chloride shift', 'Hering-Breuer reflex'], 'Haemoglobin gives up O₂ more easily in active tissues.'],
    ['Erythrocytes of mammals', 'have no nucleus when mature', ['have a large nucleus', 'live for about 10 days', 'make antibodies'], 'They live about 120 days.'],
    ['The haematocrit value is the', 'percentage volume of red blood cells in blood', ['number of WBCs', 'amount of plasma proteins', 'time taken for clotting'], 'About 45% in an adult.'],
    ['The WBCs that make antibodies are the', 'lymphocytes (B cells)', ['neutrophils', 'eosinophils', 'basophils'], 'Neutrophils are the most numerous phagocytes.'],
    ['Heparin, which prevents clotting inside vessels, is secreted by', 'basophils (and mast cells)', ['neutrophils', 'monocytes', 'RBCs'], 'Basophils also release histamine.'],
    ['The respiratory centre of the brain lies in the', 'medulla oblongata (with the pons)', ['cerebrum', 'cerebellum', 'hypothalamus only'], 'The pneumotaxic centre is in the pons.'],
    ['The valve between the left atrium and the left ventricle is the', 'bicuspid (mitral) valve', ['tricuspid valve', 'semilunar valve', 'Eustachian valve'], 'Tricuspid is on the right side.'],
    ['The first heart sound "lub" is due to', 'closure of the atrioventricular valves', ['closure of the semilunar valves', 'opening of the AV valves', 'atrial contraction only'], '"Dup" is the closure of the semilunar valves.'],
    ['Emphysema is a disorder in which', 'the walls of the alveoli break down', ['the bronchi are inflamed by allergy only', 'the trachea is blocked by food', 'the RBCs are sickle-shaped'], 'Smoking is the main cause; the gas-exchange area falls.'],
    ['Lymph differs from blood because it has', 'no RBCs and fewer proteins', ['more RBCs', 'no WBCs', 'more platelets'], 'Lymph returns tissue fluid to the blood.'],
    ['An ECG wave that shows depolarization of the ventricles is the', 'QRS complex', ['P wave', 'T wave', 'U wave'], 'P = atrial depolarization; T = ventricular repolarization.'],
    ['Due to oxyhaemoglobin formation in the lungs', 'H⁺ is released and CO₂ leaves the blood (Haldane effect)', ['O₂ leaves the blood', 'more CO₂ binds haemoglobin', 'blood becomes alkaline only'], 'Oxygenation lowers the CO₂ carrying capacity of haemoglobin.'],
  ]), { idea: 'Lungs load O₂ and unload CO₂; blood carries them; the heart, set off by the SA node, pumps blood through a double circulation.', easy: 'SA node = pacemaker. CO₂ mostly as HCO₃⁻. Bohr effect: more CO₂ → O₂ given up. Lub = AV valves close.', trap: 'Bohr effect (CO₂ affects O₂ binding) vs Haldane effect (O₂ affects CO₂ binding).', tip: 'Most questions are "which part / which effect" — learn them as pairs.' });
})(this);
