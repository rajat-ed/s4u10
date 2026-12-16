/* ==================== UNIT 10 START: Light and the Eye (C10.1–C10.6, 15 hours) ==================== */
UNITS[9] = {
  n: 10, title: 'Light and the Eye',
  lessons: [
    { id: 'u10-l1', num: '10.1', title: 'Reflection of waves', curriculum: ['C10.1'],
      keys: ['Angle of incidence = angle of reflection, both measured from the normal.', 'The incident ray, reflected ray and normal lie in the same plane.', 'Smooth surfaces give regular reflection (clear images); rough surfaces give diffuse reflection.'],
      blocks: [
        { think: 'You shout towards a cliff near Pokhara and hear an echo. You see your face in still water at Phewa Lake. What do these two have in common? Decide, then read on.' },
        { p: 'All waves (water waves, sound and light) bounce back when they meet a surface they cannot pass through. This is [[reflection]]. An echo is reflected sound; a reflection in a lake or mirror is reflected light.' },
        { h3: 'Laws of reflection' },
        { olist: ['The angle of incidence (i) is equal to the angle of reflection (r).', 'The incident ray, the reflected ray and the [[normal]] at the point of incidence all lie in the same plane.'] },
        { ix: 'u10reflect' },
        { figs: ['reflection', 'diffuse'], h: 200, cap: 'Regular reflection from a smooth mirror keeps parallel rays parallel, so we see an image. A rough surface scatters rays in many directions (diffuse reflection), which is how we see this page from any angle.' }
      ] },
    { id: 'u10-l2', num: '10.2', title: 'Critical angle and total internal reflection', curriculum: ['C10.2'],
      keys: ['Light bends away from the normal when it passes from a denser to a rarer medium.', 'Critical angle C: the angle of incidence in the denser medium that gives a refracted angle of 90°. sin C = 1/n.', 'TIR conditions: light goes from denser to rarer medium, and the angle of incidence is greater than C.'],
      blocks: [
        { think: 'Look up through the side of a glass of water and the water surface can shine like a mirror. Where is that light coming from? Decide, then read on.' },
        { p: 'When light passes from one medium into another at an angle, it changes speed and bends: [[refraction]]. Going from a **denser** medium (glass, water) into a **rarer** one (air), it bends **away** from the normal. The [[refractive index]] n of a medium tells how much it slows light: glass about 1.5, water 1.33, diamond 2.42.' },
        { p: 'As the angle of incidence inside the dense medium increases, the refracted ray bends closer to the surface. At one angle, the [[critical angle]] C, the refracted ray skims along the surface at 90°. For any larger angle, no light escapes at all: it is all reflected back inside. This is [[total internal reflection]] (TIR).' },
        { ix: 'u10tir' },
        { table: { caption: 'Critical angles', head: ['Medium (to air)', 'Refractive index n', 'Critical angle C (sin C = 1/n)'], rows: [['Water', '1.33', '48.8°'], ['Glass', '1.50', '41.8°'], ['Diamond', '2.42', '24.4°']] } },
        { h3: 'TIR in daily life' },
        { list: ['**Sparkle of a diamond**: its critical angle is only 24.4°, so light entering a well-cut diamond is reflected many times inside and leaves only from the top facets, flashing brightly.', '**Mirage**: on a hot day air just above a road or desert is hotter and rarer than the air above. Light from the sky bends more and more until it is totally reflected upwards, so we see an image of the sky that looks like water on the road, as on the East–West Highway in summer.', '**Optical fibres**, prisms in binoculars and the shine of a glass of water from below.'] },
        { fig: 'tir', h: 340, cap: 'At angles below the critical angle light escapes; at the critical angle it skims the surface; above it, all the light is reflected inside.' }
      ] },
    { id: 'u10-l3', num: '10.3', title: 'Optical fibres', curriculum: ['C10.2'],
      keys: ['An optical fibre is a thin glass strand: a core of higher refractive index inside a cladding of lower index.', 'Light zigzags along it by total internal reflection, even round bends.', 'Uses: internet and telephone links, endoscopy, keyhole surgery, decorative lights.'],
      blocks: [
        { think: 'Fibre internet connections in Nepal grew to millions of homes. How can light carry a video call through a bent cable under the road? Decide, then read on.' },
        { p: 'An [[optical fibre]] is a strand of very pure glass thinner than a hair. Its **core** has a higher refractive index than the **cladding** around it. Light entering one end strikes the core–cladding boundary at angles greater than the critical angle, so it is totally reflected again and again and travels along the fibre with very little loss, even when the fibre bends gently.' },
        { ix: 'u10fibre' },
        { figs: ['fibre', 'cladding'], h: 220, cap: 'Light trapped in a fibre by total internal reflection, and the core–cladding structure that keeps it inside.' },
        { h3: 'Uses' },
        { list: ['**Telecommunication**: pulses of laser light carry internet, telephone and TV signals. Nepal had about 3.6 million fibre broadband connections by mid-2026 (Nepal Telecommunications Authority).', '**Endoscopy**: a bundle of fibres carries light into the stomach or lungs and carries the image back out, so doctors can look inside without cutting.', '**Keyhole surgery**: instruments and an endoscope pass through small cuts, so patients heal faster.', 'Decorative lamps and sensors in machines.'] },
        { fig: 'endoscope', h: 230, cap: 'A coherent bundle of fibres carries an image; an endoscope uses such bundles to see inside the body.' }
      ] },
    { id: 'u10-l4', num: '10.4', title: 'Dispersion of light', curriculum: ['C10.3'],
      keys: ['A prism splits white light into seven colours: violet, indigo, blue, green, yellow, orange, red (VIBGYOR).', 'Each colour has a slightly different refractive index in glass; violet bends most, red least.', 'A rainbow forms when sunlight is refracted, reflected and dispersed by raindrops.'],
      blocks: [
        { think: 'You see a rainbow on a showery afternoon in Kathmandu. Is the Sun in front of you or behind you? Decide, then read on.' },
        { p: 'In 1666 Isaac Newton passed sunlight through a glass prism and saw it spread into a band of colours, the [[spectrum]]. This splitting of white light into its colours is [[dispersion]]. White light is a mixture of all colours. In glass, violet light travels slightly slower than red, so its refractive index is larger and it bends more. Each colour leaves the prism at a different angle.' },
        { ix: 'u10prism' },
        { fig: 'spectrum', h: 150, cap: 'The visible spectrum, from violet (about 400 nm wavelength) to red (about 700 nm).' },
        { h3: 'How a rainbow forms' },
        { p: 'Each raindrop acts like a tiny prism. Sunlight entering a drop is refracted and dispersed, reflected from the back of the drop, and refracted again as it leaves. Red light comes out at about 42° to the direction of the sunlight and violet at about 40°, so we see a coloured arc with red outside and violet inside. A rainbow is seen only with the Sun behind the observer and rain in front, usually in the morning or late afternoon when the Sun is low.' },
        { fig: 'rainbow', h: 240, cap: 'A double rainbow. In the fainter outer bow, light is reflected twice inside the drops, so its colour order is reversed.' }
      ] },
    { id: 'u10-l5', num: '10.5', title: 'Lenses and their terms', curriculum: ['C10.4'],
      keys: ['Convex (converging) lens: thicker in the middle; brings parallel rays to a real focus.', 'Concave (diverging) lens: thinner in the middle; spreads rays as if from a virtual focus.', 'Three rules: parallel ray → through (or from) F; ray through centre → straight on; ray through F → parallel.'],
      blocks: [
        { think: 'A magnifying glass can burn paper in sunlight. Would a lens that is thin in the middle do the same? Decide, then read on.' },
        { p: 'A [[lens]] is a piece of transparent material with at least one curved surface. It can be thought of as many small prisms put together: each bends light towards its thicker part.' },
        { table: { caption: 'Terms used with lenses', head: ['Term', 'Meaning'], rows: [['Convex lens', 'Thicker at the centre; converges light'], ['Concave lens', 'Thinner at the centre; diverges light'], ['Centre of curvature', 'Centre of the sphere of which a lens surface is part'], ['Principal axis', 'Line through the centres of curvature and the optical centre'], ['Optical centre (O)', 'The centre of the lens; a ray through it is not deviated'], ['Principal focus (F)', 'Point where rays parallel to the axis meet (convex) or seem to come from (concave) after refraction'], ['Focal length (f)', 'Distance from the optical centre to the principal focus'], ['Real image', 'Formed where rays actually meet; can be caught on a screen; inverted'], ['Virtual image', 'Formed where rays only seem to meet; cannot be caught on a screen; upright']] } },
        { figs: ['conv_lens', 'div_lens'], h: 200, cap: 'Parallel rays meet at the focus of a convex lens and spread from the focus of a concave lens.' },
        { h3: 'Laws of refraction through a lens' },
        { olist: ['A ray parallel to the principal axis passes through the principal focus after refraction (convex), or appears to come from it (concave).', 'A ray through the optical centre goes straight on without bending.', 'A ray through the principal focus (or heading towards it, for a concave lens) comes out parallel to the principal axis.'] }
      ] },
    { id: 'u10-l6', num: '10.6', title: 'Images formed by lenses', curriculum: ['C10.4'],
      keys: ['Convex lens: object beyond F → real, inverted image; object within F → virtual, upright, magnified image.', 'Concave lens: always virtual, upright and diminished.', 'Lens formula: 1/f = 1/u + 1/v (real is positive).'],
      blocks: [
        { think: 'A convex lens can make a tiny upside-down picture of a window on a wall, and also act as a magnifying glass. How can one lens do both? Decide, then read on.' },
        { p: 'Draw two of the three standard rays from the top of the object; where they meet (or seem to meet) is the top of the image. Move the object and the image changes.' },
        { ix: 'u10lens' },
        { table: { caption: 'Images by a convex lens', head: ['Object position', 'Image position', 'Nature and size', 'Use'], rows: [['At infinity', 'At F', 'Real, inverted, point-sized', 'Burning glass, focusing sunlight'], ['Beyond 2F', 'Between F and 2F', 'Real, inverted, smaller', 'Camera, the eye'], ['At 2F', 'At 2F', 'Real, inverted, same size', 'Photocopier'], ['Between F and 2F', 'Beyond 2F', 'Real, inverted, larger', 'Projector'], ['At F', 'At infinity', 'Very large', 'Spotlight'], ['Between F and O', 'Same side as object', 'Virtual, upright, larger', 'Magnifying glass']] } },
        { p: 'A concave lens always forms a **virtual, upright and smaller** image between F and the lens, wherever the object is. It is used in spectacles for short sight and in door viewers.' },
        { fig: 'magnifier', h: 300, cap: 'A convex lens held far from a face gives an inverted image; held close (object within f) it gives an upright, magnified image.' }
      ] },
    { id: 'u10-l7', num: '10.7', title: 'Power of a lens', curriculum: ['C10.5'],
      keys: ['Power P = 1/f, with f in metres. Unit: dioptre (D).', 'Convex lenses have positive power, concave lenses negative.', 'More curved lens → shorter focal length → greater power.'],
      blocks: [
        { think: 'An optician’s prescription says “−2.5 D”. What does the minus sign tell you about the lens? Decide, then read on.' },
        { p: 'The [[power of a lens]] is its ability to converge or diverge light. A lens that bends light strongly has a short focal length. Power is the reciprocal of focal length in metres: **P = 1/f**. Its unit is the [[dioptre]] (D): a lens of focal length 1 m has a power of 1 D.' },
        { list: ['Convex lens, f = +0.25 m → P = +4 D.', 'Concave lens, f = −0.5 m → P = −2 D.', 'Lenses in contact: powers add (P = P₁ + P₂).'] },
        { p: 'A more curved (fatter) convex lens bends light more, so it has a shorter focal length and a higher power. You can compare spectacle lenses by looking at their thickness and curvature: the more curved, the stronger.' },
        { ix: 'u10power' }
      ] },
    { id: 'u10-l8', num: '10.8', title: 'The human eye', curriculum: ['C10.6'],
      keys: ['Cornea does most of the bending; the lens fine-tunes the focus by changing shape (accommodation).', 'The image on the retina is real, inverted and smaller; the brain turns it upright.', 'Rods work in dim light (black and white); cones give colour vision in bright light.'],
      blocks: [
        { think: 'A camera focuses by moving its lens forward and back. Your eye lens cannot move. How does it focus on near and far things? Decide, then read on.' },
        { p: 'The eye works like a camera with a convex lens system that forms a **real, inverted, diminished** image on the light-sensitive [[retina]]. Nerve signals travel along the optic nerve to the brain, which interprets the image the right way up.' },
        { fig: 'eye', h: 330, cap: 'Structure of the human eye.' },
        { table: { caption: 'Parts of the eye', head: ['Part', 'Function'], rows: [['[[Cornea]]', 'Transparent front window; does about two-thirds of the bending of light'], ['Iris', 'Coloured ring of muscle that controls the size of the pupil'], ['Pupil', 'Opening that lets light in; small in bright light, large in dim light'], ['Eye lens', 'Convex, flexible; fine-tunes the focus'], ['Ciliary muscles', 'Change the shape of the lens to focus on near or far objects'], ['Retina', 'Inner layer with light-sensitive rods and cones where the image forms'], ['Optic nerve', 'Carries signals from the retina to the brain'], ['Blind spot', 'Where the optic nerve leaves; no rods or cones']] } },
        { p: 'To see a distant object the ciliary muscles relax and the lens becomes thin, with low power. For a near object they contract, the lens becomes fatter and its power increases. This adjustment is [[accommodation]]. A healthy young eye sees clearly from about 25 cm (near point) to infinity (far point).' },
        { p: 'The retina holds about 120 million [[rods]], which respond to dim light but cannot tell colours, and about 6 million [[cones]], which need bright light and detect red, green and blue. Weak rods cause **night blindness**; faulty cones cause **colour blindness**.' },
        { fig: 'rods_cones', h: 280, cap: 'Rods and cones of the retina.' },
        { ix: 'u10eye' }
      ] },
    { id: 'u10-l9', num: '10.9', title: 'Defects of vision and eye health', curriculum: ['C10.6'],
      keys: ['Myopia (short sight): image forms in front of the retina; corrected with a concave lens.', 'Hypermetropia (long sight): image forms behind the retina; corrected with a convex lens.', 'Cataract clouds the lens; a damaged cornea blurs vision. Cornea donation restores sight to cornea-blind people.'],
      blocks: [
        { think: 'A student can read her book easily but cannot read the board from the back of the class. Is the image of the board forming in front of or behind her retina? Decide, then read on.' },
        { ix: 'u10defects' },
        { table: { caption: 'Defects of vision', head: ['Defect', 'Can see clearly', 'Cause', 'Correction'], rows: [['Myopia (short sight)', 'Near objects', 'Eyeball too long or lens too strong; image of far objects forms in front of the retina', 'Concave (diverging) lens'], ['Hypermetropia (long sight)', 'Far objects', 'Eyeball too short or lens too weak; image of near objects forms behind the retina', 'Convex (converging) lens']] } },
        { figs: ['myopia_fix', 'hyper_fix'], h: 230, cap: 'A diverging lens corrects short sight; a converging lens corrects long sight.' },
        { h3: 'Ways to correct defects' },
        { list: ['**Spectacles**: the simplest and cheapest.', '**Contact lenses**: thin lenses placed on the cornea; they need careful cleaning to prevent infection.', '**Laser surgery** (such as LASIK): a laser reshapes the cornea to change its power; for adults whose prescription has stopped changing.'] },
        { h3: 'Other eye conditions' },
        { list: ['**Cataract**: the eye lens becomes cloudy, usually with age, so vision becomes misty. It is a leading cause of blindness in Nepal. It is cured by a short operation that replaces the cloudy lens with a plastic intraocular lens; Nepal’s Tilganga Institute of Ophthalmology, led by Dr Sanduk Ruit, made this surgery affordable and helped spread it worldwide.', '**Injury to the cornea**: scratches, infections (for example from plant material during harvest) or chemicals can scar the cornea. Because the cornea does most of the focusing, a scar blurs vision or causes blindness.', '**Night blindness**: difficulty seeing in dim light, often caused by lack of vitamin A, which the rods need. Green leafy vegetables, carrots, pumpkin, eggs and milk provide it.', '**Colour blindness**: difficulty telling some colours apart, usually red and green, because some cones do not work. It is inherited and more common in males.'] },
        { h3: 'Eye donation' },
        { p: 'People blinded by a damaged cornea can see again with a **cornea transplant**. Corneas are donated after death and must be removed within about 6 hours. In Nepal the Nepal Eye Bank at Tilganga collects donated corneas; anyone can pledge their eyes, with the family’s agreement at the time of death. One donation can restore sight to two people.' }
      ] }
  ],
  glossary: [
    { term: 'Reflection', def: 'The bouncing back of a wave from a surface.' },
    { term: 'Normal', def: 'A line at right angles to a surface at the point where a ray meets it.' },
    { term: 'Refraction', def: 'The bending of light as it passes from one medium into another because its speed changes.' },
    { term: 'Refractive index', def: 'Ratio of the speed of light in vacuum to that in a medium; n = sin i / sin r.' },
    { term: 'Critical angle', def: 'The angle of incidence in a denser medium for which the angle of refraction in the rarer medium is 90°.' },
    { term: 'Total internal reflection', def: 'Complete reflection of light inside a denser medium when it meets a rarer medium at an angle greater than the critical angle.', also: ['TIR'] },
    { term: 'Optical fibre', def: 'A thin glass fibre that carries light by total internal reflection.' },
    { term: 'Dispersion', def: 'The splitting of white light into its colours.' },
    { term: 'Spectrum', def: 'The band of colours formed by dispersion: VIBGYOR.' },
    { term: 'Lens', def: 'A transparent object with at least one curved surface that refracts light.' },
    { term: 'Principal focus', def: 'The point where rays parallel to the principal axis meet, or seem to come from, after refraction.' },
    { term: 'Focal length', def: 'Distance from the optical centre to the principal focus.' },
    { term: 'Real image', def: 'An image formed where rays actually meet; it can be caught on a screen.' },
    { term: 'Virtual image', def: 'An image formed where rays only appear to meet; it cannot be caught on a screen.' },
    { term: 'Power of a lens', def: 'The reciprocal of focal length in metres, P = 1/f, in dioptres.' },
    { term: 'Dioptre', def: 'Unit of lens power: the power of a lens of focal length 1 m.' },
    { term: 'Retina', def: 'Light-sensitive layer at the back of the eye where the image forms.' },
    { term: 'Cornea', def: 'The transparent front part of the eye that does most of the focusing.' },
    { term: 'Accommodation', def: 'The eye’s ability to change the power of its lens to focus on objects at different distances.' },
    { term: 'Rods', def: 'Retina cells that detect dim light but not colour.' },
    { term: 'Cones', def: 'Retina cells that detect colour in bright light.' },
    { term: 'Myopia', def: 'Short sight: distant objects look blurred; corrected by a concave lens.' },
    { term: 'Hypermetropia', def: 'Long sight: near objects look blurred; corrected by a convex lens.' },
    { term: 'Cataract', def: 'Clouding of the eye lens that causes misty vision.' }
  ],
  formulas: [
    { l: 'u10-l2', codes: ['C10.2'], name: 'Refractive index (Snell’s law)', f: 'n = sin i / sin r' },
    { l: 'u10-l2', codes: ['C10.2'], name: 'Critical angle', f: 'sin C = 1 / n' },
    { l: 'u10-l6', codes: ['C10.4'], name: 'Lens formula (real is positive)', f: '1/f = 1/u + 1/v; magnification m = v/u' },
    { l: 'u10-l7', codes: ['C10.5'], name: 'Power of a lens', f: 'P = 1/f (f in m); P = P₁ + P₂ for lenses in contact' }
  ],
  mistakes: [
    { l: 'u10-l1', codes: ['C10.1'], title: 'Measuring from the mirror', text: 'Angles of incidence and reflection are measured from the normal, not from the surface.' },
    { l: 'u10-l2', codes: ['C10.2'], title: 'TIR from air into glass', text: 'Total internal reflection happens only when light goes from a denser to a rarer medium.' },
    { l: 'u10-l4', codes: ['C10.3'], title: 'The prism adds the colours', text: 'The colours are already in white light. The prism only separates them because each bends by a different amount.' },
    { l: 'u10-l7', codes: ['C10.5'], title: 'Using centimetres in P = 1/f', text: 'Focal length must be in metres: f = 25 cm = 0.25 m gives P = 4 D, not 0.04 D.' },
    { l: 'u10-l9', codes: ['C10.6'], title: 'Swapping the corrections', text: 'Short sight (myopia) needs a concave lens; long sight (hypermetropia) needs a convex lens.' }
  ],
  worked: [
    { title: 'Critical angle of water', q: 'The refractive index of water is 1.33. Find its critical angle.', steps: ['sin C = 1/n = 1/1.33 = 0.752.', 'C = sin⁻¹(0.752) ≈ **48.8°**.'] },
    { title: 'Power of spectacles', q: 'A convex lens has focal length 50 cm and a concave lens has focal length 20 cm. Find their powers and the power of both together.', steps: ['Convex: P = 1/0.50 = **+2 D**.', 'Concave: P = 1/(−0.20) = **−5 D**.', 'Together: +2 + (−5) = **−3 D**, a diverging combination.'] },
    { title: 'Where is the image?', q: 'An object is 30 cm from a convex lens of focal length 10 cm. Find the image distance and describe the image.', steps: ['1/v = 1/f − 1/u = 1/10 − 1/30 = 2/30.', 'v = **15 cm** on the other side of the lens.', 'm = v/u = 15/30 = 0.5: the image is **real, inverted and half the size**, between F and 2F.'] }
  ],
  practice: [
    { id: 'u10-q1', type: 'mcq', codes: ['C10.1'], ca: true, q: 'A ray strikes a mirror at 35° to the normal. What is the angle between the incident and reflected rays?', options: ['35°', '55°', '70°', '110°'], answer: 2, fbOk: 'Correct. i = r = 35°, so the angle between them is 70°.', fbNo: 'Not quite. i = r = 35°; the rays make i + r = 70° with each other.' },
    { id: 'u10-q2', type: 'short', m: 2, codes: ['C10.1'], ca: true, q: 'State the laws of reflection.', model: 'The angle of incidence equals the angle of reflection; the incident ray, reflected ray and normal at the point of incidence lie in the same plane.', points: ['i = r (1).', 'Same plane (1).'] },
    { id: 'u10-q3', type: 'tf', codes: ['C10.1'], q: 'We can see a page of a book from any direction because of diffuse reflection from its rough surface.', answer: true, fbOk: 'Correct.', fbNo: 'Not quite. The rough paper scatters light in all directions (diffuse reflection).' },
    { id: 'u10-q4', type: 'short', m: 2, codes: ['C10.2'], ca: true, q: 'Define critical angle.', model: 'The angle of incidence in a denser medium for which the angle of refraction in the rarer medium is 90°.', points: ['Angle in denser medium (1).', 'Refraction angle 90° (1).'] },
    { id: 'u10-q5', type: 'mcq', codes: ['C10.2'], ca: true, q: 'Which pair of conditions is needed for total internal reflection?', options: ['Rarer to denser; angle less than C', 'Denser to rarer; angle greater than C', 'Denser to rarer; angle less than C', 'Rarer to denser; angle greater than C'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. Light must travel from denser to rarer and strike at more than the critical angle.' },
    { id: 'u10-q6', type: 'short', m: 3, codes: ['C10.2'], ca: true, q: 'Why does a diamond sparkle?', model: 'Diamond has a high refractive index (2.42) and a very small critical angle (24.4°). Light entering a cut diamond strikes the inner faces at angles greater than this and is totally internally reflected many times before leaving through the top, so it flashes brightly.', points: ['High n / small C (1).', 'Repeated TIR inside (1).', 'Light leaves from top facets, sparkle (1).'] },
    { id: 'u10-q7', type: 'short', m: 3, codes: ['C10.2'], ca: true, q: 'Explain the working of an optical fibre and give two uses.', model: 'A fibre has a glass core of higher refractive index surrounded by cladding of lower index. Light entering at one end strikes the core–cladding boundary at more than the critical angle and is totally internally reflected again and again, travelling to the other end. Uses: telecommunication/internet, endoscopy, keyhole surgery.', points: ['Core and cladding (1).', 'Repeated TIR (1).', 'Two uses (1).'] },
    { id: 'u10-q8', type: 'mcq', codes: ['C10.2'], q: 'A mirage on a hot road is caused by…', options: ['reflection from water on the road', 'total internal reflection in layers of hot air', 'dispersion of sunlight', 'diffraction'], answer: 1, fbOk: 'Correct. Light from the sky bends until it is totally reflected upward.', fbNo: 'Not quite. There is no water; hot rarer air near the ground bends light until it is totally reflected.' },
    { id: 'u10-q9', type: 'mcq', codes: ['C10.3'], ca: true, q: 'In the spectrum formed by a prism, which colour is deviated most?', options: ['Red', 'Yellow', 'Green', 'Violet'], answer: 3, fbOk: 'Correct. Violet has the highest refractive index in glass.', fbNo: 'Not quite. Violet slows down most in glass, so it bends most; red bends least.' },
    { id: 'u10-q10', type: 'short', m: 3, codes: ['C10.3'], ca: true, q: 'What is dispersion of light? How is a rainbow formed?', model: 'Dispersion is the splitting of white light into its seven colours. A rainbow forms when sunlight enters raindrops, is refracted and dispersed, reflected inside the drop and refracted again as it leaves; each colour leaves at a slightly different angle, so an observer with the Sun behind sees a band of colours.', points: ['Definition (1).', 'Refraction and dispersion in drops (1).', 'Internal reflection and Sun behind observer (1).'] },
    { id: 'u10-q11', type: 'mcq', codes: ['C10.4'], ca: true, q: 'An object is placed between F and the optical centre of a convex lens. The image is…', options: ['real, inverted, smaller', 'real, inverted, larger', 'virtual, upright, larger', 'virtual, upright, smaller'], answer: 2, fbOk: 'Correct. This is how a magnifying glass works.', fbNo: 'Not quite. Inside F the rays leave diverging, so the image is virtual, upright and magnified.' },
    { id: 'u10-q12', type: 'short', m: 4, codes: ['C10.4'], ca: true, q: 'Draw a ray diagram for an object placed beyond 2F of a convex lens and describe the image.', model: 'Ray parallel to axis → through F on the other side; ray through optical centre → straight. They meet between F and 2F on the other side. Image: real, inverted, diminished, between F and 2F.', points: ['Two correct rays (2).', 'Image position between F and 2F (1).', 'Nature: real, inverted, smaller (1).'] },
    { id: 'u10-q13', type: 'tf', codes: ['C10.4'], q: 'A concave lens always forms a virtual, upright and diminished image.', answer: true, fbOk: 'Correct.', fbNo: 'Not quite. Whatever the object distance, a concave lens gives a virtual, upright, smaller image.' },
    { id: 'u10-q14', type: 'mcq', codes: ['C10.5'], ca: true, q: 'The power of a convex lens of focal length 20 cm is…', options: ['+0.2 D', '+2 D', '+5 D', '+20 D'], answer: 2, fbOk: 'Correct. P = 1/0.20 = 5 D.', fbNo: 'Not quite. Convert to metres: f = 0.20 m, P = 1/0.20 = +5 D.' },
    { id: 'u10-q15', type: 'short', m: 2, codes: ['C10.5'], ca: true, q: 'How is the power of a lens related to its curvature?', model: 'The more curved (thicker) a lens, the more it bends light, so its focal length is shorter and its power greater.', points: ['More curvature → shorter f (1).', 'Shorter f → greater power (1).'] },
    { id: 'u10-q16', type: 'mcq', codes: ['C10.6'], ca: true, q: 'Which part of the eye does most of the bending of light?', options: ['Lens', 'Cornea', 'Retina', 'Iris'], answer: 1, fbOk: 'Correct. The cornea provides about two-thirds of the eye’s focusing power.', fbNo: 'Not quite. The lens fine-tunes the focus, but the cornea does most of the bending.' },
    { id: 'u10-q17', type: 'short', m: 3, codes: ['C10.6'], ca: true, q: 'What is myopia? Write its causes and how it is corrected.', model: 'Myopia (short sight) is the defect in which near objects are seen clearly but distant objects look blurred. Causes: eyeball too long or eye lens too strong (too curved), so the image of distant objects forms in front of the retina. Correction: concave lens spectacles or contact lenses, or laser surgery.', points: ['Definition (1).', 'Cause (1).', 'Concave lens correction (1).'] },
    { id: 'u10-q18', type: 'short', m: 2, codes: ['C10.6'], ca: true, q: 'What is the role of rods and cones?', model: 'Rods detect dim light and allow vision at night but not colour; cones work in bright light and allow colour vision.', points: ['Rods: dim light (1).', 'Cones: colour (1).'] },
    { id: 'u10-q19', type: 'mcq', codes: ['C10.6'], q: 'A cataract is treated by…', options: ['wearing concave spectacles', 'replacing the cloudy lens with an artificial lens', 'eating more carrots', 'a cornea transplant'], answer: 1, fbOk: 'Correct. The cloudy lens is replaced with an intraocular lens.', fbNo: 'Not quite. Cataract is clouding of the lens, so surgery replaces it with an artificial lens.' },
    { id: 'u10-q20', type: 'short', m: 2, codes: ['C10.6'], ca: true, q: 'How does eye donation help blind people?', model: 'People blind because of a damaged or scarred cornea can see again when a healthy cornea from a donor’s eye is transplanted in place of the damaged one; one donor can help two people.', points: ['Cornea transplant replaces damaged cornea (1).', 'Restores sight; one donor helps two (1).'] }
  ],
  tasks: [],
  revision: { codes: ['C10.1', 'C10.2', 'C10.3', 'C10.4', 'C10.5', 'C10.6'], groups: [
    { h: 'Reflection and TIR', points: ['i = r; same plane.', 'sin C = 1/n: water 48.8°, glass 41.8°, diamond 24.4°.', 'TIR: denser → rarer, i > C. Diamond, mirage, optical fibres.'] },
    { h: 'Dispersion', points: ['VIBGYOR; violet bends most.', 'Rainbow: refraction, dispersion, reflection in drops; Sun behind you.'] },
    { h: 'Lenses', points: ['Convex converges; concave diverges.', 'Convex: object beyond F → real inverted; inside F → virtual upright magnified.', '1/f = 1/u + 1/v; P = 1/f (m), D; convex +, concave −.'] },
    { h: 'Eye', points: ['Cornea, iris, pupil, lens, ciliary muscles, retina, optic nerve.', 'Accommodation; rods (dim), cones (colour).', 'Myopia → concave; hypermetropia → convex; spectacles, contacts, laser.', 'Cataract, cornea injury, night and colour blindness; eye donation.'] }] }
};

IX.u10reflect = {
  title: 'Mirror and normal', code: ['C10.1'], activity: ['C10-A1'], assess: ['C10-S1'],
  goal: 'Change the angle of the incoming ray and compare the two angles; then switch to a rough surface.',
  notice: 'On a smooth mirror r always equals i. On a rough surface each small part has its own normal, so parallel rays scatter.',
  alt: '<p>For any angle of incidence from 0° to 85°, the reflected ray leaves at the same angle on the other side of the normal. On a rough surface parallel rays strike tiny faces at different angles and leave in different directions.</p>',
  init(body) {
    let rough = false;
    body.innerHTML = `${H.seg('rf', [['s', 'Smooth mirror'], ['r', 'Rough surface']], 's')}<div class="sim"></div>`;
    let ang = 40;
    const draw = () => {
      const cx = 260, cy = 230, L = 190, a = ang * Math.PI / 180;
      let s = `<rect x="40" y="${cy}" width="440" height="14" fill="#b9c7d8"/>`;
      if (!rough) { s += `<line x1="${cx}" y1="${cy}" x2="${cx}" y2="30" stroke="var(--mut)" stroke-dasharray="5 5"/><text x="${cx + 4}" y="28" font-size="12" fill="var(--mut)">normal</text>${H.arrow(cx - L * Math.sin(a), cy - L * Math.cos(a), cx, cy, '#d23b2f', 3)}${H.arrow(cx, cy, cx + L * Math.sin(a), cy - L * Math.cos(a), '#d23b2f', 3)}<text x="${cx - 70}" y="${cy - 40}" font-size="14" fill="var(--ink)">i = ${ang}°</text><text x="${cx + 30}" y="${cy - 40}" font-size="14" fill="var(--ink)">r = ${ang}°</text>`; }
      else { for (let k = -2; k <= 2; k++) { const x0 = cx + k * 40, tilt = [18, -25, 8, -14, 30][k + 2] * Math.PI / 180, na = a - 2 * tilt; s += `${H.arrow(x0 - L * Math.sin(a), cy - L * Math.cos(a), x0, cy, '#d23b2f', 2)}${H.arrow(x0, cy, x0 + 150 * Math.sin(na), cy - 150 * Math.cos(na), '#d23b2f', 2)}`; } s += `<path d="M40 ${cy} l20 -6 20 8 20 -5 20 7 20 -8 20 6 20 -7 20 8 20 -6 20 7 20 -8 20 6 20 -7 20 8 20 -6 20 7 20 -8 20 6 20 -7 20 8 20 -6" fill="none" stroke="#7d8da3" stroke-width="3"/>`; }
      H.$('.sim', body).innerHTML = `<svg viewBox="0 0 520 260" role="img" aria-label="${rough ? 'Diffuse' : 'Regular'} reflection at ${ang} degrees">${s}</svg>`;
    };
    H.sliders(body, [{ k: 'i', label: 'Angle of incidence', min: 0, max: 80, step: 5, v: 40, unit: '°' }], v => { ang = v.i; draw(); });
    H.segWire(body, 'rf', v => { rough = v === 'r'; draw(); });
  }
};
IX.u10tir = {
  title: 'Semicircular block: find the critical angle', code: ['C10.2'], activity: ['C10-A2'], assess: ['C10-S1'],
  goal: 'Increase the angle of incidence inside the block until the refracted ray disappears. Try glass, water and diamond.',
  notice: 'The refracted ray bends away from the normal and fades as the reflected ray brightens. Beyond the critical angle, all the light reflects.',
  alt: '<p>For glass (n = 1.50): at i = 30° the ray leaves at 48.6°; at 41.8° it leaves at 90° (critical angle); above 41.8° total internal reflection. Water: C = 48.8°. Diamond: C = 24.4°.</p>',
  init(body) {
    const M = { g: ['Glass', 1.5], w: ['Water', 1.33], d: ['Diamond', 2.42] }; let m = 'g', i = 30;
    body.innerHTML = `${H.seg('tm', Object.keys(M).map(k => [k, M[k][0]]), 'g')}<div class="sim"></div><div class="readout" aria-live="polite"></div>`;
    const draw = () => {
      const n = M[m][1], C = Math.asin(1 / n) * 180 / Math.PI, a = i * Math.PI / 180, cx = 260, cy = 140, R = 120, s = n * Math.sin(a), tir = s >= 1;
      const inx = cx - R * Math.sin(a), iny = cy + R * Math.cos(a);
      let rays = `<line x1="${inx - 40 * Math.sin(a)}" y1="${iny + 40 * Math.cos(a)}" x2="${cx}" y2="${cy}" stroke="#d23b2f" stroke-width="3"/>`;
      const refl = tir ? 1 : Math.min(1, 0.04 + Math.pow(i / C, 6) * 0.9);
      rays += `<line x1="${cx}" y1="${cy}" x2="${cx + (R + 40) * Math.sin(a)}" y2="${cy + (R + 40) * Math.cos(a)}" stroke="#d23b2f" stroke-width="3" opacity="${refl.toFixed(2)}"/>`;
      if (!tir) { const r = Math.asin(s); rays += `<line x1="${cx}" y1="${cy}" x2="${cx + 200 * Math.sin(r)}" y2="${cy - 200 * Math.cos(r)}" stroke="#d23b2f" stroke-width="3" opacity="${(1 - refl * 0.9).toFixed(2)}"/>`; }
      H.$('.sim', body).innerHTML = `<svg viewBox="0 0 520 280" role="img" aria-label="Light in a semicircular ${M[m][0].toLowerCase()} block at ${i} degrees"><path d="M${cx - R} ${cy} A${R} ${R} 0 0 0 ${cx + R} ${cy} Z" fill="${m === 'w' ? '#cfe2ff' : m === 'd' ? '#eef4ff' : '#dfeee6'}" stroke="var(--ink)"/><line x1="${cx}" y1="10" x2="${cx}" y2="270" stroke="var(--mut)" stroke-dasharray="5 5"/><text x="${cx + 6}" y="22" font-size="12" fill="var(--mut)">normal</text><text x="40" y="30" font-size="13" fill="var(--ink)">air</text><text x="40" y="${cy + 30}" font-size="13" fill="var(--ink)">${M[m][0]}</text>${rays}</svg>`;
      H.$('.readout', body).innerHTML = `i = <b>${i}°</b> · critical angle C = <b>${C.toFixed(1)}°</b> · ${tir ? '<b>Total internal reflection</b>' : `refracted at <b>${(Math.asin(s) * 180 / Math.PI).toFixed(1)}°</b>`}`;
    };
    H.sliders(body, [{ k: 'i', label: 'Angle of incidence in the block', min: 0, max: 80, v: 30, unit: '°' }], v => { i = v.i; draw(); });
    H.segWire(body, 'tm', v => { m = v; draw(); });
  }
};
IX.u10fibre = {
  title: 'Light in a bending fibre', code: ['C10.2'], activity: ['C10-A3'], assess: ['C10-S2'],
  goal: 'Change the entry angle and see whether the light stays trapped in the core.',
  notice: 'Light stays inside as long as it meets the core–cladding boundary at more than the critical angle. Too steep an entry and it leaks out.',
  alt: '<p>Core n = 1.48, cladding n = 1.46: critical angle 80.6°. Rays entering within about 14° of the axis stay inside by total internal reflection; steeper rays partly escape at each bounce.</p>',
  init(body) {
    const n1 = 1.48, n2 = 1.46, C = Math.asin(n2 / n1) * 180 / Math.PI;
    body.innerHTML = '<div class="sim"></div><div class="readout" aria-live="polite"></div>';
    H.sliders(body, [{ k: 'a', label: 'Ray angle to the fibre axis inside the core', min: 2, max: 20, v: 6, unit: '°' }], v => {
      const inc = 90 - v.a, ok = inc > C, t = Math.tan(v.a * Math.PI / 180); let x = 20, y = 130, dir = -1, pts = `M${x} ${y}`, leak = '', k = 0;
      while (x < 500 && k < 60) { const nx = x + 50 / t; const cx = Math.min(500, nx); y = 130 + dir * 25 * (cx - x) / (50 / t) + (y - 130); x = cx; pts += ` L${x.toFixed(1)} ${y.toFixed(1)}`; if (!ok && x < 500) { leak += `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x + 30).toFixed(1)}" y2="${(y + dir * 40).toFixed(1)}" stroke="#d23b2f" stroke-width="2" opacity=".6"/>`; } dir *= -1; k++; }
      H.$('.sim', body).innerHTML = `<svg viewBox="0 0 520 260" role="img" aria-label="Optical fibre with ray at ${v.a} degrees"><rect x="10" y="85" width="500" height="90" fill="#e6eef8"/><rect x="10" y="105" width="500" height="50" fill="#cfe2ff"/><text x="14" y="98" font-size="12" fill="var(--mut)">cladding n = 1.46</text><text x="14" y="148" font-size="12" fill="var(--mut)">core n = 1.48</text><path d="${pts}" fill="none" stroke="#d23b2f" stroke-width="2.5" opacity="${ok ? 1 : 0.55}"/>${leak}</svg>`;
      H.$('.readout', body).innerHTML = `Angle at the boundary: <b>${inc.toFixed(1)}°</b> · critical angle <b>${C.toFixed(1)}°</b> · ${ok ? '<b>trapped by total internal reflection</b>' : '<b>leaks out at each bounce</b>'}`;
    });
  }
};
IX.u10prism = {
  title: 'Prism: splitting white light', code: ['C10.3'], activity: ['C10-A4'], assess: ['C10-S3'],
  goal: 'Shine white light into a dense glass prism and change the angle of incidence.',
  notice: 'Each colour has its own refractive index, so each leaves at its own angle. Violet always bends most.',
  alt: '<p>Dense flint glass, 60° prism: refractive index red 1.613, orange 1.617, yellow 1.620, green 1.626, blue 1.633, indigo 1.640, violet 1.650. At 50° incidence, red is deviated about 50.8° and violet about 54.2°.</p>',
  init(body) {
    const Cc = [['Red', 1.613, '#e53935'], ['Orange', 1.617, '#fb8c00'], ['Yellow', 1.62, '#fdd835'], ['Green', 1.626, '#43a047'], ['Blue', 1.633, '#1e88e5'], ['Indigo', 1.64, '#3949ab'], ['Violet', 1.65, '#8e24aa']];
    body.innerHTML = '<div class="sim"></div><div class="readout" aria-live="polite"></div>';
    H.sliders(body, [{ k: 'i', label: 'Angle of incidence', min: 40, max: 75, v: 50, unit: '°' }], v => {
      const A = 60 * Math.PI / 180, P = [[260, 40], [170, 196], [350, 196]], ex = (P[0][0] + P[1][0]) / 2, ey = (P[0][1] + P[1][1]) / 2;
      const n1 = [Math.cos(-150 * Math.PI / 180), Math.sin(-150 * Math.PI / 180)];
      const inDir = 30 * Math.PI / 180 - (v.i * Math.PI / 180); // incoming ray direction relative to x-axis
      const sx = ex - 220 * Math.cos(inDir + 0), sy = ey - 220 * Math.sin(inDir);
      let s = `<polygon points="${P.map(p => p.join(',')).join(' ')}" fill="#e8f2ff" stroke="var(--ink)" stroke-width="2"/><line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${ex}" y2="${ey}" stroke="#fff" stroke-width="5"/><line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${ex}" y2="${ey}" stroke="#999" stroke-width="2"/>`;
      const dev = [];
      Cc.forEach(c => { const i1 = v.i * Math.PI / 180, r1 = Math.asin(Math.sin(i1) / c[1]), r2 = A - r1, s2 = c[1] * Math.sin(r2); if (s2 >= 1) { dev.push(null); return; } const e2 = Math.asin(s2), D = i1 + e2 - A; dev.push(D * 180 / Math.PI); const fx = 300, fy = 118, ang = inDir + D; s += `<line x1="${ex}" y1="${ey}" x2="${fx}" y2="${fy}" stroke="${c[2]}" stroke-width="1.5" opacity=".8"/><line x1="${fx}" y1="${fy}" x2="${(fx + 240 * Math.cos(ang)).toFixed(1)}" y2="${(fy + 240 * Math.sin(ang)).toFixed(1)}" stroke="${c[2]}" stroke-width="3"/>`; });
      H.$('.sim', body).innerHTML = `<svg viewBox="0 0 520 280" role="img" aria-label="White light dispersed by a prism into seven colours"><rect width="520" height="280" fill="#151a24" rx="12"/>${s}</svg>`;
      H.$('.readout', body).innerHTML = dev[0] == null ? 'At this angle the light is totally reflected inside the prism.' : `Deviation: red <b>${dev[0].toFixed(1)}°</b>, violet <b>${dev[6].toFixed(1)}°</b>. Spread between them: <b>${(dev[6] - dev[0]).toFixed(1)}°</b>.`;
    });
  }
};
IX.u10lens = {
  title: 'Ray-diagram simulator', code: ['C10.4'], activity: ['C10-A5', 'C10-A6'], assess: ['C10-S4'],
  goal: 'Choose a convex or concave lens, move the object, and watch the rays and image. Read the image’s position and nature.',
  notice: 'For a convex lens the image flips from real and inverted to virtual and upright as the object crosses F. A concave lens always gives a small, upright, virtual image.',
  alt: '<p>Using 1/f = 1/u + 1/v. Convex f = 10 cm: u = 30 → v = 15, real, inverted, ×0.5; u = 20 → v = 20, same size; u = 15 → v = 30, ×2; u = 10 → image at infinity; u = 5 → v = −10, virtual, upright, ×2. Concave f = −10 cm: u = 30 → v = −7.5, virtual, upright, ×0.25.</p>',
  init(body) {
    let type = 'cx';
    body.innerHTML = `${H.seg('lt', [['cx', 'Convex lens'], ['cc', 'Concave lens']], 'cx')}<div class="sim"></div><div class="sl-h"></div><div class="readout" aria-live="polite"></div>`;
    let u = 30, F = 10;
    const draw = () => {
      const f = type === 'cx' ? F : -F, S = 5.2, X = 300, Y = 150, ho = 38, xo = X - u * S, yo = Y - ho, W = 560;
      const inf = Math.abs(1 / f - 1 / u) < 1e-6, v = inf ? Infinity : 1 / (1 / f - 1 / u), m = -v / u, xi = X + v * S, yi = Y - m * ho, real = v > 0;
      const clipLine = (x1, y1, x2, y2, dash, col) => `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${col || '#d23b2f'}" stroke-width="2"${dash ? ' stroke-dasharray="5 5" opacity=".7"' : ''}/>`;
      const ext = (x1, y1, x2, y2, len) => { const d = Math.hypot(x2 - x1, y2 - y1) || 1; return [x1 + (x2 - x1) / d * len, y1 + (y2 - y1) / d * len]; };
      let r = '';
      r += clipLine(xo, yo, X, yo);
      if (inf) { const e = ext(X, yo, X + f * S, Y, 400); r += clipLine(X, yo, e[0], e[1]); const e2 = ext(xo, yo, X, Y, 600); r += clipLine(xo, yo, e2[0], e2[1], false, '#2f6fd0'); }
      else if (real) { const e = ext(X, yo, xi, yi, 600); r += clipLine(X, yo, e[0], e[1]); const e2 = ext(xo, yo, xi, yi, 900); r += clipLine(xo, yo, e2[0], e2[1], false, '#2f6fd0'); }
      else { const e = ext(xi, yi, X, yo, 900); r += clipLine(X, yo, e[0], e[1]) + clipLine(xi, yi, X, yo, true); const e2 = ext(xo, yo, X, Y, 600); r += clipLine(xo, yo, e2[0], e2[1], false, '#2f6fd0') + clipLine(xi, yi, xo, yo, true, '#2f6fd0'); }
      const lens = type === 'cx' ? `<path d="M${X} ${Y - 95} Q${X + 22} ${Y} ${X} ${Y + 95} Q${X - 22} ${Y} ${X} ${Y - 95}Z" fill="#cfe2ff" stroke="#2f6fd0"/>` : `<path d="M${X - 14} ${Y - 95} H${X + 14} Q${X + 2} ${Y} ${X + 14} ${Y + 95} H${X - 14} Q${X - 2} ${Y} ${X - 14} ${Y - 95}Z" fill="#cfe2ff" stroke="#2f6fd0"/>`;
      const mk = (x, t) => x > 0 && x < W ? `<circle cx="${x}" cy="${Y}" r="3" fill="var(--ink)"/><text x="${x}" y="${Y + 18}" text-anchor="middle" font-size="12" fill="var(--ink)">${t}</text>` : '';
      const img = !inf && xi > -50 && xi < W + 50 && Math.abs(yi - Y) < 400 ? H.arrow(xi, Y, xi, yi, real ? 'var(--acc)' : 'var(--acc)', 3).replace(/stroke-width="3"/, `stroke-width="3"${real ? '' : ' stroke-dasharray="4 4"'}`) : '';
      H.$('.sim', body).innerHTML = `<svg viewBox="0 0 ${W} 300" role="img" aria-label="Ray diagram"><defs><clipPath id="lcp"><rect width="${W}" height="300"/></clipPath></defs><g clip-path="url(#lcp)"><line x1="0" y1="${Y}" x2="${W}" y2="${Y}" stroke="var(--mut)"/>${lens}${mk(X - F * S, 'F')}${mk(X + F * S, 'F')}${mk(X - 2 * F * S, '2F')}${mk(X + 2 * F * S, '2F')}${r}${H.arrow(xo, Y, xo, yo, 'var(--ink)', 3)}${img}</g></svg>`;
      const nat = inf ? 'Image at infinity (rays leave parallel).' : `${real ? 'Real, inverted' : 'Virtual, upright'}, ${Math.abs(m) > 1.02 ? 'magnified' : Math.abs(m) < 0.98 ? 'diminished' : 'same size'} (× ${Math.abs(m).toFixed(2)})`;
      H.$('.readout', body).innerHTML = `u = <b>${u} cm</b> · f = <b>${f > 0 ? '+' : ''}${f} cm</b> · v = <b>${inf ? '∞' : (real ? '+' : '') + v.toFixed(1) + ' cm'}</b>${inf ? '' : real ? ' (other side)' : ' (same side as object)'}<br>${nat}`;
    };
    H.sliders(H.$('.sl-h', body), [{ k: 'u', label: 'Object distance u', min: 3, max: 50, v: 30, unit: 'cm' }, { k: 'f', label: 'Focal length (size)', min: 6, max: 16, v: 10, unit: 'cm' }], v => { u = v.u; F = v.f; draw(); });
    H.segWire(body, 'lt', v => { type = v; draw(); });
  }
};
IX.u10power = {
  title: 'Curvature, focal length and power', code: ['C10.5'], activity: ['C10-A7'], assess: ['C10-S5'],
  goal: 'Make the lens more or less curved and read its focal length and power.',
  notice: 'A smaller radius of curvature means a more curved lens, a shorter focal length and a bigger power.',
  alt: '<p>For a thin glass lens (n = 1.5) with two equal surfaces of radius R, f = R. R = 50 cm: f = 50 cm, P = 2 D. R = 25 cm: P = 4 D. R = 10 cm: P = 10 D. Concave lenses have negative power.</p>',
  init(body) {
    let type = 'cx';
    body.innerHTML = `${H.seg('pw', [['cx', 'Convex'], ['cc', 'Concave']], 'cx')}<div class="sim"></div><div class="readout" aria-live="polite"></div><div class="sl-h"></div>`;
    let R = 25;
    const draw = () => { const f = R * (type === 'cx' ? 1 : -1), P = 100 / f, b = 70 * 70 / (R * 6), X = 140; const lens = type === 'cx' ? `<path d="M${X} 50 Q${X + b} 130 ${X} 210 Q${X - b} 130 ${X} 50Z" fill="#cfe2ff" stroke="#2f6fd0" stroke-width="2"/>` : `<path d="M${X - 10 - b / 2} 50 H${X + 10 + b / 2} Q${X + 10 - b / 2} 130 ${X + 10 + b / 2} 210 H${X - 10 - b / 2} Q${X - 10 + b / 2} 130 ${X - 10 - b / 2} 50Z" fill="#cfe2ff" stroke="#2f6fd0" stroke-width="2"/>`; const fx = X + f * 4; let rays = ''; [-50, -25, 25, 50].forEach(dy => { rays += `<line x1="20" y1="${130 + dy}" x2="${X}" y2="${130 + dy}" stroke="#d23b2f" stroke-width="2"/>`; if (type === 'cx') rays += `<line x1="${X}" y1="${130 + dy}" x2="${X + (fx - X) * 2}" y2="${130 - dy}" stroke="#d23b2f" stroke-width="2"/>`; else { const k = 300 / (X - fx); rays += `<line x1="${X}" y1="${130 + dy}" x2="${X + 300}" y2="${130 + dy + dy * k / 1}" stroke="#d23b2f" stroke-width="2"/><line x1="${X}" y1="${130 + dy}" x2="${fx}" y2="130" stroke="#d23b2f" stroke-dasharray="4 4" opacity=".6"/>`; } }); H.$('.sim', body).innerHTML = `<svg viewBox="0 0 520 260" role="img" aria-label="${type === 'cx' ? 'Convex' : 'Concave'} lens of power ${P.toFixed(1)} dioptres"><line x1="0" y1="130" x2="520" y2="130" stroke="var(--mut)"/>${rays}${lens}${fx > 0 && fx < 520 ? `<circle cx="${fx}" cy="130" r="4" fill="var(--acc)"/><text x="${fx}" y="152" text-anchor="middle" font-size="12" fill="var(--acc)">F</text>` : ''}</svg>`; H.$('.readout', body).innerHTML = `Radius of curvature <b>${R} cm</b> → focal length <b>${f > 0 ? '+' : ''}${f} cm</b> → power P = 1/${(f / 100).toFixed(2)} m = <b>${P > 0 ? '+' : ''}${P.toFixed(1)} D</b>`; };
    H.sliders(H.$('.sl-h', body), [{ k: 'r', label: 'Radius of curvature of each surface', min: 10, max: 60, step: 5, v: 25, unit: 'cm' }], v => { R = v.r; draw(); });
    H.segWire(body, 'pw', v => { type = v; draw(); });
  }
};
IX.u10eye = {
  title: 'Accommodation: focusing near and far', code: ['C10.6'], activity: ['C10-A8'], assess: ['C10-S6'],
  goal: 'Move the object nearer and watch the ciliary muscles and lens change to keep the image on the retina.',
  notice: 'For far objects the lens is thin; for near objects it bulges. Below about 25 cm even a young eye cannot bulge enough.',
  alt: '<p>Object at 6 m or farther: ciliary muscles relaxed, lens thin, power about 60 D in total for the eye. Object at 25 cm: muscles contracted, lens fatter, total power about 64 D. Closer than about 25 cm (near point) the image falls behind the retina and looks blurred.</p>',
  init(body) {
    body.innerHTML = '<div class="sim"></div><div class="readout" aria-live="polite"></div>';
    H.sliders(body, [{ k: 'd', label: 'Object distance', min: 10, max: 600, step: 5, v: 600, unit: 'cm' }], v => {
      const d = v.d, need = 100 / 2.2 + 100 / d, have = Math.min(need, 100 / 2.2 + 4), fat = (have - 45.45) / 4, blur = need > have + 0.1, LX = 150, RX = 370, focusX = blur ? RX + (need - have) * 18 : RX;
      const objX = Math.max(10, LX - Math.min(130, d / 600 * 130));
      let rays = ''; [-36, 36].forEach(dy => { const sx = d >= 600 ? 10 : objX; const sy = d >= 600 ? 130 + dy : 130; rays += `<line x1="${sx}" y1="${sy}" x2="${LX}" y2="${130 + dy}" stroke="#d23b2f" stroke-width="2"/><line x1="${LX}" y1="${130 + dy}" x2="${focusX}" y2="130" stroke="#d23b2f" stroke-width="2"/>`; });
      H.$('.sim', body).innerHTML = `<svg viewBox="0 0 520 260" role="img" aria-label="Eye focusing an object at ${d} centimetres"><ellipse cx="260" cy="130" rx="120" ry="105" fill="#fff8f3" stroke="var(--ink)" stroke-width="2"/><path d="M${RX - 8} 50 A120 105 0 0 1 ${RX - 8} 210" fill="none" stroke="#c23b3b" stroke-width="6"/><text x="${RX + 10}" y="64" font-size="12" fill="var(--ink)">retina</text><ellipse cx="${LX}" cy="130" rx="${8 + fat * 10}" ry="40" fill="#cfe2ff" stroke="#2f6fd0"/><text x="${LX}" y="186" text-anchor="middle" font-size="12" fill="var(--ink)">lens</text><path d="M${LX} 88 L${LX - 20} 50 M${LX} 172 L${LX - 20} 210" stroke="${fat > 0.5 ? 'var(--acc)' : 'var(--mut)'}" stroke-width="4"/><text x="${LX - 70}" y="44" font-size="12" fill="var(--ink)">ciliary muscle ${fat > 0.5 ? 'contracted' : 'relaxed'}</text>${d < 600 ? H.arrow(objX, 130, objX, 100, 'var(--ink)', 3) : ''}${rays}${blur ? `<circle cx="${RX - 6}" cy="130" r="${Math.min(20, (focusX - RX) / 3)}" fill="#d23b2f" opacity=".3"/>` : ''}</svg>`;
      H.$('.readout', body).innerHTML = `Lens ${fat > 0.5 ? 'fatter (more power)' : 'thin (less power)'} · ${blur ? '<b>Too close: image falls behind the retina, blurred</b>' : '<b>Sharp image on the retina</b>'}`;
    });
  }
};
IX.u10defects = {
  title: 'Short and long sight: see and correct', code: ['C10.6'], activity: ['C10-A8'], assess: ['C10-S6'],
  goal: 'Choose an eye and a distance, then add the correcting lens.',
  notice: 'A myopic eye focuses far objects too soon; a concave lens spreads the rays a little first. A hypermetropic eye focuses near objects too late; a convex lens helps it converge.',
  alt: '<p>Myopia, far object: image in front of the retina, blurred; with a concave lens, sharp. Hypermetropia, near object: image behind the retina, blurred; with a convex lens, sharp. Normal eye: sharp at both distances.</p>',
  init(body) {
    let eye = 'my', dist = 'far', fix = false;
    body.innerHTML = `${H.seg('ey', [['n', 'Normal eye'], ['my', 'Myopic eye'], ['hy', 'Hypermetropic eye']], eye)} ${H.seg('ds', [['far', 'Far object'], ['near', 'Near object (25 cm)']], dist)}<div class="ctl"><button type="button" class="btn" data-fix aria-pressed="false">Add correcting lens</button></div><div class="sim"></div><p class="info" aria-live="polite"></p>`;
    const draw = () => {
      const LX = 170, RX = eye === 'my' ? 400 : eye === 'hy' ? 340 : 370; let fx = eye === 'my' ? (dist === 'far' ? 355 : 385) : eye === 'hy' ? (dist === 'near' ? 380 : 340) : 370;
      const bad = Math.abs(fx - RX) > 8; if (fix && bad) fx = RX;
      const L = fix && eye !== 'n' ? (eye === 'my' ? `<path d="M80 80 H100 Q92 130 100 180 H80 Q88 130 80 80Z" fill="#e3f0ff" stroke="#2f6fd0"/>` : `<path d="M90 80 Q104 130 90 180 Q76 130 90 80Z" fill="#e3f0ff" stroke="#2f6fd0"/>`) : '';
      let rays = ''; [-40, 40].forEach(dy => { const sx = dist === 'far' ? 10 : 30, sy = dist === 'far' ? 130 + dy : 130; rays += `<line x1="${sx}" y1="${sy}" x2="${LX}" y2="${130 + dy}" stroke="#d23b2f" stroke-width="2"/><line x1="${LX}" y1="${130 + dy}" x2="${fx + (fx - LX) * 0.25}" y2="${130 - dy * 0.25}" stroke="#d23b2f" stroke-width="2"/>`; });
      H.$('.sim', body).innerHTML = `<svg viewBox="0 0 520 260" role="img" aria-label="Eye diagram"><ellipse cx="${(LX + RX) / 2 + 10}" cy="130" rx="${(RX - LX) / 2 + 20}" ry="100" fill="#fff8f3" stroke="var(--ink)" stroke-width="2"/><line x1="${RX}" y1="70" x2="${RX}" y2="190" stroke="#c23b3b" stroke-width="5"/><ellipse cx="${LX}" cy="130" rx="12" ry="44" fill="#cfe2ff" stroke="#2f6fd0"/>${L}${rays}<circle cx="${fx}" cy="130" r="4" fill="var(--acc)"/>${dist === 'near' ? H.arrow(30, 130, 30, 100, 'var(--ink)', 3) : ''}</svg>`;
      const ok = !bad || fix;
      H.$('.info', body).innerHTML = ok ? (bad ? `Corrected with a <b>${eye === 'my' ? 'concave' : 'convex'} lens</b>: the image now falls on the retina.` : 'The image falls on the retina: <b>clear vision</b>.') : `<b>Blurred</b>: the image forms ${fx < RX ? 'in front of' : 'behind'} the retina because the eyeball is ${eye === 'my' ? 'too long or the lens too strong' : 'too short or the lens too weak'}.`;
      H.$('[data-fix]', body).setAttribute('aria-pressed', String(fix));
    };
    H.segWire(body, 'ey', v => { eye = v; fix = false; draw(); }); H.segWire(body, 'ds', v => { dist = v; fix = false; draw(); });
    body.addEventListener('click', e => { if (e.target.closest('[data-fix]')) { fix = !fix; draw(); } }); draw();
  }
};
/* ==================== UNIT 10 END ==================== */
