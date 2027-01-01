export const units = [
  {
    id: 1,
    slug: 'electricity',
    title: 'Electricity Fundamentals',
    coverWord: 'SPARK',
    kicker: 'What is actually moving inside a wire?',
    purpose: 'Meet electricity without needing any previous technical knowledge.',
    cover: { bg: '#344AC4', ink: '#F0EDE4', accent: '#C6FF3D', art: 'electron' },
    coverLines: ['Electrons, explained', "Ohm's law in 60 seconds", 'Why rubber keeps you safe'],
    lessons: ['1.1', '1.2', '1.3'],
  },
  {
    id: 2,
    slug: 'components',
    title: 'Circuit Components',
    coverWord: 'PARTS',
    kicker: 'The tiny parts that make every gadget work.',
    purpose: 'Get to know the physical components that make electrical systems work.',
    cover: { bg: '#E74132', ink: '#111111', accent: '#F0EDE4', art: 'led' },
    coverLines: ["Don't fry the LED", 'Batteries: know your + from −', 'The humble switch'],
    lessons: ['2.1', '2.2', '2.3'],
  },
  {
    id: 3,
    slug: 'circuit-design',
    title: 'Circuit Design',
    coverWord: 'LOOPS',
    kicker: 'Series, parallel and the art of the closed loop.',
    purpose: 'Design circuits, predict how they behave and fix the ones that don’t work.',
    cover: { bg: '#C6FF3D', ink: '#111111', accent: '#F500A5', art: 'bulbs' },
    coverLines: ['Series vs. parallel: the showdown', 'Why one dead bulb kills the string', 'Troubleshooting 101'],
    lessons: ['3.1', '3.2', '3.3', '3.4'],
  },
  {
    id: 4,
    slug: 'digital',
    title: 'Digital Electronics',
    coverWord: '1010',
    kicker: 'How on and off becomes everything.',
    purpose: 'Discover how simple on/off signals let computers count, decide and think.',
    cover: { bg: '#111111', ink: '#C6FF3D', accent: '#F500A5', art: 'binary' },
    coverLines: ['Count like a computer', 'AND, OR, NOT: the logic trio', 'The switch that changed the world'],
    lessons: ['4.1', '4.2', '4.3'],
  },
  {
    id: 5,
    slug: 'hardware',
    title: 'Computer Hardware',
    coverWord: 'INSIDE',
    kicker: 'Open the case. Meet the crew.',
    purpose: 'Explore what’s inside a computer and what every part is responsible for.',
    cover: { bg: '#F500A5', ink: '#111111', accent: '#C6FF3D', art: 'motherboard' },
    coverLines: ['A motherboard, mapped', 'CPU vs. RAM: who does what?', 'Will it fit? The compatibility guide'],
    lessons: ['5.1', '5.2', '5.3', '5.4'],
  },
  {
    id: 6,
    slug: 'challenges',
    title: 'Engineering Challenges',
    coverWord: 'BUILD',
    kicker: 'Put it all together. Then fix it.',
    purpose: 'Use everything you’ve learned to build, repair and rescue real machines.',
    cover: { bg: '#F0EDE4', ink: '#111111', accent: '#E74132', art: 'tower' },
    coverLines: ['Build your first PC', 'Doctor, my computer won’t boot', 'The final mission'],
    lessons: ['6.1', '6.2', '6.3'],
  },
  {
    id: 7,
    slug: 'free-play',
    title: 'Free Play Labs',
    coverWord: 'LAB',
    kicker: 'No rules. No grades. Just experiments.',
    purpose: 'Open-ended labs, the Component Museum and daily Case Files.',
    cover: { bg: '#E74132', ink: '#F0EDE4', accent: '#344AC4', art: 'wave' },
    coverLines: ['Circuit Playground', 'Synthesizer Sound Lab', 'The Component Museum'],
    lessons: [],
    special: true,
  },
];

