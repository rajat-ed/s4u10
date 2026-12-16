/* ==================== UNIT 4 START: Heredity (C4.1–C4.4, 16 hours) ==================== */
UNITS[3] = {
  n: 4, title: 'Heredity',
  lessons: [
    { id: 'u4-l1', num: '4.1', title: 'Mitosis and meiosis', curriculum: ['C4.1'],
      keys: ['**Mitosis**: one division → 2 identical cells with the full (diploid, 2n) number of chromosomes; for growth and repair.', '**Meiosis**: two divisions → 4 cells with half (haploid, n) the chromosomes; makes gametes and creates variation.'],
      blocks: [
        { think: 'A human body cell has 46 chromosomes. If a sperm and an egg also had 46 each, how many would the baby’s cells have? Work it out, then read on.' },
        { p: 'New cells form only by the division of existing cells. Before a cell divides, each [[chromosome]] copies itself. There are two kinds of [[cell division]].' },
        { table: { caption: 'Mitosis and meiosis compared', head: ['Basis', 'Mitosis', 'Meiosis'], rows: [['Where', 'Body (somatic) cells: skin, root tip, bone marrow', 'Reproductive cells in testes, ovaries, anthers and ovules'], ['Number of divisions', 'One', 'Two (meiosis I and II)'], ['Daughter cells', 'Two', 'Four'], ['Chromosome number', 'Same as parent: diploid (2n) → 2n; 46 in humans', 'Halved: 2n → n; 23 in human sperm and eggs'], ['Daughter cells are', 'Identical to the parent', 'Different from the parent and from each other'], ['Purpose', 'Growth, repair, asexual reproduction', 'Forming gametes; variation']] } },
        { ix: 'u4divide' },
        { fig: 'mitosis_meiosis', h: 340, cap: 'Both divisions start by copying the DNA. Mitosis then divides once, giving two diploid cells; meiosis divides twice, giving four haploid cells that are all genetically different.' },
        { h3: 'Why each matters' },
        { list: ['Mitosis grows a fertilised egg into a body of trillions of cells and replaces about 1% of our cells every day.', 'Mitosis heals a cut and lets a potato tuber or a cutting of sugarcane grow into a new plant.', 'Meiosis keeps the chromosome number constant from parent to child: 23 + 23 = 46.', 'Crossing over and random sorting in meiosis make every gamete different; this variation is the raw material of evolution.'] }
      ] },
    { id: 'u4-l2', num: '4.2', title: 'DNA and RNA', curriculum: ['C4.2'],
      keys: ['DNA: double helix, sugar deoxyribose, bases A, T, G, C; stores genetic information in the nucleus.', 'RNA: usually single strand, sugar ribose, bases A, U, G, C; carries the message to make proteins.'],
      blocks: [
        { think: 'Every cell in your body has the same DNA, yet a muscle cell and a nerve cell look different. What could make the difference? Choose, then read on.' },
        { p: '[[DNA]] (deoxyribonucleic acid) and [[RNA]] (ribonucleic acid) are nucleic acids, long chains of units called [[nucleotide|nucleotides]]. Each nucleotide has a **phosphate**, a **sugar** and a **nitrogen base**.' },
        { fig: 'nucleotides', h: 300, cap: 'The parts of a nucleotide: phosphate, five-carbon sugar and a base. DNA uses thymine; RNA uses uracil instead.' },
        { p: 'In 1953, using X-ray images made by Rosalind Franklin, James Watson and Francis Crick showed that DNA is a [[double helix]]: two strands twisted like a spiral ladder. The sugar–phosphate backbones are the sides; pairs of bases are the rungs. **A always pairs with T, and G with C**, held by hydrogen bonds. So one strand fixes the order of the other, which is how DNA copies itself exactly.' },
        { ix: 'u4dna3D' },
        { table: { caption: 'DNA and RNA compared', head: ['Basis', 'DNA', 'RNA'], rows: [['Strands', 'Two, forming a double helix', 'Usually one'], ['Sugar', 'Deoxyribose', 'Ribose'], ['Bases', 'Adenine, thymine, guanine, cytosine', 'Adenine, uracil, guanine, cytosine'], ['Found mainly in', 'Nucleus (chromosomes); also mitochondria', 'Nucleus, cytoplasm and ribosomes'], ['Function', 'Stores genetic information; passes it to the next generation', 'Carries the coded message and helps build proteins']] } },
        { ix: 'u4pair' }
      ] },
    { id: 'u4-l3', num: '4.3', title: 'Chromosomes and sex determination', curriculum: ['C4.2'],
      keys: ['Humans have 23 pairs of chromosomes: 22 pairs of autosomes and 1 pair of sex chromosomes.', 'Mother XX gives X; father XY gives X or Y. The sperm decides the baby’s sex, with a 50% chance of each.'],
      blocks: [
        { think: 'In some families a mother is blamed for having only daughters. Using what you know about eggs and sperm, who actually decides the baby’s sex? Choose, then read on.' },
        { p: 'In the nucleus, DNA is wound around proteins and packed into thread-like [[chromosome|chromosomes]]. Each species has a fixed number: humans 46, rice 24, pea 14, fruit fly 8. A [[gene]] is a short section of a chromosome that controls one trait.' },
        { fig: 'karyotype', h: 200, cap: 'A human karyotype: 23 pairs of chromosomes photographed and arranged by size. This one is from a female, with two X chromosomes.' },
        { p: 'Of the 23 pairs, 22 are [[autosomes]], the same in males and females. The 23rd pair are the [[sex chromosomes]]: **XX in females** and **XY in males**. The Y chromosome carries the *SRY* gene that starts male development.' },
        { ix: 'u4sex' },
        { p: 'Every egg carries an X. Half of the sperm carry X and half carry Y. An X sperm gives a girl (XX); a Y sperm gives a boy (XY). So the **father’s sperm decides the sex**, and each birth has an equal chance of being a boy or a girl. Blaming a mother for the sex of her children has no scientific basis.' }
      ] },
    { id: 'u4-l4', num: '4.4', title: 'Genes, dominant and recessive traits', curriculum: ['C4.3'],
      keys: ['Genes come in versions called alleles; you get one from each parent.', 'A **dominant** allele shows even when only one copy is present; a **recessive** one shows only when both copies are recessive.', 'Mendel chose peas because they grow fast, give many seeds, have clear contrasting traits and can be self- or cross-pollinated.'],
      blocks: [
        { think: 'Two parents with normal skin colour have a child with albinism. How is that possible? Decide, then read on.' },
        { p: 'Gregor Mendel (1822–1884), a monk in Brno (now in the Czech Republic), is called the **father of genetics**. Between 1856 and 1863 he grew about 28,000 pea plants and counted their offspring carefully.' },
        { fig: 'mendel_peas', h: 240, cap: 'Garden peas, the plant Mendel used.' },
        { h3: 'Why Mendel chose the pea plant' },
        { list: ['It has clear **contrasting traits**: tall or dwarf, round or wrinkled seeds, yellow or green seeds, purple or white flowers.', 'Its flowers normally **self-pollinate**, so pure-breeding lines are easy to keep, yet they can be **cross-pollinated** by hand.', 'It **grows quickly** and completes its life in one season.', 'Each plant gives **many seeds**, so ratios can be counted reliably.', 'It is cheap and easy to grow.'] },
        { h3: 'Alleles: dominant and recessive' },
        { p: 'A gene has different forms called [[allele|alleles]], written with letters: **T** for tall, **t** for dwarf. The capital letter is the [[dominant]] allele and the small letter the [[recessive]] allele. An organism with two identical alleles (TT or tt) is [[homozygous]]; one with two different alleles (Tt) is [[heterozygous]]. The alleles are the [[genotype]]; the trait you can see is the [[phenotype]].' },
        { table: { caption: 'Genotype and phenotype', head: ['Genotype', 'Name', 'Phenotype'], rows: [['TT', 'Homozygous dominant', 'Tall'], ['Tt', 'Heterozygous', 'Tall (T masks t)'], ['tt', 'Homozygous recessive', 'Dwarf']] } },
        { p: 'In humans, albinism (no skin pigment) is caused by a recessive allele. Parents who each carry one copy (Aa) look normal but have a 1 in 4 chance, with each child, of a child who is aa. Because relatives share many alleles, children of **close blood relatives** are more likely to inherit two copies of the same harmful recessive allele. This is why marriage between close relatives is discouraged.' },
        { ix: 'u4traits' }
      ] },
    { id: 'u4-l5', num: '4.5', title: 'Mendel’s monohybrid cross', curriculum: ['C4.3'],
      keys: ['Pure tall (TT) × pure dwarf (tt) → F₁ all tall (Tt).', 'F₁ × F₁ → F₂ phenotypes 3 tall : 1 dwarf; genotypes 1 TT : 2 Tt : 1 tt.', '**Law of segregation**: the two alleles separate into different gametes.'],
      blocks: [
        { think: 'Mendel crossed pure tall with pure dwarf peas, and all the offspring were tall. Did the dwarf factor disappear? Decide, then read on.' },
        { p: 'A [[monohybrid cross]] follows one pair of contrasting traits. Mendel crossed pure-breeding tall plants (TT) with pure-breeding dwarf plants (tt). This is the **parent (P) generation**.' },
        { olist: ['Gametes: TT makes only T; tt makes only t.', '**F₁ generation**: all Tt, all tall. Dwarfness is hidden, not lost.', 'F₁ plants self-pollinate. Each makes T and t gametes in equal numbers.', '**F₂ generation**: TT, Tt, Tt, tt. Phenotypic ratio **3 tall : 1 dwarf**; genotypic ratio **1 : 2 : 1**.'] },
        { fig: 'mono_cross', h: 360, cap: 'A monohybrid cross for seed colour: yellow (dominant) × green. All F₁ seeds are yellow; in F₂ about three quarters are yellow and one quarter green.' },
        { ix: 'u4punnett' },
        { p: 'From such results Mendel stated the [[law of segregation]]: each trait is controlled by a pair of factors (alleles) that separate when gametes form, so each gamete carries only one. They come together again at fertilization. He also stated the **law of dominance**: in a heterozygote, one allele (dominant) hides the other (recessive).' },
        { ix: 'u4mendeldata' }
      ] },
    { id: 'u4-l6', num: '4.6', title: 'Genetic technology and DNA testing', curriculum: ['C4.4'],
      keys: ['Genetic technology uses knowledge of DNA to test, select or change living things.', 'A DNA profile compares regions that differ between people; it identifies people, disaster victims and parents.'],
      blocks: [
        { think: 'After a disaster, how could investigators identify a person when no face or fingerprints can be recognised? Choose an idea, then read on.' },
        { p: '[[Genetic technology]] (biotechnology) uses what we know about genes to solve problems: testing DNA, breeding better crops and animals, making medicines such as human insulin in bacteria, and treating infertility.' },
        { p: 'Except for identical twins, every person’s DNA is different. A [[DNA profile]] (DNA fingerprint) compares short repeated regions whose lengths vary from person to person. DNA from blood, hair roots, saliva or bone is copied, cut and run through a gel, which sorts the pieces by size into a pattern of bands. Half of a child’s bands come from the mother and half from the father.' },
        { fig: 'gel', h: 260, cap: 'DNA pieces separated by size in a gel. Each column is one sample; matching band positions show matching DNA.' },
        { list: ['**Crime investigation**: matching DNA left at a scene with a suspect, or showing that a suspect does not match.', '**Paternity and family tests**: settling disputes about parents, or reuniting families.', '**Identifying victims** of earthquakes, floods and air crashes, by comparing with relatives.', '**Medicine**: finding inherited diseases such as thalassaemia before or after birth.', '**Wildlife protection**: showing whether seized meat, skins or horns came from protected species such as rhinoceros or tiger.'] },
        { ix: 'u4gel' }
      ] },
    { id: 'u4-l7', num: '4.7', title: 'Selective breeding and cross-breeding', curriculum: ['C4.4'],
      keys: ['**Selective breeding**: choose the best parents of the same breed, generation after generation.', '**Cross-breeding**: mate two different breeds or varieties to combine their good traits (hybrid vigour).'],
      blocks: [
        { think: 'Farmers in the hills have saved seed from their best-looking rice plants for centuries. Is that genetic technology? Decide, then read on.' },
        { p: '[[Selective breeding]] (artificial selection) is the oldest genetic technology. People choose plants or animals with useful traits and breed only from them. Over many generations the useful alleles become common.' },
        { list: ['Saving seed from the healthiest, highest-yielding rice, maize or millet plants.', 'Keeping the best milking buffaloes and the strongest bulls for breeding.', 'Choosing Chyangra goats with the finest under-wool, the source of pashmina.'] },
        { p: '[[Cross-breeding]] mates two different breeds or varieties. The offspring (hybrids) often grow faster or yield more than either parent, an effect called **hybrid vigour**. Crossing local cows with Jersey or Holstein Friesian bulls, and local buffaloes with Murrah bulls, has raised milk yields across Nepal. Hybrid maize and rice varieties give more grain.' },
        { ix: 'u4breed' }
      ] },
    { id: 'u4-l8', num: '4.8', title: 'Artificial fertilization: IVF and AI', curriculum: ['C4.4'],
      keys: ['**Artificial insemination (AI)**: semen is placed in the female’s reproductive tract by a trained person.', '**In vitro fertilization (IVF)**: eggs are fertilised by sperm in a laboratory dish and an embryo is placed in the uterus.'],
      blocks: [
        { think: 'One prize bull can father thousands of calves in different districts in a single year. How is that possible? Choose, then read on.' },
        { p: '[[Artificial insemination]] is the placing of collected semen into the female reproductive tract without mating. It is widely used for cattle and buffalo: semen from proven bulls is frozen in liquid nitrogen at −196 °C, carried to villages and used by trained technicians. One bull can then improve thousands of animals, and disease spread by mating is avoided. In humans, AI is one treatment for some kinds of infertility.' },
        { p: '[[In vitro fertilization]] (IVF, “fertilization in glass”) helps couples who cannot conceive naturally, for example when the oviducts are blocked. The first IVF baby, Louise Brown, was born in England in 1978.' },
        { ix: 'u4ivf' },
        { fig: 'ivf', h: 380, cap: 'In vitro fertilization: eggs are collected, fertilised in a dish, grown for a few days and placed in the uterus.' }
      ] }
  ],
  glossary: [
    { term: 'Cell division', def: 'The splitting of one cell into two or more daughter cells.' },
    { term: 'Mitosis', def: 'Division of a body cell into two identical diploid cells.' },
    { term: 'Meiosis', def: 'Two divisions of a reproductive cell giving four haploid gametes that differ from each other.' },
    { term: 'Diploid', def: 'Having two sets of chromosomes (2n); 46 in human body cells.' },
    { term: 'Haploid', def: 'Having one set of chromosomes (n); 23 in human sperm and eggs.' },
    { term: 'DNA', def: 'Deoxyribonucleic acid: the double-stranded nucleic acid that stores genetic information.' },
    { term: 'RNA', def: 'Ribonucleic acid: a usually single-stranded nucleic acid with ribose and uracil that helps make proteins.' },
    { term: 'Nucleotide', def: 'The unit of a nucleic acid: phosphate + sugar + nitrogen base.', also: ['nucleotides'] },
    { term: 'Double helix', def: 'The shape of DNA: two strands twisted around each other, joined by base pairs A–T and G–C.' },
    { term: 'Chromosome', def: 'A thread-like structure in the nucleus made of DNA and protein that carries genes.', also: ['chromosomes'] },
    { term: 'Gene', def: 'A section of DNA on a chromosome that controls a particular trait; the unit of heredity.' },
    { term: 'Autosomes', def: 'The 22 pairs of human chromosomes that are not sex chromosomes.' },
    { term: 'Sex chromosomes', def: 'The chromosomes that decide sex: XX in human females, XY in males.' },
    { term: 'Allele', def: 'One of the different forms of a gene, such as T (tall) or t (dwarf).', also: ['alleles'] },
    { term: 'Dominant', def: 'An allele that shows its effect even when only one copy is present.' },
    { term: 'Recessive', def: 'An allele that shows its effect only when two copies are present.' },
    { term: 'Homozygous', def: 'Having two identical alleles of a gene, such as TT or tt.' },
    { term: 'Heterozygous', def: 'Having two different alleles of a gene, such as Tt.' },
    { term: 'Genotype', def: 'The alleles an organism has for a trait.' },
    { term: 'Phenotype', def: 'The trait that can be seen or measured.' },
    { term: 'Monohybrid cross', def: 'A cross that follows one pair of contrasting traits.' },
    { term: 'Law of segregation', def: 'Mendel’s law: the two alleles of a gene separate during gamete formation, so each gamete gets one.' },
    { term: 'Genetic technology', def: 'The use of knowledge of genes and DNA to test, select or change organisms.' },
    { term: 'DNA profile', def: 'A pattern of DNA fragments that is unique to a person (except identical twins).' },
    { term: 'Selective breeding', def: 'Choosing parents with desired traits to breed from, over many generations.' },
    { term: 'Cross-breeding', def: 'Mating two different breeds or varieties to combine their traits.' },
    { term: 'Artificial insemination', def: 'Placing collected semen into the female reproductive tract without mating.' },
    { term: 'In vitro fertilization', def: 'Fertilizing an egg with sperm outside the body, in a dish, and placing the embryo in the uterus.' }
  ],
  mistakes: [
    { l: 'u4-l1', codes: ['C4.1'], title: 'Saying meiosis gives two cells', text: 'Meiosis has two divisions and gives four haploid cells. Mitosis gives two.' },
    { l: 'u4-l2', codes: ['C4.2'], title: 'Putting uracil in DNA', text: 'DNA has thymine; RNA has uracil instead. A pairs with T in DNA and with U in RNA.' },
    { l: 'u4-l3', codes: ['C4.2'], title: 'Blaming the mother for the baby’s sex', text: 'Every egg carries X. Whether the sperm carries X or Y decides the sex.' },
    { l: 'u4-l5', codes: ['C4.3'], title: 'Expecting exactly 3 : 1 in a small family', text: '3 : 1 is a probability. Four children of Tt × Tt parents may all be tall or all dwarf; the ratio appears only in large numbers.' },
    { l: 'u4-l4', codes: ['C4.3'], title: 'Thinking dominant means common', text: 'Dominant only means it shows in a heterozygote. Some dominant alleles, such as for extra fingers (polydactyly), are rare.' }
  ],
  formulas: [
    { l: 'u4-l5', name: 'F₂ of a monohybrid cross', f: 'Tt × Tt → 1 TT : 2 Tt : 1 tt; 3 dominant : 1 recessive' },
    { l: 'u4-l5', name: 'Test of an unknown tall plant', f: 'T? × tt → all tall if TT; 1 tall : 1 dwarf if Tt' },
    { l: 'u4-l3', name: 'Sex determination', f: 'XX × XY → 1 XX : 1 XY (50% girls, 50% boys)' }
  ],
  worked: [
    { title: 'F₂ numbers from a monohybrid cross', q: 'Pure round-seeded peas (RR) are crossed with wrinkled (rr). The F₁ are self-pollinated and give 800 seeds. How many are expected to be wrinkled, and how many will be pure round?', steps: ['P: RR × rr → gametes R and r → F₁ all **Rr** (round).', 'F₁ × F₁: Rr × Rr → Punnett square: RR, Rr, Rr, rr.', 'Wrinkled (rr) = 1/4 of 800 = **200 seeds**.', 'Pure round (RR) = 1/4 of 800 = **200 seeds**; heterozygous round (Rr) = 400.'] },
    { title: 'Is the tall plant pure?', q: 'How can a farmer find out whether a tall pea plant is TT or Tt?', steps: ['Cross it with a dwarf plant (tt). This is a **test cross**.', 'If it is TT: all gametes T → all offspring Tt → **all tall**.', 'If it is Tt: gametes T and t → offspring 1 Tt : 1 tt → **half tall, half dwarf**.'] },
    { title: 'Chance of a boy', q: 'A couple already has three daughters. What is the chance that their next child is a son?', steps: ['The mother’s egg always carries X.', 'Half of the father’s sperm carry X and half carry Y.', 'Each birth is independent, so the chance is still **1/2 (50%)**, whatever happened before.'] }
  ],
  practice: [
    { id: 'u4-q1', type: 'mcq', codes: ['C4.1'], ca: true, q: 'How many daughter cells does meiosis produce, and with what chromosome number?', options: ['2, diploid', '2, haploid', '4, diploid', '4, haploid'], answer: 3, fbOk: 'Correct. Two divisions give four haploid cells.', fbNo: 'Not quite. Mitosis gives 2 diploid cells. Meiosis divides twice and halves the number: 4 haploid cells.' },
    { id: 'u4-q2', type: 'short', m: 3, codes: ['C4.1'], ca: true, q: 'Differentiate between mitosis and meiosis on the basis of the number of daughter cells, chromosome number and the cells that divide.', model: 'Mitosis: 2 daughter cells; same (diploid) number; occurs in body cells. Meiosis: 4 daughter cells; half (haploid) number; occurs in reproductive cells.', points: ['Daughter cells: 2 vs 4 (1).', 'Chromosomes: diploid vs haploid (1).', 'Cells: somatic vs reproductive (1).'] },
    { id: 'u4-q3', type: 'short', m: 2, codes: ['C4.1'], ca: true, q: 'Why is meiosis important for sexually reproducing organisms?', model: 'It halves the chromosome number in gametes so that the normal number is restored at fertilization, and it produces variation by mixing chromosomes.', points: ['Keeps chromosome number constant across generations (1).', 'Produces variation (1).'] },
    { id: 'u4-q4', type: 'mcq', codes: ['C4.2'], ca: true, q: 'Which base is found in RNA but not in DNA?', options: ['Adenine', 'Thymine', 'Uracil', 'Guanine'], answer: 2, fbOk: 'Correct. Uracil replaces thymine in RNA.', fbNo: 'Not quite. Adenine and guanine are in both; thymine is only in DNA; uracil is only in RNA.' },
    { id: 'u4-q5', type: 'short', m: 3, codes: ['C4.2'], ca: true, q: 'Write three differences between DNA and RNA.', model: 'DNA is double-stranded, RNA usually single; DNA has deoxyribose, RNA ribose; DNA has thymine, RNA uracil; DNA stores information, RNA helps make proteins.', points: ['Any three correct differences, one mark each.'] },
    { id: 'u4-q6', type: 'mcq', codes: ['C4.2'], q: 'A DNA strand has the bases ATG CCA. What is the complementary DNA strand?', options: ['TAC GGT', 'UAC GGU', 'ATG CCA', 'GCA TTG'], answer: 0, fbOk: 'Correct. A pairs with T and G with C.', fbNo: 'Not quite. In DNA, A–T and G–C: ATG CCA → TAC GGT. UAC GGU would be RNA.' },
    { id: 'u4-q7', type: 'short', m: 4, codes: ['C4.2'], ca: true, q: 'With a chart, explain how sex is determined in humans.', model: 'Female is XX and makes only X eggs; male is XY and makes X and Y sperm in equal numbers. X sperm + X egg → XX (girl); Y sperm + X egg → XY (boy). So the chance of a boy or girl is 50% each and the father’s sperm decides the sex.', points: ['Chromosomes of mother XX and father XY (1).', 'Gametes: eggs all X; sperm X or Y (1).', 'Cross chart showing XX and XY (1).', 'Conclusion: 1 : 1; sperm decides (1).'] },
    { id: 'u4-q8', type: 'tf', codes: ['C4.2'], q: 'Human body cells have 22 pairs of autosomes and one pair of sex chromosomes.', answer: true, fbOk: 'Correct. 22 + 1 = 23 pairs = 46 chromosomes.', fbNo: 'Not quite. The statement is true: 22 pairs of autosomes plus XX or XY.' },
    { id: 'u4-q9', type: 'mcq', codes: ['C4.3'], ca: true, q: 'A plant with genotype Tt is…', options: ['homozygous tall', 'heterozygous tall', 'heterozygous dwarf', 'homozygous dwarf'], answer: 1, fbOk: 'Correct. Two different alleles, and T is dominant.', fbNo: 'Not quite. Tt has two different alleles (heterozygous), and the dominant T makes it tall.' },
    { id: 'u4-q10', type: 'short', m: 4, codes: ['C4.3'], ca: true, q: 'Explain Mendel’s monohybrid cross between pure tall and pure dwarf pea plants up to the F₂ generation, with a chart.', model: 'P: TT × tt; gametes T and t; F₁ all Tt (tall). F₁ selfed: Tt × Tt; gametes T, t from each; F₂: TT, Tt, Tt, tt. Phenotypic ratio 3 tall : 1 dwarf; genotypic ratio 1 : 2 : 1.', points: ['P and gametes correct (1).', 'F₁ all Tt tall (1).', 'F₂ Punnett square (1).', 'Ratios 3 : 1 and 1 : 2 : 1 (1).'] },
    { id: 'u4-q11', type: 'short', m: 2, codes: ['C4.3'], ca: true, q: 'Give two reasons why Mendel chose the pea plant for his experiments.', model: 'Any two: clear contrasting traits; self-pollinating, so pure lines are easy, but can be cross-pollinated; short life cycle; many seeds; easy to grow.', points: ['One mark for each reason.'] },
    { id: 'u4-q12', type: 'tf', codes: ['C4.3'], q: 'In an F₂ generation of a monohybrid cross, one quarter of the plants are homozygous dominant.', answer: true, fbOk: 'Correct. 1 TT : 2 Tt : 1 tt.', fbNo: 'Not quite. TT is 1 out of 4 in the F₂.' },
    { id: 'u4-q13', type: 'short', m: 2, codes: ['C4.3'], ca: true, q: 'Why is it said that marriage should not take place between close blood relatives?', model: 'Close relatives are more likely to carry the same harmful recessive alleles, so their children are more likely to inherit two copies and have a genetic disorder such as albinism or thalassaemia.', points: ['Relatives share recessive alleles (1).', 'Higher chance of homozygous recessive disorders in children (1).'] },
    { id: 'u4-q14', type: 'mcq', codes: ['C4.4'], ca: true, q: 'Crossing a local cow with a Jersey bull to get a calf that gives more milk is an example of…', options: ['selective breeding within one breed', 'cross-breeding', 'mitosis', 'in vitro fertilization'], answer: 1, fbOk: 'Correct. Two different breeds are mated.', fbNo: 'Not quite. Selective breeding stays within one breed; here two breeds are combined: cross-breeding.' },
    { id: 'u4-q15', type: 'short', m: 3, codes: ['C4.4'], ca: true, q: 'Write one advantage and two disadvantages of cross-breeding.', model: 'Advantage: offspring may yield more milk or grain, grow faster or resist disease (hybrid vigour). Disadvantages: hybrids may need more feed and care and suit local climate less; hybrids often do not breed true; local breeds and their useful genes may be lost.', points: ['One advantage (1).', 'Two disadvantages (2).'] },
    { id: 'u4-q16', type: 'short', m: 2, codes: ['C4.4'], ca: true, q: 'Give a short introduction to IVF.', model: 'In vitro fertilization: eggs are taken from the ovary, fertilized with sperm in a laboratory dish, and the early embryo is placed in the uterus to develop. It helps couples who cannot conceive naturally.', points: ['Fertilization outside the body in a dish (1).', 'Embryo placed in uterus; treats infertility (1).'] },
    { id: 'u4-q17', type: 'mcq', codes: ['C4.4'], q: 'DNA profiling can identify a person because…', options: ['everyone has the same DNA', 'certain repeated DNA regions differ in length between people', 'DNA is found only in blood', 'DNA changes every day'], answer: 1, fbOk: 'Correct. Variable repeat regions make each profile unique.', fbNo: 'Not quite. DNA is in almost every cell and stays the same for life; the repeat regions differ between people.' }
  ],
  tasks: [],
  revision: { codes: ['C4.1', 'C4.2', 'C4.3', 'C4.4'], groups: [
    { h: 'Cell division', points: ['Mitosis: 1 division, 2 identical 2n cells, growth and repair.', 'Meiosis: 2 divisions, 4 different n cells, gametes and variation.'] },
    { h: 'DNA, RNA, chromosomes', points: ['DNA: double helix, deoxyribose, A–T, G–C.', 'RNA: single, ribose, U instead of T.', '46 = 22 pairs autosomes + XX/XY; sperm decides sex.'] },
    { h: 'Mendel', points: ['Pea: contrasting traits, self- and cross-pollination, fast, many seeds.', 'TT × tt → F₁ Tt tall → F₂ 3 : 1 (1 : 2 : 1).', 'Law of segregation; law of dominance.'] },
    { h: 'Genetic technology', points: ['DNA testing: crime, paternity, disaster victims, disease, wildlife.', 'Selective breeding vs cross-breeding (hybrid vigour).', 'AI: semen placed in tract. IVF: fertilization in a dish.'] }] }
};

