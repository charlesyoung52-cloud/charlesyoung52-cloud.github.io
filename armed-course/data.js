// Platforms Training Academy - 28-Hour Online Armed Security Course (20-Hr Online Classroom + 8-Hr Range Qualification)
// Chicago, IL | platformstraining.com | Lead Instructor: Charles Young
// State of Illinois Firearm Control Card ("Tan Card") Certification (225 ILCS 447 / 68 Ill. Adm. Code 1240.510 / IDFPR Approved Curriculum #102-000398)

const COURSE_META = {
    title: "Online Armed Security Course",
    subtitle: "20-Hour IDFPR Armed Classroom (Curriculum #102-000398) + Included 8-Hour Eagle Sports Range Qualification",
    academy: "Platforms Training Academy",
    curriculumNumber: "102-000398",
    instructorNumber: "263-000693",
    location: "200 E 75th St, Chicago, IL 60619",
    rangeLocation: "Eagle Sports Range, 5900 W 159th St, Oak Forest, IL 60452",
    phone: "(773) 873-2591",
    website: "https://www.platformstraining.com",
    instructor: "Charles Young",
    courseHours: 20,
    rangeHours: 8,
    totalStatutoryHours: 28,
    passingScore: 75,
    totalQuestions: 50,
    passingCorrect: 38,
    maxAttempts: null,
    examDurationSeconds: 0,
    courseGoal: "To instill uncompromising firearm safety habits, mastery of revolver and semi-automatic pistol components, cartridge and pistol malfunction clearing, the fundamentals of pistol shooting, Illinois deadly force law (720 ILCS 5/7-1), and range qualification readiness required for Illinois Firearm Control Card (Tan Card) certification under 68 Ill. Adm. Code 1240.510 (IDFPR Approved Curriculum #102-000398)."
};