export const lessons = {
  '1.1': {
    id: '1.1',
    unit: 1,
    title: 'What is electricity?',
    headline: 'Electricity is charge on the move.',
    art: 'electron',
    reading: [
      {
        h: 'Everything is made of charge',
        p: 'All matter is built from atoms. Atoms contain protons (positive charge) in the middle and electrons (negative charge) around the outside. Most of the time the positives and negatives balance out, so objects feel “neutral”.',
      },
      {
        h: 'Some electrons like to wander',
        p: 'In metals like copper, some outer electrons are only loosely held. They can drift from atom to atom. When many of them drift in the same direction, we get an electric current — the rate at which charge flows.',
      },
      {
        h: 'Conductors vs. insulators',
        p: 'A conductor (copper, aluminum, gold) lets charge move relatively easily. An insulator (rubber, plastic, glass) strongly resists it. That’s why wires are copper on the inside and plastic on the outside: the copper carries the current and the plastic keeps it away from your fingers.',
      },
      {
        h: 'A surprising fact',
        p: 'Electrons in a wire drift surprisingly slowly — often less than a millimetre per second! A light turns on instantly because the push (the electric field) travels through the wire almost at the speed of light, nudging every electron at once.',
      },
    ],
    keyIdeas: ['Charge comes in + and −', 'Current = flow of charge', 'Conductors carry current, insulators block it'],
    vocab: [
      ['Electron', 'A negatively charged particle'],
      ['Conductor', 'A material through which electric charge can move relatively easily'],
      ['Insulator', 'A material that strongly resists electric charge movement'],
      ['Current', 'The rate at which electric charge flows'],
    ],
    experiment: {
      key: 'electron-flow',
      code: 'EXPERIMENT 001 / ELECTRON FLOW',
      title: 'Watch the electrons drift.',
      goal: 'Select a conductor and show the difference between an open circuit and a powered circuit.',
    },
    quizFocus: 'Electric charge, conductor identification and current.',
  },
  '1.2': {
    id: '1.2',
    unit: 1,
    title: 'Voltage, current and resistance',
    headline: 'Push, flow and resistance: the big three.',
    art: 'sliders',
    reading: [
      {
        h: 'Voltage is the push',
        p: 'Voltage (measured in volts, V) is the electrical “pressure” difference between two points. A battery creates a voltage between its terminals that pushes charge around a circuit. More volts = a harder push.',
      },
      {
        h: 'Current is the flow',
        p: 'Current (measured in amperes or amps, A) is how much charge passes a point every second. Small electronics often use milliamps (mA): 1 A = 1,000 mA.',
      },
      {
        h: 'Resistance is the opposition',
        p: 'Resistance (measured in ohms, Ω) is how strongly something opposes current. A thin, long wire has more resistance than a short, thick one. Resistors are parts made on purpose to add a precise amount of resistance.',
      },
      {
        h: 'The water-pipe model',
        p: 'Imagine water in a pipe: voltage is the water pressure, current is how much water flows per second, and resistance is how narrow the pipe is. Increase the pressure and more water flows. Narrow the pipe and less flows. It’s only a model — but a very useful one.',
      },
    ],
    keyIdeas: ['More voltage → more current', 'More resistance → less current', '1 A = 1,000 mA'],
    vocab: [
      ['Voltage', 'The electrical push (potential difference) between two points'],
      ['Current', 'How much charge flows past a point each second'],
      ['Resistance', 'Opposition to the flow of current'],
      ['Ampere', 'The unit of current (A)'],
      ['Volt', 'The unit of voltage (V)'],
      ['Ohm', 'The unit of resistance (Ω)'],
    ],
    experiment: {
      key: 'vir-lab',
      code: 'EXPERIMENT 002 / ADJUSTABLE CIRCUIT',
      title: 'Turn the knobs. Watch the flow.',
      goal: 'Show that increasing voltage increases current, and increasing resistance decreases current.',
    },
    quizFocus: 'Relationships between voltage, current and resistance.',
  },
  '1.3': {
    id: '1.3',
    unit: 1,
    title: "Ohm's law",
    headline: 'V = I × R. One equation, endless circuits.',
    art: 'formula',
    reading: [
      {
        h: 'The most useful equation in electronics',
        p: "Ohm's law connects the big three: V = I × R. Voltage equals current times resistance. If you know any two, you can calculate the third.",
      },
      {
        h: 'Three ways to write it',
        p: 'V = I × R finds voltage. I = V ÷ R finds current. R = V ÷ I finds resistance. A handy trick is the “VIR triangle”: cover the one you want, and the other two show you what to do.',
      },
      {
        h: 'Watch your units',
        p: 'Ohm’s law works in volts, amps and ohms. If a problem gives you milliamps, convert first: 30 mA = 0.030 A. Example: a 9 V battery across 300 Ω gives I = 9 ÷ 300 = 0.03 A = 30 mA.',
      },
      {
        h: 'Where it breaks down',
        p: 'Ohm’s law describes “ohmic” parts like resistors really well. Some parts — LEDs, bulbs as they heat up, transistors — don’t follow it perfectly. Engineers still start with Ohm’s law and then adjust.',
      },
    ],
    keyIdeas: ['V = I × R', 'I = V ÷ R', 'Convert mA to A before calculating'],
    vocab: [
      ["Ohm's law", 'The rule V = I × R that links voltage, current and resistance'],
      ['Voltage', 'Equal to current multiplied by resistance'],
      ['Resistance', 'Equal to voltage divided by current'],
      ['Current', 'Equal to voltage divided by resistance'],
    ],
    experiment: {
      key: 'ohms-law',
      code: 'EXPERIMENT 003 / TARGET CURRENT',
      title: 'Make it flow.',
      goal: 'Solve two randomly generated target-current challenges.',
    },
    quizFocus: 'Formula application and unit conversion.',
  },

  '2.1': {
    id: '2.1',
    unit: 2,
    title: 'Batteries and power sources',
    headline: 'Every circuit needs a push. Pick the right one.',
    art: 'battery',
    reading: [
      {
        h: 'What a battery does',
        p: 'A battery turns stored chemical energy into electrical energy. It has two terminals: positive (+) and negative (−). The voltage between them pushes current out of one terminal, through your circuit, and back into the other.',
      },
      {
        h: 'Polarity matters',
        p: 'Polarity means which side is + and which is −. Many devices — especially ones with LEDs, motors that spin one way, or chips — must be connected with the correct polarity or they won’t work (or can be damaged).',
      },
      {
        h: 'DC vs. AC',
        p: 'Batteries supply DC (direct current): the current flows in one direction. Wall outlets supply AC (alternating current): the direction flips back and forth many times per second (50 or 60 times, depending on the country). Phone chargers convert AC from the wall into the DC your phone needs.',
      },
      {
        h: 'Matching voltage',
        p: 'Devices are designed for a specific voltage. Too little and they won’t run properly. Too much and parts can overheat or burn out. Engineers always match the source to the device.',
      },
    ],
    keyIdeas: ['Two terminals: + and −', 'Batteries give DC, outlets give AC', 'Match the voltage to the device'],
    vocab: [
      ['Battery', 'A device that stores chemical energy and releases it as electricity'],
      ['Terminal', 'A connection point where a wire attaches to a component'],
      ['Polarity', 'Which side of a component is positive and which is negative'],
      ['DC', 'Current that flows in one direction only'],
      ['AC', 'Current that repeatedly changes direction'],
    ],
    experiment: {
      key: 'power-source',
      code: 'EXPERIMENT 004 / POWER MATCH',
      title: 'Power it up (safely).',
      goal: 'Select suitable power sources for three virtual devices.',
    },
    quizFocus: 'Battery terminals, voltage and power-source compatibility.',
  },
  '2.2': {
    id: '2.2',
    unit: 2,
    title: 'Resistors and LEDs',
    headline: 'LEDs are hungry. Resistors keep them on a diet.',
    art: 'led',
    reading: [
      {
        h: 'Meet the LED',
        p: 'An LED (light-emitting diode) glows when current flows through it in one direction. It has two legs: the anode (+, usually the longer leg) and the cathode (−, the shorter leg, next to the flat edge). Connect it backwards and it simply stays dark.',
      },
      {
        h: 'Forward voltage',
        p: 'An LED “uses up” a fairly fixed voltage when it’s on — its forward voltage. Red LEDs are about 2 V; blue and white are about 3 V. The rest of the supply voltage has to be dropped somewhere else.',
      },
      {
        h: 'Why the resistor?',
        p: 'An LED with no resistor will try to pull as much current as the supply can give — and burn out. A resistor in series limits the current. A common safe target is 10–20 mA.',
      },
      {
        h: 'The resistor formula',
        p: 'I = (Vsupply − VLED) ÷ R. With a 5 V supply, a 2 V LED and a 330 Ω resistor: I = (5 − 2) ÷ 330 ≈ 0.0091 A ≈ 9.1 mA. Real LEDs vary a bit, so always check the datasheet.',
      },
    ],
    keyIdeas: ['Anode = +, cathode = −', 'Always use a current-limiting resistor', 'I = (Vs − Vled) ÷ R'],
    vocab: [
      ['Resistor', 'A component that limits the flow of current'],
      ['LED', 'A diode that gives off light when current flows through it'],
      ['Anode', 'The positive leg of an LED'],
      ['Cathode', 'The negative leg of an LED'],
      ['Forward voltage', 'The voltage an LED uses when it is switched on'],
    ],
    experiment: {
      key: 'led-lab',
      code: 'EXPERIMENT 005 / LED LAB',
      title: "Don't fry the LED.",
      goal: 'Produce a current between 10 and 20 mA with the correct polarity.',
    },
    quizFocus: 'LED polarity, resistors and safe current.',
  },
  '2.3': {
    id: '2.3',
    unit: 2,
    title: 'Switches and wires',
    headline: 'A switch is just a gap you control.',
    art: 'switch',
    reading: [
      {
        h: 'Wires are highways',
        p: 'Wires give current a low-resistance path between components. Each end connects to a terminal. If any connection is loose, the path is broken and current stops.',
      },
      {
        h: 'Switches open and close the path',
        p: 'A switch is a controllable gap. Closed (ON): the metal contacts touch and current flows. Open (OFF): there’s an air gap and current stops. Light switches, keyboard keys and game controller buttons are all switches.',
      },
      {
        h: 'Where the switch goes',
        p: 'In a simple loop, a switch works anywhere in the path because there’s only one route for the current. Break the loop anywhere and everything in it turns off.',
      },
      {
        h: 'Short circuits',
        p: 'If a wire connects the + and − of a battery directly with nothing in between, you get a short circuit: huge current, lots of heat, a drained (or damaged) battery. Always send current through a load like a bulb or resistor.',
      },
    ],
    keyIdeas: ['Closed switch = current flows', 'Open switch = current stops', 'Never wire + straight to −'],
    vocab: [
      ['Switch', 'A component that opens or closes a circuit'],
      ['Wire', 'A conductor that carries current between components'],
      ['Terminal', 'The point where a wire connects to a component'],
      ['Connection', 'A joint that lets current pass from one part to another'],
    ],
    experiment: {
      key: 'switch-wires',
      code: 'EXPERIMENT 006 / WIRE IT UP',
      title: 'Connect the dots. Flip the switch.',
      goal: 'Connect and operate a switch-controlled bulb.',
    },
    quizFocus: 'Switch functions and conducting paths.',
  },

  '3.1': {
    id: '3.1',
    unit: 3,
    title: 'Open and closed circuits',
    headline: 'No loop, no glow.',
    art: 'loop',
    reading: [
      {
        h: 'A circuit is a loop',
        p: 'The word circuit comes from “circle”. Current leaves the battery’s + terminal, travels through the components, and must make it all the way back to the − terminal. That complete path is a closed circuit.',
      },
      {
        h: 'Open circuits',
        p: 'If there’s a gap anywhere — a broken wire, an open switch, a dead bulb filament — the circuit is open and no current flows anywhere in that loop.',
      },
      {
        h: 'Reading a schematic',
        p: 'Engineers draw circuits with symbols: long/short lines for a battery, a circle with an X for a bulb, a zig-zag for a resistor. Following the lines from + back to − tells you if the loop is complete.',
      },
    ],
    keyIdeas: ['Current needs a full loop', 'Any gap opens the circuit', 'Trace from + back to −'],
    vocab: [
      ['Closed circuit', 'A complete loop that lets current flow'],
      ['Open circuit', 'A loop with a gap, so no current flows'],
      ['Schematic', 'A diagram of a circuit drawn with symbols'],
      ['Load', 'A component that uses electrical energy, like a bulb'],
    ],
    experiment: {
      key: 'grid-broken',
      code: 'EXPERIMENT 007 / MIND THE GAP',
      title: 'Complete a broken circuit.',
      goal: 'Place wire pieces on the cutting mat to close the gap and light the bulb.',
    },
    quizFocus: 'Open vs closed circuits.',
  },
  '3.2': {
    id: '3.2',
    unit: 3,
    title: 'Series circuits',
    headline: 'One path. Everyone shares it.',
    art: 'series',
    reading: [
      {
        h: 'Single file',
        p: 'In a series circuit, components are connected one after another in a single loop. The same current flows through every component.',
      },
      {
        h: 'Sharing the voltage',
        p: 'The battery’s voltage is split between the components. Two identical bulbs in series each get half the voltage, so each glows dimmer than one bulb on its own. Total resistance adds up: R = R1 + R2 + …',
      },
      {
        h: 'The weak link',
        p: 'If one component in a series loop breaks, the whole loop opens and everything turns off. That’s why some old holiday lights went completely dark when a single bulb failed.',
      },
    ],
    keyIdeas: ['Same current everywhere', 'Voltage is shared', 'One break stops everything'],
    vocab: [
      ['Series circuit', 'Components connected one after another in a single path'],
      ['Total resistance', 'In series, the sum of all the individual resistances'],
      ['Voltage drop', 'The voltage used up across one component'],
      ['Brightness', 'How much light a bulb gives, linked to the power it receives'],
    ],
    experiment: {
      key: 'series',
      code: 'EXPERIMENT 008 / STRING OF LIGHTS',
      title: 'Connect multiple bulbs.',
      goal: 'Build a series string of 3 bulbs, then unscrew one and see what happens.',
    },
    quizFocus: 'Current and voltage in series.',
  },
  '3.3': {
    id: '3.3',
    unit: 3,
    title: 'Parallel circuits',
    headline: 'Many paths. Everyone gets the full push.',
    art: 'parallel',
    reading: [
      {
        h: 'Side by side',
        p: 'In a parallel circuit, each component gets its own branch connected directly across the battery. Every branch gets the full battery voltage.',
      },
      {
        h: 'Bright and independent',
        p: 'Identical bulbs in parallel each glow as brightly as a single bulb would. If one branch breaks, the others keep working. Your home is wired in parallel — that’s why turning off the TV doesn’t turn off the fridge.',
      },
      {
        h: 'The catch',
        p: 'Each branch draws its own current, and the battery has to supply the total. More branches = more total current = a battery that drains faster.',
      },
    ],
    keyIdeas: ['Each branch gets full voltage', 'Branches work independently', 'Total current adds up'],
    vocab: [
      ['Parallel circuit', 'Components connected on separate branches across the same source'],
      ['Branch', 'One of the separate paths in a parallel circuit'],
      ['Junction', 'A point where a circuit splits or joins'],
      ['Total current', 'In parallel, the sum of the currents in every branch'],
    ],
    experiment: {
      key: 'parallel',
      code: 'EXPERIMENT 009 / BRANCH OUT',
      title: 'Compare bulb behavior.',
      goal: 'Compare series and parallel brightness, and break a branch in parallel.',
    },
    quizFocus: 'Parallel branches, brightness and total current.',
  },
  '3.4': {
    id: '3.4',
    unit: 3,
    title: 'Circuit troubleshooting',
    headline: 'Think like an engineer: find the fault.',
    art: 'magnifier',
    reading: [
      {
        h: 'Start with a hypothesis',
        p: 'When a circuit doesn’t work, don’t guess randomly. Look at the symptoms: Is nothing working? Is one part dim? Is something hot? Each symptom points to a different kind of fault.',
      },
      {
        h: 'The usual suspects',
        p: 'Open circuits (a missing or broken connection), short circuits (current bypassing the load), reversed polarity (an LED or battery facing the wrong way), a dead battery, or the wrong resistor value.',
      },
      {
        h: 'Test, don’t assume',
        p: 'Engineers use a multimeter to measure voltage, current and continuity. Check the power source first, then follow the path from + to − one connection at a time.',
      },
    ],
    keyIdeas: ['Symptoms → hypothesis → test', 'Check power first', 'Follow the path from + to −'],
    vocab: [
      ['Short circuit', 'A path that lets current bypass the load with almost no resistance'],
      ['Multimeter', 'A tool that measures voltage, current and resistance'],
      ['Continuity', 'Whether there is a complete path for current'],
      ['Fault', 'A problem that stops a circuit from working correctly'],
    ],
    experiment: {
      key: 'troubleshoot',
      code: 'EXPERIMENT 010 / FAULT FINDER',
      title: 'Identify circuit errors.',
      goal: 'Diagnose the fault in all four broken circuits.',
    },
    quizFocus: 'Fault types and diagnosis.',
  },

  '4.1': {
    id: '4.1',
    unit: 4,
    title: 'Binary numbers',
    headline: 'Computers count with only two digits.',
    art: 'binary',
    reading: [
      {
        h: 'Why two digits?',
        p: 'Inside a computer, a signal is either high voltage or low voltage — on or off. It’s much easier to build reliable circuits that only tell two states apart. So computers use binary: 1 (on) and 0 (off).',
      },
      {
        h: 'Place values double',
        p: 'In decimal, each place is worth 10× the last (1, 10, 100…). In binary, each place is worth 2× the last: 1, 2, 4, 8, 16, 32, 64, 128. The binary number 1011 = 8 + 0 + 2 + 1 = 11.',
      },
      {
        h: 'Bits and bytes',
        p: 'One binary digit is a bit. Eight bits make a byte, which can store 256 different values (0–255). Every photo, song and game you’ve ever used is, underneath, a very long list of bits.',
      },
    ],
    keyIdeas: ['1 = on, 0 = off', 'Place values: 1, 2, 4, 8, 16…', '8 bits = 1 byte = 0–255'],
    vocab: [
      ['Binary', 'A number system that uses only 0 and 1'],
      ['Bit', 'A single binary digit, 0 or 1'],
      ['Byte', 'A group of 8 bits'],
      ['Place value', 'What a digit is worth based on its position'],
    ],
    experiment: {
      key: 'binary',
      code: 'EXPERIMENT 011 / BIT FLIPPER',
      title: 'Binary conversion game.',
      goal: 'Score 5 correct conversions.',
    },
    quizFocus: 'Binary place values and conversion.',
  },
  '4.2': {
    id: '4.2',
    unit: 4,
    title: 'Logic gates',
    headline: 'Tiny decision-makers made of switches.',
    art: 'gate',
    reading: [
      {
        h: 'Making decisions with electricity',
        p: 'A logic gate takes one or more binary inputs and produces a single output based on a rule. Combine millions of them and you get a processor.',
      },
      {
        h: 'The core trio',
        p: 'AND outputs 1 only if all inputs are 1. OR outputs 1 if at least one input is 1. NOT flips its single input: 1 becomes 0, 0 becomes 1.',
      },
      {
        h: 'Truth tables',
        p: 'A truth table lists every possible input combination and the output for each. Two inputs give 4 combinations (00, 01, 10, 11). Engineers use truth tables to design and check logic.',
      },
      {
        h: 'Real life logic',
        p: 'A car only starts if the key is turned AND your foot is on the brake. A room light turns on if switch A OR switch B is flipped. Logic is everywhere.',
      },
    ],
    keyIdeas: ['AND: all must be 1', 'OR: at least one is 1', 'NOT: flip it'],
    vocab: [
      ['Logic gate', 'A circuit that produces an output from binary inputs using a rule'],
      ['AND gate', 'Outputs 1 only when all inputs are 1'],
      ['OR gate', 'Outputs 1 when at least one input is 1'],
      ['NOT gate', 'Outputs the opposite of its input'],
      ['Truth table', 'A table of every input combination and its output'],
    ],
    experiment: {
      key: 'logic-gates',
      code: 'EXPERIMENT 012 / GATEKEEPER',
      title: 'Interactive AND, OR and NOT gates.',
      goal: 'Complete the truth table for AND, OR and NOT by testing every input combination.',
    },
    quizFocus: 'Gate outputs and truth tables.',
  },
  '4.3': {
    id: '4.3',
    unit: 4,
    title: 'Transistors',
    headline: 'A switch with no moving parts.',
    art: 'transistor',
    reading: [
      {
        h: 'An electronic switch',
        p: 'A transistor is a switch controlled by electricity instead of a finger. A small signal at one terminal controls a much larger current flowing between the other two.',
      },
      {
        h: 'Three legs',
        p: 'A common bipolar transistor has a base, a collector and an emitter. When enough voltage is applied to the base (about 0.7 V for silicon), current can flow from the collector to the emitter. No base signal → switch off.',
      },
      {
        h: 'Why it changed everything',
        p: 'Transistors can switch billions of times per second and are tiny. Modern processors contain tens of billions of them, combined into logic gates. Every app you use is transistors flipping on and off.',
      },
    ],
    keyIdeas: ['Small signal controls big current', 'Base, collector, emitter', '≈0.7 V to switch on (silicon)'],
    vocab: [
      ['Transistor', 'A semiconductor device that acts as an electronic switch or amplifier'],
      ['Base', 'The transistor terminal that controls whether it turns on'],
      ['Collector', 'The terminal where the main current enters an NPN transistor'],
      ['Emitter', 'The terminal where the main current leaves an NPN transistor'],
      ['Semiconductor', 'A material whose conductivity can be controlled'],
    ],
    experiment: {
      key: 'transistor',
      code: 'EXPERIMENT 013 / THE INVISIBLE SWITCH',
      title: 'Control a virtual electronic switch.',
      goal: 'Turn the motor on using the base signal, then turn it off again.',
    },
    quizFocus: 'Transistor terminals and switching.',
  },

  '5.1': {
    id: '5.1',
    unit: 5,
    title: 'Motherboard anatomy',
    headline: 'The city map of your computer.',
    art: 'motherboard',
    reading: [
      {
        h: 'The main circuit board',
        p: 'The motherboard is the large circuit board that every other part plugs into. It carries power and data between the CPU, memory, storage, graphics card and everything else — like the roads of a city.',
      },
      {
        h: 'Sockets and slots',
        p: 'The CPU sits in a socket. RAM clicks into long DIMM slots. Graphics cards go into PCIe slots. Fast SSDs screw into M.2 slots. Each connector has a specific shape so the wrong part won’t fit.',
      },
      {
        h: 'Traces',
        p: 'Those thin lines on a circuit board are copper traces — tiny flat wires printed onto the board. Modern motherboards have several layers of traces stacked inside them.',
      },
    ],
    keyIdeas: ['Everything plugs into the motherboard', 'Each connector has a unique shape', 'Traces are printed wires'],
    vocab: [
      ['Motherboard', 'The main circuit board that connects all computer parts'],
      ['CPU socket', 'Where the processor is installed on the motherboard'],
      ['DIMM slot', 'A long slot that holds a RAM stick'],
      ['PCIe slot', 'An expansion slot used for graphics cards and other add-in cards'],
      ['Trace', 'A thin copper path printed on a circuit board'],
    ],
    experiment: {
      key: 'motherboard',
      code: 'EXPERIMENT 014 / BOARD TOUR',
      title: 'Explore a clickable motherboard.',
      goal: 'Inspect at least 8 parts of the motherboard.',
    },
    quizFocus: 'Motherboard parts and connectors.',
  },
  '5.2': {
    id: '5.2',
    unit: 5,
    title: 'CPU and RAM',
    headline: 'The brain and its desk.',
    art: 'cpu',
    reading: [
      {
        h: 'The CPU: the brain',
        p: 'The CPU (central processing unit) executes instructions — billions per second. Its speed is measured in gigahertz (GHz), and modern CPUs have several cores so they can work on multiple tasks at once.',
      },
      {
        h: 'RAM: the desk',
        p: 'RAM (random access memory) is short-term working space. When you open a game, it’s loaded from storage into RAM so the CPU can reach it quickly. More RAM = a bigger desk = more things open at once.',
      },
      {
        h: 'Volatile memory',
        p: 'RAM is volatile: it forgets everything when the power turns off. That’s why unsaved work disappears in a power cut, and why you need storage for long-term saving.',
      },
    ],
    keyIdeas: ['CPU executes instructions', 'RAM is fast, temporary memory', 'RAM forgets when powered off'],
    vocab: [
      ['CPU', 'The processor that executes program instructions'],
      ['RAM', 'Fast, temporary memory used while programs are running'],
      ['Core', 'An independent processing unit inside a CPU'],
      ['Clock speed', 'How many cycles per second a CPU runs, measured in GHz'],
      ['Volatile', 'Loses its data when power is removed'],
    ],
    experiment: {
      key: 'match-hardware',
      code: 'EXPERIMENT 015 / WHO DOES WHAT',
      title: 'Match components to functions.',
      goal: 'Match every component to its job.',
    },
    quizFocus: 'CPU and RAM roles.',
  },
  '5.3': {
    id: '5.3',
    unit: 5,
    title: 'Storage, GPU and power supply',
    headline: 'Remember, draw, and power it all.',
    art: 'gpu',
    reading: [
      {
        h: 'Storage: long-term memory',
        p: 'Storage keeps your files even when the computer is off. HDDs (hard disk drives) use spinning magnetic platters. SSDs (solid-state drives) use flash memory chips with no moving parts, so they’re much faster.',
      },
      {
        h: 'GPU: the artist',
        p: 'The GPU (graphics processing unit) has thousands of small cores that work in parallel. It’s brilliant at drawing images, running games and, more recently, training AI models.',
      },
      {
        h: 'PSU: the power plant',
        p: 'The power supply unit (PSU) converts AC from the wall into the steady DC voltages (12 V, 5 V, 3.3 V) the parts need. Its wattage rating must be high enough for everything inside.',
      },
    ],
    keyIdeas: ['SSD = fast, no moving parts', 'GPU = massively parallel', 'PSU converts AC → DC'],
    vocab: [
      ['SSD', 'Fast storage that uses flash memory chips'],
      ['HDD', 'Storage that uses spinning magnetic platters'],
      ['GPU', 'A processor specialized for graphics and parallel work'],
      ['PSU', 'Converts wall AC power into DC for the computer'],
      ['Wattage', 'How much power a device uses or can supply'],
    ],
    experiment: {
      key: 'identify-hardware',
      code: 'EXPERIMENT 016 / LINE-UP',
      title: 'Identify hardware.',
      goal: 'Correctly identify 6 hardware parts.',
    },
    quizFocus: 'Storage, GPU and PSU identification.',
  },
  '5.4': {
    id: '5.4',
    unit: 5,
    title: 'Component compatibility',
    headline: 'Not every part plays nicely with every other.',
    art: 'puzzle',
    reading: [
      {
        h: 'Sockets must match',
        p: 'A CPU only fits motherboards with the matching socket. Different CPU families use different sockets, and the pins are physically different.',
      },
      {
        h: 'Memory generations',
        p: 'RAM comes in generations like DDR4 and DDR5. A motherboard supports one type, and the notch in the stick is placed differently so you can’t insert the wrong kind.',
      },
      {
        h: 'Power budget',
        p: 'Add up the wattage of your CPU, GPU and other parts, then choose a PSU with headroom — about 20–30% more than the estimated total — so it runs cool and efficiently.',
      },
      {
        h: 'Size and fit',
        p: 'Motherboards come in sizes (ATX, micro-ATX, mini-ITX) and cases are built for certain sizes. Long graphics cards also need a case with enough room.',
      },
    ],
    keyIdeas: ['CPU socket = motherboard socket', 'RAM type must match', 'PSU needs headroom'],
    vocab: [
      ['Compatibility', 'Whether parts are able to work together'],
      ['Socket type', 'The physical and electrical format of a CPU connection'],
      ['DDR5', 'A generation of RAM that only works in DDR5 slots'],
      ['Form factor', 'The size and shape standard of a part, like ATX'],
      ['Headroom', 'Extra capacity beyond what is strictly needed'],
    ],
    experiment: {
      key: 'compatibility',
      code: 'EXPERIMENT 017 / WILL IT FIT?',
      title: 'Select compatible components.',
      goal: 'Pick a full set of parts with zero compatibility errors.',
    },
    quizFocus: 'Sockets, RAM generations and power budgets.',
  },

  '6.1': {
    id: '6.1',
    unit: 6,
    title: 'Build a computer',
    headline: 'Your first build. No screwdriver required.',
    art: 'tower',
    reading: [
      {
        h: 'Order matters',
        p: 'Builders usually install the CPU, cooler and RAM on the motherboard first, then mount the motherboard in the case, then add storage, the graphics card and the power supply, and finally connect the power cables.',
      },
      {
        h: 'Static safety',
        p: 'Static electricity can damage chips. Real builders touch a metal part of the case or wear an anti-static wrist strap before handling components.',
      },
      {
        h: 'Thermal paste',
        p: 'A thin layer of thermal paste between the CPU and cooler fills microscopic gaps so heat moves into the cooler efficiently. Without it, the CPU can overheat.',
      },
    ],
    keyIdeas: ['CPU → cooler → RAM → board → GPU → PSU', 'Ground yourself', 'Thermal paste moves heat'],
    vocab: [
      ['Cooler', 'A heatsink and fan that removes heat from the CPU'],
      ['Thermal paste', 'A paste that helps heat move from the CPU to the cooler'],
      ['Case', 'The enclosure that holds and protects the computer parts'],
      ['Static electricity', 'A build-up of charge that can damage electronics'],
      ['POST', 'The self-test a computer runs when it first powers on'],
    ],
    experiment: {
      key: 'build-pc',
      code: 'EXPERIMENT 018 / ASSEMBLY LINE',
      title: 'Virtual computer assembly.',
      goal: 'Install every part in a valid order and power on your PC.',
    },
    quizFocus: 'Build order and safety.',
  },
  '6.2': {
    id: '6.2',
    unit: 6,
    title: 'Repair a computer',
    headline: 'Doctor, my computer won’t boot.',
    art: 'wrench',
    reading: [
      {
        h: 'Read the symptoms',
        p: 'A computer that does nothing at all probably has a power problem. One that turns on but shows no picture might have a RAM or graphics issue. One that crashes when gaming might be overheating.',
      },
      {
        h: 'Beep codes and lights',
        p: 'Many motherboards have small debug LEDs (CPU, DRAM, VGA, BOOT) or beep codes that tell you which stage of the startup failed.',
      },
      {
        h: 'Change one thing at a time',
        p: 'Good troubleshooting means changing one thing, testing again, and noting the result. Change five things at once and you’ll never know which one fixed it.',
      },
    ],
    keyIdeas: ['Symptoms point to stages', 'Use debug lights', 'Change one thing at a time'],
    vocab: [
      ['Diagnosis', 'Identifying the cause of a problem from its symptoms'],
      ['Debug LED', 'A small light that shows which startup stage failed'],
      ['Reseat', 'To remove and firmly reinstall a component'],
      ['Overheating', 'When a part gets too hot to run reliably'],
    ],
    experiment: {
      key: 'repair-pc',
      code: 'EXPERIMENT 019 / REPAIR SHOP',
      title: 'Diagnose hardware faults.',
      goal: 'Fix all three customer computers.',
    },
    quizFocus: 'Symptoms and fixes.',
  },
  '6.3': {
    id: '6.3',
    unit: 6,
    title: 'Final engineering mission',
    headline: 'Everything you know. One mission.',
    art: 'rocket',
    reading: [
      {
        h: 'Mission brief',
        p: 'A research station’s computer has gone dark. To bring it back online you’ll need to decode a binary access code, restore the power circuit with Ohm’s law, repair the logic that controls the door, and rebuild the computer with compatible parts.',
      },
      {
        h: 'Use your notebook',
        p: 'Everything you need has appeared in earlier lessons. If you get stuck, revisit the lesson — engineers look things up all the time.',
      },
    ],
    keyIdeas: ['Binary → Ohm’s law → Logic → Hardware', 'Stay calm, test one thing at a time'],
    vocab: [
      ['Engineer', 'A person who uses science and math to design and fix things'],
      ['Systems thinking', 'Understanding how parts work together as a whole'],
      ['Prototype', 'An early version built to test an idea'],
      ['Iteration', 'Improving a design through repeated attempts'],
    ],
    experiment: {
      key: 'final-mission',
      code: 'EXPERIMENT 020 / FINAL MISSION',
      title: 'Apply multiple concepts.',
      goal: 'Complete all four mission stages.',
    },
    quizFocus: 'Everything!',
  },
};

export const lessonOrder = units.flatMap((u) => u.lessons);

export function getLesson(id) {
  return lessons[id];
}
export function getUnit(id) {
  return units.find((u) => String(u.id) === String(id) || u.slug === id);
}
export function nextLessonId(id) {
  const i = lessonOrder.indexOf(id);
  return i >= 0 && i < lessonOrder.length - 1 ? lessonOrder[i + 1] : null;
}
export function prevLessonId(id) {
  const i = lessonOrder.indexOf(id);
  return i > 0 ? lessonOrder[i - 1] : null;
}
