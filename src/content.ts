import additionalNotes from './additional-notes.json'

export interface Question {
  id: string
  text: string
  marks: number
  priority: 1 | 2 | 3
  answer: string
}

export interface Unit {
  id: string
  title: string
  noteId?: string
  resources?: { title: string; fileName: string }[]
  questions: Question[]
}

export interface Note {
  id: string
  title: string
  fileName: string
  pageCount?: number
  topicId?: string
}

export interface Subject {
  id: string
  name: string
  notes: Note[]
  units: Unit[]
}

export const subjects: Subject[] = [
  {
    id: 'physics',
    name: 'Physics',
    notes: [
      {
        id: 'wave-optics-notes',
        title: 'Unit 1: Wave Optics',
        fileName: 'unit1- wave optics (1).pdf',
        pageCount: 18,
        topicId: 'wave-optics',
      },
      {
        id: 'wave-optics-continued-notes',
        title: 'Unit 1: Wave Optics (continued)',
        fileName: 'unit 1 (continue) (1).pdf',
        topicId: 'wave-optics',
      },
      {
        id: 'laser-notes',
        title: 'Unit 2: Laser',
        fileName: 'Unit 2 - Laser (1).pdf',
        pageCount: 14,
        topicId: 'laser',
      },
    ],
    units: [
      {
        id: 'wave-optics',
        title: 'Unit 1: Wave optics',
        noteId: 'wave-optics-notes',
        questions: [
          {
            id: 'wavefront',
            text: 'State Huygens’ principle and explain how a wavefront propagates.',
            marks: 4,
            priority: 3,
            answer: 'Every point on a wavefront acts as a source of secondary wavelets. The new wavefront is the forward envelope of these wavelets.',
          },
          {
            id: 'youngs-fringe',
            text: 'Obtain the expression for fringe width in Young’s double-slit experiment.',
            marks: 5,
            priority: 3,
            answer: 'For slit separation d, screen distance D and wavelength λ, the fringe width is β = λD/d.',
          },
          {
            id: 'coherent',
            text: 'What are coherent sources? Why are they needed for sustained interference?',
            marks: 2,
            priority: 2,
            answer: 'Coherent sources have the same frequency and a constant phase difference. This keeps the positions of constructive and destructive interference stable.',
          },
          {
            id: 'diffraction',
            text: 'Distinguish between interference and diffraction.',
            marks: 3,
            priority: 1,
            answer: 'Interference is typically produced by waves from separate coherent sources. Diffraction is the spreading and superposition of wavelets from different parts of the same wavefront.',
          },
        ],
      },
      {
        id: 'laser',
        title: 'Unit 2: Laser',
        noteId: 'laser-notes',
        questions: [
          {
            id: 'laser-properties',
            text: 'List the main properties of laser light.',
            marks: 3,
            priority: 2,
            answer: 'Laser light is highly monochromatic, coherent, directional and intense.',
          },
          {
            id: 'stimulated-emission',
            text: 'Explain stimulated emission of radiation.',
            marks: 4,
            priority: 3,
            answer: 'An incident photon can cause an excited atom to emit a second photon identical in energy, phase, direction and polarization.',
          },
          {
            id: 'population-inversion',
            text: 'Define population inversion and state why it is required in a laser.',
            marks: 2,
            priority: 3,
            answer: 'Population inversion occurs when more atoms occupy an excited energy state than a lower one. It allows stimulated emission to exceed absorption.',
          },
          {
            id: 'ruby-laser',
            text: 'Describe the construction and working of a ruby laser.',
            marks: 5,
            priority: 1,
            answer: 'A ruby laser uses a chromium-doped ruby rod between a fully reflecting and a partially reflecting mirror. Flash-lamp pumping creates population inversion; stimulated emission produces a pulsed red beam.',
          },
        ],
      },
      {
        id: 'quantum-physics',
        title: 'Unit 3: Quantum Physics',
        resources: [
          {
            title: 'Quantum Physics Revision Pack',
            fileName: 'Quantum_Physics_Revision_Pack.pdf',
          },
        ],
        questions: [
          {
            id: 'schrodinger-time-independent',
            text: 'Derive the time-independent Schrödinger wave equation.',
            marks: 10,
            priority: 3,
            answer: 'Start from the general wave equation, separate the wave function into spatial and time parts, and use ω = 2πν, u = νλ, de-Broglie relation λ = h/p and E = p²/2m + V. The result is −(ħ²/2m)∇²ψ + Vψ = Eψ.',
          },
          {
            id: 'particle-in-rigid-box',
            text: 'Obtain the normalized wave function and energy eigenvalues of a particle in a one-dimensional rigid box.',
            marks: 10,
            priority: 3,
            answer: 'For a box 0 < x < L with V = 0 inside and V = ∞ outside, ψ(0) = ψ(L) = 0. Solving −(ħ²/2m)d²ψ/dx² = Eψ gives ψn(x) = √(2/L) sin(nπx/L) and En = n²h²/(8mL²), where n = 1, 2, 3, …',
          },
          {
            id: 'de-broglie-wavelength',
            text: 'State de-Broglie’s hypothesis and derive the wavelength of an electron accelerated through V volts.',
            marks: 8,
            priority: 3,
            answer: 'Moving matter is associated with λ = h/p = h/mv. For an electron accelerated through V volts, eV = p²/2m and p = √(2meV), giving λ = h/√(2meV) = 12.27/√V Å.',
          },
          {
            id: 'stm',
            text: 'Explain the principle, construction and working of a scanning tunneling microscope. Also state its two modes.',
            marks: 10,
            priority: 3,
            answer: 'An STM uses quantum tunneling through a vacuum gap of about 1 nm. A sharp conducting tip, piezoelectric scanner, bias voltage, current amplifier and feedback system maintain and measure the distance. Constant-height mode keeps tip height fixed and measures current variation; constant-current mode keeps tunneling current fixed and measures tip movement.',
          },
          {
            id: 'quantum-tunneling',
            text: 'What is quantum tunneling? Explain tunneling in α-decay.',
            marks: 8,
            priority: 3,
            answer: 'A particle can penetrate a potential barrier even when its energy E is less than the barrier height V0 because the wave function decays inside but remains non-zero beyond it. In α-decay, an α-particle in the nucleus has a small probability of leaking through the Coulomb–nuclear barrier, explaining nuclear disintegration.',
          },
          {
            id: 'wave-function',
            text: 'What is a wave function? Explain the significance of ψ and |ψ|² and list the conditions for a well-behaved wave function.',
            marks: 6,
            priority: 3,
            answer: 'ψ is the probability amplitude associated with matter waves. It is generally complex and has no direct observable meaning, while |ψ|² gives probability density. A well-behaved ψ must be finite, single-valued, continuous and normalizable with ∫|ψ|²dV = 1.',
          },
          {
            id: 'quantum-computing',
            text: 'Explain qubits, superposition and entanglement in quantum computing.',
            marks: 8,
            priority: 2,
            answer: 'A qubit is a quantum system that can represent 0, 1 or a linear combination of both. Superposition lets n qubits represent 2n states simultaneously. Entanglement creates correlated qubit states such that measuring one particle determines the state of its correlated partner.',
          },
          {
            id: 'classical-vs-quantum',
            text: 'Compare classical and quantum computing and state applications of quantum computing.',
            marks: 5,
            priority: 2,
            answer: 'Classical computers use binary 0/1 bits and transistors, while quantum computers use qubits and probabilities. Quantum systems can process superposed states and are useful in artificial intelligence, drug design, financial optimization, material science, logistics and cybersecurity.',
          },
        ],
      },
    ],
  },
  {
    id: 'c-programming',
    name: 'C Programming',
    notes: [
      {
        id: 'programming-basics-notes',
        title: 'Unit 1: Programming basics',
        fileName: 'Unit 1 notes _CPC.docx.pdf',
        pageCount: 22,
        topicId: 'programming-basics',
      },
      {
        id: 'operators-notes',
        title: 'Unit 2: Operators',
        fileName: 'Unit 2 Operators.docx',
        pageCount: 16,
        topicId: 'operators',
      },
    ],
    units: [
      {
        id: 'programming-basics',
        title: 'Unit 1: Programming basics',
        noteId: 'programming-basics-notes',
        questions: [
          {
            id: 'algorithm',
            text: 'Define an algorithm and list two characteristics of a good algorithm.',
            marks: 3,
            priority: 2,
            answer: 'An algorithm is a finite sequence of unambiguous steps for solving a problem. It should be definite and terminate, and its steps should be effective.',
          },
          {
            id: 'c-program',
            text: 'Write the general structure of a C program.',
            marks: 4,
            priority: 3,
            answer: 'A C program commonly contains documentation, preprocessor directives, global declarations, the main function, local declarations, executable statements and user-defined functions.',
          },
          {
            id: 'data-types',
            text: 'Explain the basic data types available in C.',
            marks: 4,
            priority: 2,
            answer: 'C provides char for characters, int for integers, float and double for real numbers, and void for no value. Integer and floating types have modifiers such as short, long, signed and unsigned.',
          },
          {
            id: 'format-specifiers',
            text: 'What is the purpose of format specifiers in input and output functions?',
            marks: 2,
            priority: 1,
            answer: 'Format specifiers tell functions such as printf and scanf how to interpret or display a value, for example %d for an integer and %f for a floating-point value.',
          },
        ],
      },
      {
        id: 'operators',
        title: 'Unit 2: Operators',
        noteId: 'operators-notes',
        questions: [
          {
            id: 'operator-types',
            text: 'Classify the operators available in C with examples.',
            marks: 5,
            priority: 2,
            answer: 'Common groups include arithmetic (+), relational (<), logical (&&), assignment (=), increment/decrement (++), bitwise (&), conditional (?:) and special operators such as sizeof.',
          },
          {
            id: 'precedence',
            text: 'What is operator precedence? Give one example.',
            marks: 3,
            priority: 3,
            answer: 'Precedence determines which operator is evaluated first. In 2 + 3 * 4, multiplication has higher precedence, so the result is 14.',
          },
          {
            id: 'logical-operators',
            text: 'Explain the logical AND and logical OR operators.',
            marks: 3,
            priority: 2,
            answer: 'The && operator is true only when both operands are true. The || operator is true when at least one operand is true. Both use short-circuit evaluation.',
          },
          {
            id: 'increment',
            text: 'Differentiate between pre-increment and post-increment.',
            marks: 2,
            priority: 1,
            answer: 'Pre-increment (++i) increments before its value is used in the expression. Post-increment (i++) uses the current value first, then increments.',
          },
        ],
      },
      {
        id: 'control-flow',
        title: 'Unit 3: Control Flow',
        noteId: 'control-flow-notes',
        resources: [
          {
            title: 'Unit 3: Practice Program',
            fileName: 'Unit 3_Practice program.docx',
          },
          {
            title: 'Unit 3 Assignment',
            fileName: 'Assignment_Unit 3.docx',
          },
          {
            title: 'Unit 3 Practice Questions',
            fileName: 'Practice Questions_Unit 3.docx',
          },
        ],
        questions: [],
      },
    ],
  },
  {
    id: 'bee',
    name: 'BEE',
    notes: [
      {
        id: 'bee-handbook',
        title: 'BEE Handbook',
        fileName: 'FEE-BEE Handbook - RSG - FEBTech 2026 - Circulation.pdf',
        topicId: 'electrical-basics',
      },
    ],
    units: [
      {
        id: 'electrical-basics',
        title: 'Unit 1: Electrical basics',
        noteId: 'bee-handbook',
        questions: [
          {
            id: 'ohms-law',
            text: 'State Ohm’s law and write its mathematical form.',
            marks: 2,
            priority: 3,
            answer: 'At constant temperature, current through a conductor is directly proportional to the voltage across it. V = IR.',
          },
          {
            id: 'kirchhoff-laws',
            text: 'State Kirchhoff’s current law and voltage law.',
            marks: 4,
            priority: 3,
            answer: 'KCL: the algebraic sum of currents at a node is zero. KVL: the algebraic sum of voltages around a closed loop is zero.',
          },
          {
            id: 'power-factor',
            text: 'Define power factor in an AC circuit.',
            marks: 2,
            priority: 2,
            answer: 'Power factor is the ratio of real power to apparent power. For a sinusoidal circuit, it equals cos φ, where φ is the phase angle between voltage and current.',
          },
          {
            id: 'series-resistors',
            text: 'How do you calculate the equivalent resistance of resistors in series?',
            marks: 2,
            priority: 1,
            answer: 'Add the individual resistances: Rₑq = R₁ + R₂ + … + Rₙ.',
          },
        ],
      },
      {
        id: 'dc-circuits',
        title: 'Unit 2: DC circuits',
        noteId: 'bee-handbook',
        questions: [
          {
            id: 'thevenin',
            text: 'State Thevenin’s theorem for a linear network.',
            marks: 4,
            priority: 3,
            answer: 'Any linear two-terminal network can be replaced by an equivalent voltage source in series with a resistance, as seen from the terminals.',
          },
          {
            id: 'nodal-analysis',
            text: 'Outline the steps used in nodal analysis.',
            marks: 5,
            priority: 2,
            answer: 'Choose a reference node, assign voltages to the remaining nodes, apply KCL at each non-reference node, express branch currents using node voltages, then solve the simultaneous equations.',
          },
          {
            id: 'series-parallel',
            text: 'Find the equivalent resistance of a series-parallel resistor network.',
            marks: 3,
            priority: 2,
            answer: 'Reduce parallel groups using 1/Rₑq = Σ(1/Rᵢ), reduce series groups using Rₑq = ΣRᵢ, and repeat until one equivalent resistance remains.',
          },
          {
            id: 'maximum-power',
            text: 'State the maximum power transfer condition for a DC network.',
            marks: 2,
            priority: 1,
            answer: 'Maximum power is delivered to the load when its resistance equals the Thevenin resistance of the source network.',
          },
        ],
      },
    ],
  },
  {
    id: 'mathematics-1',
    name: 'MATHEMATICS -1',
    notes: [],
    units: [],
  },
  {
    id: 'engineering-drawing',
    name: 'Engineering Drawing (ED)',
    notes: [],
    units: [],
  },
]

const notesBySubject: Record<string, Note[]> = additionalNotes

for (const subject of subjects) {
  subject.notes.push(...(notesBySubject[subject.id] ?? []))
}