const LESSONS_DATA = [
    {
        id: 1,
        number: "Lesson 1",
        title: "Administrative Items, 4 Rules for Safe Gun Handling, Causes of Firearm Accidents & Pistol Storage",
        duration: "2 Hours",
        icon: "shield-alt",
        summary: "Administrative items and written examination standards (75% passing = 38/50, unlimited attempts, no time limit), the 4 Rules for Safe Gun Handling, causes of firearm accidents (Ignorance vs. Carelessness), safe trigger finger position, and pistol storage (720 ILCS 5/24-9).",
        content: `
            <div class="lesson-learning-objectives">
                <h4><i class="fas fa-bullseye"></i> Learning Objectives</h4>
                <ul>
                    <li>Understand Platforms Training Academy administrative items (IDFPR Approved Curriculum #102-000398) and the 75% passing (38/50) written examination standard with unlimited attempts and no time limit.</li>
                    <li>Memorize and apply the 4 Rules for Safe Gun Handling in every duty and training environment.</li>
                    <li>Distinguish between the two primary root causes of firearm accidents: <strong>Ignorance</strong> (lack of knowledge) and <strong>Carelessness</strong> (poor or improper attitude).</li>
                    <li>Demonstrate proper Safe Trigger Finger Position along the pistol frame and comply with Illinois firearm storage mandates (720 ILCS 5/24-9).</li>
                </ul>
            </div>

            <div class="instructor-field-narration" id="field-narration-les-1">
                <div class="narration-header">
                    <div class="narrator-meta">
                        <span class="narrator-badge"><i class="fas fa-microphone-alt"></i> FIELD INSTRUCTOR NARRATION &amp; CASE STUDY</span>
                        <h3 class="narration-title">The Locker Room Negligent Discharge That Ended a Career Before Shift One</h3>
                        <span class="narrator-byline"><i class="fas fa-user-shield"></i> Lead Instructor Charles Young &bull; Platforms Training Academy &bull; 4 Min Read</span>
                    </div>
                </div>
                <div class="narration-body-text">
                    <p>Welcome to the Platforms Training Academy 20-Hour Armed Security Course. Stepping up from an unarmed PERC guard to an armed Illinois Tan Card officer changes everything about your professional responsibility. When you strap a loaded duty pistol onto your belt on 75th Street or downtown in the Loop, there is no undo button—once a projectile leaves the muzzle at 1,150 feet per second, your training, discipline, and legal judgment are permanently attached to wherever that bullet lands.</p>
                    <p>Years ago in Cook County, a newly hired armed officer arrived fifteen minutes early for an overnight armored lobby post. Inside the employee breakroom, he unholstered his 9mm service pistol to wipe lint off the slide while chatting with the outgoing guard. He thought he had dropped the magazine first, when in reality he racked the slide with a loaded magazine still seated, dropped the magazine second, and pointed the pistol toward a drywall partition while pressing the trigger to release the striker. The live round still sitting in the chamber punched straight through two sheets of drywall and lodged into a steel locker four inches from his coworker's head.</p>
                    <p>Nobody died that night by sheer luck—but that officer lost his employment on the spot, faced Reckless Discharge of a Firearm felony charges under 720 ILCS 5/24-1.5, and had his PERC and Tan Card credentials permanently revoked by IDFPR. Notice what caused that catastrophe: it was not a mechanical defect in the firearm. It was <strong>Carelessness</strong>—a failure to apply the 4 Rules for Safe Gun Handling that he already knew on paper.</p>
                    <p>In this course, safety is never treated as a formality before the "real" tactical material begins. Safety IS the tactical foundation. Every time you touch a firearm—at home, in your duty holster, or on the firing line with me at Eagle Sports Range—all four safety rules operate together as redundant life-saving barriers.</p>
                </div>
                <div class="narration-footer-takeaway">
                    <strong><i class="fas fa-lightbulb" style="color:var(--brand-green);"></i> CRITICAL ON-THE-JOB MEMORY ANCHOR:</strong>
                    Mechanical safeties can fail; human discipline cannot. Keep the muzzle pointed in a safe direction and keep your index finger high along the frame—above and away from the trigger guard—until your sights are on a lawful threat and you have made the conscious decision to shoot.
                </div>
            </div>

            <h3 id="sec1-1">1. Administrative Items</h3>
            <p>Under the Illinois Private Detective, Private Alarm, Private Security, Fingerprint Vendor, and Locksmith Act of 2004 (<strong>225 ILCS 447</strong>) and <strong>68 Ill. Adm. Code 1240.510</strong> (<strong>IDFPR Approved Curriculum #102-000398</strong>), armed security candidates must complete <strong>20 hours of armed security classroom instruction</strong> (authorized online under Section 1240.510(a)) followed by <strong>8 hours of live-fire range training and qualification</strong> (minimum 50 rounds at Eagle Sports Range).</p>
            <ul>
                <li><strong>Zero Live Ammunition Policy in Study/Dry-Fire Areas:</strong> Whenever inspecting, dry-practicing, or studying firearm mechanics outside a live firing line, zero live ammunition is permitted in the immediate training workspace.</li>
                <li><strong>Security of Firearms:</strong> Duty firearms must remain secured in an approved retention holster or locked transport case unless explicitly instructed by a Range Safety Officer on the firing line.</li>
                <li><strong>Final Written Examination Standard:</strong> At the conclusion of all 10 online lessons, you must pass the <strong>50-question comprehensive written examination</strong> with a minimum score of <strong>75% (38 out of 50 correct)</strong>. There is <strong>no time limit</strong> and you have <strong>unlimited attempts</strong>.</li>
            </ul>

            <h3 id="sec1-2">2. 4 Rules for Safe Gun Handling</h3>
            <p>Every armed security professional must internalize and obey the <strong>4 Rules for Safe Gun Handling</strong> without exception:</p>
            <ol>
                <li><strong>RULE #1 — ALWAYS KEEP THE GUN POINTED IN A SAFE DIRECTION:</strong> A "safe direction" is one in which an unintended discharge would cause zero injury to any person and minimal property damage, accounting for surface ricochets and wall penetration (drywall, glass, and hollow doors do NOT stop pistol rounds).</li>
                <li><strong>RULE #2 — ALWAYS KEEP YOUR FINGER OFF THE TRIGGER UNTIL READY TO SHOOT:</strong> Natural startle reflexes, stumbling, or sympathetic grip clenching can cause an involuntary 15-to-25-pound squeeze of the fingers. Indexing your finger outside the trigger guard prevents startle discharges.</li>
                <li><strong>RULE #3 — ALWAYS KEEP THE GUN UNLOADED UNTIL READY TO USE:</strong> Unless actively deployed for authorized armed duty or commanded to load on the firing line, firearms should remain cleared and unloaded. Never assume a gun is unloaded—personally verify the chamber visually and physically every time you pick it up.</li>
                <li><strong>RULE #4 — ALWAYS KNOW WHAT IS IN FRONT OF &amp; BEHIND YOUR TARGET:</strong> An armed officer in a crowded Chicago retail corridor, hospital lobby, or apartment complex is legally and morally accountable for every round fired. You must identify the target positively and assess both the foreground and the backstop beyond the threat.</li>
            </ol>

            <figure class="armed-scenario-card">
                <div class="armed-slide-img-wrap photo-wrap">
                    <img src="assets/armed_les01_four_safety_rules.jpg" alt="Uniformed armed security trainee on an indoor range demonstrating all 4 Rules for Safe Gun Handling with a slide-locked-open 9mm pistol pointed downrange and finger off trigger" loading="lazy">
                </div>
                <figcaption class="armed-scenario-body">
                    <div class="armed-scenario-header">
                        <span class="armed-scenario-badge"><i class="fas fa-shield-alt"></i> SAFETY STANDARD 1.1</span>
                        <span class="armed-scenario-title">Applying All 4 Rules for Safe Gun Handling Simultaneously</span>
                    </div>
                    <p class="armed-scenario-desc"><strong>Range Application:</strong> Under direct instructor supervision in an indoor stall, a uniformed armed trainee demonstrates overlapping firearm safety—keeping the unloaded, slide-locked-open 9mm pistol pointed straight downrange at an approved backstop with the index finger straight along the frame outside the trigger guard.</p>
                    <div class="armed-scenario-meta-grid">
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-check-double"></i> Overlapping Redundancy</span>
                            Following all 4 rules together builds a fail-safe envelope: <strong>(1)</strong> Safe muzzle direction, <strong>(2)</strong> Finger off trigger until ready to shoot, <strong>(3)</strong> Unloaded until ready to use, and <strong>(4)</strong> Know your target, foreground, and backstop.
                        </div>
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-exclamation-circle"></i> Preventing Both Root Causes</span>
                            Disciplined habit eliminates both <strong>Ignorance</strong> (lack of safety/mechanical knowledge) and <strong>Carelessness</strong> (complacency or failure to apply rules you already know).
                        </div>
                    </div>
                </figcaption>
            </figure>

            <h3 id="sec1-3">3. Causes of Firearm Accidents: Ignorance vs. Carelessness</h3>
            <p>Virtually 100% of firearm "accidents" are preventable negligent events stemming from two human root causes:</p>
            <div class="callout warning">
                <strong>THE TWO ROOT CAUSES OF FIREARM ACCIDENTS:</strong>
                <ul>
                    <li><strong>1. IGNORANCE (Lack of Knowledge):</strong>
                        <ul>
                            <li>Ignorance of the Rules for Safe Gun Handling; or</li>
                            <li>Ignorance of the proper mechanical way to operate a specific pistol (e.g., not knowing whether removing a magazine clears a chambered round).</li>
                        </ul>
                    </li>
                    <li><strong>2. CARELESSNESS (Poor or Improper Attitude):</strong>
                        <ul>
                            <li>Failure to <em>apply</em> the Rules for Safe Gun Handling despite knowing them; or</li>
                            <li>Failure to safely operate a pistol due to complacency, rushing, horseplay, distraction, or overconfidence.</li>
                        </ul>
                    </li>
                </ul>
            </div>

            <h3 id="sec1-4">4. Safe Trigger Finger Position</h3>
            <p>With the pistol pointed in a safe direction, the shooting-hand <strong>index finger must be placed straight alongside the frame (receiver) of the pistol, high above and away from the trigger guard</strong>. Do not rest your finger on the front of the trigger guard or hover inside the guard.</p>

            <figure class="armed-scenario-card">
                <div class="armed-slide-img-wrap photo-wrap">
                    <img src="assets/armed_les01_trigger_finger_index.jpg" alt="Macro close-up of an armed security officer's shooting hand with the index finger resting straight, flat, and high along the polymer pistol frame outside the trigger guard" loading="lazy">
                </div>
                <figcaption class="armed-scenario-body">
                    <div class="armed-scenario-header">
                        <span class="armed-scenario-badge"><i class="fas fa-hand-point-right"></i> SAFETY STANDARD 1.2</span>
                        <span class="armed-scenario-title">Safe Trigger Finger Indexing — High &amp; Flat Along the Frame</span>
                    </div>
                    <p class="armed-scenario-desc"><strong>Mechanical Detail:</strong> Whenever drawing, clearing, reloading, moving, or issuing verbal challenges, the shooting-hand index finger rests dead-straight and flat against the upper polymer receiver/frame—completely above and outside the trigger guard opening.</p>
                    <div class="armed-scenario-meta-grid">
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-bolt"></i> Defeating the Startle Reflex</span>
                            Sudden loud noises, tripping, or support-hand clenching can trigger an involuntary <strong>15–25 lb sympathetic squeeze</strong>. Indexing high on solid frame steel makes a startle discharge physically impossible.
                        </div>
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-crosshairs"></i> When Finger Enters the Guard</span>
                            Your index finger transitions onto the trigger face <strong>ONLY</strong> after your sights are aligned on a verified lethal threat (or range target) and you have made the conscious decision to fire.
                        </div>
                    </div>
                </figcaption>
            </figure>

            <h3 id="sec1-5">5. Pistol Storage (720 ILCS 5/24-9)</h3>
            <p>Off-duty storage of your duty weapon requires both environmental protection and strict unauthorized-access prevention:</p>
            <ul>
                <li><strong>Environmental Protection:</strong> Store firearms in a <strong>cool, dry place</strong> to prevent moisture condensation, rust, corrosion of internal springs, and lubricant degradation.</li>
                <li><strong>Access Prevention:</strong> Store firearms in a locked safe, lockbox, or mechanical locking device where <strong>children or unauthorized persons cannot access them</strong>.</li>
                <li><strong>Illinois Statutory Mandate (720 ILCS 5/24-9 — Firearms; Child Protection):</strong> Under Illinois law, it is unlawful for any person to store or leave a loaded firearm on premises under their control if they know or reasonably should know that a minor under the age of <strong>14 years</strong> (and under Illinois FOID safe-storage reporting rules, any prohibited/unauthorized person) is likely to gain access without lawful permission, unless secured by a trigger lock, locked box, or secure location. If a minor gains access and causes great bodily harm or death, the firearm owner faces criminal prosecution and catastrophic civil liability.</li>
            </ul>

            <figure class="armed-scenario-card">
                <div class="armed-slide-img-wrap photo-wrap">
                    <img src="assets/armed_les01_safe_pistol_storage.jpg" alt="Heavy-duty steel quick-access biometric handgun safe bolted inside a dark closet shelf storing an unloaded 9mm duty pistol and separate magazine compartment" loading="lazy">
                </div>
                <figcaption class="armed-scenario-body">
                    <div class="armed-scenario-header">
                        <span class="armed-scenario-badge"><i class="fas fa-lock"></i> STORAGE COMPLIANCE 1.3</span>
                        <span class="armed-scenario-title">Off-Duty Safe Storage &amp; Child-Access Prevention (720 ILCS 5/24-9)</span>
                    </div>
                    <p class="armed-scenario-desc"><strong>Off-Duty Protocol:</strong> Inside a dry interior closet, a heavy-gauge steel biometric handgun lockbox bolted directly to structural shelving secures an unloaded 9mm duty pistol separately from its magazine—protecting internal springs from humidity while blocking unauthorized access.</p>
                    <div class="armed-scenario-meta-grid">
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-gavel"></i> Illinois Statutory Duty (720 ILCS 5/24-9)</span>
                            Allowing a minor under <strong>14</strong> or an unauthorized/FOID-prohibited individual to access an unsecured firearm exposes the officer to criminal charges, civil wrongful-injury liability, and FOID/PERC/Tan Card revocation.
                        </div>
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-thermometer-half"></i> Environmental Preservation</span>
                            Store firearms in a <strong>cool, dry place</strong> (avoid damp basements or hot vehicle trunks) with a light protective film on steel surfaces so rust and lubricant breakdown never compromise reliability.
                        </div>
                    </div>
                </figcaption>
            </figure>
        `,
        scenarioSimulation: {
            title: "Tactical Scenario: Shift-Change Firearm Handover in Security Office",
            setup: "You arrive for your morning armed post at a commercial medical center. The outgoing night-shift officer removes a semi-automatic duty pistol from the company lockbox, tells you 'Don't worry, I already unloaded it last night,' and hands it toward you.",
            question: "Which immediate action adheres strictly to the 4 Rules for Safe Gun Handling and Safe Trigger Finger Position?",
            options: [
                {
                    text: "Take his word for it since he is a veteran officer, place your finger on the trigger to test the trigger pull weight, and insert the pistol directly into your holster.",
                    correct: false,
                    feedback: "INCORRECT. Trusting someone else's word and pressing the trigger without clearing the pistol exemplifies Carelessness and violates Rules #1, #2, and #3."
                },
                {
                    text: "Accept the pistol keeping the muzzle pointed in a safe direction with your index finger flat along the frame above the trigger guard, remove the magazine if present, lock the slide to the rear, and visually and physically inspect the chamber yourself.",
                    correct: true,
                    feedback: "CORRECT! Every time a firearm changes hands, you must maintain muzzle control (Rule #1), index your finger high along the frame outside the trigger guard (Rule #2), and personally verify the chamber is empty (Rule #3)."
                },
                {
                    text: "Point the pistol upward toward the occupied second-floor office ceiling and rack the slide twice rapidly with the magazine still inserted.",
                    correct: false,
                    feedback: "INCORRECT. An occupied second floor is NOT a safe direction, and racking the slide with a loaded magazine seated chambers a live cartridge rather than clearing the weapon."
                }
            ],
            illustration: null
        },
        checkOnLearning: [
            {
                id: "c1_1",
                question: "When an experienced officer knows the 4 Rules for Safe Gun Handling on paper but fails to apply them due to complacency or rushing, which root cause of firearm accidents is present?",
                options: [
                    "Mechanical Tolerance Drift",
                    "Ignorance (Lack of Knowledge)",
                    "Carelessness (Poor or Improper Attitude)",
                    "Ammunition Overpressure"
                ],
                correctAnswer: "Carelessness (Poor or Improper Attitude)",
                remediationTarget: "sec1-3",
                explanation: "Ignorance is a lack of knowledge of safety rules or pistol operation, whereas Carelessness is a poor or improper attitude—failing to apply the safety rules you already know."
            },
            {
                id: "c1_2",
                question: "Where must the shooting-hand index finger be positioned whenever you are NOT actively on target and ready to fire?",
                options: [
                    "Lightly resting on the face of the trigger to save reaction time",
                    "Hooked underneath the bottom of the trigger guard",
                    "Placed straight alongside the frame of the pistol, above and away from the trigger guard",
                    "Wrapped tightly over the rear sight blade"
                ],
                correctAnswer: "Placed straight alongside the frame of the pistol, above and away from the trigger guard",
                remediationTarget: "sec1-4",
                explanation: "Safe trigger finger indexing requires keeping the index finger flat along the pistol frame, above and away from the trigger guard, until sights are aligned on target and you decide to shoot."
            },
            {
                id: "c1_3",
                question: "What are the mandatory testing parameters for the Platforms Training Academy 20-Hour Armed Security Course written exam (IDFPR Approved Curriculum #102-000398)?",
                options: [
                    "50% minimum passing score (25/50)",
                    "75% minimum passing score (38/50) with unlimited attempts and no time limit",
                    "95% minimum passing score (48/50), 1 attempt only",
                    "No written test is required prior to live-fire range qualification"
                ],
                correctAnswer: "75% minimum passing score (38/50) with unlimited attempts and no time limit",
                remediationTarget: "sec1-1",
                explanation: "Per Platforms Training Academy and IDFPR armed training standards (IDFPR Approved Curriculum #102-000398), trainees must score at least 75% (38/50) on the 50-question written examination, with unlimited attempts and no time limit."
            }
        ],
        takeaways: [
            "Memorize all 4 Rules: Safe Direction, Finger Off Trigger, Unloaded Until Ready, Know Target Front & Behind.",
            "Ignorance = Lack of Knowledge; Carelessness = Failure to Apply Rules (Poor Attitude).",
            "Index trigger finger straight along the frame, high above the trigger guard.",
            "Store firearms unloaded/secured in a cool, dry place inaccessible to children or unauthorized persons (720 ILCS 5/24-9)."
        ]
    },
    {
        id: 2,
        number: "Lesson 2",
        title: "Semi-Automatic Pistol Components, Parts of a Semi-Automatic Pistol Barrel & Functions of a Semi-Automatic Slide",
        duration: "2 Hours",
        icon: "sliders-h",
        summary: "Detailed anatomy of modern duty semi-automatic pistols (slide, frame, barrel, ejection port, slide stop, magazine release, takedown lever, safety, beavertail), integral barrel chamber & locking lugs, and the 3 mechanical functions of the reciprocating slide.",
        content: `
            <div class="lesson-learning-objectives">
                <h4><i class="fas fa-bullseye"></i> Learning Objectives</h4>
                <ul>
                    <li>Identify all major assemblies and external controls on a duty semi-automatic pistol.</li>
                    <li>Contrast semi-automatic barrel construction (integral <strong>chamber</strong> and <strong>locking lugs</strong>) against revolver barrels.</li>
                    <li>Recite the <strong>3 mechanical functions of a semi-automatic slide</strong> during every firing cycle.</li>
                    <li>Understand why magazine removal alone NEVER guarantees an empty chamber on a semi-automatic pistol.</li>
                </ul>
            </div>

            <div class="instructor-field-narration" id="field-narration-les-2">
                <div class="narration-header">
                    <div class="narrator-meta">
                        <span class="narrator-badge"><i class="fas fa-microphone-alt"></i> FIELD INSTRUCTOR NARRATION &amp; CASE STUDY</span>
                        <h3 class="narration-title">Mastering the Machine That Protects Your Life</h3>
                        <span class="narrator-byline"><i class="fas fa-user-shield"></i> Lead Instructor Charles Young &bull; Platforms Training Academy &bull; 3 Min Read</span>
                    </div>
                </div>
                <div class="narration-body-text">
                    <p>Over 90% of Illinois armed security officers qualify with and carry a duty semi-automatic pistol—from the iconic <strong>Government Model 1911</strong> (whose external hammer, thumb safety, beavertail grip safety, and slide stop display every mechanical control in plain view) to modern polymer service pistols like the Glock 17/19, Smith &amp; Wesson M&amp;P, or SIG Sauer P320—while specialized contracts still issue classic Double-Action revolvers. Yet if you ask an untrained shooter what actually happens in the 60 milliseconds after they press the trigger, most have no idea.</p>
                    <p>Understanding how your slide, locking lugs, extractor, ejector, magazine spring, and slide stop work together is not trivia for gunsmiths—it is how you diagnose and fix a stoppage in the middle of a lethal-force fight without looking down in confusion. For example, when your slide locks open to the rear during a string of fire, is your gun jammed, or did the empty magazine follower push up the <strong>slide stop</strong> to tell you it's time for an emergency reload? Conversely, if your high thumb accidentally rides on top of that slide stop lever during recoil, your pistol will fail to lock back on an empty magazine—leaving you pressing a dead trigger when you need a reload most.</p>
                    <p>Study the diagrams in this module until you can point to every lever, port, and lug blindfolded. On range day, when I say "lock your slide to the rear and show me clear," your hands will move with calm, professional certainty.</p>
                </div>
                <div class="narration-footer-takeaway">
                    <strong><i class="fas fa-lightbulb" style="color:var(--brand-green);"></i> CRITICAL ON-THE-JOB MEMORY ANCHOR:</strong>
                    Every time a semi-auto fires, the reciprocating slide performs 3 jobs: (1) Extracts &amp; ejects the spent case, (2) Cocks the hammer or striker/firing pin, and (3) Feeds the top cartridge from the magazine into the chamber.
                </div>
            </div>

            <h3 id="sec2-1">1. Semi-Automatic Pistol Components</h3>
            <p>A semi-automatic ("autoloading") pistol harnesses recoil energy to cycle the action automatically for each shot, firing <strong>one round per single press of the trigger</strong>:</p>
            <ul>
                <li><strong>Frame (Receiver):</strong> Lower polymer or metal chassis housing the trigger group, grip panels/front strap/backstrap, <strong>beavertail</strong> (rear frame tang protecting the hand from slide bite), trigger guard, and magazine well.</li>
                <li><strong>Action (Slide &amp; Internal Parts):</strong> The reciprocating steel <strong>slide</strong> riding on frame rails, containing the firing pin/striker, extractor, recoil spring assembly, and <strong>ejection port</strong>.</li>
                <li><strong>Barrel (Inside of Slide):</strong> Houses the integral chamber, locking lugs, rifled bore, and muzzle.</li>
                <li><strong>Magazine &amp; Magazine Release:</strong> Removable spring-loaded box storing cartridges vertically; pressing the <strong>magazine release</strong> button drops the magazine out of the grip well.</li>
                <li><strong>Slide Stop (Slide Lock Lever):</strong> Pushed upward automatically by the magazine follower after the last round is fired to lock the slide open; also used manually to lock the slide rearward when clearing the pistol.</li>
                <li><strong>Takedown Lever:</strong> Mechanical latch rotated or pulled down—ONLY after verifying the pistol is completely unloaded—to field-strip the slide assembly from the frame for cleaning.</li>
                <li><strong>Safety (Thumb / Grip / Trigger Safety):</strong> Mechanical block designed to inhibit unintended firing (note: mechanical safeties supplement—never replace—Rule #1 and Rule #2!).</li>
            </ul>

            <figure class="armed-scenario-card">
                <div class="armed-slide-img-wrap photo-wrap">
                    <img src="assets/armed_les02_1911_labeled_components.jpg" alt="Labeled dark-slate armorer diagram of a stainless Government Model 1911 semi-automatic pistol and detachable box magazine identifying all 17 major assemblies and external operating controls" loading="lazy">
                </div>
                <figcaption class="armed-scenario-body">
                    <div class="armed-scenario-header">
                        <span class="armed-scenario-badge"><i class="fas fa-sliders-h"></i> ARMORER REFERENCE 2.1A</span>
                        <span class="armed-scenario-title">Semi-Automatic Pistol Components — Labeled 1911 Platform &amp; Controls</span>
                    </div>
                    <p class="armed-scenario-desc"><strong>1911 Semi-Automatic Architecture:</strong> Displayed in left-side armorer profile with precision component callouts, this classic full-size <strong>1911 semi-automatic pistol</strong> exposes every external semi-automatic assembly in high-contrast steel: the reciprocating <strong>Slide &amp; Action</strong>, <strong>Barrel &amp; Muzzle</strong> (inside slide), <strong>Ejection Port</strong>, <strong>Front &amp; Rear Sights</strong>, external <strong>Hammer &amp; Hammer Spur</strong>, <strong>Frame (Receiver)</strong>, and <strong>Detachable Box Magazine</strong>.</p>
                    <div class="armed-scenario-meta-grid">
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-cogs"></i> Operating Levers, Buttons &amp; Safeties</span>
                            Master every labeled control: the <strong>Slide Stop (Takedown Lever)</strong> above the trigger guard, the round thumb-operated <strong>Magazine Release</strong>, the frame-mounted manual <strong>Thumb Safety</strong>, and the rear <strong>Beavertail (Grip Safety)</strong> protecting the shooting hand's web from slide bite.
                        </div>
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-hand-paper"></i> Grip Chassis &amp; Fire Control</span>
                            The lower <strong>Frame</strong> surrounds the <strong>Trigger</strong> with a solid steel <strong>Trigger Guard</strong> and anchors your master grip across four contact surfaces: textured <strong>Grip Panels</strong>, serrated <strong>Front Strap</strong>, and checkered <strong>Backstrap (Mainspring Housing)</strong>.
                        </div>
                    </div>
                </figcaption>
            </figure>

            <figure class="armed-scenario-card">
                <div class="armed-slide-img-wrap photo-wrap">
                    <img src="assets/armed_les02_revolver_labeled_components.jpg" alt="Labeled dark-slate armorer diagram of a stainless 4-inch Double-Action duty revolver identifying all 15 major component groups and external operating controls" loading="lazy">
                </div>
                <figcaption class="armed-scenario-body">
                    <div class="armed-scenario-header">
                        <span class="armed-scenario-badge"><i class="fas fa-sync-alt"></i> ARMORER REFERENCE 2.1B</span>
                        <span class="armed-scenario-title">Double-Action Revolver Components — Labeled Handgun Platform Comparison</span>
                    </div>
                    <p class="armed-scenario-desc"><strong>Revolver vs. 1911 Comparison:</strong> Contrasting directly against the magazine-fed 1911 above, this labeled 4-inch <strong>Double-Action duty revolver</strong> organizes its anatomy around a fixed <strong>Barrel (Rifled Bore)</strong> and <strong>Muzzle</strong>, a rotating multi-chamber <strong>Cylinder</strong>, and a solid steel <strong>Frame</strong> housing the internal <strong>Action</strong>.</p>
                    <div class="armed-scenario-meta-grid">
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-exchange-alt"></i> Key Mechanical Differences vs. Semi-Auto</span>
                            Instead of a reciprocating slide, magazine release, or slide stop, a revolver uses a left-side <strong>Cylinder Release Latch</strong> to swing out the <strong>Cylinder</strong> and an under-barrel <strong>Ejector Rod</strong> to extract spent cases simultaneously.
                        </div>
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-crosshairs"></i> Shared Sighting &amp; Grip Anatomy</span>
                            Both platforms share <strong>Front &amp; Rear Sights</strong>, an external <strong>Hammer &amp; Hammer Spur</strong>, a protected <strong>Trigger &amp; Trigger Guard</strong>, and a three-surface grip chassis (<strong>Front Strap</strong>, <strong>Backstrap</strong>, and <strong>Grip Panels</strong>).
                        </div>
                    </div>
                </figcaption>
            </figure>

            <h3 id="sec2-2">2. Parts of a Semi-Automatic Pistol Barrel &amp; Rifling</h3>
            <p>Unlike a revolver (where chambers sit inside the cylinder), a semi-automatic pistol barrel contains four critical integrated features:</p>
            <ol>
                <li><strong>Chamber:</strong> The enlarged rear section of the barrel machined to the exact dimensions of a single cartridge where ignition occurs.</li>
                <li><strong>Locking Lugs / Chamber Hood:</strong> Precision steel lugs on the barrel that lock into matching recesses inside the slide (or ejection port) at the moment of firing, keeping the breech safely locked until chamber pressure drops to a safe level.</li>
                <li><strong>Rifling:</strong> Spiraling lands and grooves inside the bore that spin-stabilize the projectile.</li>
                <li><strong>Muzzle:</strong> The forward exit crown of the barrel—the final point of contact with the bullet, which must be protected from dents or nicks to preserve accuracy.</li>
            </ol>

            <figure class="armed-scenario-card">
                <div class="armed-slide-img-wrap photo-wrap">
                    <img src="assets/armed_les02_barrel_labeled_components.jpg" alt="Labeled macro armorer diagram showing a removed semi-automatic steel barrel's Integral Chamber, Locking Lugs & Chamber Hood, Barrel Bore housing Internal Rifling, and Muzzle Crown" loading="lazy">
                </div>
                <figcaption class="armed-scenario-body">
                    <div class="armed-scenario-header">
                        <span class="armed-scenario-badge"><i class="fas fa-wrench"></i> ARMORER REFERENCE 2.2</span>
                        <span class="armed-scenario-title">Semi-Automatic Barrel Anatomy — Integral Chamber, Locking Lugs &amp; Muzzle Crown</span>
                    </div>
                    <p class="armed-scenario-desc"><strong>Component Inspection:</strong> Removed from the inverted slide behind it, a locked-breech 9mm steel barrel reveals its enlarged rear <strong>Integral Chamber</strong>, precision squared <strong>Locking Lugs / Chamber Hood</strong>, smooth exterior barrel tube housing internal rifling, and protective forward <strong>Muzzle Crown</strong>.</p>
                    <div class="armed-scenario-meta-grid">
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-lock"></i> Why Locking Lugs Are Vital</span>
                            At ignition (35,000 PSI), the barrel's <strong>Locking Lugs</strong> mate solidly into the slide's ejection-port recess—keeping the breech sealed until the bullet exits the muzzle and pressure drops safely.
                        </div>
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-exchange-alt"></i> Contrast vs. Revolver Barrels</span>
                            On a semi-automatic pistol, the single firing <strong>Chamber</strong> is machined integrally into the rear of the barrel itself, whereas on a revolver the chambers reside separately inside the rotating cylinder.
                        </div>
                    </div>
                </figcaption>
            </figure>

            <h3 id="sec2-3">3. Functions of a Semi-Automatic Slide</h3>
            <div class="callout warning">
                <strong>MEMORIZE THE 3 FUNCTIONS OF A SEMI-AUTOMATIC SLIDE:</strong>
                <p>When a cartridge fires (or when the shooter manually racks the slide completely to the rear and releases it), the slide performs three sequential mechanical functions:</p>
                <ol>
                    <li><strong>Rearward Stroke — EXTRACTING &amp; EJECTING:</strong> Extracts the fired (or chambered) case from the chamber via the extractor claw and ejects it clear of the pistol through the ejection port.</li>
                    <li><strong>Rearward Stroke — COCKING:</strong> Cocks the external hammer or resets/cocks the internal firing pin / striker mechanism.</li>
                    <li><strong>Forward Stroke — FEEDING &amp; CHAMBERING:</strong> Driven forward by the compressed recoil spring, strips and feeds the top cartridge from the magazine up the feed ramp into the barrel chamber, locking into battery.</li>
                </ol>
            </div>

            <figure class="armed-scenario-card">
                <div class="armed-slide-img-wrap photo-wrap">
                    <img src="assets/armed_les02_slide_cycling_functions.jpg" alt="High-speed indoor range close-up capturing a 9mm semi-automatic pistol slide reciprocating rearward mid-cycle as an empty brass case ejects into the air and the next cartridge rises to feed" loading="lazy">
                </div>
                <figcaption class="armed-scenario-body">
                    <div class="armed-scenario-header">
                        <span class="armed-scenario-badge"><i class="fas fa-sync"></i> CYCLE MECHANICS 2.3</span>
                        <span class="armed-scenario-title">The 3 Sequential Functions of a Reciprocating Semi-Automatic Slide</span>
                    </div>
                    <p class="armed-scenario-desc"><strong>High-Speed Cycle Capture:</strong> Frozen milliseconds after discharge on an indoor firing line, the steel slide travels briskly to its rear stop—spinning the empty spent brass casing clear of the ejection port while resetting the internal striker and exposing the next live 9mm round atop the magazine.</p>
                    <div class="armed-scenario-meta-grid">
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-backward"></i> Rearward Travel (Functions 1 &amp; 2)</span>
                            <strong>(1) Extracts &amp; Ejects</strong> the fired case via the extractor claw and ejector; <strong>(2) Cocks</strong> the external hammer or resets/cocks the internal firing pin / striker.
                        </div>
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-forward"></i> Forward Return Stroke (Function 3)</span>
                            <strong>(3) Feeds &amp; Chambers</strong> the top cartridge from the magazine into battery under full recoil-spring force—never 'ride' or slow the slide forward with your hand when racking!
                        </div>
                    </div>
                </figcaption>
            </figure>
        `,
        scenarioSimulation: {
            title: "Tactical Scenario: Racking the Slide While Riding It Forward",
            setup: "On the range, a fellow student inserts a loaded 10-round magazine into their semi-automatic pistol, pulls the slide back halfway, and keeps their hand gripping the slide to 'ease it gently forward' instead of pulling all the way back and releasing it cleanly. The pistol stops out of battery.",
            question: "Based on the 3 functions of a semi-automatic slide, why did easing ('riding') the slide forward cause a stoppage?",
            options: [
                {
                    text: "The compressed recoil spring needs its full forward velocity—unimpeded by the shooter's hand—to strip the top cartridge from the magazine, feed it up the ramp into the chamber, and lock the barrel locking lugs into battery.",
                    correct: true,
                    feedback: "CORRECT! Pull the slide briskly all the way to its rear stop and release it cleanly ('slingshot' or overhand release) so the recoil spring drives the slide forward with full force to feed and lock into battery."
                },
                {
                    text: "Semi-automatic slides only move forward when you pull the trigger twice rapidly.",
                    correct: false,
                    feedback: "INCORRECT. Pulling the trigger never closes an out-of-battery slide; the recoil spring drives the slide forward."
                },
                {
                    text: "Because semi-automatic barrels do not have chambers or locking lugs.",
                    correct: false,
                    feedback: "INCORRECT. Semi-automatic barrels feature both an integral chamber and locking lugs that lock into the slide."
                }
            ],
            illustration: null
        },
        checkOnLearning: [
            {
                id: "c2_1",
                question: "Which of the following accurately lists all THREE mechanical functions performed by a semi-automatic pistol slide during cycling?",
                options: [
                    "Spinning the cylinder, cooling the barrel, and engaging the thumb safety",
                    "Extracting & ejecting the fired case, cocking the hammer or firing pin, and feeding the top cartridge from the magazine into the chamber",
                    "Weighing the magazine, adjusting the rear sight, and polishing the feed ramp",
                    "Releasing the magazine onto the floor after every shot"
                ],
                correctAnswer: "Extracting & ejecting the fired case, cocking the hammer or firing pin, and feeding the top cartridge from the magazine into the chamber",
                remediationTarget: "sec2-3",
                explanation: "During rearward and forward travel, the slide (1) extracts and ejects the case, (2) cocks the hammer or firing pin, and (3) feeds the top cartridge from the magazine into the chamber."
            },
            {
                id: "c2_2",
                question: "Which barrel feature is found on a locked-breech semi-automatic pistol barrel to lock the barrel and slide together during peak firing pressure?",
                options: [
                    "Ejector Rod",
                    "Cylinder Release Latch",
                    "Locking Lugs",
                    "Grip Panels"
                ],
                correctAnswer: "Locking Lugs",
                remediationTarget: "sec2-2",
                explanation: "Semi-automatic barrels feature an integral chamber, locking lugs, rifling, and muzzle. The locking lugs mate with the slide until pressure drops safely."
            },
            {
                id: "c2_3",
                question: "What protects the web of the shooter's hand from being pinched or cut by the rearward-moving slide on a semi-automatic pistol?",
                options: [
                    "The Front Sight",
                    "The Beavertail (rear frame tang)",
                    "The Magazine Baseplate",
                    "The Muzzle Crown"
                ],
                correctAnswer: "The Beavertail (rear frame tang)",
                remediationTarget: "sec2-1",
                explanation: "The beavertail extends rearward at the top of the backstrap, allowing a high grip while shielding the web of the hand from the reciprocating slide."
            }
        ],
        takeaways: [
            "Master every semi-auto control: Slide, Ejection Port, Slide Stop, Magazine Release, Takedown Lever, Safety.",
            "Semi-auto barrel = integral Chamber + Locking Lugs + Rifling + Muzzle.",
            "3 Slide Functions: (1) Extract & Eject case, (2) Cock hammer/firing pin, (3) Feed top round into chamber."
        ]
    },
    {
        id: 3,
        number: "Lesson 3",
        title: "Pistol Types, Pistol Action Types, Revolver Components & Rifling",
        duration: "2 Hours",
        icon: "cogs",
        summary: "Comparison of revolver and semi-automatic pistol platforms, Single-Action (SA), Double-Action (DA), and Double-Action-Only (DAO) trigger mechanisms, complete revolver component identification, and barrel rifling physics (lands and grooves).",
        content: `
            <div class="lesson-learning-objectives">
                <h4><i class="fas fa-bullseye"></i> Learning Objectives</h4>
                <ul>
                    <li>Differentiate between the two primary duty handgun types: <strong>Revolvers</strong> and <strong>Semi-Automatic Pistols</strong>.</li>
                    <li>Explain the mechanical operation of <strong>Single-Action (SA)</strong>, <strong>Double-Action (DA)</strong>, and <strong>Double-Action-Only (DAO)</strong> triggers.</li>
                    <li>Identify every external and barrel component of a revolver, including frame, action, cylinder, cylinder release latch, ejector rod, hammer spur, chamber, muzzle, and rifling.</li>
                    <li>Define <strong>rifling</strong> (spiraling lands and grooves) and explain how gyroscopic spin stabilizes a bullet in flight.</li>
                </ul>
            </div>

            <div class="instructor-field-narration" id="field-narration-les-3">
                <div class="narration-header">
                    <div class="narrator-meta">
                        <span class="narrator-badge"><i class="fas fa-microphone-alt"></i> FIELD INSTRUCTOR NARRATION &amp; CASE STUDY</span>
                        <h3 class="narration-title">Knowing Your Action Type Under Adrenaline</h3>
                        <span class="narrator-byline"><i class="fas fa-user-shield"></i> Lead Instructor Charles Young &bull; Platforms Training Academy &bull; 3 Min Read</span>
                    </div>
                </div>
                <div class="narration-body-text">
                    <p>Under Illinois Administrative Code 68 IAC 1240.510, your Firearm Control Card ("Tan Card") is endorsed for the specific firearm category you qualify with—and many Illinois security agencies still issue either classic Double-Action/Single-Action pistols, striker-fired pistols, or .38 Special Double-Action revolvers depending on the contract.</p>
                    <p>Why must you understand Single-Action versus Double-Action inside and out? Imagine an armed officer carrying a traditional Double-Action/Single-Action (DA/SA) pistol—like a Beretta 92 or SIG P226. That first shot out of the holster requires a long, deliberate 10-to-12-pound trigger press that both cocks AND releases the hammer. Once that first round fires and the slide cycles, the hammer stays cocked to the rear! Shot number two now breaks at a crisp, short 4.5-pound Single-Action pull. An officer who doesn't understand that transition will either yank shot one low-left or accidentally fire shot two prematurely because they didn't expect the lighter trigger—or worse, walk around with a cocked hammer without decocking safely before holstering!</p>
                    <p>Likewise, never casually thumb-cock a Double-Action duty revolver into Single-Action mode while holding a suspect at gunpoint. Reducing a 10-pound defensive trigger down to a 3-pound hair trigger during an adrenaline dump is a textbook recipe for an unintentional discharge and criminal negligence prosecution.</p>
                </div>
                <div class="narration-footer-takeaway">
                    <strong><i class="fas fa-lightbulb" style="color:var(--brand-green);"></i> CRITICAL ON-THE-JOB MEMORY ANCHOR:</strong>
                    Single-Action = 1 job (releases hammer). Double-Action = 2 jobs (cocks AND releases hammer). Never manually cock a revolver hammer into hair-trigger Single-Action mode during a defensive encounter.
                </div>
            </div>

            <h3 id="sec3-1">1. Pistol Types &amp; Pistol Action Types</h3>
            <p>Handguns used in private security fall into two primary mechanical designs—<strong>Revolvers</strong> (housing cartridges in a revolving multi-chamber cylinder) and <strong>Semi-Automatic Pistols</strong> (feeding cartridges from a removable box magazine into a single barrel chamber)—and operate via three distinct action types:</p>
            <ul>
                <li><strong>1. SINGLE-ACTION (SA):</strong> Each pull of the trigger performs only a <strong>single mechanical action: releasing the hammer</strong> (or striker). Because pulling the trigger cannot cock the hammer, the <strong>hammer must be manually cocked prior to the first shot</strong> (subsequent shots on a SA semi-auto are cocked automatically by the reciprocating slide).</li>
                <li><strong>2. DOUBLE-ACTION (DA / DA-SA):</strong> Pulling the trigger performs <strong>two actions: it both cocks AND releases the hammer</strong>. On a traditional DA/SA semi-automatic pistol, the initial shot uses a long, heavier Double-Action trigger pull to cock and release the hammer, and <strong>each subsequent shot fires in Single-Action mode</strong> after the slide cocks the hammer. On a DA revolver, the shooter normally fires every shot via the full Double-Action pull.</li>
                <li><strong>3. DOUBLE-ACTION-ONLY (DAO):</strong> <strong>Every pull of the trigger both cocks and releases the hammer</strong> with a consistent long trigger stroke, and the firearm <strong>CANNOT be fired in Single-Action mode</strong> (hammer spur is bobbed/internal or un-cockable). Many security agencies favor DAO or consistent striker systems so every shot feels identical under stress.</li>
            </ul>

            <figure class="armed-scenario-card">
                <div class="armed-slide-img-wrap photo-wrap">
                    <img src="assets/armed_les03_revolver_vs_semiauto_actions.jpg" alt="Dark armorer bench comparison of a stainless-steel 4-inch Double-Action .38 Special revolver beside a black 9mm semi-automatic pistol and detached box magazine" loading="lazy">
                </div>
                <figcaption class="armed-scenario-body">
                    <div class="armed-scenario-header">
                        <span class="armed-scenario-badge"><i class="fas fa-balance-scale"></i> PLATFORM COMPARISON 3.1</span>
                        <span class="armed-scenario-title">Duty Handgun Platforms — Revolving-Cylinder Revolver vs. Magazine-Fed Semi-Auto</span>
                    </div>
                    <p class="armed-scenario-desc"><strong>Side-by-Side Comparison:</strong> Resting unloaded on a gunsmith bench, a stainless 4-inch Double-Action duty revolver (left) contrasts directly against a polymer-framed 9mm semi-automatic service pistol with detached box magazine (right).</p>
                    <div class="armed-scenario-meta-grid">
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-hammer"></i> SA vs. DA vs. DAO Trigger Mechanics</span>
                            <strong>Single-Action (SA):</strong> Releases an already-cocked hammer (1 job). <strong>Double-Action (DA):</strong> Both cocks AND releases the hammer (2 jobs). <strong>DAO:</strong> Cocks &amp; releases on every shot and cannot fire in SA.
                        </div>
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-certificate"></i> IDFPR Qualification Endorsement</span>
                            Under <strong>68 Ill. Adm. Code 1240.510</strong>, armed officers must understand the exact action type and safe manual of arms for every handgun category authorized on their agency Tan Card.
                        </div>
                    </div>
                </figcaption>
            </figure>

            <h3 id="sec3-2">2. Revolver Components</h3>
            <p>Every revolver is organized into three major component groups—<strong>Frame</strong>, <strong>Barrel</strong>, and <strong>Action</strong>—plus its revolving <strong>Cylinder</strong>:</p>
            <ul>
                <li><strong>Frame:</strong> The structural backbone housing the grip panels, front strap, backstrap, and trigger guard, to which the barrel and cylinder crane attach.</li>
                <li><strong>Action (Contained Within Frame):</strong> The internal mechanical linkage (trigger, hammer, mainspring, hand/pawl, cylinder stop) that rotates the cylinder, cocks the hammer, and fires the cartridge.</li>
                <li><strong>Cylinder:</strong> The rotating steel drum containing multiple individual firing <strong>chambers</strong> (typically 5, 6, or 7 rounds) that index sequentially in line with the barrel.</li>
                <li><strong>Cylinder Release Latch:</strong> Thumb latch on the left side of the frame pushed/pulled/pressed (depending on manufacturer: Smith &amp; Wesson pushes forward, Colt pulls rearward, Ruger presses inward) to swing the cylinder open for loading or clearing.</li>
                <li><strong>Ejector Rod:</strong> Rod projecting from the front center of the cylinder; pressing it rearward with the cylinder swung open extracts spent brass cases or live rounds simultaneously.</li>
                <li><strong>Hammer &amp; Hammer Spur:</strong> Pivoting steel striker block driven forward by the mainspring to ignite the cartridge primer.</li>
                <li><strong>Front Sight &amp; Rear Sight:</strong> Iron aiming references mounted atop the barrel muzzle and topstrap of the frame.</li>
            </ul>

            <figure class="armed-scenario-card">
                <div class="armed-slide-img-wrap photo-wrap">
                    <img src="assets/armed_les03_revolver_open_labeled.jpg" alt="Labeled macro studio diagram of a stainless-steel 6-shot Double-Action duty revolver with its cylinder swung open calling out all chambers, forcing cone, ejector rod, cylinder release latch, hammer spur, sights, frame, and grip" loading="lazy">
                </div>
                <figcaption class="armed-scenario-body">
                    <div class="armed-scenario-header">
                        <span class="armed-scenario-badge"><i class="fas fa-cogs"></i> ARMORER REFERENCE 3.2</span>
                        <span class="armed-scenario-title">Revolver Major Groups &amp; Operating Controls (Cylinder Swung Open)</span>
                    </div>
                    <p class="armed-scenario-desc"><strong>Complete Revolver Anatomy:</strong> With its 6-chamber steel <strong>Cylinder</strong> swung open on the crane, this stainless Double-Action revolver clearly exposes its structural <strong>Frame</strong> (housing the internal <strong>Action</strong>), fixed pinned <strong>Barrel</strong>, iron sights, and rubber <strong>Grip Panels</strong>.</p>
                    <div class="armed-scenario-meta-grid">
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-sync-alt"></i> Cylinder Release Latch &amp; Ejector Rod</span>
                            Actuating the left-side <strong>Cylinder Release Latch</strong> unlocks the cylinder to swing out; pressing the front <strong>Ejector Rod</strong> rearward pushes the extractor star to clear all six chambers simultaneously.
                        </div>
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-exclamation-triangle"></i> Defensive Trigger Safety Rule</span>
                            Never manually thumb-cock the <strong>Hammer Spur</strong> into hair-trigger Single-Action mode while holding a suspect at gunpoint—always utilize the deliberate, smooth Double-Action stroke in defensive encounters.
                        </div>
                    </div>
                </figcaption>
            </figure>

            <h3 id="sec3-3">3. Parts of a Revolver Barrel &amp; Rifling</h3>
            <p>Notice an important mechanical distinction on a revolver: <strong>on a revolver, the firing chambers are bored into the revolving cylinder rather than integrally into the rear of the barrel</strong>. As the bullet exits the cylinder chamber, it jumps the tiny cylinder gap into the forcing cone of the barrel, travels down the rifled bore, and exits the <strong>muzzle</strong>.</p>
            <div class="callout tip">
                <strong>WHAT IS RIFLING? (LANDS &amp; GROOVES):</strong>
                <p><strong>Rifling</strong> consists of <strong>spiraling raised ridges (LANDS) and recessed channels (GROOVES)</strong> machined inside the barrel bore. As expanding gas drives the bullet through the bore, the lands engrave into the bullet jacket and impart rapid gyroscopic <strong>spin</strong>—just like a tightly thrown football spiral—stabilizing the bullet nose-forward in flight for accuracy. (In forensic ballistics, pistol caliber diameter is measured across opposing lands, and rifling striations leave unique microscopic markings on every fired bullet.)</p>
            </div>

            <figure class="armed-scenario-card">
                <div class="armed-slide-img-wrap photo-wrap">
                    <img src="assets/armed_les03_barrel_rifling_lands_grooves.jpg" alt="Macro gunsmith bore-light inspection of a steel handgun barrel muzzle crown revealing mirror-bright spiraling raised lands and recessed grooves beside an engraved copper-jacketed projectile" loading="lazy">
                </div>
                <figcaption class="armed-scenario-body">
                    <div class="armed-scenario-header">
                        <span class="armed-scenario-badge"><i class="fas fa-bullseye"></i> INTERNAL BALLISTICS 3.3</span>
                        <span class="armed-scenario-title">Barrel Rifling Physics — Spiraling Raised Lands &amp; Recessed Grooves</span>
                    </div>
                    <p class="armed-scenario-desc"><strong>Bore-Light Inspection:</strong> Warm fiber-optic light shone from the breech end illuminates the precision-machined interior of an unloaded steel barrel—revealing twisting <strong>raised Lands</strong> and <strong>cut Grooves</strong> alongside a copper-jacketed hollow-point projectile bearing matching rifling striations.</p>
                    <div class="armed-scenario-meta-grid">
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-atom"></i> Gyroscopic Spin Stabilization</span>
                            As expanding gas drives the bullet down the bore, the raised <strong>Lands</strong> bite into the copper jacket and impart rapid gyroscopic spin—preventing end-over-end tumbling ('keyholing') in flight.
                        </div>
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-ruler"></i> Caliber Measurement &amp; Crown Care</span>
                            Bore caliber is measured across opposing raised lands, and the recessed <strong>Muzzle Crown</strong> is the last steel surface touching the bullet—protect it from drops or steel cleaning-rod gouges.
                        </div>
                    </div>
                </figcaption>
            </figure>
        `,
        scenarioSimulation: {
            title: "Tactical Scenario: Inspecting an Agency-Issued Duty Revolver",
            setup: "Your security supervisor issues you a 6-shot .38 Special revolver that has a bobbed (spurless) hammer and informs you it is a Double-Action-Only (DAO) duty firearm.",
            question: "What happens mechanically each time you press the trigger on this Double-Action-Only firearm?",
            options: [
                {
                    text: "Nothing happens unless you pry the hammer back manually with a tool before every shot.",
                    correct: false,
                    feedback: "INCORRECT. That describes a broken firearm or misunderstanding of Single-Action. A DAO firearm cannot and need not be manually cocked."
                },
                {
                    text: "Each pull of the trigger performs two mechanical functions—it both cocks AND releases the hammer (while rotating the cylinder)—and the pistol cannot be fired in Single-Action mode.",
                    correct: true,
                    feedback: "CORRECT! On a Double-Action-Only (DAO) pistol, every pull of the trigger both cocks and releases the hammer with a consistent stroke, and Single-Action mode is mechanically eliminated."
                },
                {
                    text: "A single press of the trigger fires all six chambers simultaneously in automatic burst mode.",
                    correct: false,
                    feedback: "INCORRECT. Firing more than one round per single function of the trigger defines an illegal/regulated machine gun, not a DAO handgun."
                }
            ],
            illustration: null
        },
        checkOnLearning: [
            {
                id: "c3_1",
                question: "On a traditional Double-Action (DA/SA) semi-automatic pistol, how do the first shot and subsequent shots differ?",
                options: [
                    "The first shot is Single-Action and all subsequent shots are Double-Action",
                    "The initial long, heavy trigger pull both cocks and releases the hammer, and each subsequent shot is fired in Single-Action mode after the slide cycles",
                    "The shooter must manually thumb-cock the hammer after every shot",
                    "The trigger weight doubles after every round fired"
                ],
                correctAnswer: "The initial long, heavy trigger pull both cocks and releases the hammer, and each subsequent shot is fired in Single-Action mode after the slide cycles",
                remediationTarget: "sec3-1",
                explanation: "In a DA/SA semi-automatic pistol, the initial trigger pull both cocks and releases the hammer (Double-Action), while the reciprocating slide cocks the hammer for Single-Action follow-up shots."
            },
            {
                id: "c3_2",
                question: "Which revolver component is pressed rearward after swinging the cylinder open to push spent cartridge cases out of the chambers?",
                options: [
                    "Takedown Lever",
                    "Slide Stop",
                    "Ejector Rod",
                    "Front Strap"
                ],
                correctAnswer: "Ejector Rod",
                remediationTarget: "sec3-2",
                explanation: "Pressing the Ejector Rod (located at the front center of the cylinder) actuates the extractor star to eject spent cases or live rounds from the revolver cylinder."
            },
            {
                id: "c3_3",
                question: "What is the purpose of RIFLING (spiraling lands and grooves) inside a pistol barrel?",
                options: [
                    "To slow the bullet down so it makes less noise",
                    "To engrave the bullet and impart stabilizing gyroscopic spin as it travels through the bore",
                    "To trap unburned gunpowder inside the chamber",
                    "To allow any caliber of ammunition to fit the same barrel"
                ],
                correctAnswer: "To engrave the bullet and impart stabilizing gyroscopic spin as it travels through the bore",
                remediationTarget: "sec3-3",
                explanation: "Rifling consists of spiraling raised lands and recessed grooves that engrave the bullet and spin it rapidly for aerodynamic stability and accuracy."
            }
        ],
        takeaways: [
            "Single-Action (SA) = releases hammer only; Double-Action (DA) = cocks AND releases hammer; DAO = cannot fire in SA.",
            "Know every revolver part: Frame, Action, Barrel, Cylinder, Cylinder Release Latch, Ejector Rod, Hammer/Spur.",
            "Rifling = spiraling raised Lands and recessed Grooves that spin and stabilize the bullet."
        ]
    },
    {
        id: 4,
        number: "Lesson 4",
        title: "Assuming a Two-Handed Grip, Thumb Position & Stance",
        duration: "2 Hours",
        icon: "hand-paper",
        summary: "Building a repeatable high-tang two-handed pistol grip, critical thumb placement differences between revolvers and semi-automatic pistols to prevent cylinder-gap and slide-bite injuries, and the balanced, mobile tactical stance.",
        content: `
            <div class="lesson-learning-objectives">
                <h4><i class="fas fa-bullseye"></i> Learning Objectives</h4>
                <ul>
                    <li>Establish a high, firm shooting-hand master grip with straight-to-the-rear grip pressure.</li>
                    <li>Integrate the support hand with 360-degree heel-to-heel contact to eliminate open gaps on the grip panels.</li>
                    <li>Execute the exact thumb placement difference between a <strong>Revolver</strong> (support thumb atop shooting thumb) and a <strong>Semi-Automatic Pistol</strong> (support thumb under shooting thumb).</li>
                    <li>Assume an athletic, balanced tactical stance with weight forward on the balls of the feet to absorb recoil.</li>
                </ul>
            </div>

            <div class="instructor-field-narration" id="field-narration-les-4">
                <div class="narration-header">
                    <div class="narrator-meta">
                        <span class="narrator-badge"><i class="fas fa-microphone-alt"></i> FIELD INSTRUCTOR NARRATION &amp; CASE STUDY</span>
                        <h3 class="narration-title">Why Bad Thumb Placement Draws Blood on the Firing Line</h3>
                        <span class="narrator-byline"><i class="fas fa-user-shield"></i> Lead Instructor Charles Young &bull; Platforms Training Academy &bull; 3 Min Read</span>
                    </div>
                </div>
                <div class="narration-body-text">
                    <p>Every weekend at Eagle Sports Range in Oak Forest, I can tell within three seconds of watching a student grip an unloaded pistol whether they paid attention in Lesson 4—or whether they learned their grip from Hollywood movies.</p>
                    <p>Two mistakes injure untrained shooters faster than anything else. First, on a semi-automatic pistol, a student crosses their support-hand thumb high over the back of the grip behind the slide. The instant that 9mm fires, the steel slide slams rearward at vicious velocity, slicing two parallel railroad tracks across the knuckle of their thumb—classic "slide bite"—while simultaneously inducing a malfunction by slowing down the reciprocating slide.</p>
                    <p>Second, a student who trained only on semi-autos picks up a .38 Special or .357 Magnum revolver and points both thumbs far forward alongside the cylinder. When a revolver fires, superheated high-pressure gas blasts sideways out of the microscopic barrel-cylinder gap like a cutting torch, searing any thumb extended next to that gap.</p>
                    <p>Grip and stance are your recoil-management chassis. When the "V" web of your shooting hand sits high up into the backstrap/beavertail, the heel of your support hand locks flush into the exposed grip panel, your thumbs sit in the proper platform-specific configuration, and your upper body leans aggressively forward from the waist with weight on the balls of your feet, the pistol tracks flat and returns right back to your sight picture for follow-up shots.</p>
                </div>
                <div class="narration-footer-takeaway">
                    <strong><i class="fas fa-lightbulb" style="color:var(--brand-green);"></i> CRITICAL ON-THE-JOB MEMORY ANCHOR:</strong>
                    Revolver = Support-hand thumb lies ATOP shooting-hand thumb (away from cylinder gap). Semi-Automatic = Support-hand thumb lies UNDER shooting-hand thumb (thumbs forward, clear of reciprocating slide).
                </div>
            </div>

            <h3 id="sec4-1">1. Assuming a Two-Handed Grip — Shooting Hand</h3>
            <p>A consistent two-handed grip starts the moment your shooting hand makes contact with the holstered or cleared pistol:</p>
            <ul>
                <li><strong>High Backstrap Placement:</strong> Place the <strong>"V" (web) between the thumb and forefinger</strong> of your shooting hand as <strong>high as possible on the pistol backstrap</strong> (directly beneath the beavertail or frame tang). Leaving a gap below the tang increases muzzle flip because the bore axis sits higher above your wrist pivot.</li>
                <li><strong>Lower Three Fingers &amp; Base of Thumb:</strong> Grip the pistol firmly using the base of your thumb and your <strong>lower three fingers</strong> (middle, ring, and little fingers) wrapped straight around the front strap.</li>
                <li><strong>Straight Rearward Pressure:</strong> Apply grip pressure <strong>straight to the rear</strong> (front-to-back), keeping your trigger index finger indexed straight along the frame.</li>
            </ul>

            <h3 id="sec4-2">2. Assuming a Two-Handed Grip — Support Hand</h3>
            <p>Once the shooting hand is anchored high on the backstrap, bring your support (non-shooting) hand up to complete 360-degree contact:</p>
            <ul>
                <li><strong>Wrap Support Fingers:</strong> Wrap the four fingers of your support hand firmly over the knuckles of your shooting-hand lower three fingers, snugging right underneath the trigger guard.</li>
                <li><strong>Heel-to-Heel Contact:</strong> Rotate your support wrist slightly forward (camming the wrist) and bring the <strong>heel (meat) of the support hand firmly into the exposed grip panel against the heel of the shooting hand</strong>. Friction between palm skin and textured grip panels dramatically improves recoil control.</li>
            </ul>

            <figure class="armed-scenario-card">
                <div class="armed-slide-img-wrap photo-wrap">
                    <img src="assets/armed_les04_two_handed_master_grip.jpg" alt="Close-up indoor range view of an armed security officer's hands forming a high-tang 360-degree two-handed pistol grip with heel-to-heel palm contact and zero open grip gap" loading="lazy">
                </div>
                <figcaption class="armed-scenario-body">
                    <div class="armed-scenario-header">
                        <span class="armed-scenario-badge"><i class="fas fa-hand-rock"></i> GRIP BIOMECHANICS 4.1</span>
                        <span class="armed-scenario-title">Building the 360-Degree Two-Handed Master Grip (Shooting + Support Hand)</span>
                    </div>
                    <p class="armed-scenario-desc"><strong>Firing-Line Demonstration:</strong> Viewed from the support side, the officer's shooting-hand web ('V') sits as high as possible beneath the beavertail tang while the support hand wraps its four fingers tightly under the trigger guard and locks the meaty heel of the support palm flush into the exposed grip panel.</p>
                    <div class="armed-scenario-meta-grid">
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-compress-arrows-alt"></i> Shooting Hand vs. Support Hand Roles</span>
                            <strong>Shooting Hand:</strong> High on backstrap, straight front-to-back pressure with lower three fingers, leaving the index finger free to press smoothly. <strong>Support Hand:</strong> Cammed slightly forward for firm 360-degree friction contact.
                        </div>
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-chart-line"></i> Eliminating Muzzle Flip</span>
                            Sealing every square millimeter of open grip texture below the slide lowers the bore axis relative to your wrists so the sights snap straight back onto target after recoil.
                        </div>
                    </div>
                </figcaption>
            </figure>

            <h3 id="sec4-3">3. Thumb Position — The Two-Handed Grip</h3>
            <p>Because revolvers and semi-automatic pistols vent gas and cycle moving steel differently, thumb placement MUST match the platform:</p>
            <div class="callout tip">
                <strong>MANDATORY PLATFORM THUMB PLACEMENT RULES:</strong>
                <ul>
                    <li><strong>REVOLVER:</strong> The <strong>support-hand thumb lies ATOP (curled down over) the shooting-hand thumb</strong> on the side/rear of the grip. <em>Why?</em> Never extend thumbs forward near the front of a revolver cylinder where high-pressure hot gas escapes sideways from the barrel-cylinder gap!</li>
                    <li><strong>SEMI-AUTOMATIC PISTOL:</strong> The <strong>support-hand thumb is placed UNDER the shooting-hand thumb</strong>, pointing forward along the frame below the slide ("thumbs-forward" grip). <em>Why?</em> Never cross either thumb behind the rear of the slide where the reciprocating slide will lacerate your thumb ("slide bite"), and avoid pressing down or up on the slide stop lever!</li>
                </ul>
            </div>

            <figure class="armed-scenario-card">
                <div class="armed-slide-img-wrap photo-wrap">
                    <img src="assets/armed_les04_revolver_vs_semiauto_thumbs.jpg" alt="Side-by-side dark studio comparison of Revolver thumb placement tucked safely behind the cylinder latch (left) versus Semi-Automatic thumbs-forward placement along the polymer frame beneath the slide (right)" loading="lazy">
                </div>
                <figcaption class="armed-scenario-body">
                    <div class="armed-scenario-header">
                        <span class="armed-scenario-badge"><i class="fas fa-thumbs-up"></i> CRITICAL SAFETY 4.2</span>
                        <span class="armed-scenario-title">Platform-Specific Thumb Position — Revolver vs. Semi-Automatic Pistol</span>
                    </div>
                    <p class="armed-scenario-desc"><strong>Side-by-Side Platform Comparison:</strong> Because revolvers vent lateral gas at the cylinder face while semi-automatics cycle a steel slide rearward, your support-hand thumb MUST adapt immediately when switching platforms.</p>
                    <div class="armed-scenario-meta-grid">
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-fire"></i> Left Panel — Revolver Thumb Rule</span>
                            On a <strong>Revolver</strong>, curl the <strong>support-hand thumb ATOP / behind the shooting-hand thumb</strong> well behind the cylinder—NEVER extend thumbs forward beside the barrel-cylinder gap where superheated high-pressure gas blasts sideways!
                        </div>
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-arrows-alt-h"></i> Right Panel — Semi-Auto Thumb Rule</span>
                            On a <strong>Semi-Automatic</strong>, place the <strong>support-hand thumb UNDER the shooting-hand thumb</strong> pointing forward along the frame below the slide—NEVER cross thumbs behind the rear of the reciprocating slide ('slide bite').
                        </div>
                    </div>
                </figcaption>
            </figure>

            <h3 id="sec4-4">4. Stance</h3>
            <p>Your shooting stance must serve as a <strong>stable yet mobile platform</strong> capable of absorbing recoil and allowing rapid 360-degree movement toward cover:</p>
            <ul>
                <li><strong>Foot Placement:</strong> Feet positioned approximately <strong>shoulder-width apart</strong> (either squared or half-step staggered with support foot slightly forward).</li>
                <li><strong>Knee Flexion:</strong> <strong>Knees slightly bent</strong> (athletic shock absorbers—never lock your knees).</li>
                <li><strong>Weight Distribution:</strong> Body weight resting forward on the <strong>balls of the feet</strong> (never leaning back on your heels, where recoil or a physical shove will knock you off balance).</li>
                <li><strong>Upper Body Alignment:</strong> Upper and lower body balanced, with the <strong>upper body facing the target and leaning aggressively forward at the waist</strong> ("nose over toes").</li>
            </ul>

            <figure class="armed-scenario-card">
                <div class="armed-slide-img-wrap photo-wrap">
                    <img src="assets/armed_les04_athletic_tactical_stance.jpg" alt="Full-body indoor range view of a uniformed armed security officer in an athletic tactical shooting stance with shoulder-width feet, flexed knees, weight on balls of feet, and aggressive forward waist lean" loading="lazy">
                </div>
                <figcaption class="armed-scenario-body">
                    <div class="armed-scenario-header">
                        <span class="armed-scenario-badge"><i class="fas fa-running"></i> SHOOTING PLATFORM 4.3</span>
                        <span class="armed-scenario-title">The Athletic Tactical Stance — Balanced, Mobile &amp; 'Nose Over Toes'</span>
                    </div>
                    <p class="armed-scenario-desc"><strong>Full-Body Alignment:</strong> Positioned on an indoor qualification lane, a uniformed armed officer builds a rock-solid recoil chassis from the ground up: feet shoulder-width apart, knees unlocked as shock absorbers, hips squared, and torso leaning aggressively forward from the waist.</p>
                    <div class="armed-scenario-meta-grid">
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-weight-hanging"></i> Forward Weight on Balls of Feet</span>
                            Keep 60–65% of body weight forward on the <strong>balls of your feet</strong> ('nose over toes'). Leaning backward on locked knees and heels guarantees recoil or physical contact will knock you off balance.
                        </div>
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-directions"></i> 360-Degree Tactical Mobility</span>
                            An athletic boxer/martial-arts base lets you absorb rapid strings of fire cleanly AND pivot or move laterally behind cover in any direction without crossing your feet.
                        </div>
                    </div>
                </figcaption>
            </figure>
        `,
        scenarioSimulation: {
            title: "Tactical Scenario: Qualifying with Both Duty Semi-Auto and Backup Revolver",
            setup: "During armed security pre-qualification dry practice, you transition from a 9mm semi-automatic duty pistol to a .38 Special revolver. You notice your partner extending their support thumb straight forward alongside the front seam of the revolver's cylinder.",
            question: "Why must you immediately coach your partner to change their thumb position on the revolver?",
            options: [
                {
                    text: "Extending the support thumb beside a revolver's barrel-cylinder gap exposes the thumb to superheated, high-pressure propellant gases; on a revolver, the support-hand thumb must lie ATOP the shooting-hand thumb.",
                    correct: true,
                    feedback: "CORRECT! On a revolver, hot high-pressure gases escape laterally through the cylinder-barrel gap upon firing. Locking the support-hand thumb atop the shooting-hand thumb keeps digits safely behind the cylinder face."
                },
                {
                    text: "Because on a revolver, the entire top barrel slides backward three inches during recoil.",
                    correct: false,
                    feedback: "INCORRECT. Revolvers have fixed barrels that do not reciprocate rearward; semi-automatic pistols have reciprocating slides."
                },
                {
                    text: "Thumb placement makes zero difference on any handgun as long as you lean backward on your heels.",
                    correct: false,
                    feedback: "INCORRECT. Both improper thumb placement and leaning backward on your heels compromise safety and recoil control."
                }
            ],
            illustration: null
        },
        checkOnLearning: [
            {
                id: "c4_1",
                question: "When establishing a two-handed grip on a SEMI-AUTOMATIC pistol, where should the support-hand thumb be positioned?",
                options: [
                    "Crossed tightly behind the rear of the slide",
                    "Under the shooting-hand thumb, pointing forward along the frame",
                    "Hooked inside the trigger guard next to the index finger",
                    "Wrapped over the top of the ejection port"
                ],
                correctAnswer: "Under the shooting-hand thumb, pointing forward along the frame",
                remediationTarget: "sec4-3",
                explanation: "On a semi-automatic pistol, the support-hand thumb rests UNDER the shooting-hand thumb along the frame so neither thumb is struck by the rearward-moving slide."
            },
            {
                id: "c4_2",
                question: "Where should the shooter's body weight rest when assuming a proper shooting stance?",
                options: [
                    "Back on the heels with knees locked straight",
                    "Entirely on the outside edge of the right foot",
                    "On the balls of the feet, with knees slightly bent and upper body leaning aggressively forward at the waist",
                    "Flat-footed while leaning backward from the shoulders"
                ],
                correctAnswer: "On the balls of the feet, with knees slightly bent and upper body leaning aggressively forward at the waist",
                remediationTarget: "sec4-4",
                explanation: "A proper stance places feet shoulder-width apart, knees slightly bent, body weight on the balls of the feet, and the upper body facing the target leaning aggressively forward at the waist."
            },
            {
                id: "c4_3",
                question: "When gripping a pistol with the shooting hand, how is the 'V' between the thumb and forefinger positioned?",
                options: [
                    "Halfway down the grip so two inches of backstrap remain visible above the hand",
                    "Placed high on the pistol backstrap, gripping with the base of the thumb and lower three fingers with pressure straight to the rear",
                    "Offset to the left side of the trigger guard",
                    "Pinching only the bottom magazine baseplate"
                ],
                correctAnswer: "Placed high on the pistol backstrap, gripping with the base of the thumb and lower three fingers with pressure straight to the rear",
                remediationTarget: "sec4-1",
                explanation: "Placing the web ('V') high on the backstrap reduces muzzle flip and aligns the pistol with the forearm bones."
            }
        ],
        takeaways: [
            "Place shooting-hand 'V' high on the backstrap; apply grip pressure straight to the rear.",
            "Eliminate grip gaps: press heel of support hand firmly against heel of shooting hand.",
            "Revolver: support thumb ATOP shooting thumb. Semi-Auto: support thumb UNDER shooting thumb.",
            "Stance: feet shoulder-width, knees slightly bent, weight on balls of feet, aggressive forward waist lean."
        ]
    },
    {
        id: 5,
        number: "Lesson 5",
        title: "Clearing a Pistol, Drawing from a Holster, Loading & Reloading & Pistol Disassembly & Cleaning",
        duration: "2 Hours",
        icon: "sync-alt",
        summary: "Mandatory 3-step sequence for clearing a semi-automatic pistol, revolver unloading procedure, 4-count duty retention holster draw, weapon retention fundamentals (68 IAC 1240.510), loading/reloading from the Workspace (Tactical vs. Emergency Reloads), and safe disassembly/cleaning.",
        content: `
            <div class="lesson-learning-objectives">
                <h4><i class="fas fa-bullseye"></i> Learning Objectives</h4>
                <ul>
                    <li>Execute the exact 3-step sequence for <strong>Clearing a Semi-Automatic Pistol</strong> (Remove Magazine FIRST, Extract/Lock Slide SECOND, Visually &amp; Physically Inspect Chamber THIRD).</li>
                    <li>Perform a safe 4-step presentation from an active-retention duty holster and apply weapon retention counter-disarm principles mandated by <strong>68 Ill. Adm. Code 1240.510(a)(2)</strong>.</li>
                    <li>Conduct loading and reloading inside your high-chest <strong>Workspace</strong> to preserve situational awareness.</li>
                    <li>Distinguish between a <strong>Tactical Reload</strong> (retaining a partially empty magazine) and an <strong>Emergency Reload</strong> (dropping an empty/depleted magazine to get back in the fight immediately), plus safe field-stripping rules.</li>
                </ul>
            </div>

            <div class="instructor-field-narration" id="field-narration-les-5">
                <div class="narration-header">
                    <div class="narrator-meta">
                        <span class="narrator-badge"><i class="fas fa-microphone-alt"></i> FIELD INSTRUCTOR NARRATION &amp; CASE STUDY</span>
                        <h3 class="narration-title">Sequence Saves Lives: Magazine Out FIRST, Slide Back SECOND</h3>
                        <span class="narrator-byline"><i class="fas fa-user-shield"></i> Lead Instructor Charles Young &bull; Platforms Training Academy &bull; 4 Min Read</span>
                    </div>
                </div>
                <div class="narration-body-text">
                    <p>Remember the locker room negligent discharge from Lesson 1? Let's break down the exact mechanical mistake that caused it—because reversing Step 1 and Step 2 when clearing a semi-automatic pistol is the single most common cause of negligent discharges during administrative gun handling and pistol cleaning across law enforcement and private security nationwide.</p>
                    <p>If you rack the slide FIRST while a loaded magazine is still inside the grip, yes, the chambered round flips out onto the floor—giving your brain the false visual signal that you just emptied the gun. In reality, as that slide snaps forward, Slide Function #3 strips a brand-new live cartridge out of the magazine and locks it silently into the chamber! If you then drop the magazine SECOND and pull the trigger—as required before field-stripping striker-fired pistols like a Glock—<strong>BOOM</strong>.</p>
                    <p>Graveyard-proof your habit right now: <strong>Source of ammunition comes out FIRST</strong>. Press the magazine release and completely remove the magazine. SECOND, pull the slide to the rear to extract any chambered round and lock the slide open using the slide stop. THIRD, look with your eyes AND feel with your pinky finger (in low light) that both the chamber and the magazine well are 100% empty. Only then is a pistol clear—especially before disassembly and cleaning.</p>
                </div>
                <div class="narration-footer-takeaway">
                    <strong><i class="fas fa-lightbulb" style="color:var(--brand-green);"></i> CRITICAL ON-THE-JOB MEMORY ANCHOR:</strong>
                    NEVER reverse the clearing sequence: (1) Remove Magazine FIRST, (2) Rack &amp; Lock Slide Rearward to Extract Chambered Round SECOND, (3) Visually &amp; Physically Verify Empty Chamber &amp; Magwell THIRD.
                </div>
            </div>

            <h3 id="sec5-1">1. Clearing a Pistol</h3>
            <p>With the muzzle pointed in a safe direction (Rule #1) and your index finger indexed high along the frame (Rule #2):</p>
            <div class="callout warning">
                <strong>THE 3-STEP SEMI-AUTOMATIC CLEARING SEQUENCE:</strong>
                <ol>
                    <li><strong>STEP 1 — REMOVE THE MAGAZINE FIRST:</strong> Depress the magazine release button and physically remove the magazine from the grip well so no fresh cartridges can be fed into the chamber.</li>
                    <li><strong>STEP 2 — EXTRACT ROUND FROM CHAMBER &amp; LOCK SLIDE OPEN:</strong> Rack the slide briskly to the rear to extract and eject any cartridge in the chamber, and engage the slide stop upward to lock the slide open.</li>
                    <li><strong>STEP 3 — VISUALLY &amp; PHYSICALLY ENSURE CHAMBER IS CLEAR:</strong> Look directly through the open ejection port into the barrel chamber AND down the magazine well (supplemented by a physical tactile check in low light) to confirm zero ammunition remains.</li>
                </ol>
                <p style="margin-top:8px;margin-bottom:0;"><em>Clearing a Revolver:</em> Point in a safe direction, finger off trigger, actuate the cylinder release latch, swing the cylinder out, tilt muzzle slightly upward/safe while pressing the ejector rod to dump all cartridges, and visually count every empty chamber in the cylinder.</p>
            </div>

            <figure class="armed-scenario-card">
                <div class="armed-slide-img-wrap photo-wrap">
                    <img src="assets/armed_les05_clearing_pistol_sequence.jpg" alt="Indoor range bench close-up showing a 9mm semi-automatic pistol pointed downrange with its magazine already removed on the mat, slide locked open, and a penlight illuminating the verified empty chamber" loading="lazy">
                </div>
                <figcaption class="armed-scenario-body">
                    <div class="armed-scenario-header">
                        <span class="armed-scenario-badge"><i class="fas fa-check-circle"></i> CLEARING SEQUENCE 5.1</span>
                        <span class="armed-scenario-title">Mandatory 3-Step Pistol Clearing — Magazine Out FIRST, Slide Locked SECOND, Verify THIRD</span>
                    </div>
                    <p class="armed-scenario-desc"><strong>Bench Verification:</strong> Pointed safely downrange with finger indexed along the frame, the officer has <strong>removed the box magazine FIRST</strong> (resting visibly on the mat), locked the slide open to the rear to extract any chambered round, and illuminates the empty steel chamber and magwell.</p>
                    <div class="armed-scenario-meta-grid">
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-exclamation-triangle"></i> Why Sequence Order Is Life-or-Death</span>
                            If you rack the slide FIRST while a loaded magazine is still seated—and THEN drop the magazine—you just fed a <strong>live cartridge into the chamber</strong> of a pistol you mistakenly think is unloaded!
                        </div>
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-eye"></i> Visual AND Physical Inspection</span>
                            Never rely on memory or a quick glance: look directly into the barrel chamber AND down the magazine well, and confirm physically with your finger whenever lighting is dim.
                        </div>
                    </div>
                </figcaption>
            </figure>

            <h3 id="sec5-2">2. Drawing from a Holster &amp; Weapon Retention (68 IAC 1240.510)</h3>
            <p>Uniformed armed security officers carry openly in a <strong>Level II or Level III active-retention duty holster</strong> designed to prevent suspect gun-grabs. Never "bowling-ball swing" or sweep your own leg/support hand during the draw:</p>
            <ol>
                <li><strong>Count 1 — Grip &amp; Defeat Retention:</strong> Establish a high shooting-hand master grip in the holster while deactivating hood/thumb retention levers; simultaneously bring your support hand flat to your chest/sternum (safely out of the muzzle path so you never sweep your own hand!).</li>
                <li><strong>Count 2 — Clear Leather Straight Up:</strong> Draw the pistol straight vertically out of the holster with trigger finger indexed along the frame.</li>
                <li><strong>Count 3 — Rotate &amp; Marry Hands at Chest:</strong> Rotate the muzzle downrange toward the threat at chest height and join both hands into your full two-handed grip.</li>
                <li><strong>Count 4 — Drive Out to Sight Picture:</strong> Punch the pistol straight out to eye level, acquiring front sight focus; place finger on trigger ONLY if deadly force remains legally justified. <em>Re-holstering:</em> Reverse slowly and deliberately—there is NEVER a race back into the holster; look/clear shirt garments away from the trigger guard before seating.</li>
            </ol>
            <p><strong>Weapon Retention Fundamentals:</strong> Per FBI Law Enforcement Officers Killed and Assaulted (LEOKA) data, a high percentage of officers feloniously shot are killed with their own firearm after losing a close-quarters disarm struggle. Maintain <strong>reactionary distance (6+ feet)</strong>, blade your weapon hip ("gun side back") during interviews, and if an attacker grabs your holstered pistol: <strong>clamp down hard with both hands to trap the weapon in the holster</strong>, drop your center of gravity, pivot/turn away from the grab to shear their wrist grip, and create distance.</p>

            <h3 id="sec5-3">3. Loading &amp; Reloading</h3>
            <p>Never stare down at your beltline or waist while loading or reloading—looking at the floor blinds you to a moving threat and causes balance loss. Instead, bring the pistol in close at <strong>chin/upper-chest height slightly below eye level—known as your "Workspace."</strong></p>
            <ul>
                <li><strong>Why the Workspace Works:</strong> Holding the pistol 10–14 inches in front of your chin lets you align the magazine into the magwell using peripheral vision while keeping your head upright and eyes scanning downrange toward the threat environment.</li>
                <li><strong>TACTICAL RELOAD (Proactive / Behind Cover):</strong> Reloading a pistol that still has a <strong>partially empty magazine (with a live round still in the chamber) AND RETAINING that partially full magazine</strong> in a pocket or pouch during a lull in action so you never discard reserve ammunition you might need later.</li>
                <li><strong>EMERGENCY RELOAD (Speed / Combat Reload):</strong> Executed immediately when your pistol runs dry (slide locked back) or ammunition is critically depleted under active threat—<strong>dropping the empty (or partially empty) magazine straight to the ground WITHOUT retaining it</strong>, inserting a fresh full magazine inside your Workspace, and releasing/racking the slide forward to return fire immediately.</li>
            </ul>

            <figure class="armed-scenario-card">
                <div class="armed-slide-img-wrap photo-wrap">
                    <img src="assets/armed_les05_high_workspace_reload.jpg" alt="Uniformed armed security officer on an indoor range performing a high-workspace magazine reload at chin/upper-chest height while keeping eyes oriented downrange" loading="lazy">
                </div>
                <figcaption class="armed-scenario-body">
                    <div class="armed-scenario-header">
                        <span class="armed-scenario-badge"><i class="fas fa-sync-alt"></i> WORKSPACE MANIPULATION 5.2</span>
                        <span class="armed-scenario-title">High-Workspace Loading &amp; Reloading — Eyes Up on the Threat Environment</span>
                    </div>
                    <p class="armed-scenario-desc"><strong>Tactical Ergonomics:</strong> Rather than dropping the pistol to waist height and staring down at the floor, the officer brings the slide-locked-open 9mm pistol 12 inches in front of his chin inside his <strong>High Workspace</strong>, guiding a fresh magazine smoothly into the angled grip well.</p>
                    <div class="armed-scenario-meta-grid">
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-bolt"></i> Emergency vs. Tactical Reload</span>
                            <strong>Emergency Reload:</strong> Slide locked open on empty—drop empty mag straight to the deck without retaining it and reload fast. <strong>Tactical Reload:</strong> Behind cover during a lull—swap in a full mag and <strong>retain</strong> the partial mag.
                        </div>
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-eye"></i> Peripheral Awareness Advantage</span>
                            Working at chin/upper-chest level keeps downrange threats inside your field of view, preserves upright posture and balance, and aligns forearm angles naturally with the magazine well.
                        </div>
                    </div>
                </figcaption>
            </figure>

            <h3 id="sec5-4">4. Pistol Disassembly &amp; Cleaning</h3>
            <p>Sweat, lint, rain, carbon fouling, and unburned powder accumulate inside a duty firearm every week, even if unfired. Before cleaning:</p>
            <ul>
                <li><strong>Rule #1 of Cleaning:</strong> Remove all live ammunition and loaded magazines to a separate room, then <strong>clear the pistol completely</strong> (mag out, rack slide, visual &amp; tactile chamber check) BEFORE touching any takedown lever or trigger.</li>
                <li><strong>Manufacturer Field-Strip Only:</strong> Follow the exact field-strip procedure in the owner's manual for your specific firearm (slide, barrel, recoil spring assembly, frame). Never detail-strip internal sear/trigger pins unless certified as an armorer.</li>
                <li><strong>Solvent &amp; Light Lubrication:</strong> Scrub bore and breechface from chamber-to-muzzle where possible, wipe dry, apply only light drops of firearm oil to frame/slide rails and barrel hood friction points (excess oil attracts grit and can contaminate primers!), reassemble, and function-check unloaded.</li>
            </ul>

            <figure class="armed-scenario-card">
                <div class="armed-slide-img-wrap photo-wrap">
                    <img src="assets/armed_les05_field_strip_disassembly_cleaning.jpg" alt="Armorer maintenance mat with zero live ammunition showing a field-stripped 9mm pistol separated into frame, slide, barrel, and recoil spring beside a bore brush and patches as gloved hands clean the feed ramp" loading="lazy">
                </div>
                <figcaption class="armed-scenario-body">
                    <div class="armed-scenario-header">
                        <span class="armed-scenario-badge"><i class="fas fa-tools"></i> MAINTENANCE PROTOCOL 5.3</span>
                        <span class="armed-scenario-title">Sterile-Bench Field-Stripping, Inspection &amp; Light Lubrication</span>
                    </div>
                    <p class="armed-scenario-desc"><strong>Preventative Care:</strong> On a clean armorer mat completely free of live ammunition, a field-stripped 9mm duty pistol is separated into its four user-serviceable assemblies—<strong>Frame, Slide, Barrel, and Captive Recoil Spring</strong>—while gloved hands remove carbon fouling from the barrel feed ramp.</p>
                    <div class="armed-scenario-meta-grid">
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-ban"></i> Zero-Ammo Disassembly Mandate</span>
                            Many striker-fired pistols require pressing the trigger during takedown—making it mandatory to remove all live ammo from the room and triple-check an empty chamber BEFORE touching the takedown lever.
                        </div>
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-tint-slash"></i> Sparing Oil Application</span>
                            Apply tiny pin-drops of firearm lubricant strictly to metal-on-metal slide rails and barrel locking surfaces; keep oil completely out of the striker channel and away from duty ammunition primers.
                        </div>
                    </div>
                </figcaption>
            </figure>
        `,
        scenarioSimulation: {
            title: "Tactical Scenario: Slide Locks Open Mid-Engagement vs. Lull Behind Cover",
            setup: "Scenario A: You are firing on the qualification line and your pistol slide locks open on an empty magazine while time is running. Scenario B: An active threat retreats out of view while you move behind a concrete pillar with only 3 rounds left in your 15-round magazine.",
            question: "Which reload type applies to Scenario A versus Scenario B, and where in space should both reloads be performed?",
            options: [
                {
                    text: "Scenario A uses an Emergency Reload (drop empty magazine immediately without retaining it and insert a full magazine); Scenario B uses a Tactical Reload (swap in a full magazine while retaining the partially full magazine)—both performed up high in your Workspace.",
                    correct: true,
                    feedback: "CORRECT! Emergency reloads prioritize immediate speed by jettisoning the empty magazine; Tactical reloads top off the gun during a lull behind cover while retaining the partially loaded magazine—both inside the upper-chest Workspace."
                },
                {
                    text: "Both reloads require bending at the waist and staring at your boots while holding the gun down by your knees.",
                    correct: false,
                    feedback: "INCORRECT. Reloading low by your waist forces your eyes off the threat environment; always reload inside your high-chest Workspace."
                },
                {
                    text: "Throw the entire unloaded pistol away in Scenario A and wait 30 minutes before reloading.",
                    correct: false,
                    feedback: "INCORRECT. Never discard or abandon a duty firearm."
                }
            ],
            illustration: null
        },
        checkOnLearning: [
            {
                id: "c5_1",
                question: "What is the MANDATORY FIRST STEP when clearing a semi-automatic pistol?",
                options: [
                    "Pull the trigger to see if the chamber is loaded",
                    "Remove the magazine FIRST before racking the slide",
                    "Rotate the takedown lever while a loaded magazine is inserted",
                    "Look down the front of the muzzle"
                ],
                correctAnswer: "Remove the magazine FIRST before racking the slide",
                remediationTarget: "sec5-1",
                explanation: "Always remove the magazine FIRST, then rack and lock the slide to extract any chambered cartridge, and finally visually/physically verify the chamber is empty."
            },
            {
                id: "c5_2",
                question: "What defines a TACTICAL RELOAD as opposed to an Emergency Reload?",
                options: [
                    "Dropping an empty magazine onto concrete when the slide locks back",
                    "Reloading a platform that has a partially empty magazine and RETAINING that partially loaded magazine",
                    "Loading loose gunpowder directly into the barrel muzzle",
                    "Cleaning the barrel with solvent between shots"
                ],
                correctAnswer: "Reloading a platform that has a partially empty magazine and RETAINING that partially loaded magazine",
                remediationTarget: "sec5-3",
                explanation: "A Tactical Reload replaces a partially depleted magazine with a fresh full magazine while retaining the partially loaded magazine for reserve use."
            },
            {
                id: "c5_3",
                question: "Why must loading and reloading be performed inside your 'Workspace' (upper chest/chin level)?",
                options: [
                    "Because firearm warranties are voided if reloaded below waist height",
                    "It keeps the pistol in your peripheral vision for smooth magazine insertion while allowing your head and eyes to remain upright scanning downrange",
                    "Because gravity prevents magazines from seating below shoulder height",
                    "Only revolvers use a workspace"
                ],
                correctAnswer: "It keeps the pistol in your peripheral vision for smooth magazine insertion while allowing your head and eyes to remain upright scanning downrange",
                remediationTarget: "sec5-3",
                explanation: "Working in the high-chest Workspace preserves situational awareness of threats while maximizing fine-motor control."
            }
        ],
        takeaways: [
            "Clear Semi-Auto: (1) Remove Magazine FIRST, (2) Extract & Lock Slide SECOND, (3) Visually/Physically Check Chamber THIRD.",
            "Load & Reload in your high-chest Workspace so eyes stay up on the environment.",
            "Tactical Reload = swap partially empty mag & RETAIN it; Emergency Reload = drop empty mag & insert full mag fast.",
            "Verify pistol is 100% clear with zero live ammo in the room BEFORE disassembly/cleaning."
        ]
    },
    {
        id: 6,
        number: "Lesson 6",
        title: "Cartridge Components, Rimfire & Center-Fire Cartridges, Cartridge Firing Sequence & Ammunition Storage",
        duration: "2 Hours",
        icon: "dot-circle",
        summary: "The 4 cartridge components, Rimfire and Center-Fire cartridges, the 6-step cartridge firing sequence, cartridge designation and identification (pistol, casehead, and ammunition box), +P and +P+ cartridges, and ammunition storage.",
        content: `
            <div class="lesson-learning-objectives">
                <h4><i class="fas fa-bullseye"></i> Learning Objectives</h4>
                <ul>
                    <li>Identify all <strong>4 components of a metallic cartridge</strong>: Case, Primer, Powder Charge (propellant), and Bullet (projectile).</li>
                    <li>Contrast <strong>Rimfire</strong> cartridges against <strong>Centerfire</strong> duty cartridges.</li>
                    <li>Trace the complete <strong>6-Step Cartridge Firing Sequence</strong> from chambering to muzzle exit.</li>
                    <li>Verify exact cartridge compatibility across the pistol barrel/slide rollmark, cartridge casehead, and factory box—including synonymous designations (<code>9mm Luger / 9mm Parabellum / 9x19mm</code>) and <strong>+P / +P+ overpressure restrictions</strong>.</li>
                </ul>
            </div>

            <div class="instructor-field-narration" id="field-narration-les-6">
                <div class="narration-header">
                    <div class="narrator-meta">
                        <span class="narrator-badge"><i class="fas fa-microphone-alt"></i> FIELD INSTRUCTOR NARRATION &amp; CASE STUDY</span>
                        <h3 class="narration-title">Caliber Confusion, +P+ Pressure &amp; Why Gun Oil Kills Duty Ammo</h3>
                        <span class="narrator-byline"><i class="fas fa-user-shield"></i> Lead Instructor Charles Young &bull; Platforms Training Academy &bull; 3 Min Read</span>
                    </div>
                </div>
                <div class="narration-body-text">
                    <p>Two ammunition mistakes show up repeatedly among rookie armed guards. Mistake number one happens at the sporting goods counter: a student buys a box of <strong>9mm Makarov (9x18mm)</strong> or <strong>.380 Auto (9mm Kurz / 9x17mm)</strong> thinking "9mm is 9mm" for their <strong>9mm Luger (9x19mm)</strong> service pistol—or buys <strong>9mm +P+</strong> law-enforcement submachine-gun surplus rounds and loads them into a compact pistol whose barrel is NOT rated for overpressure ammunition. Because +P and +P+ cartridges have the exact same external dimensions as standard-pressure rounds, they chamber effortlessly—right up until excessive chamber pressure cracks the locking block or blows out the case web in your hands!</p>
                    <p>Mistake number two is silent and deadly: an officer sprays penetrating gun oil or solvent directly onto their loaded duty pistol or stores loose duty rounds tossed inside a sweaty gym bag for two years. Penetrating oils and solvents creep past the primer seal and deaden the chemical priming compound. Six months later, in a life-or-death shooting, the firing pin strikes the primer and all the officer hears is a dead <em>click</em>.</p>
                    <p>Treat your duty ammunition like medical life-support equipment: match the headstamp to the barrel stamp every single time, keep spare ammo in its original factory box in a cool dry place, and never expose cartridges to solvents, water, or petroleum oil.</p>
                </div>
                <div class="narration-footer-takeaway">
                    <strong><i class="fas fa-lightbulb" style="color:var(--brand-green);"></i> CRITICAL ON-THE-JOB MEMORY ANCHOR:</strong>
                    A "bullet" is ONLY the projectile at the tip—the complete unit is a "cartridge" (Case + Primer + Powder Charge + Bullet). Never fire +P or +P+ ammunition unless your specific firearm manufacturer certifies it!
                </div>
            </div>

            <h3 id="sec6-1">1. Cartridge Components &amp; Rimfire and Center-Fire Cartridges</h3>
            <p>In professional firearms terminology, a <strong>"round" or "cartridge"</strong> is a complete unit of ammunition consisting of four distinct components:</p>
            <ol>
                <li><strong>Case:</strong> Brass, nickel-plated brass, aluminum, or steel container holding all other components together and expanding on firing to seal hot gases inside the chamber (obturation).</li>
                <li><strong>Primer:</strong> Shock-sensitive chemical priming compound that detonates into a hot flash when crushed by the firing pin.</li>
                <li><strong>Powder Charge (Propellant):</strong> Smokeless chemical propellant inside the case that burns rapidly (deflagrates—it does NOT detonate like high explosives) to generate high-pressure expanding gas.</li>
                <li><strong>Bullet (Projectile):</strong> The lead or copper-jacketed projectile seated in the case mouth that is driven through the barrel bore toward the target (e.g., Full Metal Jacket [FMJ] for range training; Jacketed Hollow Point [JHP] for duty defense to reduce over-penetration).</li>
            </ol>
            <p><strong>Rimfire vs. Centerfire Cartridges:</strong></p>
            <ul>
                <li><strong>RIMFIRE CARTRIDGE (e.g., .22 LR):</strong> Priming compound is spun inside the hollow folded <strong>outer rim of the case head</strong>; the firing pin pinches the rim edge to ignite it. Rimfire cases are thin, cannot be reloaded, and are less ignition-reliable than centerfire.</li>
                <li><strong>CENTERFIRE CARTRIDGE (e.g., 9mm Luger, .38 Special, .40 S&amp;W, .45 ACP):</strong> Priming compound is housed inside a separate replaceable <strong>metal cup (primer) seated in the dead center of the thick case head</strong>. Centerfire cartridges are the mandatory standard for defensive and security duty firearms.</li>
            </ul>

            <figure class="armed-scenario-card">
                <div class="armed-slide-img-wrap photo-wrap">
                    <img src="assets/armed_les06_cartridge_cutaway_rimfire_centerfire.jpg" alt="Macro studio cutaway of a 9mm Luger cartridge exposing bullet, smokeless powder granules, brass case, and primer cup alongside upright .22 LR rimfire and 9mm center-fire case heads" loading="lazy">
                </div>
                <figcaption class="armed-scenario-body">
                    <div class="armed-scenario-header">
                        <span class="armed-scenario-badge"><i class="fas fa-microscope"></i> AMMUNITION ANATOMY 6.1</span>
                        <span class="armed-scenario-title">The 4 Metallic Cartridge Components &amp; Rimfire vs. Center-Fire Primers</span>
                    </div>
                    <p class="armed-scenario-desc"><strong>Cutaway Cross-Section:</strong> A precision-sectioned 9mm Luger cartridge reveals all four components in exact alignment—copper-jacketed <strong>Bullet</strong> (left), granular smokeless <strong>Powder Charge</strong> (center), machined brass <strong>Case</strong>, and rear <strong>Primer</strong> cup/anvil—paired above with a smooth <code>.22 LR</code> <strong>Rimfire</strong> head versus a central-cup <code>9mm</code> <strong>Center-Fire</strong> head.</p>
                    <div class="armed-scenario-meta-grid">
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-layer-group"></i> Cartridge vs. Bullet Terminology</span>
                            Never call an entire loaded round a 'bullet' on a police report—the <strong>Bullet</strong> is strictly the forward projectile, whereas the complete 4-part unit is a <strong>Cartridge (Round)</strong>.
                        </div>
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-dot-circle"></i> Why Security Duty Uses Center-Fire</span>
                            <strong>Center-Fire</strong> cartridges house priming compound inside a thick, sealed central metal cup shielded from rim dents and moisture—delivering far superior ignition reliability over thin-rimmed <strong>Rimfire</strong> ammo.
                        </div>
                    </div>
                </figcaption>
            </figure>

            <h3 id="sec6-2">2. Cartridge Firing Sequence</h3>
            <p>From the instant a round sits in battery to the audible gunshot report, six physical steps occur in milliseconds:</p>
            <ol>
                <li><strong>Step 1:</strong> Cartridge is properly seated inside the barrel/cylinder <strong>chamber</strong>.</li>
                <li><strong>Step 2:</strong> Pressing the trigger releases the <strong>firing pin (or striker), which strikes the primer cup or case rim</strong> and ignites the shock-sensitive priming compound.</li>
                <li><strong>Step 3:</strong> The intense <strong>flame flash generated by the priming compound passes through the flash hole and ignites the main powder charge</strong>.</li>
                <li><strong>Step 4:</strong> The smokeless <strong>powder burns rapidly, generating high-pressure expanding gas</strong> (often 30,000–35,000 PSI in 9mm Luger).</li>
                <li><strong>Step 5:</strong> Expanding high-pressure <strong>gas unseats the bullet from the case mouth and pushes the bullet down the rifled bore at high speed</strong>.</li>
                <li><strong>Step 6:</strong> The <strong>bullet exits the muzzle</strong>, and escaping uncorked superheated high-pressure gas creates muzzle flash and the sonic pressure wave (<strong>"BANG"</strong>).</li>
            </ol>

            <figure class="armed-scenario-card">
                <div class="armed-slide-img-wrap photo-wrap">
                    <img src="assets/armed_les06_firing_sequence_ballistics.jpg" alt="High-speed indoor range side-profile macro photograph capturing a copper-jacketed 9mm projectile exiting the pistol muzzle propelled by incandescent expanding propellant gases" loading="lazy">
                </div>
                <figcaption class="armed-scenario-body">
                    <div class="armed-scenario-header">
                        <span class="armed-scenario-badge"><i class="fas fa-fire-alt"></i> INTERNAL BALLISTICS 6.2</span>
                        <span class="armed-scenario-title">The 6-Step Cartridge Firing Sequence — From Primer Strike to Supersonic Muzzle Exit</span>
                    </div>
                    <p class="armed-scenario-desc"><strong>Millisecond Ballistics:</strong> Captured via high-speed photography at the instant of muzzle exit, rapid deflagration (controlled burning) of the smokeless powder charge inside the sealed brass case generates ~35,000 PSI of expanding gas, driving the spin-stabilized copper projectile downrange followed by incandescent muzzle flash and the sonic report.</p>
                    <div class="armed-scenario-meta-grid">
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-list-ol"></i> Steps 1 to 3 — Chemical Ignition</span>
                            <strong>(1)</strong> Round seated in chamber &rarr; <strong>(2)</strong> Firing pin crushes primer cup/compound &rarr; <strong>(3)</strong> Primer flame shoots through the flash hole to ignite the main smokeless powder charge.
                        </div>
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-rocket"></i> Steps 4 to 6 — Gas Propulsion</span>
                            <strong>(4)</strong> Burning powder builds high-pressure gas &rarr; <strong>(5)</strong> Gas unseats and accelerates bullet through rifled bore &rarr; <strong>(6)</strong> Bullet exits muzzle with flash and report ('BANG').
                        </div>
                    </div>
                </figcaption>
            </figure>

            <h3 id="sec6-3">3. Cartridge Designation and Identification, +P and +P+ Cartridges &amp; Ammunition Storage</h3>
            <p>To prevent catastrophic caliber mismatches, verify that the <strong>Cartridge Designation</strong> matches across all three locations:</p>
            <ul>
                <li><strong>1. Stamped on the Pistol</strong> (barrel hood, barrel side, or slide);</li>
                <li><strong>2. Stamped on the Cartridge Casehead</strong> (headstamp); and</li>
                <li><strong>3. Printed on the Factory Ammunition Box</strong>.</li>
            </ul>
            <p><em>Equivalent Synonymous Designations:</em> Certain cartridges carry multiple official names for the exact same specification—most notably <strong><code>9mm Luger = 9mm Parabellum (9mm Para) = 9x19mm</code></strong>, and <strong><code>.45 Auto = .45 ACP</code></strong>. Conversely, <strong><code>.380 Auto (9x17mm)</code></strong> and <strong><code>9mm Makarov (9x18mm)</code></strong> are <em>NOT</em> interchangeable with <code>9x19mm</code>! (Note on revolvers: firearms chambered for <code>.357 Magnum</code> can safely fire shorter <code>.38 Special</code> rounds, whereas a <code>.38 Special</code> revolver CANNOT chamber or withstand longer, higher-pressure <code>.357 Magnum</code> rounds.)</p>

            <div class="callout warning">
                <strong>CRITICAL WARNING ON "+P" AND "+P+" AMMUNITION:</strong>
                <p>Cartridges marked <strong><code>+P</code></strong> or <strong><code>+P+</code></strong> on the casehead and box are loaded to <strong>higher-than-standard SAAMI internal chamber pressure</strong> (<code>+P+</code> exceeds even SAAMI <code>+P</code> specs). Because <code>+P</code> and <code>+P+</code> cartridges have the <strong>exact same external dimensions</strong> as standard-pressure cartridges, they WILL physically chamber in pistols not rated for them—risking catastrophic frame/barrel failure and shooter injury. <strong>Use +P or +P+ ammunition ONLY in firearms explicitly certified for it by the firearm manufacturer!</strong></p>
            </div>

            <figure class="armed-scenario-card">
                <div class="armed-slide-img-wrap photo-wrap">
                    <img src="assets/armed_les06_caliber_designation_plus_p.jpg" alt="Armorer bench macro photograph showing 9x19 stamped on a pistol barrel hood alongside upright 9mm LUGER and 9mm LUGER +P cartridge headstamps and a factory 9mm LUGER ammunition carton" loading="lazy">
                </div>
                <figcaption class="armed-scenario-body">
                    <div class="armed-scenario-header">
                        <span class="armed-scenario-badge"><i class="fas fa-search-plus"></i> CALIBER VERIFICATION 6.3</span>
                        <span class="armed-scenario-title">3-Point Caliber Matching (Barrel, Casehead &amp; Box) &amp; +P / +P+ Pressure Limits</span>
                    </div>
                    <p class="armed-scenario-desc"><strong>Pre-Shift Ammunition Audit:</strong> Before loading magazines, verify exact agreement across all three markings shown here: <code>9x19</code> roll-marked on the steel pistol barrel hood, <code>9mm LUGER</code> stamped on the brass cartridge headstamp, and the original factory ammunition box.</p>
                    <div class="armed-scenario-meta-grid">
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-random"></i> Equivalent Names vs. Dangerous Mismatches</span>
                            <code>9mm Luger = 9mm Parabellum = 9x19mm</code> (identical). Never confuse them with <code>.380 Auto (9x17mm)</code> or <code>9mm Makarov (9x18mm)</code>, which can cause dangerous chamber failures!
                        </div>
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-tachometer-alt"></i> +P and +P+ Overpressure Rule</span>
                            <code>+P</code> and <code>+P+</code> rounds share identical external dimensions and WILL chamber in any 9mm pistol, but generate higher peak pressures—fire them <strong>ONLY</strong> if certified by your pistol's manufacturer.
                        </div>
                    </div>
                </figcaption>
            </figure>

            <p><strong>Ammunition Storage Rules:</strong> (1) Store in a <strong>cool, dry place</strong>; (2) Keep in the <strong>original factory box</strong> so caliber, bullet weight, and lot number remain clearly identifiable; (3) Lock away from <strong>children and unauthorized persons</strong>; and (4) <strong>NEVER expose ammunition to water, cleaning solvents, or petroleum/penetrating oils</strong>, which seep into primers/powder and cause misfires, hangfires, or squib loads.</p>
        `,
        scenarioSimulation: {
            title: "Tactical Scenario: Verifying Duty Ammunition Before Loading Magazines",
            setup: "Before your armed shift, a coworker offers you a Ziploc bag of loose cartridges stamped '9mm Luger +P+' that were soaked down with aerosol gun cleaner to make the brass shine. Your agency pistol's owner manual states: 'Approved for standard 9x19mm Luger; DO NOT use +P+ ammunition.'",
            question: "Identify ALL safety violations present in loading those cartridges into your duty pistol:",
            options: [
                {
                    text: "There are two severe violations: (1) +P+ overpressure cartridges have identical external dimensions and will chamber, but firing them in a non-certified pistol risks catastrophic failure; and (2) exposing cartridges to solvents/oils degrades primers and powder, risking a misfire, hangfire, or squib load.",
                    correct: true,
                    feedback: "CORRECT! Both firing +P+ ammo in a pistol not certified for it AND exposing cartridges to cleaning solvents/petroleum products create life-threatening mechanical and ignition hazards."
                },
                {
                    text: "Only the Ziploc bag is an issue because 9mm Luger and 9x19mm are completely different calibers.",
                    correct: false,
                    feedback: "INCORRECT. 9mm Luger, 9mm Parabellum, and 9x19mm ARE the same standard caliber designation—the real dangers here are the uncertified +P+ overpressure load and solvent contamination!"
                },
                {
                    text: "Spraying solvent on cartridges makes them travel faster and cleaner down the bore.",
                    correct: false,
                    feedback: "INCORRECT. Solvents and petroleum oils penetrate primer seals, causing dead primers (misfires) or incomplete ignition (squib loads)."
                }
            ],
            illustration: null
        },
        checkOnLearning: [
            {
                id: "c6_1",
                question: "What are the FOUR components of a modern metallic cartridge?",
                options: [
                    "Slide, Frame, Barrel, and Trigger",
                    "Case, Primer, Powder Charge, and Bullet",
                    "Muzzle, Rifling, Chamber, and Locking Lugs",
                    "Brass, Extractor, Firing Pin, and Recoil Spring"
                ],
                correctAnswer: "Case, Primer, Powder Charge, and Bullet",
                remediationTarget: "sec6-1",
                explanation: "Every complete cartridge consists of four components: Case, Primer (containing priming compound), Powder Charge, and Bullet."
            },
            {
                id: "c6_2",
                question: "Why are '+P' and '+P+' cartridges hazardous if inadvertently mixed with standard ammunition?",
                options: [
                    "They are two inches longer than standard cartridges and jam inside the magazine well",
                    "They are loaded to higher-than-standard pressure yet share the exact same external dimensions as standard cartridges, meaning they can chamber in firearms NOT certified to withstand the pressure",
                    "They are rimfire blank rounds designed only for starter pistols",
                    "They dissolve brass cases if stored in factory boxes"
                ],
                correctAnswer: "They are loaded to higher-than-standard pressure yet share the exact same external dimensions as standard cartridges, meaning they can chamber in firearms NOT certified to withstand the pressure",
                remediationTarget: "sec6-3",
                explanation: "+P and +P+ rounds share standard external dimensions so they will physically chamber, but they must ONLY be fired in pistols certified by the manufacturer for higher pressure."
            },
            {
                id: "c6_3",
                question: "Where is the priming compound located in a CENTERFIRE duty cartridge?",
                options: [
                    "Coated on the outside tip of the copper bullet",
                    "Spun around the outer folded rim of a thin brass case",
                    "Contained in a dedicated metal cup, called a primer, seated in the center of the case head",
                    "Mixed loosely at the front of the barrel muzzle"
                ],
                correctAnswer: "Contained in a dedicated metal cup, called a primer, seated in the center of the case head",
                remediationTarget: "sec6-1",
                explanation: "In a centerfire cartridge, priming compound is housed in a central metal primer cup in the center of the case head."
            }
        ],
        takeaways: [
            "4 Cartridge Components: Case, Primer, Powder Charge, Bullet.",
            "Centerfire = primer cup in center of case head; Rimfire = priming compound inside outer rim.",
            "Match caliber on Pistol + Casehead + Factory Box (9mm Luger = 9mm Para = 9x19mm; .45 Auto = .45 ACP).",
            "Fire +P / +P+ ONLY in certified guns; store ammo in factory boxes in a cool, dry place away from oils/solvents."
        ]
    },
    {
        id: 7,
        number: "Lesson 7",
        title: "Cartridge Malfunctions, Pistol Malfunctions & Clearing Pistol Malfunctions",
        duration: "2 Hours",
        icon: "exclamation-triangle",
        summary: "Identifying and safely resolving ammunition malfunctions (Misfire, the mandatory 30-second Hangfire wait rule, and bore-obstructing Squib Loads) and mechanical pistol malfunctions (Failure to Feed, Failure to Extract, Tap-Rack remediation, and Double Feed clearing).",
        content: `
            <div class="lesson-learning-objectives">
                <h4><i class="fas fa-bullseye"></i> Learning Objectives</h4>
                <ul>
                    <li>Differentiate the three <strong>Cartridge (Ammunition) Malfunctions</strong>: <strong>Misfire</strong>, <strong>Hangfire</strong>, and <strong>Squib Load</strong>.</li>
                    <li>Apply the <strong>30-Second Safe-Direction Rule</strong> for suspected hangfires and recognize the 3 unmistakable warning signs of a <strong>Squib Load</strong>.</li>
                    <li>Identify the three <strong>Mechanical Pistol Malfunctions</strong>: <strong>Failure to Feed</strong>, <strong>Failure to Extract</strong> (stovepipe), and <strong>Double Feed</strong>.</li>
                    <li>Execute the <strong>"Tap, Rack"</strong> immediate-action drill for Phase 1 stoppages and the full <strong>Clear &amp; Fresh Magazine</strong> remediation for Double Feeds.</li>
                </ul>
            </div>

            <div class="instructor-field-narration" id="field-narration-les-7">
                <div class="narration-header">
                    <div class="narrator-meta">
                        <span class="narrator-badge"><i class="fas fa-microphone-alt"></i> FIELD INSTRUCTOR NARRATION &amp; CASE STUDY</span>
                        <h3 class="narration-title">The Quiet "Pop" That Destroys Barrels—And Hands</h3>
                        <span class="narrator-byline"><i class="fas fa-user-shield"></i> Lead Instructor Charles Young &bull; Platforms Training Academy &bull; 4 Min Read</span>
                    </div>
                </div>
                <div class="narration-body-text">
                    <p>Every mechanical tool made by human beings—including the finest duty pistol and factory ammunition—can malfunction. What separates a trained professional from an amateur is knowing WHEN to run "Tap, Rack" immediately and WHEN racking another round will blow the barrel apart in your hands!</p>
                    <p>On an indoor firing line, surrounded by ear protection and neighbouring shooters, a trainee pressed the trigger and heard a muffled <em>"pop"</em> instead of a sharp crack, felt almost zero recoil in his wrists, and saw virtually no muzzle flash. Instead of stopping, his instinct was to rack the slide and fire again. Thankfully, the Range Safety Officer grabbed his shoulder and called "CEASE FIRE!" before his finger touched the trigger.</p>
                    <p>When we cleared that pistol and looked down the removed barrel from the chamber end, a copper-jacketed 9mm bullet was wedged solid halfway down the rifling! That cartridge had no powder charge—only the primer ignited, pushing the bullet two inches into the bore. Had that student fired one more live round behind that lodged bullet—a <strong>Squib Load</strong>—35,000 PSI of trapped gas would have bulged or ruptured the steel barrel and blown shrapnel through the frame.</p>
                    <p>Memorize the difference today: On a non-threat training range, if you hear reduced noise, see reduced flash, or feel reduced recoil—<strong>STOP FIRING IMMEDIATELY</strong>, keep the muzzle safe, and check for a squib obstruction!</p>
                </div>
                <div class="narration-footer-takeaway">
                    <strong><i class="fas fa-lightbulb" style="color:var(--brand-green);"></i> CRITICAL ON-THE-JOB MEMORY ANCHOR:</strong>
                    Hangfire suspicion on the range = Keep pointed downrange for AT LEAST 30 SECONDS before opening the action. Squib Load (reduced noise, flash, recoil) = STOP FIRING IMMEDIATELY, clear gun, and check bore!
                </div>
            </div>

            <h3 id="sec7-1">1. Cartridge Malfunctions: Misfire vs. Hangfire (In-Depth Analysis) &amp; Squib Load</h3>
            <p>Ammunition malfunctions originate inside the chemical ignition chain of the cartridge rather than the pistol's mechanical feeding cycle. Every armed officer must master the exact mechanical, chemical, and tactical difference between a <strong>Misfire</strong>, a <strong>Hangfire</strong>, and a <strong>Squib Load</strong>:</p>

            <h4>A. Misfire vs. Hangfire — Why They Look Identical at Trigger Press</h4>
            <p>At the exact millisecond you press the trigger and hear an unexpected <em>"Click"</em> with zero recoil, <strong>a Misfire and a Hangfire look, sound, and feel 100% identical</strong>—yet one is an inert cartridge and the other is a live round smoldering toward full 35,000+ PSI detonation:</p>
            <ul>
                <li><strong>1. MISFIRE (Complete Failure to Ignite):</strong> Complete failure of a chambered cartridge to fire after the primer cup (center-fire) or case rim (rimfire) is struck by the firing pin or striker. Zero combustion ever takes place.
                    <ul>
                        <li><strong>Ammunition-Side Root Causes:</strong> Missing or manufacturing-defective priming compound pellet; <strong>penetrating gun oil or aerosol cleaning solvent</strong> wicking past the primer cup seal and chemically neutralizing the primer compound (which is why duty ammunition must never be sprayed with gun oil!); crushed or improperly seated primer anvil; or moisture corrosion from improper storage.</li>
                        <li><strong>Pistol-Side Root Causes ("Light Primer Strike"):</strong> Carbon sludge, brass shavings, or heavy grease/oil inside the striker channel cushioning the firing pin; a chipped, peened, or broken firing-pin tip; a weakened mainspring/striker spring; or a slide resting slightly out of full battery lockup.</li>
                        <li><strong>Post-Wait Diagnostic Inspection:</strong> Once the mandatory 30-second wait expires and the round is safely ejected onto the bench, inspect the brass base: a <strong>deep, centered firing-pin dimple</strong> confirms a dead/defective cartridge primer (dispose safely in the range's red misfire/dud container—never ordinary trash), whereas a <strong>shallow, off-center, or missing dent</strong> warns of a mechanical pistol problem requiring armorer servicing.</li>
                    </ul>
                </li>
                <li><strong>2. HANGFIRE (Delayed Cartridge Ignition — The Smoldering Fuse):</strong> A <strong>perceptible time delay</strong>—lasting anywhere from a fraction of a second up to several seconds—between the firing pin striking the primer and full detonation of the main propellant charge.
                    <ul>
                        <li><strong>Internal Chemical Physics:</strong> Moisture-degraded priming compound, clumped/aged smokeless powder, or a partially fouled flash hole causes the primer spark to <strong>smolder slowly through the flash hole like a fuse</strong> before suddenly flashing the main propellant bed to peak operating pressure.</li>
                        <li><strong>Two Catastrophic Dangers of Reacting Prematurely on the Range:</strong>
                            <ol>
                                <li><em>Wandering Muzzle Negligent Discharge:</em> Untrained shooters startled by a <em>"Click"</em> frequently drop their wrists, turn toward the instructor, or tilt the pistol sideways toward a neighboring stall right as the delayed cartridge fires down the barrel.</li>
                                <li><em>Out-of-Battery Case Rupture Explosion:</em> If a shooter immediately racks the slide open at 1–2 seconds just as the smoldering powder detonates <strong>outside the steel chamber wall</strong>, the thin unsupported brass case explodes violently out the open ejection port—driving molten brass fragments, burning powder, and magazine shrapnel into the shooter's face, eyes, and support hand.</li>
                            </ol>
                        </li>
                    </ul>
                    <div class="callout warning">
                        <strong>THE MANDATORY 30-SECOND HANGFIRE RULE (TRAINING vs. LETHAL DEFENSE):</strong>
                        <p>During all non-lethal training, qualification, and range practice, whenever a cartridge fails to fire upon trigger press, you MUST treat every <em>"Click"</em> as a live Hangfire: <strong>maintain a firm two-handed grip, index your trigger finger straight along the frame outside the trigger guard, and keep the muzzle pointed straight downrange at the backstop for AT LEAST 30 FULL SECONDS before opening the action!</strong> <em>(At Eagle Sports Range, keep the muzzle pointed downrange and raise your non-shooting hand for the Range Safety Officer. Note: Only during an active, real-world imminent deadly-force encounter under 720 ILCS 5/7-1—where waiting 30 seconds would cost human life—do you transition immediately to cover and execute immediate-action "Tap, Rack" to chamber a fresh round.)</em></p>
                    </div>
                </li>
            </ul>

            <figure class="armed-scenario-card">
                <div class="armed-slide-img-wrap photo-wrap">
                    <img src="assets/armed_les07_misfire_primer_strike.jpg" alt="Macro inspection of an ejected unfired 9mm Luger cartridge showing a clear central firing-pin dimple on the primer cup beside a cleared pistol" loading="lazy">
                </div>
                <figcaption class="armed-scenario-body">
                    <div class="armed-scenario-header">
                        <span class="armed-scenario-badge"><i class="fas fa-search"></i> MALFUNCTION DIAGNOSIS 7.1</span>
                        <span class="armed-scenario-title">Misfire Primer Forensics — Dead Cartridge Primer vs. Mechanical Light Strike</span>
                    </div>
                    <p class="armed-scenario-desc"><strong>Diagnostic Breakdown:</strong> After holding the pistol pointed safely downrange for a full 30 seconds and locking the slide open to eject the non-firing 9mm cartridge, a gloved instructor illuminates the case head with a penlight. The intact unfired round displays a crisp, deep, centered firing-pin dimple in the silver primer cup—proving the pistol's striker functioned properly, while dead or oil-contaminated priming compound caused a true <strong>Misfire</strong>.</p>
                    <div class="armed-scenario-meta-grid">
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-cogs"></i> Cartridge vs. Pistol Root Causes</span>
                            <strong>Deep Centered Dent:</strong> Inert, moisture-damaged, or oil-contaminated primer (ammunition failure). <strong>Shallow or Absent Dent:</strong> Gummed striker channel, broken firing-pin tip, weak striker spring, or out-of-battery slide (firearm failure).
                        </div>
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-shield-alt"></i> Duty Ammunition &amp; Disposal Rules</span>
                            Never spray CLP or gun oil directly onto loaded magazines or holstered duty rounds, rotate carry ammunition periodically, and deposit ejected misfired rounds exclusively into the range's designated misfire/dud container.
                        </div>
                    </div>
                </figcaption>
            </figure>

            <figure class="armed-scenario-card">
                <div class="armed-slide-img-wrap photo-wrap">
                    <img src="assets/armed_les07_hangfire_30sec_hold.jpg" alt="Armed security trainee on an indoor firing range holding steady two-handed downrange aim with straight indexed trigger finger while a Range Safety Officer times 30 seconds on a stopwatch" loading="lazy">
                </div>
                <figcaption class="armed-scenario-body">
                    <div class="armed-scenario-header">
                        <span class="armed-scenario-badge"><i class="fas fa-stopwatch"></i> RANGE PROTOCOL 7.2</span>
                        <span class="armed-scenario-title">Hangfire Discipline — Enforcing the Mandatory 30-Second Safe-Direction Hold</span>
                    </div>
                    <p class="armed-scenario-desc"><strong>Scenario Breakdown:</strong> Inside an indoor qualification stall, an armed security trainee experiences a sudden <em>"Click"</em> with no discharge. Rather than pulling back the slide or turning toward the bench, the trainee locks into a steady two-handed grip aimed squarely at the downrange silhouette with trigger finger indexed straight outside the guard while the Range Safety Officer verifies a full <strong>30-second countdown</strong> on a stopwatch.</p>
                    <div class="armed-scenario-meta-grid">
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-exclamation-triangle"></i> Why 30 Seconds Saves Eyes &amp; Hands</span>
                            If a smoldering hangfire ignites 2 to 10 seconds late, keeping the breech locked and muzzle downrange sends the bullet safely into the backstop instead of exploding an unsupported brass case out an open ejection port.
                        </div>
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-clipboard-check"></i> Eagle Sports Range Qualification Procedure</span>
                            During live-fire qualification: (1) Keep muzzle pointed downrange, (2) Index finger straight off the trigger, (3) Wait at least 30 full seconds (raising your support hand when safe to alert the RSO) before clearing the chamber.
                        </div>
                    </div>
                </figcaption>
            </figure>

            <h4>B. Squib Load — Under-Pressure Bore Obstruction &amp; Catastrophic Barrel Rupture Hazard</h4>
            <ul>
                <li><strong>3. SQUIB LOAD (Projectile Wedged Inside the Barrel Bore):</strong> A dangerous cartridge malfunction in which ignition develops <strong>drastically less than normal chamber pressure</strong>—most commonly because a factory or reloaded cartridge lacks a main smokeless powder charge (so <strong>only the primer detonates</strong> at ~300–800 PSI instead of 35,000 PSI) or the powder was severely contaminated. That weak primer pop unseats the copper-jacketed bullet from the brass case and <strong>drives it 1 to 3 inches into the rifled barrel bore, wedging it solid like a steel plug</strong>!
                    <ul>
                        <li><strong>The 3 Unmistakable Sensory Warning Signs:</strong>
                            <ol>
                                <li><strong>Reduced Noise:</strong> A faint, muffled <em>"pop"</em>, <em>"pfft"</em>, or <em>"click-hiss"</em> instead of a sharp supersonic crack (easily missed if neighboring lanes are firing loudly—stay tuned to YOUR gun!).</li>
                                <li><strong>Reduced / Absent Muzzle Flash:</strong> Little or no forward flash, often accompanied by dark wisps of primer smoke curling backward out of the ejection port because the plugged barrel blocks forward gas exit.</li>
                                <li><strong>Reduced / Zero Recoil:</strong> Virtually no upward muzzle flip in your wrists, and on a semi-automatic pistol the slide frequently fails to cycle fully or eject the spent case.</li>
                            </ol>
                        </li>
                        <li><strong>Mandatory Life-Safety Protocol:</strong> <strong>STOP FIRING IMMEDIATELY! NEVER perform "Tap, Rack" after a suspected squib!</strong> Firing a second live 35,000 PSI round into an obstructed barrel traps colliding shockwaves exceeding 100,000+ PSI—bulging, splitting, or shattering the barrel and frame in your hands. Remove the magazine, lock the slide open, verify the chamber is completely empty, field-strip the barrel (or insert a brass range rod from the <strong>chamber end</strong>—never look down the muzzle of an assembled pistol!), and confirm unobstructed daylight through the bore before resuming fire.</li>
                    </ul>
                </li>
            </ul>

            <figure class="armed-scenario-card">
                <div class="armed-slide-img-wrap photo-wrap">
                    <img src="assets/armed_les07_squib_load_bore_obstruction.jpg" alt="Gunsmith cutaway steel 9mm pistol barrel on an armorer mat showing a copper-jacketed 9mm projectile wedged halfway inside the spiral-rifled bore beside a brass clearing rod" loading="lazy">
                </div>
                <figcaption class="armed-scenario-body">
                    <div class="armed-scenario-header">
                        <span class="armed-scenario-badge"><i class="fas fa-skull-crossbones"></i> CRITICAL HAZARD 7.3</span>
                        <span class="armed-scenario-title">Squib Load Anatomy — Projectile Lodged Inside the Rifled Barrel Bore</span>
                    </div>
                    <p class="armed-scenario-desc"><strong>Armorer Cutaway Breakdown:</strong> This precision-milled 9mm steel training barrel reveals what happens internally during a <strong>Squib Load</strong>: without main powder pressure, primer gas alone drove the copper-jacketed projectile out of the case mouth and wedged it tightly halfway down the spiral lands and grooves—completely sealing the bore.</p>
                    <div class="armed-scenario-meta-grid">
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-bell"></i> Three Sensory Triggers to Cease Fire</span>
                            Memorize for your written exam and firing line: <strong>(1) Reduced Noise</strong> (quiet pop), <strong>(2) Reduced Muzzle Flash</strong>, and <strong>(3) Reduced Recoil</strong>. Any one of these demands an immediate cease-fire and bore check.
                        </div>
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-tools"></i> Safe Clearing &amp; Rod Extraction</span>
                            Drop magazine &rarr; lock slide open &rarr; verify empty chamber &rarr; remove barrel (or pass a solid brass clearing rod from the chamber end) to verify the bore is clear. Lodged squib bullets must be driven out gently by an armorer/RSO with a brass rod before firing again.
                        </div>
                    </div>
                </figcaption>
            </figure>

            <h3 id="sec7-2">2. Pistol Malfunctions: Failure to Feed, Failure to Extract &amp; Double Feed</h3>
            <p>Mechanical cycle malfunctions interrupt one of the slide's 3 mechanical functions:</p>
            <ul>
                <li><strong>1. FAILURE TO FEED:</strong> Occurs when a live round fails to completely enter the barrel chamber after the slide cycles on a loaded magazine (often caused by an unseated magazine, weak grip/"limp-wristing", dirty feed ramp, or damaged magazine lips).</li>
                <li><strong>2. FAILURE TO EXTRACT / EJECT ("Stovepipe"):</strong> Occurs when a spent brass case fails to exit the chamber or fails to completely eject out of the ejection port before the slide closes, often trapping the empty brass upright like a stovepipe chimney.</li>
                <li><strong>3. DOUBLE FEED:</strong> Occurs when the slide attempts to strip and feed a new live cartridge from the magazine into a <strong>chamber that is ALREADY occupied</strong> by an unextracted case or round—wedging the slide partially open under spring tension.</li>
            </ul>

            <figure class="armed-scenario-card">
                <div class="armed-slide-img-wrap photo-wrap">
                    <img src="assets/armed_les07_double_feed_malfunction.jpg" alt="Macro close-up into the jammed ejection port of a 9mm semi-automatic pistol showing a brass case still occupying the barrel chamber while a second live copper-jacketed round from the magazine wedges nose-up behind it" loading="lazy">
                </div>
                <figcaption class="armed-scenario-body">
                    <div class="armed-scenario-header">
                        <span class="armed-scenario-badge"><i class="fas fa-exclamation-circle"></i> MECHANICAL STOPPAGE 7.4</span>
                        <span class="armed-scenario-title">Double Feed Diagnosis &amp; Remediation — Live Cartridge Jammed Behind an Occupied Chamber</span>
                    </div>
                    <p class="armed-scenario-desc"><strong>Ejection-Port Inspection:</strong> Looking directly into the locked-up breech of a 9mm duty pistol, an unextracted brass case still occupies the barrel chamber while the forward-moving slide has stripped a second live copper-nosed round from the magazine and wedged it tightly against the rear of the blocked chamber.</p>
                    <div class="armed-scenario-meta-grid">
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-times-circle"></i> Why 'Tap, Rack' Cannot Fix a Double Feed</span>
                            Because the chamber is already physically plugged and spring pressure pins the magazine follower, slapping and racking the slide merely rams the second live round harder into the occupied chamber.
                        </div>
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-redo-alt"></i> Mandatory Double-Feed Clearing Sequence</span>
                            <strong>(1)</strong> Lock slide open to relieve spring tension, <strong>(2)</strong> Depress mag release &amp; strip magazine out forcefully, <strong>(3)</strong> Rack slide multiple times to clear the chamber, and <strong>(4)</strong> Insert a fresh magazine and rack.
                        </div>
                    </div>
                </figcaption>
            </figure>

            <h3 id="sec7-3">3. Clearing Pistol Malfunctions: "Tap, Rack" &amp; Double Feed</h3>
            <div class="callout tip">
                <strong>CLEARING DRILL #1 — "TAP, RACK" (For Failure to Feed or Failure to Extract):</strong>
                <ol>
                    <li><strong>TAP:</strong> Keep muzzle pointed in a safe direction (at threat in defense / downrange) with finger off trigger, and sharply <strong>TAP the bottom baseplate of the magazine</strong> with the palm of your support hand to ensure it is fully seated.</li>
                    <li><strong>RACK:</strong> Grasp the rear slide serrations overhand, <strong>RACK the slide briskly all the way to the rear, and release it cleanly</strong> (ejecting any stovepipe/bad round and feeding a fresh cartridge into battery).</li>
                </ol>
                <p style="margin-top:8px;margin-bottom:0;"><strong>CLEARING DRILL #2 — DOUBLE FEED / REPEATED FAILURE REMEDIATION:</strong> If <em>"Tap, Rack"</em> fails to clear the stoppage—or you encounter a <strong>Double Feed</strong>—you must <strong>CLEAR THE PISTOL AND INSERT A NEW MAGAZINE</strong>: (1) Lock the slide open to the rear first if spring tension traps the magazine; (2) Press the magazine release and strip/remove the magazine (using force if bound); (3) Rack the slide multiple times to clear the occupied chamber; and (4) Insert a fresh magazine and rack the slide to chamber a round. <em>(Important Range Note: During supervised live-fire training at Eagle Sports Range, DO NOT clear malfunctions on your own—stop, keep muzzle downrange, finger off trigger, raise non-shooting hand, and wait for the Instructor!)</em></p>
            </div>
        `,
        scenarioSimulation: {
            title: "Tactical Scenario: Diagnosing a Sudden Quiet 'Pop' During Practice",
            setup: "While practicing on an outdoor range, you press the trigger on your 9mm pistol. Instead of a normal loud report and sharp recoil, you hear a faint muffled 'pop', see almost no flash, and feel virtually zero recoil in your hands.",
            question: "What malfunction do these three symptoms indicate, and what is your mandatory immediate action?",
            options: [
                {
                    text: "It is a Failure to Feed; immediately slap the magazine ('Tap, Rack') and pull the trigger again as fast as possible.",
                    correct: false,
                    feedback: "INCORRECT AND EXTREMELY DANGEROUS! Running Tap-Rack and firing another live round behind a lodged bullet will blow up the barrel!"
                },
                {
                    text: "These are the classic 3 signs of a Squib Load (reduced noise, reduced muzzle flash, reduced recoil) where a bullet may be lodged inside the bore. STOP FIRING IMMEDIATELY, keep muzzle pointed downrange, clear the firearm completely, and inspect the bore for an obstruction.",
                    correct: true,
                    feedback: "CORRECT! Reduced noise, reduced flash, and reduced recoil signal a Squib Load. Stopping immediately, clearing the gun, and checking the bore prevents a catastrophic barrel rupture."
                },
                {
                    text: "Look directly into the front of the loaded muzzle while pressing the trigger to see if light shines through.",
                    correct: false,
                    feedback: "INCORRECT. NEVER point a firearm at your face or look into the muzzle of an uncleared firearm (violates Rule #1)."
                }
            ],
            illustration: null
        },
        checkOnLearning: [
            {
                id: "c7_1",
                question: "When a cartridge fails to fire immediately upon the firing pin strike in a training setting, how long must you keep the pistol pointed in a safe direction before opening the action in case of a HANGFIRE?",
                options: [
                    "2 seconds",
                    "At least 30 seconds",
                    "Open the slide immediately within half a second",
                    "24 hours"
                ],
                correctAnswer: "At least 30 seconds",
                remediationTarget: "sec7-1",
                explanation: "Because you cannot immediately distinguish a misfire from a delayed-ignition hangfire, keep the pistol pointed in a safe direction for at least 30 seconds before opening the action."
            },
            {
                id: "c7_2",
                question: "What are the THREE primary warning signs of a SQUIB LOAD?",
                options: [
                    "Extra-loud boom, blinding fireball, and heavy recoil",
                    "Reduced noise, reduced muzzle flash, and reduced recoil",
                    "Slide locking open cleanly after the 10th shot",
                    "Rear sight drifting slightly to the right"
                ],
                correctAnswer: "Reduced noise, reduced muzzle flash, and reduced recoil",
                remediationTarget: "sec7-1",
                explanation: "A squib load develops insufficient pressure, producing reduced noise, reduced muzzle flash, and reduced recoil while lodging the bullet in the bore."
            },
            {
                id: "c7_3",
                question: "What immediate clearing method is used for standard Failures to Feed or Failures to Extract, and what must you do if you encounter a DOUBLE FEED?",
                options: [
                    "Use 'Tap, Rack' (tap bottom of magazine, rack slide) for Failure to Feed/Extract; for a Double Feed, lock slide open/force-remove magazine, clear the pistol completely, and insert a new magazine",
                    "Spray oil into the muzzle for all malfunctions",
                    "Strike the hammer with a wrench while holding the trigger down",
                    "Keep pulling the trigger repeatedly until the double feed clears itself"
                ],
                correctAnswer: "Use 'Tap, Rack' (tap bottom of magazine, rack slide) for Failure to Feed/Extract; for a Double Feed, lock slide open/force-remove magazine, clear the pistol completely, and insert a new magazine",
                remediationTarget: "sec7-3",
                explanation: "Tap-Rack resolves most Failures to Feed/Extract, whereas a Double Feed (attempting to chamber into an already occupied chamber) requires locking the slide/stripping the magazine, clearing the chamber, and inserting a fresh magazine."
            }
        ],
        takeaways: [
            "Misfire = no ignition; Hangfire = delayed ignition (keep pointed in safe direction AT LEAST 30 SECONDS!).",
            "Squib Load = bullet lodged in bore (reduced noise, reduced flash, reduced recoil) — STOP FIRING IMMEDIATELY & check bore!",
            "Failure to Feed / Extract = 'TAP, RACK' (1. Tap magazine baseplate, 2. Rack slide).",
            "Double Feed = lock slide open / forcefully strip magazine, clear chamber completely, insert fresh magazine."
        ]
    },
    {
        id: 8,
        number: "Lesson 8",
        title: "Fundamentals of Pistol Shooting & Home Dry-Fire Mastery",
        duration: "2 Hours",
        icon: "crosshairs",
        summary: "Mastering all 5 Pistol Shooting Fundamentals on every shot: Aiming (Sight Alignment 'Equal Height, Equal Light', Sight Picture, and Front Sight Focus), Hold Control (minimizing Arc of Movement), Breath Control (Natural Respiratory Pause), Trigger Control, and Follow-Through—plus daily home Dry-Fire training protocols, safety steps, and drills.",
        content: `
            <div class="lesson-learning-objectives">
                <h4><i class="fas fa-bullseye"></i> Learning Objectives</h4>
                <ul>
                    <li>List and execute all <strong>5 Fundamentals of Pistol Shooting</strong>: <strong>Aiming</strong>, <strong>Hold Control</strong>, <strong>Breath Control</strong>, <strong>Trigger Control</strong>, and <strong>Follow-Through</strong>.</li>
                    <li>Distinguish <strong>Sight Alignment</strong> ("Equal Height, Equal Light") from <strong>Sight Picture</strong> (Center Hold vs. Six O'Clock Hold), explain why <strong>Sight Alignment is MORE critical than Sight Picture</strong>, and maintain crisp <strong>Front Sight Focus</strong>.</li>
                    <li>Minimize your natural <strong>Arc of Movement</strong> through Hold Control and fire at the <strong>Natural Respiratory Pause</strong>.</li>
                    <li>Identify the <strong>TWO Most Important Shooting Fundamentals</strong>: <strong>Aiming</strong> and <strong>Trigger Control</strong>.</li>
                    <li>Understand what <strong>Dry-Fire Practice</strong> is, why students should perform dry-fire training as frequently as possible, and how to execute safe, structured <strong>At-Home Dry-Fire Steps &amp; Drills</strong>.</li>
                </ul>
            </div>

            <div class="instructor-field-narration" id="field-narration-les-8">
                <div class="narration-header">
                    <div class="narrator-meta">
                        <span class="narrator-badge"><i class="fas fa-microphone-alt"></i> FIELD INSTRUCTOR NARRATION &amp; CASE STUDY</span>
                        <h3 class="narration-title">Why Shots Miss Low-Left—And How Two Fundamentals Fix 95% of Shooters</h3>
                        <span class="narrator-byline"><i class="fas fa-user-shield"></i> Lead Instructor Charles Young &bull; Platforms Training Academy &bull; 4 Min Read</span>
                    </div>
                </div>
                <div class="narration-body-text">
                    <p>When a right-handed student shoots their first 10-round target at Eagle Sports Range and sees every bullet hole clustered down in the bottom-left corner of the paper, their first reaction is almost always: <em>"Instructor Young, I think the sights on this pistol are bent!"</em> Then I pick up that exact same pistol, press five smooth rounds dead into the center X-ring, and hand it back with a smile.</p>
                    <p>Why did those rounds dive low-left? Because the human eye and brain hate recoil! Right before the gun goes bang, an untrained shooter shifts their eyes off the front sight out onto the distant paper target, holds their breath until they shake, and then slaps or jerks the trigger while clenching all four lower fingers in anticipation of the blast—dipping the muzzle downward and left at the exact millisecond of ignition.</p>
                    <p>Every great marksman—from Olympic bullseye champions to SWAT instructors—performs the exact same <strong>Five Fundamentals</strong> on every shot: Aiming, Hold Control, Breath Control, Trigger Control, and Follow-Through. And if you remember one secret above all else on qualification day, make it this core rule of our curriculum: <strong>The TWO Most Important Shooting Fundamentals are AIMING (Sight Alignment &amp; Sight Picture) and TRIGGER CONTROL</strong>. Keep your eyeball locked razor-sharp on that front sight post and press the trigger straight rearward without disturbing the sights, and passing 35 out of 50 becomes effortless.</p>
                </div>
                <div class="narration-footer-takeaway">
                    <strong><i class="fas fa-lightbulb" style="color:var(--brand-green);"></i> CRITICAL ON-THE-JOB MEMORY ANCHOR:</strong>
                    Sight Alignment ("Equal Height, Equal Light") is MORE critical than Sight Picture—and with iron sights, your eye can only focus sharply on ONE distance at a time: ALWAYS focus sharply on the FRONT SIGHT!
                </div>
            </div>

            <h3 id="sec8-1">1. Aiming: Sight Alignment, Sight Picture &amp; Front Sight Focus</h3>
            <p><strong>Aiming</strong> is the process of establishing the proper geometric relationship between the <strong>Target</strong>, the <strong>Front Sight</strong>, and the <strong>Rear Sight</strong>, and consists of two distinct components:</p>
            <ul>
                <li><strong>A. SIGHT ALIGNMENT ("Equal Height, Equal Light"):</strong> Refers strictly to the proper relationship between the pistol's <strong>front sight and rear sight</strong>:
                    <ul>
                        <li><strong>Equal Height:</strong> The top edge of the front sight post sits perfectly level/flush with the top edge of the rear sight notch.</li>
                        <li><strong>Equal Light:</strong> Equal slivers of daylight appear on both the left and right sides of the front sight blade inside the rear sight notch.</li>
                    </ul>
                </li>
                <li><strong>B. SIGHT PICTURE:</strong> Obtained when your <strong>already-aligned sights are placed into proper relationship with the target</strong>—using either a <strong>Center Hold</strong> (aligned sights centered directly over the middle of the bullseye/scoring mass—standard for duty defense) or a <strong>Six O'Clock Hold</strong> (aligned sights resting right at the bottom 6 o'clock edge of a bullseye circle).</li>
            </ul>

            <div class="callout warning">
                <strong>WHY SIGHT ALIGNMENT IS MORE CRITICAL THAN SIGHT PICTURE + FRONT SIGHT FOCUS:</strong>
                <ul>
                    <li><strong>Angular Error Geometry:</strong> If your <em>Sight Picture</em> wobbles 1/2 inch off center on the target, your bullet lands only 1/2 inch off center regardless of distance. By contrast, a tiny 1/10-inch angular error in <em>Sight Alignment</em> multiplies with every yard of distance—missing the target by several inches at 10 yards and feet at 25 yards! Therefore, <strong>Sight Alignment is MORE critical than Sight Picture</strong>.</li>
                    <li><strong>FRONT SIGHT FOCUS:</strong> The human eye physically cannot focus sharply on three different distances (rear sight at 20 inches, front sight at 27 inches, target at 7–10 yards) simultaneously. When shooting iron sights, <strong>visual focus MUST be sharp on the FRONT SIGHT</strong>, leaving both the rear sight and the distant target slightly fuzzy/soft!</li>
                </ul>
            </div>

            <figure class="armed-scenario-card">
                <div class="armed-slide-img-wrap photo-wrap">
                    <img src="assets/armed_les08_sight_alignment_front_focus.jpg" alt="Shooter's-eye first-person POV looking down 9mm pistol sights at an indoor silhouette target showing razor-sharp focus on the front sight blade aligned Equal Height, Equal Light inside a soft rear notch" loading="lazy">
                </div>
                <figcaption class="armed-scenario-body">
                    <div class="armed-scenario-header">
                        <span class="armed-scenario-badge"><i class="fas fa-eye"></i> MARKSMANSHIP FUNDAMENTAL 8.1</span>
                        <span class="armed-scenario-title">Sight Alignment ('Equal Height, Equal Light'), Center-Hold Sight Picture &amp; Front Sight Focus</span>
                    </div>
                    <p class="armed-scenario-desc"><strong>Shooter's-Eye Optical View:</strong> Captured exactly as your dominant eye must see iron sights on qualification day, the serrated black <strong>Front Sight Blade</strong> stands in razor-sharp focus—flush across the top of the rear notch (<strong>Equal Height</strong>) with identical daylight bars on each side (<strong>Equal Light</strong>)—centered on the B-27 chest scoring rings.</p>
                    <div class="armed-scenario-meta-grid">
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-crosshairs"></i> Single-Plane Human Eye Physics</span>
                            Your eye lens physically cannot focus on three distances at once. Keep <strong>100% sharp visual focus on the Front Sight</strong>, allowing both the close rear sight and distant paper target to appear slightly soft.
                        </div>
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-bullseye"></i> Center Hold vs. Six O'Clock Hold</span>
                            Duty defensive shooting uses a <strong>Center Hold</strong> (aligned sights bisecting the center of the scoring zone) so point-of-aim matches point-of-impact across 5, 7, and 10 yards.
                        </div>
                    </div>
                </figcaption>
            </figure>

            <figure class="armed-scenario-card">
                <div class="armed-slide-img-wrap photo-wrap">
                    <img src="assets/armed_les08_angular_sight_error_physics.jpg" alt="Firearms instructor and uniformed trainee at an indoor range bench comparing tight center X-ring target hits against wide angular edge misses while pointing to the unloaded pistol's front and rear sights" loading="lazy">
                </div>
                <figcaption class="armed-scenario-body">
                    <div class="armed-scenario-header">
                        <span class="armed-scenario-badge"><i class="fas fa-drafting-compass"></i> ANGULAR GEOMETRY 8.2</span>
                        <span class="armed-scenario-title">Why Sight Alignment Is More Critical Than Sight Picture — Angular Error Multiplication</span>
                    </div>
                    <p class="armed-scenario-desc"><strong>Diagnostic Target Review:</strong> At the stall bench with the pistol unloaded and locked open downrange, an instructor compares tight X-ring hits against wide peripheral flyers—demonstrating how letting the front sight drift inside the rear notch sends rounds completely off the silhouette at 10 yards.</p>
                    <div class="armed-scenario-meta-grid">
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-arrows-alt"></i> Parallel Sight-Picture Drift (Minor)</span>
                            If your sights stay aligned ('Equal Height, Equal Light') while your whole hold drifts 1 inch off bullseye center, your bullet lands only <strong>1 parallel inch</strong> off center at any distance.
                        </div>
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-angle-double-right"></i> Angular Sight-Alignment Error (Severe)</span>
                            Even a 1/10-inch tilt of the front sight inside the rear notch creates an expanding cone angle that misses by <strong>6+ inches at 10 yards and over 15 inches at 25 yards</strong>!
                        </div>
                    </div>
                </figcaption>
            </figure>

            <h3 id="sec8-2">2. Hold Control (Arc of Movement) &amp; Breath Control</h3>
            <ul>
                <li><strong>FUNDAMENTAL #2 — HOLD CONTROL &amp; ARC OF MOVEMENT:</strong> Hold control allows you to maintain proper sight alignment and sight picture while firing the shot. Every living human body exhibits a slight, unavoidable wobble when extending a pistol at arm's length—called the <strong>Arc (or Arch) of Movement</strong>. Do NOT jerk the trigger trying to "ambush" the exact center as the sights sweep past! Instead, maintain a firm, consistent grip and balanced stance to keep your Arc of Movement inside the scoring zone; regular dry-fire and live-fire practice steadily shrinks this arc.</li>
                <li><strong>FUNDAMENTAL #3 — BREATH CONTROL:</strong> Rising and falling chest respiration moves your shoulders and extended sights vertically off target. Take a normal breath prior to each precision shot, exhale naturally to your <strong>Natural Respiratory Pause</strong> (the relaxed 2–4 second pause at the bottom of a normal exhale before oxygen hunger sets in), and break the shot cleanly during that pause. Never hold your breath for 12+ seconds—oxygen deprivation triggers muscle tremors and blurred vision!</li>
            </ul>

            <figure class="armed-scenario-card">
                <div class="armed-slide-img-wrap photo-wrap">
                    <img src="assets/armed_les08_hold_and_breath_control.jpg" alt="Uniformed armed security officer on an indoor range locked into a calm, steady extended two-handed hold during the Natural Respiratory Pause to minimize their Arc of Movement" loading="lazy">
                </div>
                <figcaption class="armed-scenario-body">
                    <div class="armed-scenario-header">
                        <span class="armed-scenario-badge"><i class="fas fa-lungs"></i> HOLD &amp; BREATH CONTROL 8.3</span>
                        <span class="armed-scenario-title">Managing Your Arc of Movement &amp; Firing at the Natural Respiratory Pause</span>
                    </div>
                    <p class="armed-scenario-desc"><strong>Firing-Line Composure:</strong> Extending into a locked-wrist two-handed hold downrange, the officer settles his shoulders at the calm bottom of a normal exhalation—accepting his tiny natural sight float inside the X-ring rather than yanking the trigger to 'ambush' the bullseye.</p>
                    <div class="armed-scenario-meta-grid">
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-wave-square"></i> Accepting &amp; Shrinking Arc of Movement</span>
                            Every human shooter has an unavoidable sight wobble (<strong>Arc of Movement</strong>). Trust your steady grip pressure and press the trigger smoothly while the front sight floats inside the center ring.
                        </div>
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-wind"></i> The Natural Respiratory Pause Window</span>
                            Inhale normally, exhale naturally to the relaxed <strong>2–4 second Natural Respiratory Pause</strong>, and break the shot cleanly—never hold your breath past 8–10 seconds where oxygen drop causes tremors.
                        </div>
                    </div>
                </figcaption>
            </figure>

            <h3 id="sec8-3">3. Trigger Control, Follow-Through &amp; Most Important Shooting Fundamentals</h3>
            <ul>
                <li><strong>FUNDAMENTAL #4 — TRIGGER CONTROL:</strong> Activating the trigger smoothly so zero lateral force misaligns the sights:
                    <ul>
                        <li>Place the face of the trigger on the pad of the index finger <strong>between the fingertip and the first joint</strong> (too little finger pushes left/right; too much finger hooks/pulls).</li>
                        <li>Squeeze/press the trigger <strong>straight rearward in a smooth, continuous, uninterrupted movement</strong> while keeping your lower three grip fingers at constant pressure.</li>
                    </ul>
                </li>
                <li><strong>FUNDAMENTAL #5 — FOLLOW-THROUGH:</strong> Continuing to apply all shooting fundamentals <strong>before, DURING, and immediately AFTER</strong> the shot fires—maintaining front sight focus through recoil recovery, holding the trigger rearward briefly as the shot breaks, and then releasing cleanly just to the mechanical trigger reset ("riding the reset") while acquiring a second sight picture.</li>
            </ul>
            <div class="callout tip">
                <strong>EXAM &amp; RANGE GOLDEN RULE — THE TWO MOST IMPORTANT FUNDAMENTALS:</strong>
                <p>While all five fundamentals are performed on every shot, the <strong>TWO MOST IMPORTANT SHOOTING FUNDAMENTALS</strong> are:</p>
                <ol>
                    <li><strong>AIMING (Sight Alignment &amp; Sight Picture)</strong></li>
                    <li><strong>TRIGGER CONTROL</strong></li>
                </ol>
            </div>

            <h3 id="sec8-4">4. Dry-Fire Practice: What It Is, Why It Transforms Accuracy &amp; How to Practice Safely at Home</h3>
            <p><strong>What Is Dry Firing?</strong> <strong>Dry-fire practice</strong> is the deliberate rehearsal of pistol marksmanship, grip, sight alignment, holster presentation, and trigger-control fundamentals using a <strong>triple-verified completely unloaded firearm</strong> (or bright-colored inert dummy training rounds called <em>"snap caps"</em>)—with <strong>ZERO live ammunition anywhere in the room</strong>—so that pressing the trigger produces only an audible mechanical <em>"Click"</em> with no discharge.</p>

            <div class="callout tip">
                <strong><i class="fas fa-star"></i> INSTRUCTOR MANDATE — PRACTICE DRY FIRE AS MUCH AS POSSIBLE!</strong>
                <p style="margin-bottom:0;">Here is the open secret shared by championship marksmen, military special operations shooters, and top firearms instructors: <strong>80% to 90% of great pistol shooting is built in dry fire—NOT on a live-fire range!</strong> You should perform structured, 100%-safe dry-fire practice <strong>as often as possible</strong> (even <strong>10 to 15 focused minutes a day, 4 to 6 days per week</strong>). Two weeks of disciplined daily dry fire will improve your live-fire qualification score faster than burning through 1,000 expensive rounds of live ammunition with unexamined flinching habits!</p>
            </div>

            <h4>A. Key Benefits of Consistent Dry-Fire Practice</h4>
            <ul>
                <li><strong>1. Cures Recoil Anticipation &amp; the "Low-Left" Flinch:</strong> During live fire, muzzle blast, flash, and recoil hide what your hands did in the final millisecond before ignition. In dry fire, there is zero blast—allowing your eyes to see instantly if your front sight dips, twitches, or pulls left when the striker clicks, retraining your brain not to anticipate an explosion.</li>
                <li><strong>2. Grooves the Two Most Important Fundamentals (Aiming &amp; Trigger Control):</strong> Isolates razor-sharp front sight focus ("Equal Height, Equal Light") and teaches your index finger to press straight rearward independently without clenching your lower three grip fingers.</li>
                <li><strong>3. Builds Effortless Muscle Memory for Every Qualification Stage:</strong> Lets you safely master single-handed right-hand and left-hand holds (Stages 2 &amp; 3 at 5 yards), your Level-2/Level-3 retention holster draw stroke, and smooth workspace magazine changes using inert snap caps.</li>
                <li><strong>4. Zero Ammunition Cost &amp; Year-Round Convenience:</strong> Costs nothing per repetition, builds endurance in your shooting shoulders to shrink your Arc of Movement, and prevents perishable skill loss between range visits. <em>(Equipment Note: Modern center-fire duty pistols such as Glock, S&amp;W M&amp;P, and SIG P320 can be dry-fired safely thousands of times; inserting inexpensive bright-orange inert <strong>snap caps</strong> cushions the firing pin and protects breechfaces—and snap caps are mandatory if ever dry-firing a .22 LR rimfire pistol so the pin never strikes the steel chamber rim.)</em></li>
            </ul>

            <figure class="armed-scenario-card">
                <div class="armed-slide-img-wrap photo-wrap">
                    <img src="assets/armed_les08_home_dry_fire_drill.jpg" alt="Armed security trainee conducting a safe home dry-fire coin-balance trigger-control drill aimed at a paster dot on a solid concrete basement wall with orange inert snap caps on a side table and zero live ammunition in the room" loading="lazy">
                </div>
                <figcaption class="armed-scenario-body">
                    <div class="armed-scenario-header">
                        <span class="armed-scenario-badge"><i class="fas fa-bullseye"></i> HOME TRAINING PROTOCOL 8.4</span>
                        <span class="armed-scenario-title">Sterile-Room Dry-Fire Setup &amp; The Front-Sight Coin-Balance Trigger Drill</span>
                    </div>
                    <p class="armed-scenario-desc"><strong>At-Home Training Breakdown:</strong> Inside a dedicated basement corner with zero live ammunition in the room (only high-visibility neon-orange inert snap caps on the table), a trainee aims at a small paster dot taped to a solid masonry foundation wall while balancing a copper penny flat behind the front sight—proving a 100% motionless, jerk-free trigger press through the <em>"Click"</em>.</p>
                    <div class="armed-scenario-meta-grid">
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-lock"></i> Non-Negotiable Sterile-Room Rule</span>
                            Lock EVERY live cartridge and loaded duty magazine in a completely separate room before starting. Triple-check the chamber and magwell visually <em>and</em> physically with your finger, and aim exclusively at a bullet-resistant backstop wall.
                        </div>
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-stopwatch"></i> Daily 10-Minute Habit = Range Mastery</span>
                            Ten minutes of slow, ultra-disciplined dry-fire presses per day—demanding zero movement of the front sight blade on every click—eliminates trigger slap and makes passing your 35/50 range qualification second nature.
                        </div>
                    </div>
                </figcaption>
            </figure>

            <h4>B. Mandatory 6-Step Safe At-Home Dry-Fire Protocol</h4>
            <div class="callout warning">
                <strong>NEVER VIOLATE THESE 6 HOME DRY-FIRE SAFETY STEPS:</strong>
                <ol>
                    <li><strong>1. Create a "Sterile Zero-Ammo Room":</strong> Unload your firearm and carry ALL live ammunition and loaded duty magazines into a completely separate room (locked inside your safe). <strong>Never allow a single live round in the same room where you dry fire.</strong></li>
                    <li><strong>2. Triple-Check Empty Chamber &amp; Magwell (Visual + Physical):</strong> Confirm no magazine is inserted, lock the slide to the rear, <strong>look</strong> into the chamber and down the grip well in bright light, and <strong>physically insert your finger</strong> into both the chamber and magwell to feel empty steel.</li>
                    <li><strong>3. Choose a True Safe Backstop Wall:</strong> Tape a small 1-to-2-inch paster dot at eye level onto a solid masonry/concrete basement wall, exterior-facing brick wall, or heavy bookshelf backstop where no family members, neighbors, pets, windows, or hallway doors exist behind it. <em>(NEVER dry-fire at a television screen, mirror, window, or thin apartment partition wall!)</em></li>
                    <li><strong>4. Eliminate Distractions &amp; Announce Start:</strong> Close the room door so children, roommates, or pets cannot walk downrange, silence your phone, and state out loud: <em>"Firearm is verified clear. Beginning dry-fire practice."</em></li>
                    <li><strong>5. Practice Slow, Perfect Repetitions First:</strong> Sloppy dry fire only reinforces bad habits! Watch the front sight with uncompromising honesty on every single press—if the front sight twitches even slightly when the striker clicks, slow down and diagnose your grip and finger placement.</li>
                    <li><strong>6. Verbally Terminate the Session ("No 'One Last Click' Rule"):</strong> Nearly every home dry-fire negligent discharge occurs when a shooter finishes practicing, reloads live ammunition, and absentmindedly thinks <em>"Let me try one more press."</em> When finished, take down your dry-fire target dot, state out loud <strong>"Dry-fire session is OVER,"</strong> leave the room, and NEVER touch the trigger again once live ammunition is handled!</li>
                </ol>
            </div>

            <h4>C. Four High-Impact Dry-Fire Drills &amp; Examples to Practice at Home</h4>
            <div class="post-course-pillars-grid">
                <div class="post-course-pillar-card">
                    <h4><i class="fas fa-border-all"></i> Drill 1: The Blank "Wall Drill" (Pure Trigger Control)</h4>
                    <p>Stand just 3 inches facing a safe blank concrete/brick wall with NO target dot on it so your eyes cannot wander downrange.</p>
                    <ul>
                        <li>Extend into your two-handed grip, lock sharp focus on the front sight blade ("Equal Height, Equal Light"), exhale to your Natural Respiratory Pause, and press the trigger smoothly over 3 full seconds.</li>
                        <li><strong>Goal:</strong> Complete 15 consecutive clicks where the front sight does not budge a single hair at the break.</li>
                    </ul>
                </div>

                <div class="post-course-pillar-card">
                    <h4><i class="fas fa-coins"></i> Drill 2: The Coin / Empty-Casing Balance Drill</h4>
                    <p>The ultimate instant-feedback test for trigger jerking, sympathetic lower-finger squeezing, or wrist dipping.</p>
                    <ul>
                        <li>Extend your triple-checked unloaded pistol on target and balance a penny (or empty spent brass case) flat atop the front of the slide right behind the front sight post.</li>
                        <li><strong>Goal:</strong> Press the trigger straight rearward and hold through Follow-Through for 5 consecutive clicks (rack carefully between striker clicks) without dropping the penny!</li>
                    </ul>
                </div>

                <div class="post-course-pillar-card">
                    <h4><i class="fas fa-hand-point-right"></i> Drill 3: 5-Yard Qualification Prep (Two-Hand, Right &amp; Left Hand)</h4>
                    <p>Directly rehearses Stages 1, 2, and 3 of your 50-round Eagle Sports Range qualification (30 of your 50 qualification rounds!).</p>
                    <ul>
                        <li>Tape a 1.5-inch dot at eye level 10–15 feet away on your safe backstop wall (a small dot at 12 feet simulates a full scoring center downrange).</li>
                        <li><strong>Goal:</strong> Fire 10 slow two-handed dry presses, <strong>10 right-hand-only</strong> presses, and <strong>10 left-hand-only</strong> presses—training your support hand so Stage 3 feels effortless on range day.</li>
                    </ul>
                </div>

                <div class="post-course-pillar-card">
                    <h4><i class="fas fa-sync-alt"></i> Drill 4: Retention Draw &amp; Snap-Cap Workspace Reload</h4>
                    <p>Builds clean mechanical efficiency from your duty belt without ever rushing your finger onto the trigger prematurely.</p>
                    <ul>
                        <li>From your rigid duty belt and Level-2/Level-3 holster, defeat retention smoothly, keep your trigger finger indexed straight along the frame until aligned on your safe target dot, and break one clean dry press.</li>
                        <li><strong>Goal:</strong> Load bright-orange inert <strong>snap caps</strong> into two practice magazines to rehearse high-workspace emergency reloads and <em>"Tap, Rack"</em> clears safely at home.</li>
                    </ul>
                </div>
            </div>
        `,
        scenarioSimulation: {
            title: "Tactical Scenario: Correcting Sight Focus & Trigger Slap at 10 Yards",
            setup: "During the 10-yard stage of practice, you catch yourself staring sharply at the bullseye ring downrange while your front sight looks completely blurry, and jerking the trigger quickly the instant your wobbling sights cross the X-ring.",
            question: "Which adjustments properly apply the Five Fundamentals of Pistol Shooting?",
            options: [
                {
                    text: "Shift sharp visual focus back onto the Front Sight (allowing the target and rear sight to appear slightly fuzzy), establish 'Equal Height, Equal Light' sight alignment, settle into your Natural Respiratory Pause while accepting your small Arc of Movement, squeeze the trigger straight rearward smoothly with the pad between fingertip and first joint, and maintain Follow-Through.",
                    correct: true,
                    feedback: "CORRECT! Crisp front sight focus, 'Equal Height, Equal Light' alignment, calm respiratory pause, smooth straight-rearward trigger press (without slapping to ambush the wobble), and follow-through integrate all five fundamentals."
                },
                {
                    text: "Close your dominant eye completely, hold your breath for 25 seconds until your arms shake, and yank the trigger with your middle finger.",
                    correct: false,
                    feedback: "INCORRECT. Extended breath-holding induces muscle tremors, and yanking the trigger destroys sight alignment."
                },
                {
                    text: "Focus sharply on the rear sight notch only and ignore where the front sight blade sits.",
                    correct: false,
                    feedback: "INCORRECT. Focusing on the rear sight instead of the front sight causes severe sight-alignment angular errors."
                }
            ],
            illustration: null
        },
        checkOnLearning: [
            {
                id: "c8_1",
                question: "When shooting a pistol equipped with iron sights, where MUST your sharp visual focus be maintained?",
                options: [
                    "Sharply on the distant paper target",
                    "Sharply on the rear sight notch",
                    "Sharply on the Front Sight (leaving the target and rear sight slightly fuzzy)",
                    "Alternating rapidly back and forth five times per second"
                ],
                correctAnswer: "Sharply on the Front Sight (leaving the target and rear sight slightly fuzzy)",
                remediationTarget: "sec8-1",
                explanation: "Because the eye can focus sharply at only one focal plane at a time, focus must remain sharp on the Front Sight."
            },
            {
                id: "c8_2",
                question: "According to the Academy curriculum, what are the TWO MOST IMPORTANT fundamentals of pistol shooting?",
                options: [
                    "Stance Width and Boot Traction",
                    "Aiming (Sight Alignment & Sight Picture) and Trigger Control",
                    "Breath Holding and Elbow Locking",
                    "Magazine Capacity and Holster Color"
                ],
                correctAnswer: "Aiming (Sight Alignment & Sight Picture) and Trigger Control",
                remediationTarget: "sec8-3",
                explanation: "While all 5 fundamentals matter, Aiming (Sight Alignment & Sight Picture) and Trigger Control are the two most important fundamentals governing shot placement."
            },
            {
                id: "c8_3",
                question: "What does the phrase 'Equal Height, Equal Light' describe, and how does its importance compare to Sight Picture?",
                options: [
                    "It describes room lighting; Sight Picture is far more important than Sight Alignment",
                    "It describes proper Sight Alignment (front sight top level with rear sight top, equal light on both sides of front blade), which is MORE critical than Sight Picture",
                    "It describes matching two flashlights on a duty belt",
                    "It describes weighing cartridges on a scale"
                ],
                correctAnswer: "It describes proper Sight Alignment (front sight top level with rear sight top, equal light on both sides of front blade), which is MORE critical than Sight Picture",
                remediationTarget: "sec8-1",
                explanation: "'Equal Height, Equal Light' defines proper Sight Alignment, which is more critical than Sight Picture because angular misalignment multiplies error with distance."
            }
        ],
        takeaways: [
            "5 Fundamentals on EVERY shot: Aiming, Hold Control, Breath Control, Trigger Control, Follow-Through.",
            "Sight Alignment ('Equal Height, Equal Light') is MORE critical than Sight Picture; keep sharp FRONT SIGHT FOCUS.",
            "Fire during the Natural Respiratory Pause; squeeze trigger straight rearward between fingertip and first joint.",
            "The TWO Most Important Fundamentals: (1) AIMING and (2) TRIGGER CONTROL.",
            "Dry-Fire Daily at Home (Zero Live Ammo in Room!): 10–15 minutes of sterile-room dry-fire drills eliminates flinching and builds 80–90% of marksmanship mastery."
        ]
    },
    {
        id: 9,
        number: "Lesson 9",
        title: "Legal Use of Firearms, Use of Deadly Force & Firearm Control Card Regulations",
        duration: "2 Hours",
        icon: "balance-scale",
        summary: "Statutory justification for deadly force in Illinois (720 ILCS 5/7-1), Forcible Felonies (720 ILCS 5/2-8), absolute prohibition on deadly force to protect property alone (720 ILCS 5/7-3), aggressor/fleeing-felon limits, IDFPR Tan Card compliance (225 ILCS 447), and post-shooting procedures.",
        content: `
            <div class="lesson-learning-objectives">
                <h4><i class="fas fa-bullseye"></i> Learning Objectives</h4>
                <ul>
                    <li>Apply the strict Illinois statutory threshold for <strong>Deadly Force in Defense of Person (720 ILCS 5/7-1)</strong> and identify statutory <strong>Forcible Felonies (720 ILCS 5/2-8)</strong>.</li>
                    <li>Understand why an armed security officer may <strong>NEVER fire warning shots or use deadly force solely to protect retail merchandise or property</strong> (720 ILCS 5/7-3) or shoot a non-threatening fleeing thief.</li>
                    <li>Comply with all IDFPR <strong>Firearm Control Card ("Tan Card")</strong> carrying, uniform, employer-linkage, and 1-hour commute rules under <strong>225 ILCS 447/35-35 &amp; 35-40</strong> and <strong>68 IAC 1240.510</strong>.</li>
                    <li>Execute lawful post-incident critical response steps (scene safety, 911 medical/police notification, crime scene preservation, legal counsel, and factual reporting).</li>
                </ul>
            </div>

            <div class="instructor-field-narration" id="field-narration-les-9">
                <div class="narration-header">
                    <div class="narrator-meta">
                        <span class="narrator-badge"><i class="fas fa-microphone-alt"></i> FIELD INSTRUCTOR NARRATION &amp; CASE STUDY</span>
                        <h3 class="narration-title">You Are Hired to Protect Human Life—Never Shoot Over Merchandise</h3>
                        <span class="narrator-byline"><i class="fas fa-user-shield"></i> Lead Instructor Charles Young &bull; Platforms Training Academy &bull; 4 Min Read</span>
                    </div>
                </div>
                <div class="narration-body-text">
                    <p>Knowing <em>how</em> to shoot accurately on the range gets you a qualification score; knowing <em>when you CANNOT shoot</em> under Illinois law keeps you out of the Illinois Department of Corrections for First-Degree or Second-Degree Murder.</p>
                    <p>Let me give you a real-world Chicago scenario that has put untrained armed guards behind bars. An armed guard is working overnight at a commercial parking lot. He spots two suspects breaking into an unoccupied SUV and stealing catalytic converters. The guard runs outside yelling "Stop!" The suspects jump into their getaway sedan and speed away down the alley—driving AWAY from the guard, posing zero imminent threat of death or great bodily harm to anyone. Angry that they ignored his commands, the guard draws his 9mm pistol and fires three rounds at the fleeing rear bumper to "flatten the tires."</p>
                    <p>Under Illinois Criminal Code <strong>720 ILCS 5/7-1 and 5/7-3</strong>, every single round that guard fired was an unjustified felony crime—at minimum Aggravated Discharge of a Firearm (Class 1 Felony, 4 to 15 years in prison), and if a bullet penetrated the trunk and killed a passenger or an innocent neighbor down the block, First-Degree Murder! Why? Because in Illinois, <strong>deadly force is NEVER justifiable solely to prevent theft, trespass, or property loss</strong>, and once a suspect turns and flees without posing an imminent deadly threat, your legal justification to shoot evaporates instantly.</p>
                    <p>Memorize this bright line before you ever put on a gun belt: Your firearm leaves its holster ONLY to stop an imminent, unlawful threat of <strong>death, great bodily harm, or the active commission of a violent Forcible Felony</strong>.</p>
                </div>
                <div class="narration-footer-takeaway">
                    <strong><i class="fas fa-lightbulb" style="color:var(--brand-green);"></i> CRITICAL ON-THE-JOB MEMORY ANCHOR:</strong>
                    No piece of stolen property in the State of Illinois is worth a gunshot. Deadly force requires a reasonable belief that it is IMMEDIATELY NECESSARY to prevent imminent DEATH, GREAT BODILY HARM, or a FORCIBLE FELONY (720 ILCS 5/7-1).
                </div>
            </div>

            <h3 id="sec9-1">1. Illinois Statutory Standard for Deadly Force (720 ILCS 5/7-1 &amp; 5/2-8)</h3>
            <p>As a licensed armed security officer in Illinois, you possess <strong>no sovereign police qualified immunity</strong>—every time you place your hand on your firearm, your actions are judged strictly under Article 7 of the Illinois Criminal Code of 2012:</p>
            <ul>
                <li><strong>Use of Force in Defense of Person (720 ILCS 5/7-1(a)):</strong> A person is justified in the use of force which is intended or likely to cause <strong>death or great bodily harm ONLY if they reasonably believe</strong> that such force is immediately necessary to prevent:
                    <ol>
                        <li><strong>Imminent death or great bodily harm</strong> to themselves or another person; OR</li>
                        <li>The active commission of a <strong>Forcible Felony</strong>.</li>
                    </ol>
                </li>
                <li><strong>What Is a "Forcible Felony"? (720 ILCS 5/2-8):</strong> Defined specifically by Illinois statute as treason, first-degree murder, second-degree murder, predatory criminal sexual assault of a child, aggravated criminal sexual assault, criminal sexual assault, robbery, burglary, residential burglary, aggravated arson, arson, aggravated kidnaping, kidnaping, aggravated battery resulting in great bodily harm or permanent disability/disfigurement, and <em>"any other felony which involves the use or threat of physical force or violence against any individual."</em> <em>(Critical Legal Note: Under Illinois appellate precedent, a commercial property break-in that poses zero threat of violence to any human being does NOT justify shooting a non-violent intruder!)</em></li>
            </ul>

            <figure class="armed-scenario-card">
                <div class="armed-slide-img-wrap photo-wrap">
                    <img src="assets/armed_les09_forcible_felony_defense.jpg" alt="Uniformed armed security officer using a marble pillar for cover with trigger-finger discipline while commanding a masked intruder armed with a machete away from a cornered civilian employee" loading="lazy">
                </div>
                <figcaption class="armed-scenario-body">
                    <div class="armed-scenario-header">
                        <span class="armed-scenario-badge"><i class="fas fa-gavel"></i> APPLIED SCENARIO 9.1</span>
                        <span class="armed-scenario-title">Justified Lethal-Force Threshold — Imminent Death, Great Bodily Harm &amp; Forcible Felony (720 ILCS 5/7-1)</span>
                    </div>
                    <p class="armed-scenario-desc"><strong>Field Scenario:</strong> At 9:40 PM inside a commercial financial lobby, a masked intruder forces entry brandishing an 18-inch steel machete, grabs a closing-shift employee by the shoulder against a locked teller window, and raises the blade to strike. Positioned behind a solid marble structural column with a clear masonry wall backstop behind the attacker, the uniformed armed security officer draws her 9mm duty pistol, maintains strict trigger-finger indexing while issuing an urgent verbal command (<em>"Security! Drop the blade now!"</em>), and is legally prepared to fire if the attacker continues his lethal swing.</p>
                    <div class="armed-scenario-meta-grid">
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-balance-scale"></i> Why 720 ILCS 5/7-1 &amp; 5/2-8 Are Satisfied</span>
                            All 3 AOJ pillars exist right now: <strong>Ability</strong> (lethal edged weapon), <strong>Opportunity</strong> (arm's-reach distance to victim with no barrier), and <strong>Jeopardy</strong> (raised blade during an Armed Robbery / Aggravated Kidnaping Forcible Felony threatening imminent death or great bodily harm to an innocent person).
                        </div>
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-crosshairs"></i> Tactical &amp; De-Escalation Discipline</span>
                            Use hard structural cover, verify Rule #4 (solid backstop with no innocent bystanders behind the threat), give a clear verbal warning if time permits, and remember: the instant the suspect drops the machete and surrenders, your justification to shoot ends immediately.
                        </div>
                    </div>
                </figcaption>
            </figure>

            <ul>
                <li><strong>Defense of Other Property (720 ILCS 5/7-3):</strong> Deadly force may <strong>NEVER</strong> be used solely to prevent trespass, vandalism, or theft/interference with commercial or personal property unless an active violent Forcible Felony threatening human life or great bodily harm is occurring right now.</li>
                <li><strong>Strict Prohibitions — Warning Shots, Fleeing Suspects &amp; Initial Aggressors (720 ILCS 5/7-4):</strong>
                    <ul>
                        <li><strong>NO Warning Shots:</strong> Firing a "warning shot" into the air, ceiling, or asphalt constitutes felony Reckless Discharge or Aggravated Discharge of a Firearm (720 ILCS 5/24-1.2 &amp; 24-1.5), risks killing innocent bystanders blocks away, and legally undercuts any claim that lethal force on target was unavoidable.</li>
                        <li><strong>NO Shooting Non-Dangerous Fleeing Suspects:</strong> Once a suspect drops their weapon, turns their back, or flees in a vehicle or on foot without posing an imminent deadly threat to anyone, deadly force MUST cease immediately.</li>
                        <li><strong>Initial Aggressor Forfeiture (720 ILCS 5/7-4):</strong> An armed guard who unlawfully provokes a fight or escalates a verbal argument into physical combat forfeits self-defense justification unless facing disproportionate lethal force with all avenues of escape exhausted or after complete good-faith withdrawal.</li>
                    </ul>
                </li>
            </ul>

            <figure class="armed-scenario-card">
                <div class="armed-slide-img-wrap photo-wrap">
                    <img src="assets/armed_les09_fleeing_thief_holstered.jpg" alt="Uniformed armed security officer behind a yellow parking bollard keeping his 9mm pistol securely holstered while transmitting suspect details on his shoulder radio as an unarmed thief sprints away with a cardboard box" loading="lazy">
                </div>
                <figcaption class="armed-scenario-body">
                    <div class="armed-scenario-header">
                        <span class="armed-scenario-badge"><i class="fas fa-ban"></i> APPLIED SCENARIO 9.2</span>
                        <span class="armed-scenario-title">Fleeing Property Thief — Holstered Restraint, Zero Warning Shots &amp; 911 Relay (720 ILCS 5/7-3)</span>
                    </div>
                    <p class="armed-scenario-desc"><strong>Field Scenario:</strong> At dusk outside a retail electronics plaza, a suspect snatches a $1,200 boxed unit near the exit and sprints empty-handed across an open parking lot toward a waiting sedan, back turned, threatening nobody. Rather than chasing into an ambush, drawing his pistol, or firing at the getaway car's tires, the armed security officer positions behind a steel-core bollard, <strong>keeps his 9mm locked in its retention holster with his shooting hand clear of the grip</strong>, and broadcasts the suspect's clothing, direction of travel, and license plate to 911 dispatch.</p>
                    <div class="armed-scenario-meta-grid">
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-gavel"></i> Illinois Statutory Prohibition (720 ILCS 5/7-3)</span>
                            Insured merchandise is never worth a human life or a prison sentence. Drawing or firing at a non-threatening fleeing thief or departing vehicle constitutes <strong>Class 1 Felony Aggravated Discharge of a Firearm</strong> (4–15 years IDOC) or First/Second-Degree Murder if anyone is struck.
                        </div>
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-broadcast-tower"></i> Professional Armed Officer Response</span>
                            Never step in front of a moving getaway vehicle to manufacture jeopardy (<em>People v. Dillard</em>). Stay behind cover, keep your firearm holstered, lock down store CCTV timestamps, and serve as an accurate, composed witness for responding police.
                        </div>
                    </div>
                </figcaption>
            </figure>

            <h3 id="sec9-2">2. Illinois Firearm Control Card ("Tan Card") Legal Rules (225 ILCS 447 &amp; 68 IAC 1240.510)</h3>
            <div class="callout warning">
                <strong>MANDATORY IDFPR ARMED SECURITY CREDENTIAL &amp; CARRY RULES:</strong>
                <ol>
                    <li><strong>Three Required Credentials on Your Person While Armed on Duty:</strong> To work legally as an armed security officer in Illinois, you must hold and physically carry on duty: (1) a valid Illinois <strong>FOID Card</strong> (if Illinois resident), (2) an active IDFPR <strong>PERC Card</strong> (20-Hr Unarmed prerequisite), and (3) an active IDFPR <strong>Firearm Control Card ("Tan Card")</strong> issued specifically under your employing licensed agency! <em>(Crucial Rule: An Illinois Concealed Carry License [CCL] does NOT replace a Tan Card for uniformed armed security employment!)</em></li>
                    <li><strong>Employer-Specific Linkage:</strong> Unlike your PERC card (which remains yours across employers), a <strong>Tan Card is legally bound to the specific licensed Private Security Contractor Agency</strong> employing you and must be surrendered upon separation; a new employer must apply for a new agency-linked Tan Card before posting you armed.</li>
                    <li><strong>Strict On-Duty &amp; 1-Hour Direct Commute Rule vs. Valid Illinois CCL Transition (225 ILCS 447/35-40 &amp; 430 ILCS 66):</strong> A Tan Card alone authorizes carrying your approved duty firearm ONLY (a) while actually engaged in official security duties on your assigned post/patrol, OR (b) while commuting <strong>directly between your residence and place of employment within a maximum window not exceeding 1 hour each way without personal stops or errands</strong>. <strong>Important Concealed Carry Permit Exception:</strong> If you also hold a valid <strong>Illinois Concealed Carry License (CCL)</strong>, you do <strong>NOT</strong> have to drive home first to put your firearm away after your shift—instead, you must <strong>remove your security uniform (shirt, patches, and badge) so you are in civilian clothing and conceal the firearm completely</strong> (observing all Illinois CCL statutory prohibited locations).</li>
                    <li><strong>Caliber Qualification &amp; Annual Requalification:</strong> You may carry only the firearm platform/caliber authorized by your agency and range qualification record (Form IL486-1138), and you must complete annual range requalification every year under 68 Ill. Adm. Code 1240.510.</li>
                </ol>
            </div>

            <figure class="armed-scenario-card">
                <div class="armed-slide-img-wrap photo-wrap">
                    <img src="assets/armed_les09_tancard_credentials_commute.jpg" alt="Uniformed armed security officer at an agency dispatch counter presenting his open credential wallet containing his Illinois FOID card, PERC card, and tan-colored Firearm Control Card to a supervisor" loading="lazy">
                </div>
                <figcaption class="armed-scenario-body">
                    <div class="armed-scenario-header">
                        <span class="armed-scenario-badge"><i class="fas fa-id-card"></i> APPLIED SCENARIO 9.3</span>
                        <span class="armed-scenario-title">Pre-Shift "Three-Card" Audit, Agency Linkage &amp; The 1-Hour Direct Commute Limit (225 ILCS 447)</span>
                    </div>
                    <p class="armed-scenario-desc"><strong>Field Scenario:</strong> Before signing out post keys at 06:45 hours, a uniformed armed security officer presents his credential wallet at the agency operations desk so the shift supervisor can verify all three active cards side by side—his <strong>Illinois FOID Card</strong>, <strong>IDFPR PERC Card</strong>, and <strong>agency-specific IDFPR Firearm Control Card ("Tan Card")</strong>—matching the exact 9mm semi-automatic pistol snapped securely inside his Level-3 retention holster. When his shift ends at 15:00 hours, if he holds <em>only</em> a Tan Card he must travel directly home within 1 hour to put the gun away before running errands—whereas if he also holds a valid <strong>Illinois Concealed Carry License (CCL)</strong>, he does not need to go home first; he simply <strong>removes his security uniform and conceals the firearm</strong> in civilian attire.</p>
                    <div class="armed-scenario-meta-grid">
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-certificate"></i> Why CCL Never Replaces a Tan Card on Duty</span>
                            Working an armed security post with only a personal CCL—or wearing a former security company's unreturned Tan Card at a new job—violates <strong>225 ILCS 447/35-35</strong>, exposing both the guard and contractor to felony Unlawful Use of Weapons charges and IDFPR license revocation.
                        </div>
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-route"></i> 1-Hour Transit Window vs. Off-Duty CCL Transition</span>
                            Under <strong>225 ILCS 447/35-40</strong>, never wear your security uniform and exposed duty gun belt into stores or personal stops. With a Tan Card only, commute directly home within 1 hour (or unload and case the gun); if you hold a valid <strong>Illinois CCL</strong>, simply <strong>take off your security uniform and conceal the firearm</strong> (respecting posted CCL-prohibited zones).
                        </div>
                    </div>
                </figcaption>
            </figure>

            <h3 id="sec9-3">3. Critical Post-Shooting &amp; Deadly-Force Incident Protocol</h3>
            <p>Surviving a lethal-force encounter requires surviving the critical 10 minutes immediately <em>after</em> the gunfire stops, when adrenaline peaks and responding police units race toward a "shots fired" dispatch call:</p>
            <ol>
                <li><strong>Assess Tactical Safety &amp; Re-Holster BEFORE Police Arrive:</strong> Scan 360 degrees for secondary accomplices. The moment the threat is neutralized/fled and it is safe to do so, <strong>re-holster and snap retention on your duty pistol BEFORE responding police officers arrive</strong> so you are not tragically mistaken for the active shooter!</li>
                <li><strong>Call 911 Immediately (Request Both Police AND Paramedics/EMS):</strong> State calmly: (a) exact address and entry point, (b) that you are the licensed, uniformed on-duty armed security officer, (c) your <strong>exact physical and uniform description</strong> (e.g., <em>"Male, dark navy security shirt with patches, holstered pistol on right hip, standing under front lobby canopy"</em>), and (d) that shots were fired and medical aid is needed immediately.</li>
                <li><strong>Preserve the Crime Scene &amp; Ballistic Evidence:</strong> Cordon off the area and do <strong>NOT</strong> kick, pick up, or pocket spent brass shell casings, dropped weapons, or blood/glass evidence unless moving a hazard is strictly necessary to save a life.</li>
                <li><strong>Deliver a Brief Public-Safety Statement, Notify Supervisor &amp; Consult Legal Counsel:</strong> Comply 100% with arriving police commands with empty, visible hands. Provide responding supervisors a concise 30-second <strong>Public Safety Statement</strong> (identifying any injured persons, suspect descriptions/flight direction, crime scene boundaries, and the direction/approximate count of rounds fired so police can check backstops for stray impacts), then request agency/personal legal counsel before giving a detailed recorded investigative interview once acute physiological stress/tunnel-vision subsides.</li>
            </ol>

            <figure class="armed-scenario-card">
                <div class="armed-slide-img-wrap photo-wrap">
                    <img src="assets/armed_les09_post_incident_police_arrival.jpg" alt="Uniformed armed security officer outside a commercial building under bright canopy lights with his 9mm pistol already re-holstered, empty hands raised visibly at shoulder height as police cruisers and an ambulance arrive, and brass shell casings preserved beside a yellow cone" loading="lazy">
                </div>
                <figcaption class="armed-scenario-body">
                    <div class="armed-scenario-header">
                        <span class="armed-scenario-badge"><i class="fas fa-ambulance"></i> APPLIED SCENARIO 9.4</span>
                        <span class="armed-scenario-title">Post-Incident Police Arrival — Re-Holstered Weapon, Empty Open Hands &amp; Preserved Ballistic Scene</span>
                    </div>
                    <p class="armed-scenario-desc"><strong>Field Scenario:</strong> Ninety seconds after a justified defensive shooting outside a downtown commercial entrance, municipal police cruisers and a CFD ambulance pull up to the curb with emergency lights flashing. Having already confirmed the threat ended, called 911 with his exact navy-uniform description, and dropped a yellow marker cone to keep bystanders from stepping on spent 9mm brass casings, the armed security officer stands motionless under bright canopy lighting with his <strong>pistol locked inside his belt holster and both empty hands raised openly at shoulder height, palms forward and fingers spread</strong>.</p>
                    <div class="armed-scenario-meta-grid">
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-hand-paper"></i> Preventing Mistaken-Identity Tragedy</span>
                            Responding police know only "man with a gun, shots fired." Never stand holding an unholstered pistol when squad cars arrive, never reach toward your waist to point out your Tan Card until instructed, and obey every verbal command calmly and immediately.
                        </div>
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-user-tie"></i> Public-Safety Facts First, Counsel Before Interrogation</span>
                            Immediately share life-safety facts (injured victims, suspect flight direction, backstop direction of rounds fired) so officers can secure the public, then exercise your 5th/6th Amendment right to have legal counsel present before providing a formal recorded investigative statement.
                        </div>
                    </div>
                </figcaption>
            </figure>
        `,
        scenarioSimulation: {
            title: "Tactical Scenario: Retail Smash-and-Grab Fleeing Into Parking Lot",
            setup: "You are working armed uniformed security at a jewelry retail plaza. A suspect smashes a glass display case with a small hammer, grabs three gold trays, drops the hammer inside the store, and sprints empty-handed out the front exit toward the empty far end of the parking lot, posing zero physical threat to any person.",
            question: "Under Illinois Law (720 ILCS 5/7-1 & 5/7-3), may you draw your duty pistol and fire at the fleeing thief or fire a warning shot into the air?",
            options: [
                {
                    text: "Yes, fire one warning shot into the air first, and if he keeps running with expensive jewelry, shoot at his legs.",
                    correct: false,
                    feedback: "INCORRECT AND FELONIOUS! Both warning shots and shooting at legs constitute unlawful deadly force and felony Aggravated Discharge of a Firearm under Illinois law."
                },
                {
                    text: "NO. Keep your firearm holstered! Deadly force (and warning shots) are strictly prohibited to protect property or stop an unarmed fleeing thief who poses no imminent threat of death or great bodily harm. Observe physical/vehicle descriptions from a safe position and call 911 immediately.",
                    correct: true,
                    feedback: "CORRECT! Under 720 ILCS 5/7-1 and 5/7-3, deadly force is justified ONLY when reasonably necessary to prevent imminent death, great bodily harm, or an active violent forcible felony—never over fleeing property theft."
                },
                {
                    text: "Yes, because holding an Illinois Tan Card gives you greater shooting authority than Chicago Police officers.",
                    correct: false,
                    feedback: "INCORRECT. Even sworn police officers are barred under Tennessee v. Garner and 720 ILCS 5/7-5 from shooting unarmed non-dangerous fleeing suspects, and private security guards hold only private-person Article 7 justification."
                }
            ],
            illustration: null
        },
        checkOnLearning: [
            {
                id: "c9_1",
                question: "Under Illinois statute 720 ILCS 5/7-1, when is an armed security officer legally justified in using DEADLY FORCE?",
                options: [
                    "Whenever a customer refuses to show a receipt at a retail exit",
                    "To stop an unarmed suspect running away with stolen catalytic converters",
                    "ONLY when the officer reasonably believes deadly force is necessary to prevent imminent death or great bodily harm to themselves or another, or the commission of a violent forcible felony",
                    "To fire a warning shot into the ceiling to break up a verbal argument"
                ],
                correctAnswer: "ONLY when the officer reasonably believes deadly force is necessary to prevent imminent death or great bodily harm to themselves or another, or the commission of a violent forcible felony",
                remediationTarget: "sec9-1",
                explanation: "720 ILCS 5/7-1 restricts deadly force strictly to preventing imminent death, great bodily harm, or the commission of a forcible felony."
            },
            {
                id: "c9_2",
                question: "Which statement accurately describes the Illinois IDFPR Firearm Control Card ('Tan Card') under 225 ILCS 447?",
                options: [
                    "An Illinois Concealed Carry License (CCL) automatically replaces the need for a PERC or Tan Card while working uniformed armed security",
                    "A Tan Card requires active FOID + PERC credentials, is issued specifically under your employing licensed security agency, and authorizes carry only on duty and during direct home-to-work transit",
                    "Once issued, a Tan Card never requires annual range requalification and transfers automatically between any employer",
                    "A Tan Card grants peace-officer authority to make traffic stops off duty"
                ],
                correctAnswer: "A Tan Card requires active FOID + PERC credentials, is issued specifically under your employing licensed security agency, and authorizes carry only on duty and during direct home-to-work transit",
                remediationTarget: "sec9-2",
                explanation: "Under 225 ILCS 447, armed guards must hold FOID + PERC + agency-linked Tan Card, requalify annually, and carry under Tan Card authority only on duty and during direct commute."
            },
            {
                id: "c9_3",
                question: "After a lawful defensive shooting once the threat is neutralized and the scene is safe, what should an armed security officer do BEFORE responding police officers enter the room?",
                options: [
                    "Stand in the doorway waving the pistol in the air so police see you",
                    "Pick up all brass shell casings and put them in your pocket",
                    "Holster/secure your firearm, call 911 with your exact uniform description, preserve the scene, and keep empty hands visible when police arrive",
                    "Leave the property immediately and go home before police arrive"
                ],
                correctAnswer: "Holster/secure your firearm, call 911 with your exact uniform description, preserve the scene, and keep empty hands visible when police arrive",
                remediationTarget: "sec9-3",
                explanation: "Securing your weapon once safe and displaying visible empty hands prevents tragic mistaken-identity shootings when responding officers arrive."
            }
        ],
        takeaways: [
            "Deadly force (720 ILCS 5/7-1) = ONLY to prevent imminent DEATH, GREAT BODILY HARM, or FORCIBLE FELONY.",
            "NEVER fire warning shots and NEVER shoot over mere property theft or unarmed fleeing suspects.",
            "Armed duty requires active FOID + PERC + Employer-Issued IDFPR Tan Card (plus annual range requalification); off duty, Tan Card-only holders must commute directly home within 1 hour, while valid CCL holders may remove their uniform and conceal the firearm.",
            "Post-incident: ensure safety, holster before police arrive, call 911/EMS, preserve scene, brief public-safety facts."
        ]
    },
    {
        id: 10,
        number: "Lesson 10",
        title: "Range Qualification & Beyond: Range Safety, Commands, Standards & Post-Course Readiness",
        duration: "2 Hours",
        icon: "bullseye",
        summary: "Preparing for your included Live-Fire Range Qualification at Eagle Sports Range (PPE, malfunction protocol, official Range Commands, 35/50 Pistol & Rifle/Shotgun standards) and sustaining lifelong armed readiness through continuing training, preparation, honest self/gear evaluation, moral restraint, realistic stress inoculation, and legal currency.",
        content: `
            <div class="lesson-learning-objectives">
                <h4><i class="fas fa-bullseye"></i> Learning Objectives</h4>
                <ul>
                    <li>Comply with all 5 mandatory <strong>Live-Fire Range Safety &amp; Dress Code Rules</strong> prior to stepping onto Eagle Sports Range.</li>
                    <li>Execute the exact 5-step <strong>Firing-Line Malfunction / Question Protocol</strong> without turning around with a loaded firearm.</li>
                    <li>Respond instantaneously to the 3 official <strong>Range Commands</strong>: <strong>LOAD</strong>, <strong>BEGIN FIRING</strong>, and <strong>CEASE FIRE / Physical Contact</strong>.</li>
                    <li>Memorize every yardage line, round count, hand requirement, and <strong>35/50 (70%) scoring threshold</strong> for both the <strong>Pistol Qualification</strong> and <strong>Rifle/Shotgun Qualification</strong> standards.</li>
                    <li>Adopt the <strong>6 Post-Course Pillars of Armed Security Professionalism</strong>: continuing training, pre-shift preparation, honest self &amp; gear evaluation, practicing moral restraint, realistic stress-inoculation training, and staying current with evolving techniques and Illinois laws.</li>
                </ul>
            </div>

            <div class="instructor-field-narration" id="field-narration-les-10">
                <div class="narration-header">
                    <div class="narrator-meta">
                        <span class="narrator-badge"><i class="fas fa-microphone-alt"></i> FIELD INSTRUCTOR NARRATION &amp; CASE STUDY</span>
                        <h3 class="narration-title">Range Day at Eagle Sports Range: How to Pass 50 Rounds Like a Pro</h3>
                        <span class="narrator-byline"><i class="fas fa-user-shield"></i> Lead Instructor Charles Young &bull; Platforms Training Academy &bull; 4 Min Read</span>
                    </div>
                </div>
                <div class="narration-body-text">
                    <p>Congratulations on reaching Lesson 10! Once you pass your 50-question online written exam right after this module, you will complete the Trainee section of your official <strong>IDFPR Firearms Training Certificate (Form IL486-1138 &bull; Approved Curriculum #102-000398)</strong>, which saves directly to your student profile for me to complete after your in-person live-fire qualification at <strong>Eagle Sports Range (5900 W 159th St, Oak Forest, IL)</strong>—where your range fee, targets, and qualification ammunition are ALREADY INCLUDED in your tuition!</p>
                    <p>Let me tell you what gets a student sent home from the firing line vs. what gets a student signed off smoothly on IDFPR Form IL486-1138 (and emailed to both you and <strong>FPR.SafetyUnit@illinois.gov</strong>). Nobody fails range day because they shoot a 42 instead of a 50—minimum passing is <strong>35 out of 50 rounds (70%)</strong> inside the scoring area, and we coach your grip and sight alignment so you succeed. The ONLY thing that gets someone immediately disqualified on a live firing range is violating a safety rule!</p>
                    <p>Picture what happens when a nervous student's pistol jams on the firing line: an untrained shooter turns their body 90 degrees toward the instructor while still holding the loaded gun in their hand, sweeping every student next to them! On our range, if your gun malfunctions OR you simply have a question: <strong>(1) STOP SHOOTING, (2) KEEP THE GUN POINTED DOWNRANGE IN A SAFE DIRECTION (Rule #1), (3) TAKE YOUR FINGER OFF THE TRIGGER (Rule #2), (4) RAISE YOUR NON-SHOOTING HAND, and (5) WAIT FOR ASSISTANCE</strong>. And show up dressed right: closed-toe shoes, high-necked crew shirt (hot brass down an open collar causes instant panic!), zero alcohol/drugs, and eye/ear protection on BEFORE entering the bay.</p>
                </div>
                <div class="narration-footer-takeaway">
                    <strong><i class="fas fa-lightbulb" style="color:var(--brand-green);"></i> CRITICAL ON-THE-JOB MEMORY ANCHOR:</strong>
                    ANY person on the range has the authority and duty to yell "CEASE FIRE!" if they spot an unsafe condition. If you hear "CEASE FIRE" or feel physical contact on your shoulder: Finger OFF trigger immediately, keep muzzle pointed downrange, and await instructions!
                </div>
            </div>

            <h3 id="sec10-1">1. Range Safety</h3>
            <p>Every trainee attending Live-Fire Range Qualification at Eagle Sports Range must strictly obey all five range safety mandates:</p>
            <ul>
                <li><strong>1. Wear Eye &amp; Ear Protection at ALL Times:</strong> Impact-rated wrap-around ballistic glasses and hearing protection must be worn before crossing the range bay threshold and kept on until exiting.</li>
                <li><strong>2. ZERO Alcohol or Drugs Before or While Shooting:</strong> Absolute zero tolerance for alcohol, cannabis, illicit substances, or impairing prescription sedatives prior to or during range training.</li>
                <li><strong>3. NO Open-Toe Shoes:</strong> Wear sturdy closed-toe footwear (boots or athletic shoes)—no sandals, slides, crocs, or flip-flops on a brass-strewn firing line.</li>
                <li><strong>4. Wear High-Collared / Crew-Neck Shirts (Cover Cleavage &amp; Neckline):</strong> Freshly ejected brass casings reach over 300&deg;F! Low-cut or V-neck shirts trap scalding brass against skin, causing dangerous reflexive muzzle sweeps. Wear a crew-neck shirt (and optional baseball cap).</li>
                <li><strong>5. DO NOT Attempt to Clear Malfunctions on the Range Without Permission &amp; Supervision:</strong> During supervised range qualification, never self-clear a jammed or misfired gun at the bench without an Instructor standing beside you.</li>
            </ul>

            <h3 id="sec10-2">2. Range Commands</h3>
            <div class="callout warning">
                <strong>5-STEP RANGE MALFUNCTION OR QUESTION PROTOCOL:</strong>
                <p>If you believe you have experienced a firearm/cartridge malfunction OR simply have a question on the firing line:</p>
                <ol>
                    <li><strong>STOP SHOOTING</strong> immediately;</li>
                    <li><strong>KEEP GUN POINTED IN A SAFE DIRECTION</strong> downrange (Rule #1 — NEVER turn around with the gun!);</li>
                    <li><strong>TAKE FINGER OFF THE TRIGGER</strong> and index along the frame (Rule #2);</li>
                    <li><strong>RAISE YOUR NON-SHOOTING HAND</strong> straight up; and</li>
                    <li><strong>WAIT FOR ASSISTANCE</strong> from the Range Instructor.</li>
                </ol>
            </div>

            <p><strong>Official Academy Range Commands:</strong></p>
            <ul>
                <li><strong>"LOAD":</strong> Insert your <strong>10-round loaded magazine</strong> into the pistol and <strong>charge (rack) the pistol</strong> to chamber a round; keep muzzle pointed straight downrange and finger indexed OFF the trigger until commanded to fire.</li>
                <li><strong>"BEGIN FIRING":</strong> Acquire your sight picture and <strong>fire when ready</strong> on your assigned target number.</li>
                <li><strong>"CEASE FIRE" / PHYSICAL CONTACT:</strong> <em>Anyone</em> on a range may call "CEASE FIRE!" upon observing any hazard. If anyone calls <strong>"CEASE FIRE"</strong>—OR if an Instructor makes <strong>physical contact</strong> with your shoulder/arm—immediately <strong>take your finger off the trigger, stop firing, keep the gun pointed downrange in a safe direction, and follow the Instructor's instructions</strong>!</li>
            </ul>

            <h3 id="sec10-3">3. Pistol Qualification Standards &amp; Rifle/Shotgun Qualification Standards</h3>
            <p>To pass Illinois Armed Security live-fire qualification under <strong>68 Ill. Adm. Code 1240.510(b)</strong> and Platforms Training Academy standards, you must fire <strong>50 total rounds</strong> and score at least <strong>35 out of 50 rounds (70%) inside the target scoring area</strong>:</p>

            <div class="range-qual-table-wrap">
                <table class="range-qual-table">
                    <thead>
                        <tr>
                            <th>Stage</th>
                            <th>Pistol Distance</th>
                            <th>Rounds</th>
                            <th>Required Shooting Grip / Hand</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><strong>Stage 1</strong></td>
                            <td>5 Yards</td>
                            <td>10 Rounds</td>
                            <td><strong>Two Hands</strong> (Standard Two-Handed Grip)</td>
                        </tr>
                        <tr>
                            <td><strong>Stage 2</strong></td>
                            <td>5 Yards</td>
                            <td>10 Rounds</td>
                            <td><strong>Right Hand Only</strong> (Single-Handed)</td>
                        </tr>
                        <tr>
                            <td><strong>Stage 3</strong></td>
                            <td>5 Yards</td>
                            <td>10 Rounds</td>
                            <td><strong>Left Hand Only</strong> (Single-Handed)</td>
                        </tr>
                        <tr>
                            <td><strong>Stage 4</strong></td>
                            <td>7 Yards</td>
                            <td>10 Rounds</td>
                            <td><strong>Two Hands</strong> (Standard Two-Handed Grip)</td>
                        </tr>
                        <tr>
                            <td><strong>Stage 5</strong></td>
                            <td>10 Yards</td>
                            <td>10 Rounds</td>
                            <td><strong>Two Hands</strong> (Standard Two-Handed Grip)</td>
                        </tr>
                        <tr>
                            <td colspan="2"><strong>TOTAL PISTOL COURSE OF FIRE</strong></td>
                            <td><strong>50 Rounds</strong></td>
                            <td><strong>Minimum Passing Score: 35 / 50 (70%) Inside Scoring Area</strong></td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <p><strong>Optional Rifle / Shotgun Endorsement Qualification Standards (50 Rounds — Minimum 35 / 50 Inside Scoring Area):</strong> 10 rounds at <strong>10 Yards</strong>, 10 rounds at <strong>20 Yards</strong>, 10 rounds at <strong>30 Yards</strong>, 10 rounds at <strong>40 Yards</strong>, and 10 rounds at <strong>50 Yards</strong>.</p>

            <figure class="armed-scenario-card">
                <div class="armed-slide-img-wrap photo-wrap">
                    <img src="assets/armed_les10_pistol_50rd_qualification.jpg" alt="Three uniformed armed security candidates in numbered indoor range stalls firing the 50-round Illinois pistol qualification course at silhouette targets under Range Instructor supervision" loading="lazy">
                </div>
                <figcaption class="armed-scenario-body">
                    <div class="armed-scenario-header">
                        <span class="armed-scenario-badge"><i class="fas fa-bullseye"></i> LIVE-FIRE QUALIFICATION 10.1</span>
                        <span class="armed-scenario-title">Official 50-Round Illinois Pistol Qualification — 5, 7 &amp; 10 Yards (35/50 Passing)</span>
                    </div>
                    <p class="armed-scenario-desc"><strong>Eagle Sports Range Line:</strong> Supervised behind the firing line by a certified Firearms Instructor, uniformed armed security candidates fire controlled 10-round strings at official silhouette targets across the five statutory stages of the 50-round qualification course.</p>
                    <div class="armed-scenario-meta-grid">
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-layer-group"></i> 50-Round Stage Breakdown to Memorize</span>
                            <strong>5 Yards:</strong> 10 Two-Handed + 10 Right-Hand Only + 10 Left-Hand Only (30 rds). <strong>7 Yards:</strong> 10 Two-Handed. <strong>10 Yards:</strong> 10 Two-Handed. Minimum passing score: <strong>35 / 50 (70%)</strong>.
                        </div>
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-hand-paper"></i> Firing-Line Stoppage Discipline</span>
                            If any malfunction or question occurs during a string: <strong>Stop shooting, keep muzzle pointed downrange, finger off trigger, raise non-shooting hand</strong>, and wait for the Instructor.
                        </div>
                    </div>
                </figcaption>
            </figure>

            <figure class="armed-scenario-card">
                <div class="armed-slide-img-wrap photo-wrap">
                    <img src="assets/armed_les10_longgun_50rd_qualification.jpg" alt="Uniformed armed security officer shouldering a patrol carbine on a supervised indoor qualification range aimed at progressive 10-to-50-yard silhouette targets" loading="lazy">
                </div>
                <figcaption class="armed-scenario-body">
                    <div class="armed-scenario-header">
                        <span class="armed-scenario-badge"><i class="fas fa-crosshairs"></i> OPTIONAL ENDORSEMENT 10.2</span>
                        <span class="armed-scenario-title">Optional 50-Round Rifle / Shotgun Qualification Standard — 10 to 50 Yards (35/50 Passing)</span>
                    </div>
                    <p class="armed-scenario-desc"><strong>Long-Gun Endorsement Course:</strong> For agency contracts authorizing patrol rifle or shotgun deployment under 68 Ill. Adm. Code 1240.510, an officer fires a separate 50-round progressive distance qualification under direct instructor command.</p>
                    <div class="armed-scenario-meta-grid">
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-ruler-horizontal"></i> Progressive 10-to-50-Yard Course</span>
                            Fires <strong>10 rounds each at 10 yds, 20 yds, 30 yds, 40 yds, and 50 yds</strong> (50 total rounds), requiring the same <strong>35 / 50 (70%)</strong> minimum hits inside the target scoring area.
                        </div>
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-id-badge"></i> Platform-Specific Tan Card Endorsement</span>
                            Under IDFPR regulations, an armed officer may carry on duty <strong>only</strong> the specific firearm categories (handgun, rifle, and/or shotgun) recorded on their Form IL486-1138 range qualification.
                        </div>
                    </div>
                </figcaption>
            </figure>

            <h3 id="sec10-4">4. What Comes After Certification: Post-Course Readiness &amp; Lifelong Armed Mastery</h3>
            <p>Earning your 28-Hour Armed Security Certificate (Form IL486-1138) and receiving your IDFPR Firearm Control Card ("Tan Card") is the <strong>starting line—never the finish line—of carrying a firearm in public</strong>. Shooting 35 out of 50 rounds on a calm, brightly lit indoor firing line proves baseline mechanical competency; surviving and making legally, tactically, and morally sound decisions on a chaotic real-world post demands continuous lifelong discipline across six essential areas:</p>

            <figure class="armed-scenario-card">
                <div class="armed-slide-img-wrap photo-wrap">
                    <img src="assets/armed_les10_post_course_readiness.jpg" alt="Uniformed armed security officer conducting post-certification realistic barricade stress training and duty belt gear evaluation alongside a certified firearms instructor with a shot timer" loading="lazy">
                </div>
                <figcaption class="armed-scenario-body">
                    <div class="armed-scenario-header">
                        <span class="armed-scenario-badge"><i class="fas fa-medal"></i> CAPSTONE READINESS 10.3</span>
                        <span class="armed-scenario-title">Beyond the 50-Round Qualification — Sustaining Tactical, Ethical &amp; Legal Excellence</span>
                    </div>
                    <p class="armed-scenario-desc"><strong>Lifelong Professional Standard:</strong> Between annual IDFPR requalifications, a dedicated armed security officer works with an instructor in a tactical training bay—auditing Level-3 holster retention, numbered duty magazines, and belt-mounted trauma gear while running timed, elevated-heart-rate decision drills from behind cover.</p>
                    <div class="armed-scenario-meta-grid">
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-chart-line"></i> Perishable Skill Reality</span>
                            Fine-motor firearm manipulation, single-handed recoil control, and split-second malfunction clearing degrade measurably within <strong>60 to 90 days</strong> without structured dry-fire and live-fire maintenance.
                        </div>
                        <div class="armed-scenario-meta-item">
                            <span class="armed-scenario-meta-label"><i class="fas fa-heart"></i> The Guardian Mindset</span>
                            True armed professionals pair capable skills with deep humility, life-saving medical readiness, and unwavering moral restraint—seeking always to de-escalate and preserve human life first.
                        </div>
                    </div>
                </figcaption>
            </figure>

            <div class="post-course-pillars-grid">
                <div class="post-course-pillar-card">
                    <h4><i class="fas fa-graduation-cap"></i> 1. Pursuing Continuing &amp; Advanced Training</h4>
                    <p>Treat your 28-hour foundational course as Chapter One. Build a year-round training calendar rather than waiting twelve months for your mandatory annual requalification.</p>
                    <ul>
                        <li><strong>Structured Practice Cadence:</strong> Schedule monthly live-fire range sessions and 10–15 minutes of weekly dry-fire practice (strictly in a zero-ammunition room after triple-checking the chamber and magwell).</li>
                        <li><strong>Expand Beyond Marksmanship:</strong> Pursue advanced instruction in weapon retention &amp; disarming defense, low-light/flashlight shooting, verbal de-escalation, and <strong>Tactical Emergency Casualty Care (Stop the Bleed / tourniquet &amp; wound packing)</strong>.</li>
                    </ul>
                </div>

                <div class="post-course-pillar-card">
                    <h4><i class="fas fa-compass"></i> 2. Mental, Physical &amp; Site Preparation</h4>
                    <p>Prepared officers rarely get surprised into panic decisions because they have already rehearsed the environment and contingencies before a crisis unfolds.</p>
                    <ul>
                        <li><strong>Pre-Shift Site Reconnaissance:</strong> Master site Post Orders, map ballistic cover (concrete/steel) versus mere concealment (drywall/glass), verify safe backstop angles, and locate all exits, trauma kits, and fire panels.</li>
                        <li><strong>"When / Then" Mental Rehearsal &amp; Fitness:</strong> Maintain physical conditioning and stamina so fatigue never pushes you toward premature lethal force, and carry a CoTCCC-approved tourniquet and nitrile gloves alongside your firearm.</li>
                    </ul>
                </div>

                <div class="post-course-pillar-card">
                    <h4><i class="fas fa-clipboard-check"></i> 3. Honest Self-Evaluation &amp; Gear Evaluation</h4>
                    <p>Complacency and neglected equipment fail at the worst possible moment. Audit your own capabilities and every item on your duty belt without ego.</p>
                    <ul>
                        <li><strong>Evaluating Yourself:</strong> Use diagnostic targets and a shot timer to expose weak links—support-hand-only shooting, flinching low-left, slow double-feed clears, or emotional triggers under verbal abuse—and train your weaknesses first.</li>
                        <li><strong>Evaluating Your Gear:</strong> Carry a rigid gun belt and active <strong>Level-2 or Level-3 Retention Holster</strong> (checking screws/locks weekly); number your magazines to isolate feed issues; inspect recoil springs/sights; and check chambered JHP duty rounds for <strong>bullet setback</strong> or oil contamination, rotating carry ammo every 6–12 months.</li>
                    </ul>
                </div>

                <div class="post-course-pillar-card">
                    <h4><i class="fas fa-balance-scale-right"></i> 4. Practicing Morality &amp; Reverence for Life</h4>
                    <p>Wearing a firearm confers solemn moral stewardship—never superiority, intimidation privilege, or permission to let pride dictate force.</p>
                    <ul>
                        <li><strong>Moral Restraint Over Ego:</strong> Ask not merely <em>"Could a lawyer defend this?"</em> but <em>"Is deadly force truly unavoidable to save an innocent life right now?"</em> Walk away from insults, never escalate arguments, and treat every member of the public with impartiality and dignity.</li>
                        <li><strong>Emotional &amp; Ethical Accountability:</strong> Never report for armed duty impaired by anger, sleep deprivation, substance use, or personal crisis; protecting human life—including a suspect's life whenever non-lethal resolution is safe—is your highest moral duty.</li>
                    </ul>
                </div>

                <div class="post-course-pillar-card">
                    <h4><i class="fas fa-heartbeat"></i> 5. Stressful &amp; Realistic Scenario Training</h4>
                    <p>Under a real-world adrenaline dump (145–175+ BPM heart rate), tunnel vision, auditory exclusion, and trembling hands erase unpracticed fine-motor skills—you sink to the level of your training.</p>
                    <ul>
                        <li><strong>Safe Stress Inoculation:</strong> Under qualified instructor supervision, train with elevated heart rates (brief physical exertion before firing), shot-timer par times, movement to cover, and single-handed wounded-arm drills.</li>
                        <li><strong>Unexpected Malfunctions &amp; Judgment Drills:</strong> Have a training partner load random inert dummy ("snap cap") rounds into your magazines to force surprise malfunction diagnosis, and seek force-on-force / "shoot vs. don't-shoot" scenarios that test verbal commands and <em>not</em> shooting under pressure.</li>
                    </ul>
                </div>

                <div class="post-course-pillar-card">
                    <h4><i class="fas fa-book-open"></i> 6. Staying Up to Date with Techniques &amp; Laws</h4>
                    <p>Both defensive science and Illinois firearm statutes evolve continually; an outdated technique or expired understanding of the law can cost your freedom and license.</p>
                    <ul>
                        <li><strong>Modern Tactical Evolution:</strong> Replace outdated habits (such as "teacup" saucer grips or dangerous prone spinal compression) with current evidence-based biomechanics, weapon-mounted/handheld light doctrine, and medical duty-of-care standards.</li>
                        <li><strong>Ongoing Legal Currency:</strong> Actively monitor updates from <strong>IDFPR</strong> (225 ILCS 447 &amp; 68 Ill. Adm. Code 1240), the <strong>Illinois General Assembly</strong> (720 ILCS 5/7 Use of Force, 720 ILCS 5/24 Weapons/FOID/Safe Storage), Illinois appellate self-defense rulings, and annual refresher briefings at Platforms Training Academy.</li>
                    </ul>
                </div>
            </div>

            <div class="callout tip">
                <strong><i class="fas fa-shield-alt"></i> FINAL INSTRUCTOR CHARGE BEFORE YOUR WRITTEN EXAM &amp; RANGE DAY:</strong>
                <p style="margin-bottom:0;">Carry your badge with humility, maintain your equipment with precision, train realistically under stress before your life depends on it, stay current on Illinois law every year of your career, and let sound moral judgment guide every decision you make on post.</p>
            </div>
        `,
        scenarioSimulation: {
            title: "Tactical Scenario: Stoppage on the Live Firing Line at 7 Yards",
            setup: "You are standing in Booth #4 at Eagle Sports Range firing the 7-yard two-handed stage of your 50-round qualification. After your fourth shot, the trigger feels dead and the pistol fails to fire.",
            question: "What is the ONLY safe, compliant sequence of actions on the supervised qualification firing line?",
            options: [
                {
                    text: "Turn around 180 degrees toward the Range Instructor holding the pistol out in both hands and ask him to look at it.",
                    correct: false,
                    feedback: "INCORRECT — AUTOMATIC SAFETY DISQUALIFICATION! Turning uprange with a firearm sweeps everyone on the firing line and violates Rule #1."
                },
                {
                    text: "Stop shooting immediately, keep the pistol pointed straight downrange in a safe direction (Rule #1), take your finger off the trigger and index along the frame (Rule #2), raise your non-shooting hand, and wait calmly for the Instructor's assistance.",
                    correct: true,
                    feedback: "CORRECT! On the supervised firing line, never turn around and never attempt unsupervised malfunction clearing: Stop shooting, keep gun pointed downrange, finger off trigger, raise non-shooting hand, and wait for assistance."
                },
                {
                    text: "Take off your safety glasses and ear muffs in the active shooting booth so you can see and hear the pistol better.",
                    correct: false,
                    feedback: "INCORRECT. Eye and ear protection must NEVER be removed inside an active firing bay."
                }
            ],
            illustration: null
        },
        checkOnLearning: [
            {
                id: "c10_1",
                question: "During supervised live-fire range qualification, what must you do if you experience a malfunction or have a question?",
                options: [
                    "Walk back to the lobby carrying the loaded pistol",
                    "Stop shooting, keep gun pointed in a safe direction, take finger off trigger, raise your non-shooting hand, and wait for assistance",
                    "Disassemble the slide on the floor while neighbors are shooting",
                    "Wave the pistol above the booth partition to get attention"
                ],
                correctAnswer: "Stop shooting, keep gun pointed in a safe direction, take finger off trigger, raise your non-shooting hand, and wait for assistance",
                remediationTarget: "sec10-2",
                explanation: "Always stop shooting, maintain downrange muzzle control (Rule #1), index finger off trigger (Rule #2), raise your non-shooting hand, and wait for the Instructor."
            },
            {
                id: "c10_2",
                question: "What is the minimum passing score and exact stage breakdown for the 50-round Pistol Qualification Course?",
                options: [
                    "25/50 rounds all fired from 3 yards with two hands",
                    "35/50 rounds (70%) inside the scoring area: 5 yds (10 two-hand, 10 right-hand, 10 left-hand), 7 yds (10 two-hand), and 10 yds (10 two-hand)",
                    "50/50 rounds fired from 50 yards one-handed",
                    "10/50 rounds fired from the hip"
                ],
                correctAnswer: "35/50 rounds (70%) inside the scoring area: 5 yds (10 two-hand, 10 right-hand, 10 left-hand), 7 yds (10 two-hand), and 10 yds (10 two-hand)",
                remediationTarget: "sec10-3",
                explanation: "Pistol qualification requires at least 35/50 (70%) inside the scoring area across 5 stages: 5 yds two-hand (10), 5 yds right-hand (10), 5 yds left-hand (10), 7 yds two-hand (10), and 10 yds two-hand (10)."
            },
            {
                id: "c10_3",
                question: "What must you do immediately if ANYONE yells 'CEASE FIRE' or an Instructor makes physical contact with you on the firing line?",
                options: [
                    "Quickly fire your remaining rounds before lowering the pistol",
                    "Take your finger off the trigger, stop shooting, keep the gun pointed downrange in a safe direction, and follow instructions",
                    "Spin around to see who shouted 'Cease Fire'",
                    "Drop the loaded pistol onto the concrete floor"
                ],
                correctAnswer: "Take your finger off the trigger, stop shooting, keep the gun pointed downrange in a safe direction, and follow instructions",
                remediationTarget: "sec10-2",
                explanation: "Upon hearing 'Cease Fire' or feeling physical contact on the range, immediately remove your finger from the trigger, keep the muzzle pointed downrange in a safe direction, and await instructions."
            }
        ],
        takeaways: [
            "Range Dress & Safety: Eye/ear PPE at all times, zero alcohol/drugs, closed-toe shoes, crew-neck shirt.",
            "Range Malfunction / Question: Stop, keep pointed downrange, finger off trigger, raise non-shooting hand, wait.",
            "Commands: LOAD (10-rd mag & charge), BEGIN FIRING, CEASE FIRE / Physical Contact (stop & finger off trigger!).",
            "Pistol Qualification = 35/50 (70%) across 5 yds (10 2H, 10 RH, 10 LH), 7 yds (10 2H), and 10 yds (10 2H).",
            "Post-Course Mastery: Pursue ongoing & realistic stress training, prepare mentally/physically, audit yourself & your gear, practice moral restraint, and stay current on evolving tactics and Illinois laws."
        ]
    }
];