IX.u4divide = {
  title: 'Count the chromosomes: mitosis or meiosis', code: ['C4.1'], activity: ['C4-A1', 'C4-A2'], assess: ['C4-S1'],
  goal: 'Step through each division of a cell with 4 chromosomes (2n = 4) and watch the number of chromosomes per cell.',
  notice: 'Mitosis keeps 4 in each cell. Meiosis ends with 2 in each of four cells, and each has one chromosome from every pair.',
  alt: '<p>Mitosis: parent cell 2n = 4 → chromosomes copy → one division → 2 cells each with 4. Meiosis: 2n = 4 → copy → meiosis I separates pairs → 2 cells with 2 each → meiosis II separates copies → 4 cells with 2 each (n = 2).</p>',
  init(body) {
    const C = ['#2f6fd0', '#7aa7ef', '#c2620a', '#f0a25f'];
    const cell = (cx, cy, r, chs, dbl) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="var(--pri-soft)" stroke="var(--pri)" stroke-width="2"/>${chs.map((c, i) => { const x = cx - (chs.length - 1) * 9 + i * 18, h = c[1] ? 30 : 22; return dbl ? `<rect x="${x - 5}" y="${cy - h / 2}" width="5" height="${h}" rx="2" fill="${C[c[0]]}"/><rect x="${x + 1}" y="${cy - h / 2}" width="5" height="${h}" rx="2" fill="${C[c[0]]}"/>` : `<rect x="${x - 3}" y="${cy - h / 2}" width="6" height="${h}" rx="3" fill="${C[c[0]]}"/>`; }).join('')}`;
    const P = [[0, 1], [1, 1], [2, 0], [3, 0]];
    const S = { mit: [['Parent cell, 2n = 4', [[260, 120, 70, P]], 0], ['Each chromosome copies itself', [[260, 120, 70, P, 1]], 0], ['One division: copies separate', [[160, 120, 60, P], [360, 120, 60, P]], 0]], mei: [['Parent cell, 2n = 4 (two pairs: long blue, short orange)', [[260, 120, 70, P]], 0], ['Each chromosome copies itself', [[260, 120, 70, P, 1]], 0], ['Meiosis I: the pairs separate', [[160, 120, 56, [[0, 1], [2, 0]], 1], [360, 120, 56, [[1, 1], [3, 0]], 1]], 0], ['Meiosis II: the copies separate → 4 haploid cells', [[85, 120, 42, [[0, 1], [2, 0]]], [205, 120, 42, [[0, 1], [2, 0]]], [325, 120, 42, [[1, 1], [3, 0]]], [445, 120, 42, [[1, 1], [3, 0]]]], 0]] };
    let mode = 'mit';
    body.innerHTML = `${H.seg('div', [['mit', 'Mitosis'], ['mei', 'Meiosis']], mode)}<div class="st"></div>`;
    const run = () => H.stepper(H.$('.st', body), S[mode].map(s => ({ t: s[0], html: `<div class="sim"><svg viewBox="0 0 520 240" role="img" aria-label="${H.esc(s[0])}">${s[1].map(c => cell(c[0], c[1], c[2], c[3], c[4])).join('')}</svg></div><p class="readout">Cells: <b>${s[1].length}</b> · Chromosomes in each cell: <b>${s[1][0][3].length}</b>${s[1][0][4] ? ' (each doubled)' : ''}</p>` })));
    H.segWire(body, 'div', v => { mode = v; run(); }); run();
  }
};
IX.u4dna3D = {
  title: 'DNA double helix in 3D', code: ['C4.2'], tag: '3D', activity: ['C4-A3'], assess: ['C4-S2'],
  goal: 'Turn the double helix and tap a rung to see which bases pair.',
  notice: 'The two backbones wind round each other; every rung is A with T or G with C, so the rungs are all the same width.',
  alt: '<p>Two sugar–phosphate backbones twist into a right-handed spiral with about 10 base pairs per turn. Rungs are base pairs: adenine–thymine (two hydrogen bonds) and guanine–cytosine (three hydrogen bonds).</p>',
  init(body) {
    const seq = 'ATGCGTACCGATTGCA', comp = { A: 'T', T: 'A', G: 'C', C: 'G' }, col = { A: 0xd64545, T: 0xe0b341, G: 0x3a9a5b, C: 0x3c6fd1 }, colS = { A: '#d64545', T: '#e0b341', G: '#3a9a5b', C: '#3c6fd1' };
    const fallback = (el, why) => { el.innerHTML = `<p class="mut">${H.esc(why)}</p><div class="sim"><svg viewBox="0 0 520 210" role="img" aria-label="DNA ladder with base pairs">${seq.split('').map((b, i) => { const x = 30 + i * 30; return `<rect x="${x}" y="40" width="26" height="10" fill="#666"/><rect x="${x}" y="160" width="26" height="10" fill="#666"/><rect x="${x + 9}" y="50" width="8" height="55" fill="${colS[b]}"/><rect x="${x + 9}" y="105" width="8" height="55" fill="${colS[comp[b]]}"/><text x="${x + 13}" y="32" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">${b}</text><text x="${x + 13}" y="190" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">${comp[b]}</text>`; }).join('')}</svg></div><p class="legend-row">${Object.keys(colS).map(k => `<span><span class="sw" style="background:${colS[k]}"></span>${({ A: 'Adenine', T: 'Thymine', G: 'Guanine', C: 'Cytosine' })[k]}</span>`).join('')}</p>`; };
    return Scene3D.mount(body, {
      hint: 'Tap Interact, then drag to turn the helix and tap a rung.', fallback, camZ: 11,
      build(THREE, root, cam, info) {
        const pick = [], bb = new THREE.MeshPhysicalMaterial({ color: 0x8a8f99, roughness: 0.35, clearcoat: 0.4 }), sg = new THREE.SphereGeometry(0.22, 16, 12), n = seq.length;
        for (let i = 0; i < n; i++) {
          const a = i * 0.6, y = (i - n / 2) * 0.42;
          [0, Math.PI].forEach((ph, s) => { const p = new THREE.Mesh(sg, bb); p.position.set(1.4 * Math.cos(a + ph), y, 1.4 * Math.sin(a + ph)); root.add(p); });
          const b1 = seq[i], b2 = comp[b1];
          [[b1, 0], [b2, Math.PI]].forEach(([b, ph]) => { const g = new THREE.CylinderGeometry(0.11, 0.11, 1.3, 10); const m = new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ color: col[b], roughness: 0.4 })); m.position.set(0.7 * Math.cos(a + ph), y, 0.7 * Math.sin(a + ph)); m.rotation.z = Math.PI / 2; m.rotation.y = -(a + ph); m.userData = { pair: `${b1}–${b2}` }; root.add(m); pick.push(m); });
        }
        root.rotation.set(0.2, 0, 0.35);
        return { pickables: pick, onPick(o) { pick.forEach(p => p.material.emissive.setHex(p.userData.pair === o.userData.pair && p.position.y === o.position.y ? 0x333333 : 0)); const p = o.userData.pair; info.innerHTML = `<h4>Base pair ${p}</h4><p style="margin:0">${p.indexOf('A') > -1 ? 'Adenine pairs with thymine, joined by two hydrogen bonds.' : 'Guanine pairs with cytosine, joined by three hydrogen bonds.'}</p>`; }, tick() { root.rotation.y += 0.004; }, zMin: 6, zMax: 16 };
      }
    });
  }
};
IX.u4pair = {
  title: 'Build the partner strand', code: ['C4.2'], activity: ['C4-A3'], assess: ['C4-S2'],
  goal: 'Complete the DNA partner strand and the RNA copy of the same template.',
  notice: 'DNA pairs A–T and G–C. When RNA is copied from DNA, U takes the place of T.',
  alt: '<p>Template DNA: T A C G G A T. DNA partner: A T G C C T A. RNA copy: A U G C C U A.</p>',
  init(body) { const t = 'TACGGAT'.split(''), d = { A: 'T', T: 'A', G: 'C', C: 'G' }, r = { A: 'U', T: 'A', G: 'C', C: 'G' }; H.fillTable(body, { hint: 'Each column is one position along the template strand.', head: ['Strand'].concat(t.map((x, i) => String(i + 1))), rows: [['Template DNA'].concat(t), ['DNA partner'].concat(t.map(x => ({ a: d[x], o: ['A', 'T', 'G', 'C', 'U'], lab: 'DNA base' }))), ['RNA copy'].concat(t.map(x => ({ a: r[x], o: ['A', 'T', 'G', 'C', 'U'], lab: 'RNA base' })))] }); }
};
IX.u4sex = {
  title: 'Who decides: X or Y?', code: ['C4.2'], activity: ['C4-A4'], assess: ['C4-S3'],
  goal: 'See the cross between XX and XY, then simulate many births.',
  notice: 'Each birth is a fresh 50 : 50 chance. Small families can be all girls or all boys; large numbers come close to 1 : 1.',
  alt: '<p>Mother XX makes eggs X. Father XY makes sperm X and Y. X + X = XX girl; X + Y = XY boy. Ratio 1 : 1.</p>',
  init(body) {
    body.innerHTML = `<div class="tbl" tabindex="0"><table><caption class="vh">Sex determination cross</caption><thead><tr><th scope="col">Egg \\ Sperm</th><th scope="col">X</th><th scope="col">Y</th></tr></thead><tbody><tr><th scope="row">X</th><td>XX (girl)</td><td>XY (boy)</td></tr><tr><th scope="row">X</th><td>XX (girl)</td><td>XY (boy)</td></tr></tbody></table></div><div class="ctl"><button type="button" class="btn" data-n="4">4 births</button><button type="button" class="btn" data-n="100">100 births</button><button type="button" class="btn pri" data-n="10000">10,000 births</button></div><div class="out" aria-live="polite"></div>`;
    let seed = 42; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    body.addEventListener('click', e => { const b = e.target.closest('[data-n]'); if (!b) return; const n = +b.dataset.n; let g = 0; for (let i = 0; i < n; i++) if (rnd() < 0.5) g++; H.$('.out', body).innerHTML = H.barChart({ items: [{ label: 'Girls (XX)', value: g, text: `${g} (${(g / n * 100).toFixed(1)}%)` }, { label: 'Boys (XY)', value: n - g, text: `${n - g} (${((n - g) / n * 100).toFixed(1)}%)` }], max: n, label: `${n} simulated births` }); });
  }
};
IX.u4traits = {
  title: 'Dominant or recessive?', code: ['C4.3'], activity: ['C4-A5'], assess: ['C4-S4'],
  goal: 'Work out each person’s phenotype from the genotype.',
  notice: 'A capital letter anywhere in the genotype is enough for the dominant trait. The recessive trait needs two small letters.',
  alt: '<p>AA: normal pigment. Aa: normal pigment (carrier). aa: albinism. For pea height: TT tall, Tt tall, tt dwarf. For seed colour: YY yellow, Yy yellow, yy green.</p>',
  init(body) { const o1 = ['Normal pigment', 'Albinism'], o2 = ['Tall', 'Dwarf'], o3 = ['Homozygous', 'Heterozygous']; H.fillTable(body, { head: ['Genotype', 'Phenotype', 'Homo- or heterozygous'], rows: [['AA (skin pigment)', { a: 'Normal pigment', o: o1 }, { a: 'Homozygous', o: o3 }], ['Aa', { a: 'Normal pigment', o: o1 }, { a: 'Heterozygous', o: o3 }], ['aa', { a: 'Albinism', o: o1 }, { a: 'Homozygous', o: o3 }], ['Tt (pea height)', { a: 'Tall', o: o2 }, { a: 'Heterozygous', o: o3 }], ['tt', { a: 'Dwarf', o: o2 }, { a: 'Homozygous', o: o3 }]] }); }
};
IX.u4punnett = {
  title: 'Monohybrid cross simulator', code: ['C4.3'], activity: ['C4-A6'], assess: ['C4-S5'],
  goal: 'Choose two parent genotypes, read the Punnett square, then grow plants and compare the counts with the expected ratio.',
  notice: 'The counts wobble around the expected ratio, and the wobble shrinks as you grow more plants. Mendel grew hundreds of plants for each trait for this reason.',
  alt: '<p>TT × tt → all Tt (all tall). Tt × Tt → 1 TT : 2 Tt : 1 tt (3 tall : 1 dwarf). Tt × tt → 1 Tt : 1 tt (1 : 1). TT × Tt → 1 TT : 1 Tt (all tall).</p>',
  init(body) {
    const G = ['TT', 'Tt', 'tt']; let a = 'Tt', b = 'Tt', seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    body.innerHTML = `<div class="filters"><div class="field"><label for="pa">Parent 1</label><select id="pa">${G.map(g => `<option${g === a ? ' selected' : ''}>${g}</option>`).join('')}</select></div><div class="field"><label for="pb">Parent 2</label><select id="pb">${G.map(g => `<option${g === b ? ' selected' : ''}>${g}</option>`).join('')}</select></div></div><div class="sq"></div><div class="ctl"><button type="button" class="btn" data-n="4">Grow 4 plants</button><button type="button" class="btn" data-n="100">Grow 100</button><button type="button" class="btn pri" data-n="1064">Grow 1,064 (as Mendel did)</button></div><div class="out" aria-live="polite"></div>`;
    const sort = s => s.split('').sort().join(''), cells = () => { const r = []; a.split('').forEach(x => b.split('').forEach(y => r.push(sort(x + y)))); return r; };
    const sq = () => { const c = cells(), tall = c.filter(x => x.indexOf('T') > -1).length; H.$('.sq', body).innerHTML = `<div class="tbl" tabindex="0"><table><caption class="vh">Punnett square</caption><thead><tr><th scope="col">Gametes</th>${b.split('').map(x => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${a.split('').map((x, i) => `<tr><th scope="row">${x}</th>${b.split('').map((y, j) => `<td><strong>${c[i * 2 + j]}</strong> ${c[i * 2 + j].indexOf('T') > -1 ? 'tall' : 'dwarf'}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p>Expected: <strong>${tall} tall : ${4 - tall} dwarf</strong> out of 4 (${tall * 25}% tall).</p>`; H.$('.out', body).innerHTML = ''; };
    body.addEventListener('change', e => { if (e.target.id === 'pa') a = e.target.value; if (e.target.id === 'pb') b = e.target.value; sq(); });
    body.addEventListener('click', e => { const bt = e.target.closest('[data-n]'); if (!bt) return; const n = +bt.dataset.n; let t = 0; for (let i = 0; i < n; i++) { const g = a[rnd() < 0.5 ? 0 : 1] + b[rnd() < 0.5 ? 0 : 1]; if (g.indexOf('T') > -1) t++; } H.$('.out', body).innerHTML = H.barChart({ items: [{ label: 'Tall', value: t }, { label: 'Dwarf', value: n - t }], max: n, label: 'Plants grown' }) + `<p>Ratio ${n - t ? (t / (n - t)).toFixed(2) + ' : 1' : 'all tall'} from ${n} plants.</p>`; });
    sq();
  }
};
IX.u4mendeldata = {
  title: 'Mendel’s real F₂ counts', code: ['C4.3'], assess: ['C4-S5'],
  goal: 'Compare the ratios Mendel actually counted for seven traits.',
  notice: 'All seven ratios lie close to 3 : 1, though none is exactly 3.',
  alt: '<p>From Mendel (1866): round 5,474 : wrinkled 1,850 (2.96 : 1); yellow 6,022 : green 2,001 (3.01 : 1); purple 705 : white 224 (3.15 : 1); inflated 882 : constricted 299 (2.95 : 1); green pod 428 : yellow 152 (2.82 : 1); axial 651 : terminal 207 (3.14 : 1); tall 787 : dwarf 277 (2.84 : 1).</p>',
  init(body) { const D = [['Seed shape: round : wrinkled', 5474, 1850], ['Seed colour: yellow : green', 6022, 2001], ['Flower colour: purple : white', 705, 224], ['Pod shape: inflated : constricted', 882, 299], ['Pod colour: green : yellow', 428, 152], ['Flower position: axial : terminal', 651, 207], ['Stem: tall : dwarf', 787, 277]]; body.innerHTML = H.barChart({ items: D.map(d => ({ label: d[0], value: d[1] / d[2], text: `${d[1]} : ${d[2]} = ${(d[1] / d[2]).toFixed(2)} : 1` })), max: 3.5, src: 'G. Mendel, Experiments on Plant Hybridization (1866), F₂ counts', label: 'Mendel’s dominant to recessive ratios' }) + '<p class="mut">A bar reaching about 86% of the width is a ratio of 3 : 1.</p>'; }
};
IX.u4gel = {
  title: 'Read a DNA profile', code: ['C4.4'], activity: ['C4-A7'], assess: ['C4-S6'],
  goal: 'Compare the bands to answer each question.',
  notice: 'A suspect matches only if every band lines up. For a child, every band must come from the mother or the father.',
  alt: '<p>Case 1: crime-scene sample bands at 2, 5, 7, 9; suspect B has the same bands; A and C differ. Case 2: child bands 1, 4, 6, 8; mother 1, 3, 6, 9; man X 2, 4, 5, 8 provides the remaining bands 4 and 8; man Y does not.</p>',
  init(body) {
    const gel = (cols) => `<div class="sim"><svg viewBox="0 0 ${80 + cols.length * 90} 300" role="img" aria-label="DNA gel with ${cols.length} lanes"><rect x="20" y="20" width="${cols.length * 90 + 40}" height="260" rx="8" fill="#1b2433"/>${cols.map((c, i) => `<text x="${70 + i * 90}" y="14" text-anchor="middle" font-size="12" fill="var(--ink)">${c[0]}</text>${c[1].map(b => `<rect x="${45 + i * 90}" y="${30 + b * 24}" width="50" height="7" rx="2" fill="#7fe0ff"/>`).join('')}`).join('')}</svg></div>`;
    H.mcqSet(body, [
      { pre: gel([['Scene', [2, 5, 7, 9]], ['A', [1, 5, 7, 10]], ['B', [2, 5, 7, 9]], ['C', [2, 4, 8, 9]]]), q: 'Which suspect’s DNA matches the sample from the crime scene?', options: ['Suspect A', 'Suspect B', 'Suspect C', 'None of them'], answer: 1, why: 'All four of B’s bands line up with the scene sample. A and C share only some bands.' },
      { pre: gel([['Child', [1, 4, 6, 8]], ['Mother', [1, 3, 6, 9]], ['Man X', [2, 4, 5, 8]], ['Man Y', [2, 3, 7, 10]]]), q: 'Bands 1 and 6 of the child come from the mother. Who is the father?', options: ['Man X', 'Man Y', 'Either', 'Neither'], answer: 0, why: 'The child’s other bands, 4 and 8, are both in Man X’s profile and in neither of Man Y’s.' }
    ]);
  }
};
IX.u4breed = {
  title: 'Selective breeding or cross-breeding?', code: ['C4.4'], activity: ['C4-A8'], assess: ['C4-S6'],
  goal: 'Sort each practice, then open the advantages and disadvantages.',
  notice: 'Selective breeding works inside one breed over many generations; cross-breeding mixes two breeds in one step.',
  alt: '<p>Selective: saving seed of the best rice plants; keeping the best milking buffaloes; choosing Chyangra goats with fine wool. Cross-breeding: local cow × Jersey bull; local buffalo × Murrah bull; horse × donkey (mule); hybrid maize from two inbred lines.</p>',
  init(body) {
    body.innerHTML = '<div class="s1"></div><div class="s2"></div>';
    H.sorter(H.$('.s1', body), { bins: [{ id: 's', label: 'Selective breeding' }, { id: 'c', label: 'Cross-breeding' }], items: [['Saving seed from the best rice plants each year', 's'], ['Breeding only from the best milking buffaloes', 's'], ['Choosing Chyangra goats with the finest wool', 's'], ['Local cow × Jersey bull', 'c'], ['Local buffalo × Murrah bull', 'c'], ['Horse × donkey, giving a mule', 'c'], ['Hybrid maize from two different parent lines', 'c']].map((x, i) => ({ id: 'r' + i, text: x[0], bin: x[1] })) });
    H.tabs(H.$('.s2', body), [{ label: 'Advantages', html: '<ul class="l"><li>Higher yield of milk, meat, grain or fruit.</li><li>Resistance to disease or drought can be added.</li><li>Hybrids often grow faster and stronger (hybrid vigour).</li><li>Selective breeding keeps traits suited to local conditions.</li></ul>' }, { label: 'Disadvantages', html: '<ul class="l"><li>Cross-bred animals may need more feed, care and medicine and suit the hills less well.</li><li>Hybrid seed does not breed true, so new seed must be bought each year.</li><li>Local breeds and varieties, and the useful genes they carry, can be lost.</li><li>Selective breeding is slow and can reduce genetic variety, raising the risk of inherited disease.</li></ul>' }]);
  }
};
IX.u4ivf = {
  title: 'Step through IVF and artificial insemination', code: ['C4.4'], activity: ['C4-A8'], assess: ['C4-S7'],
  goal: 'Follow each method from start to pregnancy.',
  notice: 'In AI, fertilization still happens inside the body. In IVF it happens in the laboratory.',
  alt: '<p>IVF: hormones stimulate the ovaries; eggs are collected with a fine needle; eggs and sperm are mixed in a dish; embryos grow 3–5 days; one or two embryos are placed in the uterus. AI: semen is collected and tested, often frozen; at the right time in the female’s cycle it is placed in the cervix or uterus with a thin tube.</p>',
  init(body) {
    body.innerHTML = '<div class="a"></div>';
    H.tabs(H.$('.a', body), [{ label: 'IVF', html: '<div class="i1"></div>' }, { label: 'Artificial insemination', html: '<div class="i2"></div>' }]);
    H.stepper(H.$('.i1', body), [{ t: '1. Stimulate', html: '<p>Hormone injections make the ovaries ripen several eggs at once.</p>' }, { t: '2. Collect eggs', html: '<p>A doctor removes the eggs with a fine needle guided by ultrasound.</p>' }, { t: '3. Fertilize in a dish', html: '<p>Eggs are mixed with sperm in a dish (“in vitro”), or one sperm is injected into each egg.</p>' }, { t: '4. Grow the embryo', html: '<p>Fertilized eggs divide by mitosis for 3–5 days in an incubator at body temperature.</p>' }, { t: '5. Transfer', html: '<p>One or two healthy embryos are placed in the uterus. If one implants, pregnancy continues normally.</p>' }]);
    H.stepper(H.$('.i2', body), [{ t: '1. Collect semen', html: '<p>Semen is collected from a chosen male, such as a high-yielding breed bull, and checked under a microscope.</p>' }, { t: '2. Store', html: '<p>It is diluted, sealed in thin straws and frozen in liquid nitrogen at −196 °C, where it keeps for years.</p>' }, { t: '3. Inseminate', html: '<p>When the female is in heat, a trained technician thaws a straw and places the semen in the cervix or uterus with a thin tube.</p>' }, { t: '4. Fertilization', html: '<p>Fertilization takes place inside the body, as in natural mating.</p>' }]);
  }
};
/* ==================== UNIT 4 END ==================== */
