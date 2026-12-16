/* ==================== UNIT 2 START: Classification of Living Beings (C2.1–C2.3, 9 hours) ==================== */
UNITS[1] = {
  n: 2, title: 'Classification of Living Beings',
  lessons: [
    { id: 'u2-l1', num: '2.1', title: 'The five kingdoms', curriculum: ['C2.1', 'C2.2'], w: 0.6,
      keys: ['Whittaker’s five kingdoms (1969): Monera, Protista, Fungi, Plantae, Animalia.', 'They are separated by cell type (prokaryotic or eukaryotic), number of cells and how they get food.'],
      blocks: [
        { think: 'A mushroom grows in a forest near Godawari. Is it a plant? It has no green colour and feeds on dead leaves. Decide, then read on.' },
        { p: 'Classification puts living things into groups by their shared features, so that millions of species can be studied in an orderly way. In 1969 R. H. Whittaker proposed the [[five-kingdom system]], which is still the basis of school biology.' },
        { table: { caption: 'The five kingdoms', head: ['Kingdom', 'Cells', 'Nutrition', 'Examples'], rows: [
          ['Monera', 'One prokaryotic cell (no true nucleus)', 'Autotrophic or heterotrophic', 'Bacteria such as *Lactobacillus* in curd; cyanobacteria (*Nostoc*)'],
          ['Protista', 'One eukaryotic cell', 'Autotrophic or heterotrophic', '*Amoeba*, *Paramecium*, *Euglena*, *Plasmodium* (malaria parasite)'],
          ['Fungi', 'Eukaryotic, mostly many cells; cell wall of chitin', 'Heterotrophic: absorb food from dead or living matter', 'Mushroom (chyau), yeast, bread mould, yarsagumba fungus'],
          ['Plantae', 'Eukaryotic, many cells; cell wall of cellulose', 'Autotrophic (photosynthesis)', 'Mosses, ferns, pine, rice, rhododendron'],
          ['Animalia', 'Eukaryotic, many cells; no cell wall', 'Heterotrophic: ingest food', 'Sponges, worms, insects, fish, birds, humans']] } },
        { figs: ['cyano', 'mushroom'], h: 170, cap: 'Cyanobacteria are prokaryotes (Monera). Mushrooms are fungi: they cannot photosynthesise and absorb food from dead material.' },
        { ix: 'u2kingdoms' }
      ] },
    { id: 'u2-l2', num: '2.2', title: 'Divisions of the plant kingdom', curriculum: ['C2.1'],
      keys: ['Cryptogams (no flowers or seeds): Thallophyta, Bryophyta, Pteridophyta.', 'Phanerogams (seeds): Gymnosperms (naked seeds) and Angiosperms (seeds inside fruits).'],
      blocks: [
        { think: 'Ferns and pine trees both grow on the hills around Kathmandu. Which one makes seeds? Choose, then read on.' },
        { p: 'Kingdom Plantae is divided into two groups. [[Cryptogams]] ("hidden reproduction") have no flowers or seeds and reproduce by spores. [[Phanerogams]] produce seeds.' },
        { table: { caption: 'Divisions of the plant kingdom', head: ['Division', 'Main features', 'Examples'], rows: [
          ['[[Thallophyta]] (algae)', 'Body is a thallus, not divided into root, stem and leaf; mostly in water; have chlorophyll; no vascular tissue', '*Spirogyra*, *Ulothrix*, *Chlamydomonas*, seaweeds'],
          ['[[Bryophyta]]', '“Amphibians of the plant kingdom”: grow in damp shady places; root-like rhizoids, no true roots; no vascular tissue; spores in a capsule', 'Moss (*Funaria*), liverwort (*Marchantia*, *Riccia*)'],
          ['[[Pteridophyta]]', 'True roots, stem (rhizome) and leaves (fronds); vascular tissue (xylem and phloem); spores in sori under the leaves; no seeds', 'Ferns such as *Dryopteris*, niuro (edible fern), horsetail (*Equisetum*), *Lycopodium*'],
          ['[[Gymnosperms]]', 'Woody, mostly evergreen; needle-like leaves; seeds naked on cones, not inside fruits', 'Pine (salla), *Cycas*, fir (*Abies*), Himalayan yew (*Taxus*), deodar'],
          ['[[Angiosperms]]', 'Flowering plants; seeds enclosed in fruits; vascular tissue with vessels', 'Rice, maize, mustard, mango, rhododendron (lali gurans)']] } },
        { figs: ['moss', 'fern_cycle'], h: 190, cap: 'Mosses stay close to damp ground because they have no vascular tissue. Ferns have true roots and vascular tissue and carry spores in brown sori under their fronds.' },
        { figs: ['conifers', 'cycad'], h: 190, cap: 'Gymnosperms carry naked seeds on cones: pine, fir and juniper of the Himalaya are conifers; cycads have large cones.' },
        { ix: 'u2plantkey' }
      ] },
    { id: 'u2-l3', num: '2.3', title: 'Monocots and dicots', curriculum: ['C2.1'],
      keys: ['Monocots: one cotyledon, parallel veins, fibrous roots, flower parts in threes, scattered vascular bundles.', 'Dicots: two cotyledons, net veins, tap root, flower parts in fours or fives, bundles in a ring.'],
      blocks: [
        { think: 'Rice and mustard both grow in the Terai. Look at a rice leaf and a mustard leaf in your mind. Which one has parallel veins? Choose, then read on.' },
        { p: 'Angiosperms are divided into two classes by the number of [[cotyledon|cotyledons]] (seed leaves) in the seed.' },
        { table: { caption: 'Monocotyledons and dicotyledons', head: ['Feature', 'Monocotyledon', 'Dicotyledon'], rows: [
          ['Cotyledons in seed', 'One', 'Two'], ['Leaf veins', 'Parallel', 'Net-like (reticulate)'], ['Root', 'Fibrous roots', 'Tap root with branches'], ['Flower parts', 'In threes or multiples of three', 'In fours, fives or their multiples'], ['Vascular bundles in stem', 'Scattered', 'In a ring'], ['Examples', 'Rice, wheat, maize, bamboo, banana, onion, sugarcane', 'Mustard, pea, bean, mango, potato, rhododendron, sal']] } },
        { fig: 'mono_dicot', h: 300, cap: 'Monocot crops (rice, wheat, banana) and dicot crops (alfalfa, soybean, tomato).' },
        { fig: 'dicot_stem', h: 220, cap: 'Stem cross-sections: vascular bundles form a ring in a dicot stem and are scattered in a monocot stem.' },
        { ix: 'u2monodicot' }
      ] },
    { id: 'u2-l4', num: '2.4', title: 'Phyla of the animal kingdom', curriculum: ['C2.2'],
      keys: ['Non-chordates: Porifera, Coelenterata, Platyhelminthes, Aschelminthes, Annelida, Arthropoda, Mollusca, Echinodermata.', 'Chordates have a notochord, a dorsal hollow nerve cord and gill slits at some stage.'],
      blocks: [
        { think: 'An earthworm and a roundworm (Ascaris) both look like long tubes. Are they in the same phylum? Decide, then read on.' },
        { p: 'Animals are grouped into [[phylum|phyla]] by body plan: symmetry, number of body layers, body cavity, segmentation and skeleton.' },
        { table: { caption: 'Animal phyla', head: ['Phylum', 'Key features', 'Examples'], rows: [
          ['Porifera', 'Body full of pores; no tissues or organs; fixed to rocks; mostly in the sea', 'Sponges (*Sycon*, bath sponge)'],
          ['Coelenterata (Cnidaria)', 'Two cell layers; one opening; tentacles with stinging cells; radial symmetry', '*Hydra*, jellyfish, sea anemone, coral'],
          ['Platyhelminthes', 'Flatworms: flat, unsegmented; many are parasites; one gut opening', 'Tapeworm, liver fluke (in buffalo), *Planaria*'],
          ['Aschelminthes (Nematoda)', 'Roundworms: round, unsegmented; separate mouth and anus; many parasites', '*Ascaris*, hookworm, threadworm'],
          ['Annelida', 'Ring-like segments; moist skin used in breathing; closed blood system', 'Earthworm, leech (jukha), *Nereis*'],
          ['Arthropoda', 'Jointed legs; hard exoskeleton of chitin; segmented body; largest phylum', 'Insects (honey bee, butterfly), prawn, crab, spider, centipede'],
          ['Mollusca', 'Soft, unsegmented body; muscular foot; usually a shell', 'Snail (ghonga), *Pila*, slug, octopus'],
          ['Echinodermata', 'Spiny skin; five-part radial symmetry; tube feet; only in the sea', 'Starfish, sea urchin, sea cucumber'],
          ['Chordata', 'Notochord, dorsal hollow nerve cord, gill slits at some stage', 'Fish, frog, snake, birds, mammals']] } },
        { figs: ['sponge', 'cnidaria', 'planaria', 'nematode'], cols: 4, h: 150, names: ['Porifera', 'Coelenterata', 'Platyhelminthes', 'Nematoda'], cap: 'Simple body plans: a sponge, the two body forms of cnidarians, a flatworm and a roundworm.' },
        { figs: ['earthworm', 'insect', 'mollusc', 'seastar'], cols: 4, h: 150, names: ['Annelida', 'Arthropoda', 'Mollusca', 'Echinodermata'], cap: 'Segments in an earthworm, jointed legs and three body parts in an insect, a snail’s foot and shell, and the five-armed echinoderms.' },
        { ix: 'u2phyla' }
      ] },
    { id: 'u2-l5', num: '2.5', title: 'Classes of vertebrates', curriculum: ['C2.2'],
      keys: ['Pisces, Amphibia, Reptilia: cold-blooded. Aves and Mammalia: warm-blooded.', 'Heart: fish 2 chambers, amphibians 3, most reptiles 3 (crocodiles 4), birds and mammals 4.'],
      blocks: [
        { think: 'A bat flies, has wings and lives in caves near Pokhara. Is it a bird? Choose, then check below.' },
        { p: 'Sub-phylum **Vertebrata** has a backbone made of vertebrae. It has five classes.' },
        { ix: 'u2vert' },
        { table: { caption: 'Comparing vertebrate classes', head: ['Class', 'Skin', 'Breathing', 'Heart', 'Body temperature', 'Eggs or young'], rows: [
          ['Pisces', 'Scales', 'Gills', '2 chambers', 'Cold-blooded', 'Eggs in water'],
          ['Amphibia', 'Moist, no scales', 'Gills in larva; lungs and skin in adult', '3 chambers', 'Cold-blooded', 'Eggs in water'],
          ['Reptilia', 'Dry scales', 'Lungs', '3 (4 in crocodiles and gharial)', 'Cold-blooded', 'Shelled eggs on land'],
          ['Aves', 'Feathers', 'Lungs with air sacs', '4 chambers', 'Warm-blooded', 'Hard-shelled eggs'],
          ['Mammalia', 'Hair or fur', 'Lungs', '4 chambers', 'Warm-blooded', 'Most give birth; feed milk']] } },
        { figs: ['shark', 'frog', 'platypus'], h: 150, cap: 'A cartilaginous fish, a frog’s metamorphosis from tadpole to adult, and the platypus and echidna: mammals that lay eggs.' }
      ] },
    { id: 'u2-l6', num: '2.6', title: 'Classification and evolution', curriculum: ['C2.3'],
      keys: ['Groups are arranged from simple to complex, matching the order in which life evolved.', 'Shared features such as homologous limbs show common ancestry.'],
      blocks: [
        { think: 'Why might a human arm, a bat’s wing and a whale’s flipper have the same bones in the same order? Choose an idea, then read on.' },
        { p: 'Modern classification tries to group organisms that share a **common ancestor**. As we move from algae to flowering plants, or from sponges to mammals, body plans become more complex. This order follows [[evolution]]: new groups arose from earlier ones over millions of years.' },
        { list: ['Plants: algae (in water) → bryophytes (on damp land) → pteridophytes (vascular tissue) → gymnosperms (seeds) → angiosperms (flowers and fruits).', 'Animals: one-celled protists → sponges → worms → arthropods and molluscs → chordates; among vertebrates, fish → amphibians → reptiles → birds and mammals.', 'Organisms in the same group share more features because they share a more recent ancestor.'] },
        { fig: 'homologous', h: 300, cap: '[[Homologous organs]]: the forelimbs of a human, cat, whale and bat have the same bones (humerus, radius and ulna, wrist and finger bones) arranged differently for different jobs.' },
        { ix: 'u2tree' }
      ] }
  ],
  glossary: [
    { term: 'Five-kingdom system', def: 'Whittaker’s 1969 classification into Monera, Protista, Fungi, Plantae and Animalia.' },
    { term: 'Cryptogams', def: 'Plants without flowers or seeds that reproduce by spores: Thallophyta, Bryophyta and Pteridophyta.' },
    { term: 'Phanerogams', def: 'Seed-bearing plants: gymnosperms and angiosperms.' },
    { term: 'Thallophyta', def: 'Plants (algae) with a thallus body not divided into root, stem and leaf.' },
    { term: 'Bryophyta', def: 'Mosses and liverworts: damp-loving plants with rhizoids and no vascular tissue.' },
    { term: 'Pteridophyta', def: 'Ferns and their relatives: vascular plants with true roots, stems and leaves that reproduce by spores.' },
    { term: 'Gymnosperms', def: 'Seed plants whose seeds are naked, usually on cones, such as pine and cycas.' },
    { term: 'Angiosperms', def: 'Flowering plants whose seeds develop inside fruits.' },
    { term: 'Cotyledon', def: 'A seed leaf; one in monocots, two in dicots.', also: ['cotyledons'] },
    { term: 'Phylum', def: 'A major group within a kingdom of animals, based on body plan.', also: ['phyla'] },
    { term: 'Notochord', def: 'A flexible rod along the back of chordate embryos; replaced by the backbone in vertebrates.' },
    { term: 'Cold-blooded', def: 'Having a body temperature that changes with the surroundings (poikilothermic).' },
    { term: 'Homologous organs', def: 'Organs with the same basic structure and origin but different functions, such as a human arm and a bat wing.' },
    { term: 'Evolution', def: 'The gradual change of living things over many generations, giving rise to new species.' }
  ],
  mistakes: [
    { l: 'u2-l1', codes: ['C2.1'], title: 'Calling fungi plants', text: 'Fungi have no chlorophyll and their cell walls are made of chitin, not cellulose. In the five-kingdom system they have their own kingdom.' },
    { l: 'u2-l2', codes: ['C2.1'], title: 'Saying ferns have seeds', text: 'Ferns have vascular tissue but reproduce by spores in sori. Seeds first appear in gymnosperms.' },
    { l: 'u2-l4', codes: ['C2.2'], title: 'Putting earthworms and roundworms together', text: 'Earthworms are segmented (Annelida); roundworms such as *Ascaris* are unsegmented (Aschelminthes).' },
    { l: 'u2-l5', codes: ['C2.2'], title: 'Calling bats birds or whales fish', text: 'Bats and whales have hair, feed milk to their young and have four-chambered hearts: they are mammals.' },
    { l: 'u2-l4', codes: ['C2.2'], title: 'Calling a starfish a fish', text: 'A starfish has no backbone or fins. It is an echinoderm with spiny skin and tube feet.' }
  ],
  worked: [
    { title: 'Classify an unknown plant', q: 'A plant from Shivapuri has true roots, fronds with brown spots underneath and no flowers or seeds. Classify it.', steps: ['No flowers or seeds → it is a **cryptogam**.', 'It has true roots and leaves, so it has vascular tissue → not an alga or a bryophyte.', 'Brown spots under fronds are sori holding spores.', 'Division: **Pteridophyta** (a fern).'] },
    { title: 'Classify an animal', q: 'An animal has a dry scaly skin, lays shelled eggs on land, breathes by lungs and has a three-chambered heart. Name its class.', steps: ['Backbone assumed; dry scales rule out fish (wet scales) and amphibians (no scales).', 'Shelled eggs on land and lungs: an amniote.', 'Three-chambered heart and cold-blooded: **Reptilia**, for example a cobra or a lizard.'] }
  ],
  practice: [
    { id: 'u2-q1', type: 'mcq', codes: ['C2.1'], ca: true, q: 'Which division of plants has vascular tissue but no seeds?', options: ['Thallophyta', 'Bryophyta', 'Pteridophyta', 'Gymnosperms'], answer: 2, fbOk: 'Correct. Ferns have xylem and phloem but reproduce by spores.', fbNo: 'Not quite. Algae and bryophytes have no vascular tissue; gymnosperms have seeds. Pteridophytes have vascular tissue and spores.' },
    { id: 'u2-q2', type: 'mcq', codes: ['C2.1'], q: 'Pine (salla) is a gymnosperm because…', options: ['it has flowers', 'its seeds are naked on cones', 'it has no roots', 'it reproduces only by spores'], answer: 1, fbOk: 'Correct. Gymnosperm means “naked seed”.', fbNo: 'Not quite. Pine has roots and makes seeds, but no flowers or fruits; its seeds sit naked on cone scales.' },
    { id: 'u2-q3', type: 'short', m: 2, codes: ['C2.1'], ca: true, q: 'Write two differences between monocotyledons and dicotyledons with one example of each.', model: 'Monocots have one cotyledon and parallel veins (rice); dicots have two cotyledons and net veins (mustard).', points: ['Any two correct differences (cotyledons, veins, roots, flower parts, vascular bundles).', 'One correct example of each.'] },
    { id: 'u2-q4', type: 'tf', codes: ['C2.1'], q: 'Bryophytes are called the amphibians of the plant kingdom because they need damp places and water for reproduction.', answer: true, fbOk: 'Correct. They live on land but need water for fertilization.', fbNo: 'Not quite. The statement is true: mosses grow on land but need water for sperm to swim to the egg.' },
    { id: 'u2-q5', type: 'short', m: 3, codes: ['C2.1'], ca: true, q: 'Describe three features of Thallophyta with an example.', model: 'Body is a thallus not divided into root, stem and leaf; contains chlorophyll and makes its own food; lives mostly in water; no vascular tissue. Example: Spirogyra.', points: ['Any three features (1 mark each), with a correct example.'] },
    { id: 'u2-q6', type: 'mcq', codes: ['C2.2'], ca: true, q: 'Which animal belongs to phylum Arthropoda?', options: ['Earthworm', 'Snail', 'Prawn', 'Starfish'], answer: 2, fbOk: 'Correct. Prawns have jointed legs and an exoskeleton.', fbNo: 'Not quite. Earthworm is Annelida, snail is Mollusca and starfish is Echinodermata. A prawn has jointed legs: Arthropoda.' },
    { id: 'u2-q7', type: 'mcq', codes: ['C2.2'], q: 'Which feature is shared by birds and mammals but not by reptiles?', options: ['Lungs', 'Backbone', 'Warm-bloodedness', 'Laying eggs'], answer: 2, fbOk: 'Correct. Birds and mammals keep a constant body temperature.', fbNo: 'Not quite. All three have lungs and a backbone, and many reptiles lay eggs. Only birds and mammals are warm-blooded.' },
    { id: 'u2-q8', type: 'tf', codes: ['C2.2'], q: 'Tapeworm and liver fluke belong to phylum Platyhelminthes.', answer: true, fbOk: 'Correct. They are flat, unsegmented worms.', fbNo: 'Not quite. They are flatworms: Platyhelminthes.' },
    { id: 'u2-q9', type: 'short', m: 3, codes: ['C2.2'], ca: true, q: 'Give three features of class Amphibia and one example.', model: 'Moist skin without scales; larvae (tadpoles) breathe by gills and adults by lungs and skin; three-chambered heart; cold-blooded; eggs laid in water. Example: frog or toad.', points: ['Any three features (1 mark each), with an example.'] },
    { id: 'u2-q10', type: 'short', m: 2, codes: ['C2.2'], q: 'Why is a bat a mammal and not a bird?', model: 'A bat has hair, not feathers, gives birth to young and feeds them on milk, and has external ears; its wings are skin stretched over finger bones.', points: ['Hair/fur and milk glands (mammal features).', 'No feathers or beak; gives birth.'] },
    { id: 'u2-q11', type: 'mcq', codes: ['C2.3'], ca: true, q: 'Homologous organs such as a human arm and a bat wing suggest that…', options: ['the two animals live in the same place', 'the two animals share a common ancestor', 'flying evolved before walking', 'the organs have the same function'], answer: 1, fbOk: 'Correct. The same bone plan was inherited from a shared ancestor.', fbNo: 'Not quite. Homologous organs have different functions but the same structure, inherited from a common ancestor.' },
    { id: 'u2-q12', type: 'short', m: 4, codes: ['C2.3'], ca: true, q: 'Explain how the classification of the plant kingdom shows evolution.', model: 'Plants are arranged from simple to complex: algae live in water with a simple thallus; bryophytes moved onto damp land; pteridophytes evolved vascular tissue and true roots; gymnosperms evolved seeds; angiosperms evolved flowers and fruits. Each group keeps features of earlier groups and adds new ones, showing descent from common ancestors.', points: ['Simple to complex order (1).', 'At least two new features in order: vascular tissue, seeds, flowers (2).', 'Link to common ancestry (1).'] },
    { id: 'u2-q13', type: 'tf', codes: ['C2.3'], q: 'Organisms placed in the same genus share fewer features than organisms in the same kingdom.', answer: false, fbOk: 'Correct. Smaller groups share more features.', fbNo: 'Not quite. A genus is a much smaller group than a kingdom, so its members share many more features and a more recent ancestor.' }
  ],
  tasks: [],
  revision: { codes: ['C2.1', 'C2.2', 'C2.3'], groups: [
    { h: 'Plants', points: ['Cryptogams: Thallophyta (thallus), Bryophyta (rhizoids, no vascular tissue), Pteridophyta (vascular, spores).', 'Phanerogams: gymnosperms (naked seeds), angiosperms (fruits).', 'Monocot: 1 cotyledon, parallel veins, fibrous roots. Dicot: 2, net veins, tap root.'] },
    { h: 'Animals', points: ['Porifera, Coelenterata, Platyhelminthes, Aschelminthes, Annelida, Arthropoda, Mollusca, Echinodermata, Chordata.', 'Vertebrates: Pisces, Amphibia, Reptilia (cold-blooded); Aves, Mammalia (warm-blooded).'] },
    { h: 'Evolution', points: ['Simple → complex follows the order of evolution.', 'Homologous organs show common ancestry.'] }] }
};