const EXAM_QUESTIONS = [
    // --- PART 1: TRUE OR FALSE — GUN SAFETY & STATUTORY MANDATES (1-8) ---
    {
        id: 1,
        part: "Part 1: Safety & Statutory True/False",
        type: "tf",
        question: "One of the 4 Rules for Safe Gun Handling is to ALWAYS keep your finger off the trigger until you are ready to shoot.",
        options: ["True", "False"],
        correctAnswer: "True",
        illustration: {
            type: "image",
            src: "assets/armed_les01_four_safety_rules.jpg",
            caption: "Academy Safety Standard: 4 Rules for Safe Gun Handling."
        },
        explanation: "TRUE. Rule #2 requires keeping your index finger straight along the frame, outside and away from the trigger guard, until your sights are aligned on target and you have decided to shoot."
    },
    {
        id: 2,
        part: "Part 1: Safety & Statutory True/False",
        type: "tf",
        question: "Simply removing the magazine from a semi-automatic pistol guarantees that the firearm is completely unloaded and safe.",
        options: ["True", "False"],
        correctAnswer: "False",
        illustration: {
            type: "image",
            src: "assets/armed_les05_clearing_pistol_sequence.jpg",
            caption: "Clearing Protocol: Removing the magazine does NOT remove a live cartridge already seated inside the barrel chamber."
        },
        explanation: "FALSE. Removing the magazine only removes the source of reserve ammunition; a live cartridge can still remain inside the chamber and fire if the trigger is pulled. You must rack/lock the slide open AND visually/physically inspect the chamber."
    },
    {
        id: 3,
        part: "Part 1: Safety & Statutory True/False",
        type: "tf",
        question: "When establishing a two-handed grip on a REVOLVER, the support-hand thumb should lie ATOP the shooting-hand thumb rather than extended forward beside the cylinder.",
        options: ["True", "False"],
        correctAnswer: "True",
        illustration: {
            type: "image",
            src: "assets/armed_les04_revolver_vs_semiauto_thumbs.jpg",
            caption: "Platform Grip Safety: Revolver vs. Semi-Automatic thumb placement."
        },
        explanation: "TRUE. On a revolver, placing the support-hand thumb atop the shooting-hand thumb keeps both thumbs safely behind the barrel-cylinder gap, where superheated high-pressure gas escapes sideways upon firing."
    },
    {
        id: 4,
        part: "Part 1: Safety & Statutory True/False",
        type: "tf",
        question: "Ammunition marked '+P' or '+P+' has the same external dimensions as standard-pressure cartridges and may safely be fired in ANY pistol of that caliber regardless of manufacturer certification.",
        options: ["True", "False"],
        correctAnswer: "False",
        illustration: {
            type: "image",
            src: "assets/armed_les06_caliber_designation_plus_p.jpg",
            caption: "Overpressure Warning: +P and +P+ loads must ONLY be fired in pistols certified for higher pressure."
        },
        explanation: "FALSE. Although +P and +P+ cartridges share standard external dimensions and will physically chamber, they generate higher internal pressures and must ONLY be used in firearms explicitly certified for them by the manufacturer."
    },
    {
        id: 5,
        part: "Part 1: Safety & Statutory True/False",
        type: "tf",
        question: "In pistol marksmanship, Sight Alignment ('Equal Height, Equal Light') is MORE critical to downrange accuracy than Sight Picture.",
        options: ["True", "False"],
        correctAnswer: "True",
        illustration: {
            type: "image",
            src: "assets/armed_les08_angular_sight_error_physics.jpg",
            caption: "Angular Error Physics: Sight Alignment error multiplies rapidly as target distance increases."
        },
        explanation: "TRUE. A parallel Sight Picture error offsets impact only by that exact parallel amount, whereas an angular Sight Alignment error multiplies dramatically with every yard of distance downrange."
    },
    {
        id: 6,
        part: "Part 1: Safety & Statutory True/False",
        type: "tf",
        question: "Under Illinois law (720 ILCS 5/7-1 and 5/7-3), an armed security officer may lawfully fire at an unarmed fleeing shoplifter to recover expensive retail merchandise.",
        options: ["True", "False"],
        correctAnswer: "False",
        illustration: {
            type: "image",
            src: "assets/armed_les09_fleeing_thief_holstered.jpg",
            caption: "Illinois Deadly Force Boundary (720 ILCS 5/7-3): Keep firearm holstered—deadly force is NEVER permissible solely to protect property or shoot a non-dangerous fleeing thief."
        },
        explanation: "FALSE. Under 720 ILCS 5/7-1 and 5/7-3, deadly force is justified ONLY when reasonably necessary to prevent imminent death, great bodily harm, or a violent forcible felony—never merely to protect property or stop a non-dangerous fleeing thief."
    },
    {
        id: 7,
        part: "Part 1: Safety & Statutory True/False",
        type: "tf",
        question: "Holding an Illinois Concealed Carry License (CCL) exempts a uniformed armed security guard from needing an IDFPR Firearm Control Card ('Tan Card') while working armed security.",
        options: ["True", "False"],
        correctAnswer: "False",
        explanation: "FALSE. Under 225 ILCS 447, performing armed private security duties in Illinois strictly requires an active FOID card, an active PERC card, and an employer-linked IDFPR Firearm Control Card ('Tan Card'). A personal CCL does not authorize uniformed armed security employment."
    },
    {
        id: 8,
        part: "Part 1: Safety & Statutory True/False",
        type: "tf",
        question: "On a live firing range, ANY individual who observes a dangerous or unsafe condition has the authority and obligation to call 'CEASE FIRE!' immediately.",
        options: ["True", "False"],
        correctAnswer: "True",
        explanation: "TRUE. Range safety is everyone's responsibility. Anyone spotting an unsafe condition may call 'CEASE FIRE!', upon which all shooters must immediately remove fingers from triggers, stop shooting, keep muzzles pointed downrange, and await instructions."
    },

    // --- PART 2: GRIP, STANCE, ACTIONS & FIREARM ANATOMY (9-18) ---
    {
        id: 9,
        part: "Part 2: Grip, Stance & Firearm Anatomy",
        type: "mc",
        question: "According to the Academy curriculum, what are the TWO primary root causes of firearm accidents?",
        options: [
            "Bad weather and heavy recoil springs",
            "Ignorance (lack of knowledge) and Carelessness (poor or improper attitude / failure to apply safety rules)",
            "Short barrels and polymer frames",
            "Indoor lighting and heavy triggers"
        ],
        correctAnswer: "Ignorance (lack of knowledge) and Carelessness (poor or improper attitude / failure to apply safety rules)",
        explanation: "Firearm accidents stem from Ignorance (lack of knowledge of safety rules or pistol operation) and Carelessness (failing to apply safety rules due to complacency or poor attitude)."
    },
    {
        id: 10,
        part: "Part 2: Grip, Stance & Firearm Anatomy",
        type: "mc",
        question: "What defines proper Safe Trigger Finger Position whenever you are handling a firearm and NOT actively firing at a target?",
        options: [
            "Index finger resting lightly on the front face of the trigger",
            "Index finger curled underneath the bottom of the trigger guard",
            "Index finger placed straight alongside the frame of the pistol, above and away from the trigger guard",
            "Middle finger inside the trigger guard with index finger on the slide"
        ],
        correctAnswer: "Index finger placed straight alongside the frame of the pistol, above and away from the trigger guard",
        illustration: {
            type: "image",
            src: "assets/armed_les01_trigger_finger_index.jpg",
            caption: "Safe Trigger Finger Indexing: Flat along the frame, high above the trigger guard."
        },
        explanation: "Keeping the index finger flat along the frame above the trigger guard prevents involuntary startle-reflex or stumble discharges."
    },
    {
        id: 11,
        part: "Part 2: Grip, Stance & Firearm Anatomy",
        type: "mc",
        question: "When assuming a Two-Handed Grip on a SEMI-AUTOMATIC pistol, where should the support-hand thumb be placed?",
        options: [
            "Crossed directly behind the rear of the steel slide",
            "Under the shooting-hand thumb along the side of the frame (clear of the reciprocating slide)",
            "Pressed down hard on top of the slide stop lever",
            "Wrapped over the ejection port"
        ],
        correctAnswer: "Under the shooting-hand thumb along the side of the frame (clear of the reciprocating slide)",
        illustration: {
            type: "image",
            src: "assets/armed_les04_revolver_vs_semiauto_thumbs.jpg",
            caption: "Semi-Auto Grip: Support-hand thumb rests under the shooting-hand thumb."
        },
        explanation: "On a semi-automatic pistol, placing the support-hand thumb under the shooting-hand thumb points both thumbs safely forward below the slide and prevents painful 'slide bite'."
    },
    {
        id: 12,
        part: "Part 2: Grip, Stance & Firearm Anatomy",
        type: "mc",
        question: "Which description accurately defines a proper tactical pistol STANCE?",
        options: [
            "Feet pressed together, knees locked rigid, leaning backward on the heels",
            "Feet shoulder-width apart, knees slightly bent, upper body facing target and leaning aggressively forward at the waist, with body weight on the balls of the feet",
            "Standing sideways with one hand behind your back and weight on your back heel",
            "Sitting back on your heels with elbows locked behind your shoulders"
        ],
        correctAnswer: "Feet shoulder-width apart, knees slightly bent, upper body facing target and leaning aggressively forward at the waist, with body weight on the balls of the feet",
        illustration: {
            type: "image",
            src: "assets/armed_les04_athletic_tactical_stance.jpg",
            caption: "Balanced & Mobile Platform: Aggressive forward lean with weight on the balls of the feet."
        },
        explanation: "A stable, mobile stance keeps feet shoulder-width apart, knees slightly flexed, weight forward on the balls of the feet, and the upper body leaning aggressively forward at the waist to absorb recoil."
    },
    {
        id: 13,
        part: "Part 2: Grip, Stance & Firearm Anatomy",
        type: "mc",
        question: "On a SINGLE-ACTION (SA) pistol, what mechanical function does pulling the trigger perform?",
        options: [
            "It both cocks the hammer and releases the hammer on every pull",
            "It performs a single action: releasing an already-cocked hammer (the hammer must be manually cocked for the first shot)",
            "It rotates a 6-shot cylinder without releasing the hammer",
            "It ejects the magazine onto the ground"
        ],
        correctAnswer: "It performs a single action: releasing an already-cocked hammer (the hammer must be manually cocked for the first shot)",
        explanation: "Single-Action triggers perform only one mechanical job—releasing the hammer/striker—requiring the hammer to be manually cocked before the first shot."
    },
    {
        id: 14,
        part: "Part 2: Grip, Stance & Firearm Anatomy",
        type: "mc",
        question: "How does a DOUBLE-ACTION-ONLY (DAO) pistol operate?",
        options: [
            "The first shot is Double-Action and all follow-up shots are Single-Action",
            "Each pull of the trigger both cocks and releases the hammer, and the firearm CANNOT be fired in Single-Action mode",
            "It fires two bullets simultaneously with one pull of the trigger",
            "It requires thumb-cocking the hammer before every single shot"
        ],
        correctAnswer: "Each pull of the trigger both cocks and releases the hammer, and the firearm CANNOT be fired in Single-Action mode",
        explanation: "In a Double-Action-Only (DAO) mechanism, every trigger press both cocks and releases the hammer with a uniform pull weight, and Single-Action mode is mechanically unavailable."
    },
    {
        id: 15,
        part: "Part 2: Grip, Stance & Firearm Anatomy",
        type: "mc",
        question: "On a revolver, which component houses the multiple individual firing chambers that rotate into alignment with the barrel?",
        options: [
            "The Magazine Well",
            "The Cylinder",
            "The Slide Stop",
            "The Beavertail"
        ],
        correctAnswer: "The Cylinder",
        illustration: {
            type: "image",
            src: "assets/armed_les03_revolver_anatomy_controls.jpg",
            caption: "Revolver Components: Cylinder, Ejector Rod, Cylinder Release Latch, Hammer, and Trigger."
        },
        explanation: "Unlike a semi-automatic pistol (whose single chamber is machined into the barrel), a revolver's firing chambers are bored into its rotating cylinder."
    },
    {
        id: 16,
        part: "Part 2: Grip, Stance & Firearm Anatomy",
        type: "mc",
        question: "What are the spiraling raised ridges and recessed channels inside a pistol barrel called, and what do they do?",
        options: [
            "Locking Lugs & Feed Ramps — they slow the bullet down",
            "Rifling (Lands and Grooves) — they engrave the bullet and give it stabilizing spin as it travels through the bore",
            "Ejector Rods — they push empty brass out the muzzle",
            "Chokes — they spread pellets into a wide pattern"
        ],
        correctAnswer: "Rifling (Lands and Grooves) — they engrave the bullet and give it stabilizing spin as it travels through the bore",
        illustration: {
            type: "image",
            src: "assets/armed_les03_barrel_rifling_lands_grooves.jpg",
            caption: "Barrel Rifling: Spiraling Lands (raised) and Grooves (recessed) spin-stabilize the bullet."
        },
        explanation: "Rifling consists of spiraling raised Lands and cut Grooves that engrave the projectile and impart gyroscopic spin for accurate flight."
    },
    {
        id: 17,
        part: "Part 2: Grip, Stance & Firearm Anatomy",
        type: "mc",
        question: "What are the FOUR primary parts of a semi-automatic pistol barrel?",
        options: [
            "Cylinder, Crane, Ejector Rod, and Hammer Spur",
            "Chamber, Locking Lugs, Rifling, and Muzzle",
            "Magazine, Follower, Spring, and Baseplate",
            "Front Strap, Backstrap, Grip Panel, and Trigger Guard"
        ],
        correctAnswer: "Chamber, Locking Lugs, Rifling, and Muzzle",
        illustration: {
            type: "image",
            src: "assets/armed_les02_semiauto_barrel_locking_lugs.jpg",
            caption: "Semi-Automatic Barrel Anatomy: Chamber, Locking Lugs, Rifling, and Muzzle."
        },
        explanation: "A semi-automatic barrel incorporates the integral Chamber, Locking Lugs, Rifled Bore, and Muzzle."
    },
    {
        id: 18,
        part: "Part 2: Grip, Stance & Firearm Anatomy",
        type: "mc",
        question: "What are the THREE mechanical functions of a semi-automatic pistol slide during the firing cycle?",
        options: [
            "Rotating the cylinder, locking the safety, and dropping the magazine",
            "(1) Extracting & ejecting the fired case, (2) Cocking the hammer or firing pin, and (3) Feeding the top cartridge from the magazine into the chamber",
            "(1) Igniting powder, (2) Spinning the bullet, and (3) Cooling the grip",
            "Opening the holster hood, aligning the sights, and resetting the trigger guard"
        ],
        correctAnswer: "(1) Extracting & ejecting the fired case, (2) Cocking the hammer or firing pin, and (3) Feeding the top cartridge from the magazine into the chamber",
        explanation: "Every cycle of a semi-automatic slide extracts/ejects the spent casing, cocks the hammer or striker/firing pin, and strips/feeds the top cartridge from the magazine into the chamber."
    },

    // --- PART 3: CLEARING, RELOADS, STORAGE & AMMUNITION (19-28) ---
    {
        id: 19,
        part: "Part 3: Clearing, Reloads & Ammunition",
        type: "mc",
        question: "What is the ONLY correct step-by-step sequence for CLEARING a semi-automatic pistol?",
        options: [
            "1. Rack the slide first, 2. Remove the magazine second, 3. Pull the trigger to check if empty",
            "1. Remove the magazine FIRST, 2. Rack/lock the slide open to extract any round from the chamber SECOND, 3. Visually (and physically) ensure the chamber is clear THIRD",
            "1. Engage the thumb safety, 2. Put the gun in the holster without checking the chamber",
            "1. Rotate the takedown lever first while the magazine is still inserted"
        ],
        correctAnswer: "1. Remove the magazine FIRST, 2. Rack/lock the slide open to extract any round from the chamber SECOND, 3. Visually (and physically) ensure the chamber is clear THIRD",
        illustration: {
            type: "image",
            src: "assets/armed_les05_clearing_pistol_sequence.jpg",
            caption: "Mandatory Clearing Order: Remove Magazine -> Extract Round -> Visually Ensure Chamber Clear."
        },
        explanation: "Racking the slide before removing a loaded magazine chambers another live round! Always remove the magazine FIRST, extract/lock the slide SECOND, and visually/physically verify an empty chamber THIRD."
    },
    {
        id: 20,
        part: "Part 3: Clearing, Reloads & Ammunition",
        type: "mc",
        question: "Where should pistol loading and reloading be performed to maintain visual awareness of threats downrange?",
        options: [
            "Down by your ankles while kneeling and looking at the floor",
            "Inside your 'Workspace' (upper chest/chin height just below eye level)",
            "Behind your back out of sight",
            "Inside the holster while strapped to your hip"
        ],
        correctAnswer: "Inside your 'Workspace' (upper chest/chin height just below eye level)",
        illustration: {
            type: "image",
            src: "assets/armed_les05_high_workspace_reload.jpg",
            caption: "Workspace Manipulation: Keep the pistol high in your chest/chin workspace while reloading."
        },
        explanation: "Loading and reloading in your upper-chest Workspace lets peripheral vision guide the magazine while your eyes stay upright scanning for threats."
    },
    {
        id: 21,
        part: "Part 3: Clearing, Reloads & Ammunition",
        type: "mc",
        question: "How does an EMERGENCY RELOAD differ from a TACTICAL RELOAD?",
        options: [
            "An Emergency Reload drops an empty/depleted magazine to the ground WITHOUT retaining it and immediately inserts a full magazine; a Tactical Reload replaces a partially empty magazine while RETAINING that partially full magazine",
            "A Tactical Reload throws the entire pistol on the ground, whereas an Emergency Reload cleans the barrel",
            "An Emergency Reload is only performed off-duty at home",
            "There is zero difference between the two reloads"
        ],
        correctAnswer: "An Emergency Reload drops an empty/depleted magazine to the ground WITHOUT retaining it and immediately inserts a full magazine; a Tactical Reload replaces a partially empty magazine while RETAINING that partially full magazine",
        explanation: "Emergency reloads maximize immediate speed when empty/depleted by dropping the magazine free; Tactical reloads proactively top off the weapon during a lull while retaining remaining reserve ammo."
    },
    {
        id: 22,
        part: "Part 3: Clearing, Reloads & Ammunition",
        type: "mc",
        question: "Before disassembling (field-stripping) any pistol for cleaning, what TWO precautions are mandatory?",
        options: [
            "Load a full magazine and oil the trigger face",
            "Remove all live ammunition from the cleaning area AND clear the pistol completely (verify empty magazine well and empty chamber) before starting disassembly",
            "Heat the firearm in an oven and soak cartridges in solvent",
            "Cock the hammer on a live chambered round"
        ],
        correctAnswer: "Remove all live ammunition from the cleaning area AND clear the pistol completely (verify empty magazine well and empty chamber) before starting disassembly",
        illustration: {
            type: "image",
            src: "assets/armed_les05_field_strip_disassembly_cleaning.jpg",
            caption: "Disassembly Safety: Ensure pistol is 100% clear before touching takedown controls."
        },
        explanation: "Never begin disassembly until live ammo is removed from the workspace and the firearm is verified 100% clear, following the manufacturer's specific procedure."
    },
    {
        id: 23,
        part: "Part 3: Clearing, Reloads & Ammunition",
        type: "mc",
        question: "How should firearms and ammunition be stored when off duty, including compliance with Illinois Safe Storage Law (720 ILCS 5/24-9)?",
        options: [
            "Loaded on an open coffee table in a humid basement",
            "In a cool, dry place—locked/secured where children (especially minors under 14 per 720 ILCS 5/24-9) and unauthorized persons cannot access them, with ammunition kept in its original factory box away from oils/solvents",
            "Submerged in penetrating oil inside an unlocked glove compartment",
            "Mixed loosely with keys and coins in an open drawer"
        ],
        correctAnswer: "In a cool, dry place—locked/secured where children (especially minors under 14 per 720 ILCS 5/24-9) and unauthorized persons cannot access them, with ammunition kept in its original factory box away from oils/solvents",
        explanation: "Safe storage requires a cool, dry environment secured against children and unauthorized persons (720 ILCS 5/24-9), keeping ammo clean in factory boxes away from solvents and petroleum products."
    },
    {
        id: 24,
        part: "Part 3: Clearing, Reloads & Ammunition",
        type: "mc",
        question: "What are the FOUR components of a modern cartridge?",
        options: [
            "Barrel, Slide, Trigger, and Grip",
            "Case, Primer (priming compound), Powder Charge, and Bullet",
            "Firing Pin, Extractor, Ejector, and Plunger",
            "Lead, Steel, Polymer, and Spring"
        ],
        correctAnswer: "Case, Primer (priming compound), Powder Charge, and Bullet",
        illustration: {
            type: "image",
            src: "assets/armed_les06_cartridge_cutaway_rimfire_centerfire.jpg",
            caption: "Cartridge Components: Bullet, Powder Charge, Case, and Primer."
        },
        explanation: "A metallic cartridge comprises four components: Case, Primer, Powder Charge, and Bullet."
    },
    {
        id: 25,
        part: "Part 3: Clearing, Reloads & Ammunition",
        type: "mc",
        question: "What is the key structural difference between a RIMFIRE cartridge and a CENTERFIRE cartridge?",
        options: [
            "Rimfire cartridges hold priming compound inside the rim of the case head, whereas Centerfire cartridges house priming compound in a metal primer cup in the center of the case head",
            "Rimfire cartridges have no bullet at the front",
            "Centerfire cartridges use black powder only and cannot be used in duty pistols",
            "Rimfire cartridges are exclusively 12-gauge shotgun shells"
        ],
        correctAnswer: "Rimfire cartridges hold priming compound inside the rim of the case head, whereas Centerfire cartridges house priming compound in a metal primer cup in the center of the case head",
        illustration: {
            type: "image",
            src: "assets/armed_les06_cartridge_cutaway_rimfire_centerfire.jpg",
            caption: "Rimfire vs. Centerfire primer construction."
        },
        explanation: "Centerfire duty cartridges locate a dedicated metal primer cup in the center of the case head, delivering superior reliability and reloadable brass strength compared to rimfire."
    },
    {
        id: 26,
        part: "Part 3: Clearing, Reloads & Ammunition",
        type: "mc",
        question: "During the 6-step Cartridge Firing Sequence, what actually pushes the bullet down the barrel bore at high velocity?",
        options: [
            "The mechanical spring force of the firing pin pushing the bullet all the way out the muzzle",
            "High-pressure expanding gas generated by the rapid burning of the powder charge after the primer flame ignites it",
            "Compressed air pumped from the recoil spring",
            "Magnetic attraction from the front sight"
        ],
        correctAnswer: "High-pressure expanding gas generated by the rapid burning of the powder charge after the primer flame ignites it",
        illustration: {
            type: "image",
            src: "assets/armed_les06_firing_sequence_ballistics.jpg",
            caption: "Internal Ballistics: Rapidly burning smokeless powder generates high-pressure gas that drives the bullet."
        },
        explanation: "Firing pin strikes primer -> primer flame ignites powder charge -> burning powder generates high-pressure gas -> expanding gas drives bullet through the bore and exits muzzle ('Bang')."
    },
    {
        id: 27,
        part: "Part 3: Clearing, Reloads & Ammunition",
        type: "mc",
        question: "Where must you check the Cartridge Designation to ensure you are loading the exact correct ammunition for your pistol?",
        options: [
            "Only on the holster belt clip",
            "Match the designation across all three places: stamped on the Pistol (barrel/slide), stamped on the Cartridge Casehead, and printed on the Factory Ammunition Box",
            "Guess by holding the bullet next to your pinky finger",
            "Check only the color of the cardboard box"
        ],
        correctAnswer: "Match the designation across all three places: stamped on the Pistol (barrel/slide), stamped on the Cartridge Casehead, and printed on the Factory Ammunition Box",
        illustration: {
            type: "image",
            src: "assets/armed_les06_caliber_designation_plus_p.jpg",
            caption: "Triple Verification: Pistol barrel/hood stamp, Cartridge casehead, and Factory box."
        },
        explanation: "Always verify caliber compatibility on the pistol barrel/slide, cartridge casehead, and factory ammunition box."
    },
    {
        id: 28,
        part: "Part 3: Clearing, Reloads & Ammunition",
        type: "mc",
        question: "Which group lists THREE synonymous designations for the exact same standard 9mm duty pistol cartridge?",
        options: [
            "9mm Luger / .380 Auto / .38 Special",
            "9mm Parabellum (9mm Para) / 9mm Luger / 9x19mm",
            "9mm Makarov (9x18mm) / 9mm Luger / .357 SIG",
            ".45 ACP / .45 Colt / .454 Casull"
        ],
        correctAnswer: "9mm Parabellum (9mm Para) / 9mm Luger / 9x19mm",
        explanation: "9mm Luger, 9mm Parabellum (9mm Para), and 9x19mm are identical specifications (just as .45 Auto and .45 ACP match), whereas .380 Auto (9x17mm) and 9mm Makarov (9x18mm) are NOT interchangeable."
    },

    // --- PART 4: CARTRIDGE & MECHANICAL MALFUNCTIONS (29-35) ---
    {
        id: 29,
        part: "Part 4: Firearm & Cartridge Malfunctions",
        type: "mc",
        question: "What are the THREE classic CARTRIDGE (ammunition) malfunctions covered in the Armed Security curriculum?",
        options: [
            "Sight Alignment Error, Sight Picture Error, and Arc of Movement",
            "Misfire, Hangfire, and Squib Load",
            "Single-Action, Double-Action, and Double-Action-Only",
            "Tactical Reload, Emergency Reload, and Holster Draw"
        ],
        correctAnswer: "Misfire, Hangfire, and Squib Load",
        explanation: "Cartridge malfunctions consist of Misfire (no ignition), Hangfire (delayed ignition), and Squib Load (under-powered ignition leaving a bullet stuck in the bore)."
    },
    {
        id: 30,
        part: "Part 4: Firearm & Cartridge Malfunctions",
        type: "mc",
        question: "What is a MISFIRE, and what are its two general categories of causes?",
        options: [
            "When two bullets exit the barrel at once due to clean rifling",
            "The failure of a cartridge to ignite when the primer or case rim is struck by the firing pin—caused by either a defect in the cartridge or a defect in the pistol",
            "When the shooter misses the paper target to the left",
            "When the slide locks open after firing the last round in an empty magazine"
        ],
        correctAnswer: "The failure of a cartridge to ignite when the primer or case rim is struck by the firing pin—caused by either a defect in the cartridge or a defect in the pistol",
        explanation: "A misfire occurs when the firing pin strikes the primer/rim and no ignition occurs, caused by either faulty/contaminated priming compound or a pistol firing-pin/spring defect."
    },
    {
        id: 31,
        part: "Part 4: Firearm & Cartridge Malfunctions",
        type: "mc",
        question: "What is a HANGFIRE, and what mandatory safety rule applies on the range when a round fails to fire upon trigger press?",
        options: [
            "A perceptible delay in cartridge ignition after the primer is struck; keep the pistol pointed downrange in a safe direction for AT LEAST 30 SECONDS before opening the action",
            "A stuck holster strap; immediately set the gun down pointing toward the bench",
            "An overheated barrel; pour cold water down the muzzle immediately",
            "A broken rear sight; rack the slide within 1 second while turning around"
        ],
        correctAnswer: "A perceptible delay in cartridge ignition after the primer is struck; keep the pistol pointed downrange in a safe direction for AT LEAST 30 SECONDS before opening the action",
        illustration: {
            type: "image",
            src: "assets/armed_les07_hangfire_30sec_hold.jpg",
            caption: "Hangfire Safety Protocol: Maintain steady downrange aim with finger off trigger for at least 30 full seconds before opening the action."
        },
        explanation: "Because a misfire cannot be distinguished immediately from a delayed hangfire, keep the muzzle pointed downrange for at least 30 seconds before opening the action."
    },
    {
        id: 32,
        part: "Part 4: Firearm & Cartridge Malfunctions",
        type: "mc",
        question: "A cartridge fires with a faint 'pop' (reduced noise), reduced muzzle flash, and reduced recoil. What malfunction has likely occurred, and what MUST you do?",
        options: [
            "Normal subsonic operation — keep firing rapidly",
            "SQUIB LOAD (a bullet lodged inside the barrel bore due to under-pressure ignition) — STOP FIRING IMMEDIATELY, clear the firearm completely, and inspect the bore for obstructions!",
            "Empty magazine lockback — perform an emergency reload and fire again",
            "Hangfire — pull the trigger five more times"
        ],
        correctAnswer: "SQUIB LOAD (a bullet lodged inside the barrel bore due to under-pressure ignition) — STOP FIRING IMMEDIATELY, clear the firearm completely, and inspect the bore for obstructions!",
        illustration: {
            type: "image",
            src: "assets/armed_les07_squib_load_bore_obstruction.jpg",
            caption: "Squib Load Bore Obstruction: Under-pressure ignition wedges a projectile inside the rifled barrel—stop firing immediately and inspect the bore!"
        },
        explanation: "Reduced noise, reduced flash, and reduced recoil warn of a Squib Load with a bullet obstructing the bore. Stop firing immediately, unload/clear completely, and check the bore."
    },
    {
        id: 33,
        part: "Part 4: Firearm & Cartridge Malfunctions",
        type: "mc",
        question: "What defines a FAILURE TO EXTRACT ('stovepipe') versus a FAILURE TO FEED?",
        options: [
            "Failure to Extract occurs when a spent case fails to exit the chamber and completely eject from the pistol; Failure to Feed occurs when a live round fails to enter the chamber after the slide cycles on a loaded magazine",
            "Both terms mean the pistol ran out of ammunition normally",
            "Failure to Extract only happens on revolvers with no slide",
            "Failure to Feed means the bullet lodged halfway down the rifling"
        ],
        correctAnswer: "Failure to Extract occurs when a spent case fails to exit the chamber and completely eject from the pistol; Failure to Feed occurs when a live round fails to enter the chamber after the slide cycles on a loaded magazine",
        explanation: "Failure to Feed leaves a live round short of battery, whereas Failure to Extract/Eject leaves a spent case in the chamber or trapped in the ejection port."
    },
    {
        id: 34,
        part: "Part 4: Firearm & Cartridge Malfunctions",
        type: "mc",
        question: "In tactical defensive operation, what immediate 2-step method clears standard Failures to Feed or Failures to Extract?",
        options: [
            "'Drop, Kick' — drop the pistol and kick the magazine",
            "'Tap, Rack' — (1) Tap the bottom of the magazine firmly to seat it, and (2) Rack the slide briskly and release",
            "'Lock, Strip, Disassemble' — remove the barrel with a screwdriver",
            "'Wait 5 Minutes' — set the firearm down"
        ],
        correctAnswer: "'Tap, Rack' — (1) Tap the bottom of the magazine firmly to seat it, and (2) Rack the slide briskly and release",
        explanation: "'Tap, Rack' seats an unlatched magazine and cycles the slide to eject a bad round/stovepipe while feeding a fresh round."
    },
    {
        id: 35,
        part: "Part 4: Firearm & Cartridge Malfunctions",
        type: "mc",
        question: "What is a DOUBLE FEED, and how is it cleared when 'Tap, Rack' cannot resolve it?",
        options: [
            "When two magazines fit side-by-side in the grip",
            "When a live cartridge attempts to feed into an ALREADY occupied chamber; clear the pistol completely (lock slide open / strip magazine with force if needed, rack slide to clear chamber) and insert a new magazine",
            "When firing two controlled shots on target ('hammer pair')",
            "When loading two calibers into a revolver"
        ],
        correctAnswer: "When a live cartridge attempts to feed into an ALREADY occupied chamber; clear the pistol completely (lock slide open / strip magazine with force if needed, rack slide to clear chamber) and insert a new magazine",
        illustration: {
            type: "image",
            src: "assets/armed_les07_double_feed_malfunction.jpg",
            caption: "Double Feed Stoppage: Live cartridge jammed behind an already occupied chamber."
        },
        explanation: "Because the chamber is already blocked, tapping and racking cannot clear a Double Feed—you must lock the slide/remove the magazine, clear the chamber completely, and insert a fresh magazine."
    },

    // --- PART 5: FUNDAMENTALS OF PISTOL SHOOTING (36-43) ---
    {
        id: 36,
        part: "Part 5: Marksmanship Fundamentals",
        type: "mc",
        question: "What are ALL FIVE Fundamentals of Pistol Shooting that must be performed with every shot?",
        options: [
            "Drawing, Stance, Holstering, Cleaning, and Storage",
            "Aiming, Hold Control, Breath Control, Trigger Control, and Follow-Through",
            "Loading, Unloading, Tapping, Racking, and Counting",
            "Running, Hiding, Fighting, Handcuffing, and Reporting"
        ],
        correctAnswer: "Aiming, Hold Control, Breath Control, Trigger Control, and Follow-Through",
        explanation: "The 5 Fundamentals of Pistol Shooting are Aiming, Hold Control, Breath Control, Trigger Control, and Follow-Through."
    },
    {
        id: 37,
        part: "Part 5: Marksmanship Fundamentals",
        type: "mc",
        question: "What are the TWO components of AIMING, and what phrase summarizes proper Sight Alignment?",
        options: [
            "Stance and Grip — 'Nose Over Toes'",
            "Sight Alignment and Sight Picture — 'Equal Height, Equal Light'",
            "Breath and Trigger — 'Tap and Rack'",
            "Lands and Grooves — 'Spin and Stabilize'"
        ],
        correctAnswer: "Sight Alignment and Sight Picture — 'Equal Height, Equal Light'",
        illustration: {
            type: "image",
            src: "assets/armed_les08_sight_alignment_front_focus.jpg",
            caption: "Sight Alignment: Top of front sight flush with rear sight ('Equal Height') and centered ('Equal Light')."
        },
        explanation: "Aiming comprises Sight Alignment ('Equal Height, Equal Light' between front and rear sights) and Sight Picture (placing aligned sights in proper relationship with the target)."
    },
    {
        id: 38,
        part: "Part 5: Marksmanship Fundamentals",
        type: "mc",
        question: "When aiming with traditional iron sights, where MUST your sharp visual focus be placed?",
        options: [
            "Sharply on the distant target bullseye",
            "Sharply on the rear sight notch",
            "Sharply on the FRONT SIGHT (leaving the target and rear sight slightly fuzzy)",
            "Closed eyes during ignition"
        ],
        correctAnswer: "Sharply on the FRONT SIGHT (leaving the target and rear sight slightly fuzzy)",
        illustration: {
            type: "image",
            src: "assets/armed_les08_sight_alignment_front_focus.jpg",
            caption: "Front Sight Focus: Crisp front sight post, slightly soft target and rear sight."
        },
        explanation: "Human eye optics can focus sharply at only one distance at a time; focusing sharply on the Front Sight ensures precise Sight Alignment."
    },
    {
        id: 39,
        part: "Part 5: Marksmanship Fundamentals",
        type: "mc",
        question: "What is the 'Arc (Arch) of Movement' in Hold Control, and how is it reduced over time?",
        options: [
            "The curved trajectory of an ejected brass casing",
            "The unavoidable natural motion/wobble of a pistol held extended in a shooting position—minimized by proper grip/hold control and decreased through consistent practice",
            "Swinging the muzzle up from the floor during an improper draw",
            "Bullet drop past 500 yards"
        ],
        correctAnswer: "The unavoidable natural motion/wobble of a pistol held extended in a shooting position—minimized by proper grip/hold control and decreased through consistent practice",
        illustration: {
            type: "image",
            src: "assets/armed_les08_hold_and_breath_control.jpg",
            caption: "Hold Control: Managing and shrinking your natural Arc of Movement."
        },
        explanation: "Every shooter has an unavoidable Arc of Movement when holding a pistol on target; a firm, proper grip and consistent practice shrink that arc."
    },
    {
        id: 40,
        part: "Part 5: Marksmanship Fundamentals",
        type: "mc",
        question: "According to Breath Control fundamentals, at what exact point in the breathing cycle should a precision shot be fired?",
        options: [
            "While inhaling rapidly at maximum chest expansion",
            "After holding your breath for 25 seconds until your shoulders tremble",
            "At the Natural Respiratory Pause (after taking a breath and exhaling naturally to the calm resting pause)",
            "While coughing or shouting"
        ],
        correctAnswer: "At the Natural Respiratory Pause (after taking a breath and exhaling naturally to the calm resting pause)",
        illustration: {
            type: "image",
            src: "assets/armed_les08_hold_and_breath_control.jpg",
            caption: "Breath Control: Fire smoothly during the calm Natural Respiratory Pause."
        },
        explanation: "Breaking the shot during the Natural Respiratory Pause eliminates vertical chest movement without inducing oxygen-starvation muscle tremors."
    },
    {
        id: 41,
        part: "Part 5: Marksmanship Fundamentals",
        type: "mc",
        question: "How should the index finger contact and press the trigger to achieve proper TRIGGER CONTROL?",
        options: [
            "Hook the second knuckle all the way through the guard and yank sideways",
            "Place the trigger between the fingertip and the first joint of the index finger, squeezing straight rearward in a smooth, continuous movement without disturbing sight alignment",
            "Slap the trigger rapidly from outside the trigger guard on every shot",
            "Use both index fingers stacked together inside the trigger guard"
        ],
        correctAnswer: "Place the trigger between the fingertip and the first joint of the index finger, squeezing straight rearward in a smooth, continuous movement without disturbing sight alignment",
        explanation: "Pressing straight to the rear in a smooth, continuous motion using the pad between the fingertip and first joint prevents pushing or pulling shots off target."
    },
    {
        id: 42,
        part: "Part 5: Marksmanship Fundamentals",
        type: "mc",
        question: "What is FOLLOW-THROUGH in pistol marksmanship?",
        options: [
            "Walking downrange immediately to inspect bullet holes while others are still shooting",
            "The continuation of applying all shooting fundamentals before, through, and immediately after the firing of the shot",
            "Throwing your hands upward to exaggerate recoil",
            "Dropping the pistol onto the shooting bench after the last shot"
        ],
        correctAnswer: "The continuation of applying all shooting fundamentals before, through, and immediately after the firing of the shot",
        explanation: "Follow-through integrates and maintains grip, sight focus, and smooth trigger control before, during, and immediately after ignition for rapid recovery and accurate follow-up shots."
    },
    {
        id: 43,
        part: "Part 5: Marksmanship Fundamentals",
        type: "mc",
        question: "Of all five shooting fundamentals, which TWO are identified in the Academy curriculum as the MOST IMPORTANT?",
        options: [
            "Breath Control and Stance Width",
            "Aiming (Sight Alignment & Sight Picture) and Trigger Control",
            "Holster Draw Speed and Reload Speed",
            "Grip Panel Texture and Barrel Length"
        ],
        correctAnswer: "Aiming (Sight Alignment & Sight Picture) and Trigger Control",
        explanation: "Aiming (Sight Alignment & Sight Picture) and Trigger Control are the two paramount fundamentals governing where every bullet strikes."
    },

    // --- PART 6: ILLINOIS DEADLY FORCE LAW, TAN CARD & RANGE QUALIFICATION (44-50) ---
    {
        id: 44,
        part: "Part 6: Law & Range Qualification",
        type: "scenario",
        question: "Under Illinois Criminal Code 720 ILCS 5/7-1, an armed security officer is justified in using force intended or likely to cause death or great bodily harm ONLY when:",
        options: [
            "A trespasser refuses to leave a parking lot and yells profanities at the guard",
            "The officer reasonably believes such force is necessary to prevent imminent death or great bodily harm to themselves or another person, or the commission of a violent Forcible Felony",
            "A shoplifter sprints across the street carrying $1,500 worth of electronics",
            "A client manager orders the officer to shoot out the tires of an unauthorized delivery van"
        ],
        correctAnswer: "The officer reasonably believes such force is necessary to prevent imminent death or great bodily harm to themselves or another person, or the commission of a violent Forcible Felony",
        illustration: {
            type: "image",
            src: "assets/armed_les09_forcible_felony_defense.jpg",
            caption: "720 ILCS 5/7-1(a) & 5/2-8: Deadly force is justified ONLY when reasonably necessary to prevent imminent death, great bodily harm, or an active violent Forcible Felony."
        },
        explanation: "Under 720 ILCS 5/7-1, deadly force is strictly restricted to preventing imminent death, great bodily harm, or a statutory Forcible Felony (720 ILCS 5/2-8)."
    },
    {
        id: 45,
        part: "Part 6: Law & Range Qualification",
        type: "scenario",
        question: "Which THREE credentials must an Illinois resident armed security officer hold and maintain to legally work an armed security post under 225 ILCS 447?",
        options: [
            "Driver's License, Hunting License, and Library Card",
            "Valid Illinois FOID Card, active IDFPR PERC Card, and active employer-specific IDFPR Firearm Control Card ('Tan Card')",
            "OSHA Forklift Card, CPR Card, and Passport",
            "Only a personal Concealed Carry License (CCL) with zero IDFPR registration"
        ],
        correctAnswer: "Valid Illinois FOID Card, active IDFPR PERC Card, and active employer-specific IDFPR Firearm Control Card ('Tan Card')",
        explanation: "Illinois armed security employment requires a valid FOID card, active PERC card (20-Hr Unarmed), and an active IDFPR Firearm Control Card ('Tan Card') issued through the employing licensed agency."
    },
    {
        id: 46,
        part: "Part 6: Law & Range Qualification",
        type: "scenario",
        question: "Under 225 ILCS 447/35-40, when may an armed security officer carry their duty firearm solely under the authority of an IDFPR Firearm Control Card ('Tan Card')?",
        options: [
            "24/7 anywhere in the United States, including off-duty bars and personal vacations",
            "ONLY while actually engaged in official armed duties on post, or while commuting directly between their residence and place of employment (within the statutory transit limit, not exceeding 1 hour each way)",
            "Whenever shopping off duty in plain clothes on weekends",
            "While lending the firearm to unlicensed coworkers"
        ],
        correctAnswer: "ONLY while actually engaged in official armed duties on post, or while commuting directly between their residence and place of employment (within the statutory transit limit, not exceeding 1 hour each way)",
        explanation: "A Tan Card alone is strictly an occupational credential authorizing carry on duty and during direct commute between home and work (within 1 hour each way). Officers who also hold a valid Illinois Concealed Carry License (CCL) do not have to return home first after a shift, provided they remove their security uniform and conceal the firearm under CCL rules."
    },
    {
        id: 47,
        part: "Part 6: Law & Range Qualification",
        type: "mc",
        question: "Which of the following violates mandatory Range Safety & Dress Code rules at Eagle Sports Range?",
        options: [
            "Wearing wrap-around eye protection and ear protection before entering the range bay",
            "Wearing open-toe sandals or a low-cut shirt, or attempting to clear a firearm malfunction on the range without Instructor permission and supervision",
            "Wearing closed-toe boots and a crew-neck shirt to block hot brass",
            "Keeping your finger off the trigger while awaiting the 'BEGIN FIRING' command"
        ],
        correctAnswer: "Wearing open-toe sandals or a low-cut shirt, or attempting to clear a firearm malfunction on the range without Instructor permission and supervision",
        explanation: "Open-toe shoes, low-cut shirts that catch hot 300°F brass, alcohol/drugs, missing PPE, and unsupervised malfunction clearing are strictly prohibited on the range."
    },
    {
        id: 48,
        part: "Part 6: Law & Range Qualification",
        type: "scenario",
        question: "During live-fire qualification on the range, your pistol fails to fire or you have a question. What are the exact 5 steps you MUST follow?",
        options: [
            "1. Turn around toward the Instructor, 2. Point the gun upward, 3. Pull the trigger again, 4. Remove ear protection, 5. Walk off the line",
            "1. Stop shooting, 2. Keep gun pointed downrange in a safe direction (Rule #1), 3. Take finger off trigger (Rule #2), 4. Raise your non-shooting hand, 5. Wait for Instructor assistance",
            "1. Field-strip the slide on the booth floor while neighboring shooters are firing",
            "1. Lay the loaded jammed gun pointing sideways toward Booth #3 and leave"
        ],
        correctAnswer: "1. Stop shooting, 2. Keep gun pointed downrange in a safe direction (Rule #1), 3. Take finger off trigger (Rule #2), 4. Raise your non-shooting hand, 5. Wait for Instructor assistance",
        explanation: "Never turn uprange with a firearm and never clear malfunctions unsupervised on the qualification line: Stop, keep pointed downrange, finger off trigger, raise non-shooting hand, and wait."
    },
    {
        id: 49,
        part: "Part 6: Law & Range Qualification",
        type: "mc",
        question: "On the qualification firing line, what action is performed upon the command 'LOAD'?",
        options: [
            "Immediately fire all 10 rounds as fast as possible",
            "Insert a 10-round loaded magazine into the pistol and charge (rack) the pistol, keeping muzzle pointed downrange and finger OFF the trigger until 'BEGIN FIRING'",
            "Disassemble the pistol on the bench",
            "Step behind the firing line and remove eye protection"
        ],
        correctAnswer: "Insert a 10-round loaded magazine into the pistol and charge (rack) the pistol, keeping muzzle pointed downrange and finger OFF the trigger until 'BEGIN FIRING'",
        explanation: "On 'LOAD', insert the 10-round magazine and charge the pistol while keeping muzzle pointed safely downrange and finger indexed along the frame until 'BEGIN FIRING' is given."
    },
    {
        id: 50,
        part: "Part 6: Law & Range Qualification",
        type: "mc",
        question: "What is the official 50-round Pistol Qualification passing score and exact yardage/hand breakdown?",
        options: [
            "Score 20/50 rounds all from 3 yards using two hands",
            "Score at least 35/50 rounds (70%) inside the scoring area across: 5 yards (10 rounds two-hand, 10 rounds right-hand, 10 rounds left-hand), 7 yards (10 rounds two-hand), and 10 yards (10 rounds two-hand)",
            "Score 48/50 rounds from 25 yards using one hand only",
            "Score 35/50 rounds across 10, 20, 30, 40, and 50 yards (which is the Rifle/Shotgun course, not Pistol)"
        ],
        correctAnswer: "Score at least 35/50 rounds (70%) inside the scoring area across: 5 yards (10 rounds two-hand, 10 rounds right-hand, 10 rounds left-hand), 7 yards (10 rounds two-hand), and 10 yards (10 rounds two-hand)",
        illustration: {
            type: "image",
            src: "assets/armed_les10_pistol_50rd_qualification.jpg",
            caption: "Official Pistol Qualification Standard: 35/50 (70%) across 5, 7, and 10 yards."
        },
        explanation: "Pistol Qualification requires 35/50 (70%) inside the scoring area: 5 yds (10 two-hand, 10 right-hand, 10 left-hand), 7 yds (10 two-hand), and 10 yds (10 two-hand)."
    }
];

if (typeof window !== 'undefined') {
    window.COURSE_META = COURSE_META;
    window.LESSONS_DATA = LESSONS_DATA;
    window.EXAM_QUESTIONS = EXAM_QUESTIONS;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { COURSE_META, LESSONS_DATA, EXAM_QUESTIONS };
}
