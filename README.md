# CircuitCraft — Take tech apart

**CircuitCraft is a free, interactive website that teaches middle and high school students (ages 12–18) how electricity, circuits, digital logic and computer hardware work.** Students learn by building, breaking and fixing things in a virtual lab: no kit, no cost, and no fear of frying anything.

> Built for the Software Development prompt: *"Develop a software application that improves how people learn, teach, practice, or develop new skills."*

---

## Table of contents

1. [The problem and our solution](#1-the-problem-and-our-solution)
2. [What's on the site](#2-whats-on-the-site)
3. [Design: how and why it looks like this](#3-design-how-and-why-it-looks-like-this)
4. [Demo script (for judges and presentations)](#4-demo-script-for-judges-and-presentations)
5. [What it's made with](#5-what-its-made-with)
6. [Run it on your computer](#6-run-it-on-your-computer)
7. [Firebase setup (accounts, friends, cloud saves)](#7-firebase-setup-accounts-friends-cloud-saves)
8. [Deploy to Netlify from GitHub](#8-deploy-to-netlify-from-github)
9. [How it's built](#9-how-its-built)
10. [Troubleshooting](#10-troubleshooting)

---

## 1. The problem and our solution

| | |
|---|---|
| **Audience** | Middle and high school students (ages 12–18), especially beginners who are curious about electronics, engineering, robotics and computer science. |
| **Problem** | Learning electronics can be intimidating and expensive, and it's hard to do without physical equipment. Kits, meters and parts cost money, and one mistake can burn them out. Most free resources are theory-heavy: reading about current is nothing like watching it flow. |
| **Solution** | A beginner-friendly platform where students **learn, experiment and make mistakes in a virtual environment**. Every concept has a hands-on simulation, every quiz explains its answers, and progress is rewarded with collectible stickers, posters and levels so students want to come back. |

**By the numbers:** 6 course issues + 1 free-play issue · 20 lessons · 20 interactive experiments · 100 quiz questions · 86 glossary terms and flashcards · 4 open labs · 16 museum exhibits · 12 rotating daily case files · 24 collectible stickers · 10 career paths · 7 printable certificates.

### How CircuitCraft answers the TSA prompt
> *"Develop a software application that improves how people **learn, teach, practice, or develop new skills**… engaging, effective, and user-centered."*

| Prompt word | What CircuitCraft does |
|---|---|
| **Learn** | 20 lessons, each following Read → Vocabulary → Experiment → Brain.exe quiz. Every quiz answer is explained, and a Continue button always knows the next step. |
| **Teach** | **Classroom mode:** teachers create a class code, assign a lesson, and see every student's progress, streaks, quiz averages, the topics the class is struggling with, and its most-missed questions. It exports to CSV or prints. |
| **Practice** | **Practice Hub:** spaced-repetition flashcards built from all 86 vocabulary terms, a **mistake bank** that re-asks questions you missed, quick reviews and a daily goal. |
| **Develop new skills** | A real circuit simulator, a PC-building bench, four labs, a **skill-mastery radar**, printable **certificates**, and a **careers roadmap** that reaches past the classroom. |
| **Engaging** | Magazine-style issues, 24 stickers, streaks, daily case files, a synthesizer and a build-your-own-PC bench. |
| **Effective** | Active learning, instant explanatory feedback, spaced repetition, and visible first-try → best improvement. |
| **User-centered** | A one-question welcome, resume-where-you-left-off, a mobile-first design, reading settings, read-aloud, offline install, and kid-safe community features. |

---

## 2. What's on the site

### First visit: a calm welcome
A brand-new visitor sees one friendly card from Volt, our lightning-bolt mascot. It explains the site in one sentence and asks one question: **"Where would you like to start?"**

- **I'm brand new** (recommended) opens Lesson 1.1.
- **I know a little** opens the Chapters page.
- **I just want to tinker** opens the Experiment bench.

It appears once and can be skipped. Until the visitor has done something, the XP/level pill stays hidden, so new users aren't hit with stats they don't understand yet.

### Returning visitors: pick up where you left off
A returning visitor sees a **Welcome back** panel at the top of the home page:

- **Continue:** a big button that remembers exactly what you were doing. It opens the right lesson *and* scrolls to the right step ("Next: Experiment: Watch the electrons drift"), or reopens the lab you were using.
- **Day streak:** a 🔥 flame with the current streak, your best streak, and the last 7 days as dots. It also tells you whether today's streak is already safe.
- **Progress bars:** the whole course (x/20 lessons), your XP level, and one bar per issue.
- **Quiz improvement:** your first-try score next to your best score for each quiz, such as 40% → 100% (+60), so students can *see* themselves getting better.

The hero's main button changes from "Start Issue 01" to "Continue learning". The navbar shows your level, XP and streak from any page. The same progress report, plus a full quiz log (first try, latest, best), is at the top of the **Notebook**.

### For judges, guests and parents: "Try it in 60 seconds" (`/try`)
Built for judges who only have a minute with the site, and for taking it home afterwards.
- **Four one-tap launchers** straight into the best moments, each labelled with a time: Don't fry the LED (20 sec), Build a real circuit (40 sec), Build a PC (40 sec), Play the synth (15 sec).
- **Load a demo student:** one tap fills the site with a realistic student's two weeks of progress (6-day streak, 6 lessons done, stickers, quiz improvement, mistakes to practice, a saved PC build), so judges can see the returning-user dashboard, notebook, radar chart and certificates instantly. It's stored on that device only, a banner appears at the bottom of every page, and one tap resets it.
- **Take it home:** a **QR code** and **take-home card** ("For your future engineer"). **Print** gives four cut-out cards per page to hand to judges. Share and Copy link buttons are included too. The QR code always points to the address the site is running on, so after deploying to Netlify it points to your live site.
- A small link on the home page hero ("Judge, teacher or parent? Try it in 60 seconds →") leads here.

### Careers: where this can take you (`/careers`)
The bridge from "what I learned in class" to "what I could do with my life":
- **10 real careers** that start with these lessons: electrical engineer, computer hardware engineer, robotics engineer, embedded systems developer, chip designer, electronics technician, renewable energy technician, computer support specialist, electrician, and audio/music tech engineer. Each shows a day on the job, the path to get there, and which issues to practice.
- **"You'd enjoy…"**: the top 3 careers that match the student's strongest skills, updating as they learn.
- **A learning roadmap past CircuitCraft:** breadboard kit → Arduino → Raspberry Pi → soldering and PCB design → teams and competitions (TSA, FIRST, VEX, Science Olympiad) → advanced classes → college, apprenticeships and careers.
- **Six build-at-home projects** with difficulty, time and cost (lemon battery, paper circuit card, Arduino night-light, Raspberry Pi console and more), each linked to the lessons it uses. Safety notes included.
- **Free places to keep learning** (Khan Academy, MIT OpenCourseWare 6.002, Arduino Project Hub, Raspberry Pi Foundation, Tinkercad Circuits, KiCad).

### For families (`/families`)
A parent-friendly page covering:
- a weekend starter plan and questions to ask your child
- an FAQ on cost, safety, age, time per lesson, equipment and offline use
- the printable take-home card

### Practice Hub (`/practice`)
- **Flashcards with spaced repetition:**
  - Cards come from the vocabulary of lessons you've opened (or any issue you choose).
  - "Got it" moves a card up a level and brings it back after 1, 2, 4, 7, then 14 days. "Still learning" brings it back tomorrow.
  - A chart shows how many cards sit at each memory level, from New to Mastered.
- **Fix my mistakes:** every quiz question you miss goes into a mistake bank. Answer it correctly here to clear it.
- **Quick review:** 5 random questions from lessons you've started.
- **Daily goal ring:** 10 reviews a day, which also counts toward your streak.

### Classroom mode for teachers (`/classroom`)
- **Teachers** create a class and get a 6-letter code. **Students** join with the code (login required).
- The **teacher dashboard** shows:
  - students, active today, average lessons done, and longest streak
  - **Assign a lesson:** students see a 📌 banner on their home page, and the teacher sees how many have finished
  - **Needs attention:** lessons with the lowest class quiz averages
  - **Most-missed questions** across the class
  - class progress per issue
  - a sortable roster with progress, XP, streak, last active, quiz average and open mistakes
  - **Export CSV** and **Print report**
- **Preview with a sample class** works without logging in or setting up Firebase, so judges can explore the full dashboard with 10 fictional students.

### Reading settings and read-aloud (the **Aa** button)
- Text size (100 / 115 / 130%).
- **High contrast.**
- **Easy-read font** (Atkinson Hyperlegible, designed for low-vision readers).
- **Reduce motion.**
- Settings are remembered on the device.
- Every lesson has a **🔊 Read this lesson aloud** button (uses the browser's built-in speech), and the glossary can pronounce every term.

### Glossary (`/glossary`)
All 86 terms from every lesson, searchable and filterable by letter. Each term links to its lesson and can be pronounced aloud.

### Skill radar and certificates (in the Notebook)
- A **skill-mastery radar chart** across the six topic areas, based on completion and quiz scores.
- **Downloadable certificates** (PNG) with the student's chosen name: one per completed issue plus a whole-course "CircuitCraft Certified Engineer" certificate.

### Works offline (installable app)
CircuitCraft is a **Progressive Web App**. On a phone or Chromebook, choose "Install" or "Add to Home Screen" and it opens like an app. Pages you've visited keep working without internet, which matters for students without reliable Wi-Fi at home.

### Home: "Take tech apart"
Based on the "One Stop Digital Library" inspiration from our design doc. The squares floating around the headline are real computer and circuit parts (CPU, RAM, LED, motherboard, battery, resistor, GPU, transistor, fan, capacitor). They tilt, bob and follow your mouse, and clicking one opens it in the Component Museum. Below the hero are the problem statement, the four-step learning loop, a newsstand of issues, the **daily engineering question** (a stack of index cards you tap to flip), and the labs.

### Chapters: a magazine rack
Each unit is an **issue of a magazine** with its own cover, masthead, cover lines, barcode and "FREE" price tag, following the *New Inquiry* cover inspiration. Covers alternate between two layouts so the rack feels like a real newsstand. When you finish every lesson in an issue, it gets stamped **READ**. Below the rack is the **progress tracker**: a winding board-game road with a stop for every lesson, colored by status, with a pulsing ring on the lesson that's up next.

| Issue | Lessons |
|---|---|
| 01 · Electricity Fundamentals | What is electricity? · Voltage, current & resistance · Ohm's law |
| 02 · Circuit Components | Batteries & power sources · Resistors & LEDs · Switches & wires |
| 03 · Circuit Design | Open & closed circuits · Series · Parallel · Troubleshooting |
| 04 · Digital Electronics | Binary numbers · Logic gates · Transistors |
| 05 · Computer Hardware | Motherboard anatomy · CPU & RAM · Storage, GPU & PSU · Compatibility |
| 06 · Engineering Challenges | Build a computer · Repair a computer · Final engineering mission |
| 07 · Free Play Labs | Circuit Playground · Logic Lab · Sound Lab · Motherboard Playground |

Clicking an issue opens its **table of contents** page, styled like a magazine contents page with page numbers, status and best quiz score.

### Lessons: Read → Vocabulary → Experiment → Brain.exe
The lesson layout follows the "Lesson 1" mockup: a big lesson number, the bow-tie shaped art panel, a huge headline, then the content. A sticky bar tracks the four steps:

1. **Read.** Short, magazine-style articles with a drop cap and "key idea" sticky notes. No wall of text and no prior knowledge needed.
2. **Vocabulary.** Drag-and-drop matching, which also works by tapping so it's usable on phones, tablets and keyboards.
3. **Experiment.** One hands-on simulation per lesson (table below), each with a goal checklist.
4. **Brain.exe quiz.** Built to the spec in the design doc (details below).

A lesson is **complete** when the experiment is done and the quiz score is 60% or higher. Finishing a lesson unlocks a **collectible poster**, which is pinned to your notebook.

| Lesson | Experiment |
|---|---|
| 1.1 | Electron flow: pick copper, aluminum, rubber or plastic, flip the power on and off, and watch electrons drift (or not) |
| 1.2 | Voltage (1–12 V) and resistance (100–1,000 Ω) sliders, live current in A and mA, animated flow, a live I–V graph, explanations that update as you move the sliders, and a reset button |
| 1.3 | Ohm's law calculator with three modes and step-by-step working, plus randomly generated "make exactly X mA" target challenges |
| 2.1 | Match 1.5/3/5/9/12 V sources to devices, with polarity flipping, low-voltage feedback and overvoltage warnings |
| 2.2 | "Don't fry the LED": resistance slider, polarity toggle, four LED colors with real forward voltages, and the LED pops if you push too much current |
| 2.3 | Click terminals to run wires. Shorts and invalid connections are blocked, and loose terminals blink |
| 3.1 | Fix two broken circuits on the cutting mat (uses the real circuit solver) |
| 3.2 / 3.3 | Series vs. parallel with 1–4 bulbs. Unscrew bulbs and watch brightness, voltage and current change |
| 3.4 | Fault finder: diagnose four broken circuits from their symptoms and meter readings |
| 4.1 | Bit Flipper: decimal-to-binary and binary-to-decimal rounds |
| 4.2 | AND, OR and NOT (plus bonus NAND and XOR) with toggle inputs and self-filling truth tables |
| 4.3 | NPN transistor: a base-signal slider drives a motor and shows the 0.7 V threshold and current gain |
| 5.1 | Clickable motherboard with 14 labelled parts, plus a "Find it!" image-identification mode |
| 5.2 | Drag-and-drop matching of components to their jobs |
| 5.3 | Identify hardware from its illustration |
| 5.4 | Pick a CPU, board, RAM, GPU, PSU and case. A live checker catches socket, RAM, size and wattage problems |
| 6.1 | Assemble a PC in a valid order (the cooler needs paste, the paste needs a CPU, and so on), then watch it power on, run POST and boot |
| 6.2 | Repair shop: run diagnostics on three customer PCs and apply the right fix |
| 6.3 | Final mission: binary code → Ohm's law → logic gate → hardware compatibility |

### Brain.exe quiz system
- Supports **multiple choice, multiple select, true/false and numerical** questions (the four types the doc says to build first).
- About five questions per quiz. You press **Lock it in**, then see an **explanation**, not just "right" or "wrong". Hints are available.
- The results screen shows score and percentage, the questions you missed with explanations, **recommended topics to review**, Retry and Continue buttons, and achievement notifications.
- The scoring labels match the doc: 100% Perfect understanding · 80–99% Lesson mastered · 60–79% More practice recommended · below 60% Review the lesson and retry.
- Scores are calculated from your actual responses. The **latest and best attempts are stored separately**.
- Files follow the required structure: `src/features/quiz/Quiz.jsx, QuestionRenderer.jsx, MultipleChoice.jsx, MultipleSelect.jsx, NumericalQuestion.jsx, TrueFalse.jsx, QuizFeedback.jsx, QuizResults.jsx, quizEngine.js, quiz.css`.

### Experiment page: the virtual workbench
This is the **Experiment** tab in the navbar, built to the Experiment-tab spec. It has two benches:

**Circuits bench**
- **Toolbox on the left** with batteries, resistors, LEDs, switches, wires (straight, corner, T and cross pieces), bulbs and motors. On phones the toolbox becomes a sticky strip directly above the grid, so you never scroll back and forth.
- **A large green engineering grid** (a self-healing cutting mat).
- **Add components:** drag them from the toolbox onto the grid, or tap a part and then tap a square.
- **Move components:** drag any placed part to another square. This works with a mouse or a finger.
- **Connect with wires:** wire pieces join the connection points on each side of a square. Current flowing through a wire makes it glow lime and animate.
- **Test the circuit:** every change is re-solved instantly with **real circuit math** (Modified Nodal Analysis). Bulbs glow by real power, series bulbs dim, parallel bulbs stay bright, LEDs only work one way and can burn out, motors spin, and shorts set off a red alarm.
- **Adjust values:** select a part to open the **Inspector**. It shows live voltage, current and power, and lets you change the battery voltage (1.5–12 V), resistance (10–1,000 Ω), bulb and motor resistance, and LED color (which changes its forward voltage).
- **Remove and reset:** use the eraser tool, the Remove button, or the Delete key. **Reset workspace** clears everything.
- **Also:** rotate with R or the rotate tool, seven missions to complete, and the workspace saves automatically.

**Computer parts bench**
- Put a PC together part by part.
- The bench enforces the real build order and explains every mistake.
- When it's done, you power it on and watch the POST and boot sequence.

### Labs (Issue 07: free play)
- **Circuit Playground.** Opens the Circuits bench of the Experiment page (above).
- **Logic Lab.** Choose two gates to fix a burglar alarm, a vending machine, a hallway light and a warning lamp. All 8 rows of the truth table must match.
- **Sound Lab.** A retro synthesizer with waveform buttons, drag knobs (cutoff, resonance, attack, release, volume), a playable keyboard (mouse, touch or computer keys) and a live oscilloscope that shows the voltage that becomes sound.
- **Motherboard Playground.** Build and boot a PC, then unlock **customization** (case color, RGB lighting, desktop theme) and generate a **shareable build card** (a downloadable PNG poster with your stats).

### The Component Museum
There are 16 exhibits, from the 1745 Leyden jar to the GPU, displayed on pedestals with brass plaques. Each one explains what the part does, who invented it and when, and where it turns up in everyday life.

### Case Files (daily engineering mysteries)
A new broken machine appears every day at midnight. The case is laid out as a manila folder with a CLASSIFIED stamp, pinned evidence cards and suspects to clear. Solving it stamps **CASE CLOSED** and links to the related lesson. Cases from the past week stay open in the archive.

### Personal engineering notebook
A scrapbook on grid paper with:
- a **bookshelf** sorted into Reading, Read and Up Next (following the bookshelf inspiration)
- a **sticker page**
- your **lesson posters**, taped to the page
- a quiz log with latest and best scores
- your saved builds
- museum discoveries and solved case files

### Community (login, friends, badges)
- Log in with **Google or email/password**. You then pick a unique username, one of eight original cartoon characters as your avatar, a color and a bio.
- **Add friends** by username search or by **friend code** (for example `CC-7KQ2MX`). Requests can be accepted or declined.
- A **friend leaderboard** ranked by XP, with level, lessons completed and sticker count.
- **Sparks:** friends can send each other preset encouragement such as "⚡ Nice build!" or "🔋 Keep going!".
- **Public profiles** show your level, XP, streak and full sticker collection (locked stickers appear as dashed outlines).
- **Guest mode:** without an account everything still works, and progress is saved in the browser. When you sign up, your guest progress is merged into your account.

### About us
This page follows the "Core Team" inspiration with tilted photo cards, but as the doc asked, it uses **no real names**. The team is eight original cartoon characters: Volt, Ohmie, Lumi, Chip, Bitsy, Whirl, Cappy and Rammy. Each is a component with a face, a job title and a quote.

---

## 3. Design: how and why it looks like this

### The big idea: a workbench that's also a magazine
Electronics can feel cold and technical, so we went for something warm, physical and collectible. The site feels like a **creative workbench**: a cream paper background, a green cutting mat, a red toolbox, sticky notes, tape, stickers and a manila folder. The course itself is a **magazine subscription** that you collect issue by issue. Students at this age already collect things (stickers, cards, game skins), so the learning rewards are physical-feeling objects rather than abstract points.

### Color: every color has a job
The palette comes from the design doc:

| Color | Hex | What it means on the site |
|---|---|---|
| Signal Red | `#E74132` | Warnings, overvoltage, shorts, the toolbox |
| Circuit Blue | `#344AC4` | Current readouts and calm information |
| LED Pink | `#F500A5` | Highlights, the "up next" lesson, kickers |
| Electron Lime | `#C6FF3D` | Success, **live wires**, electrons, completed steps |
| Workbench Cream | `#F0EDE4` | The background: easy on the eyes for long sessions |
| Ink | `#111111` | Type, outlines and hard shadows |

> The design doc labels the lime swatch with the pink hex (`#F500A5`) by mistake. We sampled the actual swatch and used `#C6FF3D`.

Because colors carry meaning, students pick up a visual language without being taught it: **lime means it's working, red means danger, pink means look here.** Electrons are drawn in lime in every simulation, so "lime = electricity flowing" is reinforced everywhere.

### Typography
- **Bricolage Grotesque** (headings and body) is a characterful grotesque. At heavy weights with tight letter-spacing it gives the punchy, editorial "magazine cover" voice. At normal weights it stays friendly and readable for teenagers.
- **JetBrains Mono** (labels, readouts, code) is used for anything "technical": `EXPERIMENT 005 / LED LAB` headers, meters, the Brain.exe terminal, truth tables and case-file stamps. It echoes the mockups in the doc and makes data feel like real instrument readings.

### Shape and depth
- Thick black outlines and **hard offset shadows** (no blur) make every card feel like a cut-out you could pick up.
- Slight **rotation** on covers, stickers, notes and cards gives a hand-placed scrapbook feel. Cards straighten up on hover, which signals "you can interact with me".
- All illustrations are **hand-built SVG** in the same style (flat color, black outline), so the site stays consistent, sharp at any size and fast to load. There are no stock images.

### Page-by-page design decisions (tied to the doc)
| Doc inspiration | What we built |
|---|---|
| Home "One Stop Digital Library" with floating squares | Floating, parallax **component cards** around "Take tech apart" |
| *New Inquiry* magazine covers | Each chapter is an **issue cover**, with READ stamps when complete |
| Lesson 1 mockup (bow-tie shape + big text) | Bow-tie art panel, giant headline, big lesson title |
| Experiment page (toolbox + green cutting mat) | Red **toolbox** of parts and a **cutting mat** with rulers and angle lines |
| "What you'll learn" winding road | The **progress road** on the Chapters page |
| Bookshelf "Reading / Read" | **Notebook bookshelf** of issue spines |
| Stacked index cards "Daily engineering question" | Flip-card **stack** on the home page |
| Login pill "LOGIN TO SAVE PROGRESS…" | The same grey pill banner on the login page and home page |
| Fonder "Core Team" collage | About page **core team** of cartoon characters |
| Design tasks: Sound Lab knobs, Case Files clues, Notebook stickers | Retro synth knobs, a manila case folder with pinned evidence, and a sticker scrapbook |

### Learning design
- **Welcoming, not overwhelming.** First-time visitors get one question and one recommended path. Stats appear only once there's something to show.
- **Always a next step.** Returning visitors get a single "Continue" button that lands on the exact step they left.
- **Visible improvement.** Streaks, progress bars, and first-try → best quiz comparisons show growth, not just totals.
- **Same loop every lesson** (Read → Vocab → Experiment → Quiz), so students always know what's next.
- **Feedback, not judgement.** Every quiz answer explains *why*. Experiments explain what changed as you move each control ("You raised the resistance, so current went down from 12 mA to 8 mA").
- **Safe failure.** You can short batteries, pop LEDs, plug RAM into the wrong slot and put the cooler on before the CPU, and get a clear explanation of what went wrong.
- **Reasons to come back.** Daily case files, a daily question, day streaks, a daily practice goal, XP levels, 24 stickers, certificates and a friend leaderboard.

### Accessibility and safety
- Keyboard accessible: there's a skip link, visible focus rings, drag-and-drop with a tap/click fallback, and keyboard-operable switches and knobs.
- ARIA labels on interactive SVGs, and live regions for feedback messages.
- Respects **reduced motion**: animations switch off when the operating system asks, or when the student turns it on under **Aa**.
- **Reading settings:** larger text, high contrast and an easy-read font (Atkinson Hyperlegible), plus **read-aloud** lessons and spoken glossary terms.
- **Works offline and installs like an app**, for students without reliable internet at home.
- Responsive from phones to large monitors.
- **Safety for young users:**
  - No free-text chat. Friends can only send preset "sparks".
  - Emails are never shown publicly.
  - Usernames only, and onboarding reminds students not to share personal info.
  - Signing out clears progress from a shared school computer (it stays safe in the cloud).

---

## 4. Demo script (for judges and presentations)

About **6–7 minutes**. Use the live Netlify link.

**Before you present:**
- Open `/try` on the live site and click **Print take-home card**. It prints 4 cut-out cards per page, each with a QR code to your live site. Bring one per judge.
- Open the site in a private/incognito window so it shows the first-visit experience.
- Optional: have a second, logged-in account open in another browser for the friends demo.

| # | Time | Do this | Say this |
|---|---|---|---|
| 1 | 0:00 | Open the home page. | "Learning electronics usually needs expensive kits or lab access, and most free resources are all theory. CircuitCraft is a free, hands-on electronics lab for 12–18 year olds, right in the browser. It covers all four parts of the prompt: learn, teach, practice and develop new skills." |
| 2 | 0:30 | Point at the welcome card. Click **I'm brand new**. | "New users aren't buried in menus. Volt asks one question and recommends a starting point." |
| 3 | 1:00 | In Lesson 1.1, click **🔊 Read this lesson aloud** for a second. Do the vocabulary match. In the experiment, pick **Copper** and flip the power on and off. | "Every lesson is Read → Vocabulary → Experiment → Quiz. Lessons can be read aloud, and the Aa button adds larger text, high contrast and a dyslexia-friendly font." |
| 4 | 2:00 | Boot **Brain.exe**. Answer one question wrong on purpose, show the explanation, then finish. | "Every answer is explained. Missed questions go into a mistake bank for the Practice Hub." |
| 5 | 2:30 | Open **Experiment**. Drag a battery, a bulb and wires into a loop. Select the battery and change its voltage. Drag the bulb somewhere else. | "This is a real circuit simulator. It solves the same equations engineering software uses. You can short a battery here and nothing catches fire." |
| 6 | 3:15 | Go to **/try** and click **Load demo student**. On the home page, show Continue, the streak and the improvement bars. Open **Notebook** and show the radar chart and certificates. | "This is a student after two weeks. It remembers exactly where they left off, shows their streak, and shows their quiz scores climbing from first try to best." |
| 7 | 4:00 | Open **Practice**. Flip two flashcards. | "Spaced repetition brings each word back right before you'd forget it. That covers *practice*." |
| 8 | 4:30 | Open **/classroom** and click **Preview with a sample class**. Change the assigned lesson. Point at Needs attention and Most-missed questions. | "For teachers, a class code gives them this dashboard: who's active, which topics the class finds hardest, and the exact questions to reteach. That covers *teach*." |
| 9 | 5:15 | Open **Careers**. Point at "You'd enjoy…" and the roadmap. | "We didn't want learning to stop at the classroom. This shows where these skills lead: real careers, the next steps like Arduino and robotics teams, and projects to build at home." |
| 10 | 5:45 | Show the site on a phone, then hand out the take-home cards. | "It's fully responsive, installs like an app and works offline. Please take a card and scan it at home. It's free, needs no account, and is made for young engineers like yours." |
| 11 | 6:15 | Let the judges tap a card on **/try**. | "If you only have a minute, every card here drops you straight into a hands-on moment." |

**Backup plan if the Wi-Fi fails:** the site works offline once it has been opened (it's an installable app), or run it locally with `npm run dev` (section 6). Everything except login, friends and classes works without internet.

**After the demo:** tap **Reset** on the demo banner at the bottom of the screen so the next visitor starts fresh.

---

## 5. What it's made with

| Tool | What we used it for |
|---|---|
| **React 18** (JavaScript + JSX) | The whole user interface: pages, lessons, experiments, quizzes |
| **Vite** | The development server and the production build (fast, modern bundler) |
| **React Router** | Page navigation without reloading (for example `/lesson/2.2`, `/experiment`) |
| **Firebase Authentication** | Google and email/password login |
| **Cloud Firestore** (Firebase) | Profiles, cloud progress saves, friends, friend requests, sparks |
| **Netlify** | Hosting. Every push to GitHub rebuilds and redeploys the site automatically |
| **GitHub** | Version control and the link to Netlify |
| **SVG** | All illustrations, the magazine covers, the circuit mat and characters, hand-coded (no image files) |
| **HTML Canvas** | The Sound Lab oscilloscope, the downloadable build-card PNG and the certificates |
| **Web Speech API** | Read-aloud lessons and glossary pronunciation |
| **Service Worker + Web App Manifest** | Installable app (PWA) that works offline |
| **qrcode** (npm package) | The QR code on the take-home card |
| **Web Audio API** | The Sound Lab synthesizer |
| **Plain CSS** | The custom design system (colors, type, layout, animation, mobile layouts). No CSS framework |
| **Google Fonts** | Bricolage Grotesque (display and body), JetBrains Mono (technical labels) and Atkinson Hyperlegible (easy-read mode) |
| **Figma / Canva** (design team) | Original mockups, color palette and layout inspiration |

The code is plain JavaScript, not TypeScript. We didn't use a UI kit, a game engine or a circuit library: the circuit simulator, quiz engine, spaced-repetition system, progress system, teacher analytics and all graphics were written for this project.

---

## 6. Run it on your computer

You need **Node.js 18 or newer** (download it from nodejs.org).

```bash
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:5173). To try it on your phone, run `npm run dev -- --host` and open the "Network" address on a phone on the same Wi-Fi.

- Without Firebase set up, the site runs in **guest mode**: everything works except accounts and friends.
- `npm run build` creates the production site in `dist/`.
- `npm run preview` serves that build locally.

---

## 7. Firebase setup (accounts, friends, cloud saves)

Firebase is Google's free backend. We use **Authentication** (login) and **Cloud Firestore** (the database). The free "Spark" plan is enough.

### Step 1: Create the project
1. Go to **https://console.firebase.google.com** and sign in with a Google account.
2. Click **Create a project** (or **Add project**). Name it `circuitcraft` (any name works).
3. Google Analytics is optional. You can turn it off. Click **Create project**, then **Continue**.

### Step 2: Register a web app and copy the config
1. On the project home page, click the **web icon `</>`** ("Add app" → Web).
2. App nickname: `circuitcraft-web`. **Don't** tick "Firebase Hosting" (we use Netlify). Click **Register app**.
3. Firebase shows a code block that looks like this:
   ```js
   const firebaseConfig = {
     apiKey: "AIzaSyB...",
     authDomain: "circuitcraft-1234.firebaseapp.com",
     projectId: "circuitcraft-1234",
     storageBucket: "circuitcraft-1234.firebasestorage.app",
     messagingSenderId: "123456789012",
     appId: "1:123456789012:web:abcdef123456"
   };
   ```
   Keep this page open. You need these six values next. (You can always find them again at ⚙️ **Project settings → General → Your apps**.)

### Step 3: Paste the config into a `.env` file
1. In the project folder (next to `package.json`), make a copy of **`.env.example`** and name the copy **`.env`**.
2. Replace each value with your own, **without quotes**:
   ```env
   VITE_FIREBASE_API_KEY=AIzaSyB...
   VITE_FIREBASE_AUTH_DOMAIN=circuitcraft-1234.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=circuitcraft-1234
   VITE_FIREBASE_STORAGE_BUCKET=circuitcraft-1234.firebasestorage.app
   VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
   VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef123456
   ```
3. Stop and restart `npm run dev`. Vite only reads `.env` when it starts.

> **Is it safe to put these online?** Firebase web config values are *not* secret passwords. They identify your project, and the security rules (Step 6) protect the data. Still, `.env` is listed in `.gitignore` so it isn't uploaded to GitHub. On Netlify you'll enter the values in the dashboard instead (section 8).

You don't need to edit any code file. `src/lib/firebase.js` already reads these six variables.

### Step 4: Turn on sign-in methods
1. Left menu → **Build → Authentication → Get started**.
2. **Sign-in method** tab:
   - Click **Google** → toggle **Enable** → choose a support email → **Save**.
   - Click **Add new provider → Email/Password** → enable the first toggle (Email/Password) → **Save**.

### Step 5: Create the Firestore database
1. Left menu → **Build → Firestore Database → Create database**.
2. Choose a location near your users (for example `us-central` / `nam5`). You can't change it later.
3. Choose **Start in production mode** → **Create**.

### Step 6: Paste the security rules
1. In Firestore, open the **Rules** tab.
2. Delete everything in the editor.
3. Open the file **`firestore.rules`** from this project, copy **all** of it, and paste it into the editor.
4. Click **Publish**.

These rules mean:
- Only signed-in users can read profiles.
- You can only edit your own profile.
- Usernames are unique.
- Friend requests can only be read by the two people involved.
- Only your friends can send you sparks.
- Only a class's teacher can change or delete it.
- Students can only add or remove themselves from a class.

> If you set Firebase up before Classroom mode existed, paste the new `firestore.rules` again and click **Publish**.

No extra database indexes are needed.

### Step 7: Authorize your website domains
Google sign-in only works on domains you approve.
1. **Authentication → Settings → Authorized domains**.
2. `localhost` is already there. After you deploy (section 8), click **Add domain** and add your Netlify address, for example `circuitcraft.netlify.app`, plus any custom domain.

### Step 8: Test it
Run `npm run dev`, go to **Log in**, sign in with Google, then pick a username and avatar. In the Firebase console you should now see:
- a user under **Authentication → Users**
- documents in the `users` and `usernames` collections in **Firestore**

To test friends, sign up a second account in a private/incognito window and search for the first username.

### What gets stored (data model)
| Collection | Document | Contents |
|---|---|---|
| `users` | `{uid}` | `username`, `displayName`, `avatar`, `color`, `bio`, `friendCode`, `xp`, `badges[]`, `lessonsCompleted`, `streak`, `progress{…}` |
| `users/{uid}/friends` | `{friendUid}` | `since` |
| `users/{uid}/sparks` | auto id | `fromUid`, `from{name, avatar, color}`, `type`, `createdAt` |
| `usernames` | `{lowercase name}` | `uid` (reserves the name) |
| `friendRequests` | `{fromUid}_{toUid}` | `fromUid`, `toUid`, `from{…}`, `to{…}`, `createdAt` |
| `classes` | `{6-letter code}` | `code`, `name`, `teacherUid`, `teacherName`, `assigned` (lesson id), `createdAt` |
| `classes/{code}/members` | `{studentUid}` | `uid`, `username`, `joinedAt` |

A student's profile also stores `classCode` (the class they've joined). Their `progress` includes flashcard levels (`cards`), the mistake bank (`mistakes`) and daily practice counts (`practice`).

---

## 8. Deploy to Netlify from GitHub

1. **Push the code to GitHub** (the `.env` file stays on your computer because it's git-ignored):
   ```bash
   git add .
   git commit -m "CircuitCraft"
   git push
   ```
2. Go to **https://app.netlify.com** → **Add new site → Import an existing project → GitHub**, then pick this repository.
3. Build settings are read automatically from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. **Before the first deploy** (or afterwards under **Site configuration → Environment variables**), click **Add a variable** and add all six, with the same names and values as your `.env`:
   `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID`, `VITE_FIREBASE_APP_ID`
5. Click **Deploy**. If you added the variables after deploying, go to **Deploys → Trigger deploy → Deploy site**, because the values are baked in at build time.
6. Copy your site address (for example `https://circuitcraft.netlify.app`) and add it to Firebase **Authorized domains** (section 7, Step 7).

From now on, every `git push` redeploys the site automatically. `netlify.toml` also includes the single-page-app redirect, so links like `/lesson/2.2` work when shared or refreshed.

---

## 9. How it's built

**Stack:** see [What it's made with](#5-what-its-made-with). Pages and experiments are lazy-loaded so the first page opens quickly.

```
├── index.html
├── public/              favicon, app icons, manifest.webmanifest, sw.js (offline support)
├── netlify.toml           Netlify build + SPA redirect
├── firestore.rules        Paste into Firebase → Firestore → Rules
├── .env.example           Copy to .env and add your Firebase config
└── src/
    ├── main.jsx / App.jsx Routing and providers
    ├── styles/global.css  Design system (colors, type, every component)
    ├── lib/               firebase.js, social.js (friends/sparks), classroom.js (teacher mode), certificate.js, a11y.js, storage.js
    ├── context/           AuthContext (login/profile), ProgressContext (XP, badges, cloud sync)
    ├── data/              curriculum, quizzes, badges, museum, mysteries, characters, careers, demoStudent
    ├── components/        Navbar, MagazineCover, ProgressRoad, PartArt, Character, Sticker, Matcher…
    ├── pages/             Home, Chapters, Issue, Lesson, Experiment, Practice, Classroom, Careers, Try, Families, Glossary,
    │                      Labs, Museum, CaseFiles, Notebook, Login, Profile, Friends, About
    └── features/
        ├── quiz/          Brain.exe (the structure required by the spec)
        ├── experiments/   One file per lesson experiment
        ├── circuit/       engine.js (circuit solver) + CircuitBoard.jsx (toolbox + mat)
        └── labs/          CircuitPlayground, LogicLab, SoundLab, BuildLab, PCAssembly
```

**The circuit engine** (`src/features/circuit/engine.js`) turns the grid into an electrical network. Wires merge connection points into nodes, and each part becomes a resistor, voltage source or diode model. It then solves the network with Modified Nodal Analysis, the same method professional circuit simulators use. LEDs are solved iteratively so they conduct only in the forward direction. Batteries have internal resistance, so a short circuit shows up as a dangerously high current instead of crashing the solver.

**Progress and rewards** (`src/context/ProgressContext.jsx`):
- The last lesson or lab you worked on is remembered, which powers the Continue button.
- The days you were active are stored, which powers the streak and the 7-day dots.
- The first, latest and best quiz scores are all stored, which powers the improvement bars.
- XP is *derived* from what you've done, so it can never drift out of sync.
- Badges are checked after every action.
- Day streaks are tracked automatically.
- Progress is saved to the browser instantly and to Firestore shortly after (debounced) when logged in.

**Adding content** is just editing data files:
- New quiz questions go in `src/data/quizzes.js`.
- New museum exhibits go in `src/data/museum.js`.
- New daily cases go in `src/data/mysteries.js`.

---

## 10. Troubleshooting

| Problem | Fix |
|---|---|
| Want to see the first-visit welcome again | Open the site in a private/incognito window, or clear the site's data in your browser. |
| "Demo student" banner won't go away | Tap **Reset** on the banner (or on the /try page). |
| Creating a class says permission denied | Re-publish the latest `firestore.rules` (section 7, Step 6). |
| QR code points to `localhost` | That's expected when running locally. On the deployed Netlify site it points to the live address. |
| The site shows an old version after deploying | It's cached for offline use. Refresh once or twice and the newest version loads. |
| Login page says "Firebase isn't connected yet" | The `.env` file is missing or misnamed, or the dev server wasn't restarted. On Netlify, the environment variables are missing: add them and redeploy. |
| "This website's domain isn't authorized" | Add the domain under Firebase → Authentication → Settings → Authorized domains. |
| "This sign-in method isn't enabled" | Enable Google and Email/Password (section 7, Step 4). |
| "Firestore refused the request" / permission-denied | Publish the rules from `firestore.rules` (section 7, Step 6). |
| Google pop-up closes instantly | Allow pop-ups for the site in your browser. |
| Refreshing `/lesson/1.2` on Netlify shows 404 | Make sure `netlify.toml` is in the repo root. |
| No sound in the Sound Lab | Click a key first (browsers block audio until you interact) and check the volume knob. |

---

*Simulations are simplified models for learning. Real components vary, so always check datasheets before building real circuits.*