IX.u2kingdoms = {
  title: 'Sort into five kingdoms', code: ['C2.1', 'C2.2'], activity: ['C2-A1'], assess: ['C2-S3'],
  goal: 'Place each organism in its kingdom.',
  notice: 'Ask two questions: does it have a true nucleus, and how does it get food?',
  alt: '<p>Monera: Lactobacillus, Nostoc. Protista: Amoeba, Plasmodium. Fungi: mushroom, yeast. Plantae: moss, rice. Animalia: Hydra, earthworm.</p>',
  init(body) { H.sorter(body, { bins: ['Monera', 'Protista', 'Fungi', 'Plantae', 'Animalia'].map(k => ({ id: k, label: k })), items: [['*Lactobacillus* (curd bacteria)', 'Monera', 'It is prokaryotic.'], ['*Nostoc* (cyanobacterium)', 'Monera', 'It is prokaryotic though it photosynthesises.'], ['*Amoeba*', 'Protista'], ['*Plasmodium* (malaria parasite)', 'Protista'], ['Mushroom', 'Fungi'], ['Yeast', 'Fungi', 'Yeast is a one-celled fungus.'], ['Moss', 'Plantae'], ['Rice', 'Plantae'], ['*Hydra*', 'Animalia'], ['Earthworm', 'Animalia']].map((x, i) => ({ id: 'k' + i, text: x[0], bin: x[1], why: x[2] || '' })) }); }
};
IX.u2plantkey = {
  title: 'Plant key: identify the division', code: ['C2.1'], activity: ['C2-A2', 'C2-A4'], assess: ['C2-S2', 'C2-S3'],
  goal: 'Choose a specimen, answer the key questions about it, and reach its division.',
  notice: 'Each question splits the plants in two. The order of the questions follows the order in which these features evolved.',
  alt: '<p>Key: 1. Body a thallus? Yes: Thallophyta. No: go to 2. 2. Vascular tissue (true roots)? No: Bryophyta. Yes: go to 3. 3. Seeds? No: Pteridophyta. Yes: go to 4. 4. Seeds inside fruits (flowers)? No: Gymnosperm. Yes: go to 5. 5. One cotyledon and parallel veins? Yes: Monocot. No: Dicot.</p>',
  init(body) {
    const S = [['Spirogyra (green threads in a pond)', [1, 0, 0, 0, 0], 'Thallophyta'], ['Moss on a wet wall', [0, 0, 0, 0, 0], 'Bryophyta'], ['Niuro fern', [0, 1, 0, 0, 0], 'Pteridophyta'], ['Pine (salla)', [0, 1, 1, 0, 0], 'Gymnosperm'], ['Maize', [0, 1, 1, 1, 1], 'Angiosperm: monocot'], ['Rhododendron (lali gurans)', [0, 1, 1, 1, 0], 'Angiosperm: dicot'], ['Cycas', [0, 1, 1, 0, 0], 'Gymnosperm'], ['Banana', [0, 1, 1, 1, 1], 'Angiosperm: monocot']];
    const Q = ['Is the body a thallus (no root, stem or leaf)?', 'Does it have vascular tissue with true roots?', 'Does it make seeds?', 'Are the seeds inside fruits (does it flower)?', 'Does it have one cotyledon and parallel-veined leaves?'];
    let s = 0, step = 0, path = [];
    const end = (st, ans) => st === 0 && ans ? 'Thallophyta' : st === 1 && !ans ? 'Bryophyta' : st === 2 && !ans ? 'Pteridophyta' : st === 3 && !ans ? 'Gymnosperm' : st === 4 ? (ans ? 'Angiosperm: monocot' : 'Angiosperm: dicot') : null;
    const draw = () => { body.innerHTML = `<div class="field"><label for="u2s">Specimen</label><select id="u2s">${S.map((x, i) => `<option value="${i}"${i === s ? ' selected' : ''}>${x[0]}</option>`).join('')}</select></div><ol class="l">${path.map(p => `<li>${Q[p[0]]} <strong>${p[1] ? 'Yes' : 'No'}</strong></li>`).join('')}</ol><div class="out" aria-live="polite"></div>`; ask(); };
    const ask = () => { const o = H.$('.out', body); if (step < 0) return; o.innerHTML = `<p class="qt">${Q[step]}</p><div class="ctl"><button type="button" class="btn" data-k="1">Yes</button><button type="button" class="btn" data-k="0">No</button></div>`; };
    body.addEventListener('change', e => { if (e.target.id === 'u2s') { s = +e.target.value; step = 0; path = []; draw(); } });
    body.addEventListener('click', e => {
      const b = e.target.closest('[data-k]'); if (b) { const a = +b.dataset.k, right = S[s][1][step]; if (a !== right) { H.$('.out', body).insertAdjacentHTML('beforeend', `<div class="fb no">Not quite. Look again: for ${S[s][0].split(' (')[0]} the answer is ${right ? 'yes' : 'no'}.</div>`); return; } path.push([step, a]); const r = end(step, a); if (r) { step = -1; draw(); H.$('.out', body).innerHTML = `<div class="fb ok">Correct. ${H.esc(S[s][0].split(' (')[0])} belongs to <strong>${r}</strong>.</div><div class="ctl"><button type="button" class="btn" data-r>Try another specimen</button></div>`; } else { step++; draw(); } return; }
      if (e.target.closest('[data-r]')) { s = (s + 1) % S.length; step = 0; path = []; draw(); }
    });
    draw();
  }
};
IX.u2monodicot = {
  title: 'Complete the table: monocot or dicot', code: ['C2.1'], activity: ['C2-A3'], assess: ['C2-S2'],
  goal: 'Fill each cell, then check.',
  notice: 'All five features usually agree: a plant with parallel veins also has fibrous roots and scattered bundles.',
  alt: '<p>Maize: parallel veins, fibrous roots, parts in threes, monocot. Mustard: net veins, tap root, parts in fours, dicot. Bamboo: parallel, fibrous, monocot. Pea: net, tap root, parts in fives, dicot.</p>',
  init(body) { const v = ['Parallel', 'Net-like'], r = ['Fibrous', 'Tap root'], c = ['Monocot', 'Dicot'], o = a => ({ a, o: v.includes(a) ? v : r.includes(a) ? r : c }); H.fillTable(body, { head: ['Plant', 'Leaf veins', 'Roots', 'Class'], rows: [['Maize', o('Parallel'), o('Fibrous'), o('Monocot')], ['Mustard', o('Net-like'), o('Tap root'), o('Dicot')], ['Bamboo', o('Parallel'), o('Fibrous'), o('Monocot')], ['Pea', o('Net-like'), o('Tap root'), o('Dicot')], ['Onion', o('Parallel'), o('Fibrous'), o('Monocot')]] }); }
};
IX.u2phyla = {
  title: 'Which phylum?', code: ['C2.2'], activity: ['C2-A6', 'C2-A7'], assess: ['C2-S2', 'C2-S3'],
  goal: 'Choose the phylum for each animal from its features.',
  notice: 'Segments, jointed legs, a shell or spiny skin are quick clues.',
  alt: '<p>Hydra: Coelenterata. Tapeworm: Platyhelminthes. Ascaris: Aschelminthes. Leech: Annelida. Honey bee: Arthropoda. Pila (apple snail): Mollusca. Starfish: Echinodermata. Sponge: Porifera.</p>',
  init(body) { const P = ['Porifera', 'Coelenterata', 'Platyhelminthes', 'Aschelminthes', 'Annelida', 'Arthropoda', 'Mollusca', 'Echinodermata']; H.fillTable(body, { head: ['Animal', 'Clue', 'Phylum'], rows: [['Sponge', 'Pores all over; no organs', { a: 'Porifera', o: P }], ['*Hydra*', 'Tentacles with stinging cells', { a: 'Coelenterata', o: P }], ['Tapeworm', 'Flat, ribbon-like parasite', { a: 'Platyhelminthes', o: P }], ['*Ascaris*', 'Round, unsegmented, mouth and anus', { a: 'Aschelminthes', o: P }], ['Leech (jukha)', 'Ring-like segments, suckers', { a: 'Annelida', o: P }], ['Honey bee', 'Jointed legs, three body parts', { a: 'Arthropoda', o: P }], ['*Pila* (apple snail)', 'Soft body, muscular foot, shell', { a: 'Mollusca', o: P }], ['Starfish', 'Spiny skin, five arms, tube feet', { a: 'Echinodermata', o: P }]] }); }
};
IX.u2vert = {
  title: 'Vertebrate classes explorer', code: ['C2.2'], activity: ['C2-A7'], assess: ['C2-S2'],
  goal: 'Open each class to see its features and Nepali examples.',
  notice: 'Moving from fish to mammals, the heart gains chambers and animals become less dependent on water.',
  alt: '<p>Pisces: scales, fins, gills, 2-chambered heart; rohu, asala (snow trout), mahseer. Amphibia: moist skin, metamorphosis, 3-chambered heart; frog, toad. Reptilia: dry scales, shelled eggs; cobra, python, gharial, tortoise. Aves: feathers, beak, hollow bones, 4-chambered heart; danphe, house sparrow. Mammalia: hair, milk glands, external ears, 4-chambered heart; one-horned rhinoceros, red panda, human, bat.</p>',
  init(body) {
    const T = [['Pisces', ['Streamlined body with scales and fins', 'Breathe by gills', 'Two-chambered heart', 'Cold-blooded'], 'Rohu, asala (snow trout) of Himalayan rivers, golden mahseer, shark'], ['Amphibia', ['Moist skin without scales', 'Larva (tadpole) in water with gills; adult with lungs', 'Three-chambered heart', 'Cold-blooded'], 'Frog, toad, Himalayan newt'], ['Reptilia', ['Dry skin with scales', 'Lay shelled eggs on land', 'Three-chambered heart (four in crocodiles)', 'Cold-blooded'], 'King cobra, python, gharial in the Narayani, tortoise, lizard'], ['Aves', ['Feathers; forelimbs are wings', 'Beak without teeth; hollow bones', 'Four-chambered heart', 'Warm-blooded; hard-shelled eggs'], 'Danphe (Himalayan monal, national bird), house sparrow, Sarus crane'], ['Mammalia', ['Hair or fur; external ears', 'Mammary glands feed milk', 'Four-chambered heart; diaphragm', 'Warm-blooded; most give birth'], 'One-horned rhinoceros, red panda, snow leopard, bat, human']];
    H.tabs(body, T.map(t => ({ label: t[0], html: `<ul class="l">${t[1].map(x => `<li>${x}</li>`).join('')}</ul><p><strong>Examples in Nepal:</strong> ${t[2]}.</p>` })));
  }
};
IX.u2tree = {
  title: 'Tree of innovations', code: ['C2.3'], activity: ['C2-A8'], assess: ['C2-S4'],
  goal: 'Step through the plant and vertebrate trees to see which new feature appeared at each branch.',
  notice: 'Every later group keeps the features of the earlier ones and adds something new. That nested pattern is what common ancestry predicts.',
  alt: '<p>Plants: algae → land (bryophytes) → vascular tissue (pteridophytes) → seeds (gymnosperms) → flowers and fruits (angiosperms). Vertebrates: fish (backbone, jaws) → legs (amphibians) → shelled egg (reptiles) → feathers (birds) and hair with milk (mammals).</p>',
  init(body) {
    const tree = (names, feats, hi) => { const n = names.length, W = 560, Hh = 260; let s = ''; for (let i = 0; i < n; i++) { const x = 40 + i * (W - 80) / (n - 1), y = 40, bx = 40 + i * (W - 80) / (n - 1) * 0.5 + 30, by = Hh - 40 - i * 30; s += `<line x1="${bx}" y1="${by}" x2="${x}" y2="${y + 14}" stroke="${i <= hi ? 'var(--pri)' : 'var(--line)'}" stroke-width="3"/><text x="${x}" y="${y}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">${names[i]}</text>`; if (i && i <= hi) s += `<circle cx="${bx}" cy="${by}" r="6" fill="var(--acc)"/><text x="${bx + 10}" y="${by + 4}" font-size="12" fill="var(--acc)">${feats[i]}</text>`; } s += `<line x1="70" y1="${Hh - 10}" x2="${40 + (n - 1) * (W - 80) / (n - 1) * 0.5 + 30}" y2="${Hh - 40 - (n - 1) * 30}" stroke="var(--mut)" stroke-width="3"/>`; return `<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Tree showing ${names.join(', ')}">${s}</svg>`; };
    const P = ['Algae', 'Bryophytes', 'Pteridophytes', 'Gymnosperms', 'Angiosperms'], PF = ['', 'life on land', 'vascular tissue', 'seeds', 'flowers, fruits'];
    const V = ['Fish', 'Amphibians', 'Reptiles', 'Birds', 'Mammals'], VF = ['', 'four legs', 'shelled egg', 'feathers', 'hair, milk'];
    const mk = (N, F) => N.map((x, i) => ({ t: i ? `${N[i]}: ${F[i]}` : `${N[0]}: the starting group`, html: `<div class="sim">${tree(N, F, i)}</div><p>${i ? `${N[i]} share all the features of the groups to the left and add <strong>${F[i]}</strong>.` : 'The tree starts with the simplest group. Each new branch adds a feature.'}</p>` }));
    H.tabs(body, [{ label: 'Plants', html: '<div class="pt"></div>' }, { label: 'Vertebrates', html: '<div class="vt"></div>' }]);
    H.stepper(H.$('.pt', body), mk(P, PF)); H.stepper(H.$('.vt', body), mk(V, VF));
  }
};
/* ==================== UNIT 2 END ==================== */
