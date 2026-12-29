// ============================================================
// gameData.js — 11.1 · 1776: The Question That Started Everything
// Slug: founding-11r  ·  Multi-protagonist (Crossroads)
//
// TRANSCRIBED VERBATIM from briefs/brief_founding-11r.js (no paraphrase).
// Provenance / authoring notes (not runtime):
//   status: "LOCKED — all four protagonists verified and signed; Washington confirmed as economic-engine seat. Ready for Phase 2."
//   mission: "A civic-formation game. Students inhabit documented people confronting the hardest problem in self-government: getting self-interested factions to act together. The transferable pattern is collective action and faction — a pattern students still see operating in their own world. The game teaches the pattern STRUCTURALLY and never names a contemporary side; the student supplies the modern rhyme themselves."
//   portablePattern: "People who share a goal still struggle to unite, because unity means surrendering some self-interest — and someone always pays a cost for the union that results. (Faction / collective action.)"
//   protagonists (roleId → realness verification):
//     franklin = Benjamin Franklin — YES — documented. Architect of the Albany Plan of Union (1754), author of 'Join, or Die'; delegate to the Second Continental Congress; signer of the Declaration. Public domain portraiture abundant (LOC).
//     speculator = George Washington — YES — documented and airtight. Virginia land surveyor from his teens; held tens of thousands of western acres through the Ohio Company and military bounty warrants; wrote privately that the Proclamation Line of 1763 was 'a temporary expedient' he expected to be removed, and kept agents scouting western land while the Line was in force. Abundant public-domain portraiture (LOC). Sourcing from his own correspondence.
//     hutchinson = Thomas Hutchinson — YES — documented. Royal Lieutenant Governor and then Governor of Massachusetts; principled Loyalist whose home was destroyed by a Stamp Act mob in 1765. Extensively documented; his letters survive.
//     brant = Joseph Brant (Thayendanegea) — YES — documented. Mohawk leader, Haudenosaunee (Iroquois Confederacy); educated, literate, chose alliance with the Crown in part because British policy (the Proclamation Line) checked colonial expansion onto Haudenosaunee land. Documented portraiture exists.
//   images backlog (text-first ship; art retrofits via gameData edit):
//     hero: "founding-11r_hero.png — Gemini: the 'Join, or Die' snake woodcut world; a colonial printing press, candlelight, ink and type (atmosphere only)"
//     backdrop "ch1 — Albany, a colonial council chamber, 1754, tense negotiation (no faces)"
//     backdrop "ch2 — the Appalachian frontier at the Proclamation Line, wilderness beyond a survey marker"
//     backdrop "ch3 — a Boston street at night, a governor's house, torchlight, unrest implied (no crowd faces)"
//     backdrop "ch4 — the Mohawk Valley, Haudenosaunee land, forest and river, contested frontier"
//     backdrop "ch5 — Independence Hall interior, empty delegate chairs, Philadelphia 1775"
//     backdrop "ch6 — a candlelit drafting table, quill, the Declaration parchment (no figures)"
//     backdrop "ch7 — a colonial assembly hall, thirteen empty chairs, a fragile union implied"
//     portraits: "Franklin, Washington, Hutchinson, Brant — all documented with strong public-domain portraits (LOC/Wikimedia). Generate in house style OR use archival PD portraits. Washington: consider depicting the younger surveyor/planter, not the presidential icon, to match the chapter's framing."
// ============================================================

export const game = {
  "meta": {
    "slug": "founding-11r",
    "standard": "11.1",
    "title": "1776",
    "subtitle": "The Question That Started Everything",
    "accent": "#7B3F00",
    "period": "1754–1781",
    "saveKey": "flashpoint_1776",
    "subdomain": "founding.flashpointhistory.com",
    "standardsLine": "11.1",
    "format": "Multi-protagonist (Crossroads) · 7 chapters · 2 decisions each",
    "deck": "In an age when no one knew a nation would result, thirteen colonies with thirteen sets of interests had to decide whether — and how — to stand together. Why is unity so hard for people who share a cause, and what does it cost when they finally achieve it?",
    "tagline": "Can people who share a cause actually stand together?",
    "roles": [
      "Benjamin Franklin",
      "George Washington",
      "Thomas Hutchinson",
      "Joseph Brant (Thayendanegea)"
    ]
  },
  "meters": {
    "init": {
      "Unity": 2,
      "Interest": 3,
      "Liberty": 3
    },
    "max": 5,
    "config": [
      {
        "key": "Unity",
        "label": "Unity",
        "color": "#C17700",
        "note": "Are your choices building cooperation across factions, or deepening the fracture?"
      },
      {
        "key": "Interest",
        "label": "Interest",
        "color": "#BD5B3A",
        "note": "Are you serving your own stake, or subordinating it to a common good?"
      },
      {
        "key": "Liberty",
        "label": "Liberty",
        "color": "#3E9B68",
        "note": "Whose freedom expands, and whose contracts, as a result of your choice?"
      }
    ]
  },
  "images": {
    "hero": "backdrops/hero.webp",
    "chapterBackdrops": { "1": "backdrops/ch1.webp", "2": "backdrops/ch2.webp", "3": "backdrops/ch3.webp", "4": "backdrops/ch4.webp", "5": "backdrops/ch5.webp", "6": "backdrops/ch6.webp", "7": "backdrops/ch7.webp" },
    "portraits": { "franklin": "portraits/franklin.webp", "speculator": "portraits/washington.webp", "hutchinson": "portraits/hutchinson.webp", "brant": "portraits/brant.webp" },
    "portraitCredits": { "franklin": "Benjamin Franklin, by David Martin, 1767. White House Collection, 1962.187.1.", "speculator": "George Washington, by Charles Willson Peale, 1772. Washington and Lee University, U1897.1.1.", "hutchinson": "Thomas Hutchinson, by Edward Truman, 1741. Massachusetts Historical Society, Artwork 01.135.", "brant": "Joseph Brant (Thayendanegea), by George Romney, 1776. National Gallery of Canada, 8005." },
    "inserts": {}
  },
  "chapters": [
    {
      "id": 1,
      "roleId": "franklin",
      "title": "Join, or Die",
      "subtitle": "Albany, Province of New York · 1754",
      "accentColor": "#7B3F00",
      "role": "Benjamin Franklin, delegate at the Albany Congress, proposing a plan to unite the colonies for common defense.",
      "setting": "Albany, Province of New York",
      "years": "1754",
      "quote": "Join, or Die.",
      "quoteSource": "Benjamin Franklin, Pennsylvania Gazette, 1754",
      "context": [
        "You are Benjamin Franklin. War with France looms on the frontier, and the colonies stand dangerously divided — each guarding its own charter, its own trade, its own border. You have come to Albany with a radical proposal: a Grand Council, drawn from all the colonies, empowered to act together for the common defense. You have even printed a cartoon — a snake cut into pieces, each a colony, above three words: JOIN, or DIE. But the colonies you would save are jealous of every inch of their independence, and the Crown is wary of colonies that learn to act as one."
      ],
      "decisions": [
        {
          "year": "1754",
          "situation": "The delegates are willing to discuss defense, but your Grand Council would require each colony to surrender some authority to a body it cannot fully control. The Massachusetts and Pennsylvania delegates bristle at the loss of their assemblies' power.",
          "question": "How hard do you push for a true union?",
          "options": [
            {
              "label": "A",
              "text": "Push for the full Grand Council",
              "consequence": "You argue that half-measures will fail — only a body with real power can act. The delegates at Albany actually approve your plan. But you have asked colonies to give up authority they treasure, and you sense already that their home assemblies will never ratify what their delegates just signed.",
              "meters": {
                "Unity": 2,
                "Interest": -1
              }
            },
            {
              "label": "B",
              "text": "Water it down to keep everyone at the table",
              "consequence": "You soften the plan, leaving each colony more of its independence, hoping a weaker union is better than none. The delegates are more comfortable — but you have built a union so light it may not hold weight when the first real strain comes.",
              "meters": {
                "Unity": 1,
                "Interest": 1
              }
            }
          ],
          "hooks": "Foreshadows the exact weakness that will define the Articles of Confederation in Ch. 7 — union vs. surrendered authority."
        },
        {
          "year": "1754",
          "situation": "Word comes that the colonial assemblies are rejecting the Albany Plan one by one — they will not surrender the authority it requires. The plan is dying. You could spend your remaining influence fighting for it, or accept the defeat and preserve your standing for the battles ahead.",
          "question": "What do you do as the union collapses?",
          "options": [
            {
              "label": "A",
              "text": "Fight for the plan to the end",
              "consequence": "You argue until the last, and you lose. The plan is dead. But every delegate now knows your name and your vision of union — a seed planted twenty years before it will flower. You have spent standing for a cause that failed, and learned how deep the colonies' distrust of one another runs.",
              "meters": {
                "Unity": 1,
                "Interest": -1
              }
            },
            {
              "label": "B",
              "text": "Accept the defeat and note the lesson",
              "consequence": "You let the plan die quietly and record what it taught you: that the colonies fear each other nearly as much as any enemy. You keep your influence intact — but the moment for union has passed, and the frontier will burn without it.",
              "meters": {
                "Unity": -1,
                "Interest": 1
              }
            }
          ],
          "hooks": null
        }
      ],
      "hingeQuestion": {
        "question": "Franklin's union failed in 1754 not because the colonies disagreed on the goal — they all wanted to be safe — but because uniting meant giving something up. Why is it so hard for people who agree on a goal to actually cooperate to reach it?",
        "reflection": true,
        "prediction": false
      }
    },
    {
      "id": 2,
      "roleId": "speculator",
      "title": "The Line on the Map",
      "subtitle": "Mount Vernon and the Virginia House of Burgesses · 1763–1769",
      "accentColor": "#7B3F00",
      "role": "George Washington — Virginia gentleman, war hero, and one of the colonies' largest western land speculators — watching the Crown close the frontier his fortune is built on.",
      "setting": "Mount Vernon and the Virginia House of Burgesses",
      "years": "1763–1769",
      "quote": "I can never look upon that Proclamation in any other light... than as a temporary expedient to quiet the Minds of the Indians.",
      "quoteSource": "George Washington, private letter, 1767",
      "context": [
        "You are George Washington. Before you are a general or a president, you are a Virginia planter, a surveyor since boyhood, and a man whose wealth is bound up in western land — tens of thousands of acres claimed through the Ohio Company and promised for your service in the last war. Then the King draws a line. The Proclamation of 1763 forbids settlement west of the Appalachians, reserving it for Native nations — and freezing the very lands you gambled your fortune on. You are a loyal subject of the Crown. You are also a man watching the King's pen erase your future. The country will one day carve your face in marble. Right now, you are simply furious about a line on a map."
      ],
      "decisions": [
        {
          "year": "1767",
          "situation": "The Proclamation Line makes your western claims legally worthless. But you are certain the Line is temporary, and enforcement is thin. You could respect the Crown's law and wait — or quietly send agents west to secure the best land now, before the Line is lifted and everyone rushes in.",
          "question": "Do you honor the King's line, or quietly move on the land anyway?",
          "options": [
            {
              "label": "A",
              "text": "Send agents west despite the Line",
              "consequence": "You instruct a trusted surveyor to scout and stake the finest western tracts, keeping it quiet. Your fortune has a future again — but you have set your private interest against the Crown's own law, and against the Native nations the Line was meant to protect. You still call yourself a loyal subject. You are also learning how it feels when the King's rules cost you personally.",
              "meters": {
                "Interest": 2,
                "Liberty": -1
              }
            },
            {
              "label": "B",
              "text": "Respect the Line and wait it out lawfully",
              "consequence": "You hold to the law and press for the Line's removal through proper channels — petitions, influence, patience. You keep faith with the Crown. But your capital sits frozen behind the mountains, and each year the King's authority feels a little less like protection and a little more like a leash on a free man.",
              "meters": {
                "Interest": -1,
                "Unity": 1
              }
            }
          ],
          "hooks": "Plants the economic root of rebellion in the most recognizable Founder — self-interest and principle pointing the same direction, inseparable. Disrupts the marble-statue myth honestly."
        },
        {
          "year": "1769",
          "situation": "Parliament's taxes are mounting, and Virginia's gentry — you among them — are organizing a boycott of British goods. Non-importation serves your interests as a planter squeezed by debt to British merchants, and it aligns you with the growing resistance. But it also means publicly defying the Crown you still serve.",
          "question": "Do you lead Virginia's resistance to British trade?",
          "options": [
            {
              "label": "A",
              "text": "Champion the boycott of British goods",
              "consequence": "You help draft and lead Virginia's non-importation agreement. It serves your interest as an indebted planter and it feels like principle — and both are true at once, impossible to fully separate. You are becoming a leader of resistance, and you can no longer tell where the gentleman's grievance ends and the patriot's conviction begins.",
              "meters": {
                "Unity": 1,
                "Interest": 1
              }
            },
            {
              "label": "B",
              "text": "Stay a loyal, quiet subject",
              "consequence": "You hold back, unwilling to lend your name and standing to open defiance of the Crown. You preserve your respectability and your loyalty — but the resistance gathers around men willing to lead it, and the moment, and the movement, form without you.",
              "meters": {
                "Unity": -1,
                "Interest": -1
              }
            }
          ],
          "hooks": null
        }
      ],
      "hingeQuestion": {
        "question": "Washington's turn against the Crown wasn't only about liberty — it began, in part, with a line that cost him land and money, though he believed in the cause too. When someone we admire acts, how often is 'principle' and 'interest' impossible to separate — and does a mixed motive make the action any less right?",
        "reflection": true,
        "prediction": false
      }
    },
    {
      "id": 3,
      "roleId": "hutchinson",
      "title": "The Governor's House",
      "subtitle": "Boston, Massachusetts · 1765–1770",
      "accentColor": "#7B3F00",
      "role": "Thomas Hutchinson, Lieutenant Governor of Massachusetts, defending lawful order against a rising rebellion he believes is reckless.",
      "setting": "Boston, Massachusetts",
      "years": "1765–1770",
      "quote": "",
      "quoteSource": "",
      "context": [
        "You are Thomas Hutchinson — Boston-born, Massachusetts to your bones, and a servant of the Crown. You have watched the resistance to Parliament curdle into something you cannot support: mobs in the streets, effigies in the trees, the rule of law giving way to the rule of the crowd. You believe deeply that grievances should be answered through lawful means, that liberty without order is just violence with a flag. In 1765, a Stamp Act mob will destroy your home, tearing it apart board by board — because you enforced the law. You are the voice history rarely lets students hear: a thoughtful person who looked at revolution and chose the Crown."
      ],
      "decisions": [
        {
          "year": "1765",
          "situation": "The Stamp Act has enflamed Boston. A crowd is gathering, and word reaches you that your own home may be a target because you upheld the law. You could stand publicly for order and enforcement, or step back and let the fury spend itself.",
          "question": "Do you stand for the law as the mob turns toward you?",
          "options": [
            {
              "label": "A",
              "text": "Stand firmly for lawful order",
              "consequence": "You defend enforcement of the King's law and refuse to bend to the crowd. That night, the mob destroys your house — your books, your papers, your family's home, gone. You have kept your principles and paid brutally for them, and you are more certain than ever that this movement is not liberty but lawlessness.",
              "meters": {
                "Unity": -1,
                "Liberty": -1
              }
            },
            {
              "label": "B",
              "text": "Step back to avoid inflaming the crowd",
              "consequence": "You lower your profile and let the anger crest without you. Your home is spared, for now. But you have let the crowd sense that intimidation works — and you wonder whether you have preserved order or simply postponed its collapse.",
              "meters": {
                "Unity": 1,
                "Interest": 1
              }
            }
          ],
          "hooks": null
        },
        {
          "year": "1770",
          "situation": "Blood has been spilled in the Boston Massacre. The city wants the British soldiers hanged. As a man of law, you know a fair trial might acquit them — and that defending their right to one will make you hated. John Adams, a Patriot, is willing to defend them precisely because the law demands it.",
          "question": "Do you insist on a fair trial for the soldiers?",
          "options": [
            {
              "label": "A",
              "text": "Uphold the soldiers' right to a fair trial",
              "consequence": "You stand for due process even for hated men, and the trials proceed fairly — most soldiers are acquitted. You have defended the rule of law at the cost of your standing with a furious public. It is your deepest conviction: that the law must protect even the people we despise, or it protects no one.",
              "meters": {
                "Liberty": 2,
                "Unity": -1
              }
            },
            {
              "label": "B",
              "text": "Let the public fury take its course",
              "consequence": "You decline to spend your ruined standing shielding British soldiers, and let the prosecution ride the public rage. It is politically safer — but you have let the crowd's anger, not the law, decide a man's fate, and you know it.",
              "meters": {
                "Liberty": -1,
                "Interest": 1
              }
            }
          ],
          "hooks": "The 'fair trial for people we despise' beat is a durable civic pattern students will meet again."
        }
      ],
      "hingeQuestion": {
        "question": "Hutchinson wasn't a villain — he believed liberty without law was just mob rule, and he lost his home for saying so. When a cause you believe is right starts breaking the rules to win, how do you tell the difference between courage and lawlessness?",
        "reflection": true,
        "prediction": false
      }
    },
    {
      "id": 4,
      "roleId": "brant",
      "title": "The Land the Line Protected",
      "subtitle": "Haudenosaunee (Iroquois) territory, the Mohawk Valley · 1775–1777",
      "accentColor": "#7B3F00",
      "role": "Joseph Brant (Thayendanegea), a young Mohawk war leader and interpreter, weighing which side's promises to trust as the war comes to Haudenosaunee land.",
      "setting": "Haudenosaunee (Iroquois) territory, the Mohawk Valley",
      "years": "1775–1777",
      "quote": "",
      "quoteSource": "",
      "context": [
        "You are Thayendanegea — Joseph Brant — Mohawk, of the Haudenosaunee Confederacy. You are literate, mission-educated, and clear-eyed about a truth the colonists prefer to ignore: the land they call 'the frontier' is your nation's home. The King's Proclamation Line of 1763 is the one thing standing between your people and the flood of settlers and speculators pressing west. Now the colonists have united against the King, and their war has reached the Mohawk Valley — and their unity terrifies you, because a united colonial front means an unstoppable one, pushing onto Haudenosaunee land. Both sides make promises. You must decide whose promises are worth less."
      ],
      "decisions": [
        {
          "year": "1775",
          "situation": "Colonial settlers keep crossing the Proclamation Line onto Haudenosaunee land, and colonial unity is making them bolder. The Crown claims to protect the Line; the colonists claim their new cause is about liberty. Neither has kept faith before. You must decide where your people's safety lies.",
          "question": "Which power do you judge the lesser threat to your people?",
          "options": [
            {
              "label": "A",
              "text": "Trust the Crown and the Line",
              "consequence": "You judge that the King's Line, however weakly enforced, is the only barrier the colonists respect at all — and that colonial 'liberty' has always meant liberty to take your land. You lean toward the Crown. You have chosen the lesser of two broken promises, with no illusion that it is a good one.",
              "meters": {
                "Liberty": 1,
                "Unity": -1
              }
            },
            {
              "label": "B",
              "text": "Stay neutral and play the sides against each other",
              "consequence": "You refuse to commit, keeping the Confederacy's options open and both powers uncertain of you. It preserves your freedom of action — but a divided, hesitant Confederacy may be swept aside by whichever side wins, and you know unity has always been your people's strength too.",
              "meters": {
                "Interest": 1,
                "Unity": -1
              }
            }
          ],
          "hooks": "Mirrors the unity theme from the OTHER side — the Haudenosaunee Confederacy was itself a union, now strained by the same pressures."
        },
        {
          "year": "1777",
          "situation": "The Confederacy itself is dividing over which side to back — the same unity problem the colonists face, now inside your own alliance. You could fight to hold the Confederacy together behind one choice, or accept that its nations will decide separately.",
          "question": "Do you fight to keep the Confederacy united?",
          "options": [
            {
              "label": "A",
              "text": "Fight to hold the Confederacy together",
              "consequence": "You argue that the Haudenosaunee are only strong as one, and strain to hold six nations to a single path. It is the same battle Franklin lost at Albany — and you find, as he did, that shared danger does not guarantee shared action. Unity is as hard to hold in your council as in theirs.",
              "meters": {
                "Unity": 2,
                "Interest": -1
              }
            },
            {
              "label": "B",
              "text": "Let each nation choose its own path",
              "consequence": "You accept that each nation will decide for itself. It honors their independence — but a Confederacy that cannot act as one may not survive what is coming, and you feel the same fracture the colonists feel, from the inside.",
              "meters": {
                "Unity": -1,
                "Liberty": -1
              }
            }
          ],
          "hooks": null
        }
      ],
      "hingeQuestion": {
        "question": "For Brant, the colonists' growing unity wasn't hope — it was a threat, because their union meant his people's loss. When a group unites around a promise, who gets left out of that promise — and how do you decide whether a union is worth its cost to others?",
        "reflection": true,
        "prediction": false
      }
    },
    {
      "id": 5,
      "roleId": "franklin",
      "title": "The Room Where They Argue",
      "subtitle": "Philadelphia — the Second Continental Congress · 1775",
      "accentColor": "#7B3F00",
      "role": "Benjamin Franklin, home from London in May 1775, now in the Second Continental Congress trying to forge the union he failed to build at Albany.",
      "setting": "Philadelphia — the Second Continental Congress",
      "years": "1775",
      "quote": "We must, indeed, all hang together, or most assuredly we shall all hang separately.",
      "quoteSource": "attributed to Benjamin Franklin, 1776",
      "context": [
        "You are Benjamin Franklin again, twenty years older and just home from London, where you watched the last hope of reconciliation die. Now you sit in a Congress attempting the very thing that failed at Albany: union. But it is harder now. The delegates distrust each other — a Virginia planter and a Boston merchant share a continent and almost nothing else. Some want independence; many still hope to reconcile; all guard their colony's interests. You have spent your life learning how hard this is. Now you must actually do it."
      ],
      "decisions": [
        {
          "year": "1775",
          "situation": "The Congress is split between those pushing toward independence and those desperate to reconcile with the Crown. Forcing the issue could shatter the fragile cooperation you've built; delaying could waste the moment. The union you failed to make in 1754 is within reach — or could collapse again.",
          "question": "Do you press the divided Congress toward a decision?",
          "options": [
            {
              "label": "A",
              "text": "Hold the coalition together, even slowly",
              "consequence": "You work the room, trading, waiting, letting the reluctant come along at their own pace rather than forcing a split. It is agonizingly slow — but the union holds. You have learned from Albany: a union pushed too hard breaks. This time you bend it into being.",
              "meters": {
                "Unity": 2,
                "Interest": -1
              }
            },
            {
              "label": "B",
              "text": "Force the question and dare them to choose",
              "consequence": "You push for a decisive break now, forcing the hesitant to commit. Some rally — but others harden against being rushed, and the coalition cracks along the old fault lines. You have the clarity you wanted and less unity than you needed.",
              "meters": {
                "Unity": -1,
                "Liberty": 1
              }
            }
          ],
          "hooks": null
        },
        {
          "year": "1775",
          "situation": "In July 1775 you bring Congress a plan you have carried since Albany: a lasting union of the colonies, with a Congress that can act for all of them. Many delegates still hope the King will make peace. A permanent union sounds like independence before most of them are ready to say the word.",
          "question": "Do you put your plan of union on the record?",
          "options": [
            {
              "label": "A",
              "text": "Read the plan to Congress now",
              "consequence": "You read it aloud. Congress lets you, on one condition: it stays out of the official record. Most delegates aren't ready to talk about a permanent union while they still hope for peace with the King. But the idea is in the room now, and a year from now Congress will need a plan of union after all.",
              "meters": {
                "Liberty": 1,
                "Unity": -1
              }
            },
            {
              "label": "B",
              "text": "Hold the plan until the moderates are ready",
              "consequence": "You keep the plan in your pocket and let the moderates make one more try for peace. You keep their trust, and you lose a little time. When Congress finally needs a plan of union, it will have to build one in a hurry.",
              "meters": {
                "Unity": 1,
                "Liberty": -1
              }
            }
          ],
          "hooks": "Franklin's July 1775 plan of union, kept off the record, foreshadows the Articles in Ch 7."
        }
      ],
      "hingeQuestion": {
        "question": "In 1775, Congress wasn't ready to make the union permanent while many delegates still hoped for peace with the King. When is it wise to wait until others are ready, and when does waiting cost you the moment?",
        "reflection": true,
        "prediction": false
      }
    },
    {
      "id": 6,
      "roleId": "franklin",
      "title": "All Men Are Created Equal",
      "subtitle": "Philadelphia — the drafting of the Declaration · 1776",
      "accentColor": "#7B3F00",
      "role": "Benjamin Franklin, helping shape the Declaration — a promise of liberty made by a union that isn't ready to keep it for everyone.",
      "setting": "Philadelphia — the drafting of the Declaration",
      "years": "1776",
      "quote": "We hold these truths to be self-evident, that all men are created equal.",
      "quoteSource": "Declaration of Independence, 1776",
      "context": [
        "You are Benjamin Franklin, editing the document that will announce a new nation to the world. Jefferson has written words that will outlive all of you: that all men are created equal, endowed with unalienable rights. You believe those words. You also know this promise leaves out the half million people enslaved in these colonies, Brant's people and their land, the Loyalists, the women, the poor. The Declaration is the most powerful promise ever written — and everyone in the room knows it will not be kept for everyone. The question is what to do with a promise you cannot yet fulfill."
      ],
      "decisions": [
        {
          "year": "1776",
          "situation": "Jefferson's draft includes a passage condemning the King for the slave trade — a clause the Southern colonies will never accept. Keeping it honors the Declaration's own principle; cutting it preserves the union that makes independence possible.",
          "question": "Do you keep the anti-slavery passage?",
          "options": [
            {
              "label": "A",
              "text": "Cut the passage to hold the union",
              "consequence": "The clause is struck. The Declaration proclaims that all men are created equal while the union it announces keeps men enslaved — the contradiction written in at the moment of birth. You have chosen the union that exists, and handed the unkept promise to every generation that follows to try to make good.",
              "meters": {
                "Unity": 2,
                "Liberty": -2
              }
            },
            {
              "label": "B",
              "text": "Fight to keep it and risk the union",
              "consequence": "You fight for the passage. It is right — and it threatens the fragile agreement that independence depends on. You are learning the cruelest lesson of union: that the coalition strong enough to break from a king was too divided to free the people it enslaved.",
              "meters": {
                "Liberty": 1,
                "Unity": -2
              }
            }
          ],
          "hooks": null
        },
        {
          "year": "1776",
          "situation": "The Declaration will make a promise — 'all men are created equal' — that the nation cannot presently keep. You could frame it as a description of what already is, or as a standard the nation must forever be measured against and grow toward.",
          "question": "What kind of promise is the Declaration making?",
          "options": [
            {
              "label": "A",
              "text": "A standard to be lived up to over time",
              "consequence": "You understand the words as a promise made to the future — a measuring stick the nation has just handed to everyone it left out. The enslaved, Brant's nation, women, the poor — all can now hold the country to its own words. The promise is unkept, but it is written down, and that changes everything.",
              "meters": {
                "Liberty": 2,
                "Unity": 1
              }
            },
            {
              "label": "B",
              "text": "A description of the men already in the room",
              "consequence": "You treat the words as applying to men like those present — propertied, free, white. It is the honest reading of what the signers mostly meant. But you sense the words are bigger than their authors' intent, and that others will one day use them against the very limits you're drawing now.",
              "meters": {
                "Liberty": -1,
                "Interest": 1
              }
            }
          ],
          "hooks": "The 'promise as standard vs. description' choice is the seed of every later civil-rights game. Deliberate cross-unit rhyme."
        }
      ],
      "hingeQuestion": {
        "question": "The Declaration promised equality that the country would spend the next 250 years fighting to deliver — a promise still unfinished. Is a promise you can't yet keep worth making? And who inherits the job of keeping it?",
        "reflection": true,
        "prediction": false
      }
    },
    {
      "id": 7,
      "roleId": "franklin",
      "title": "The Weak Bond",
      "subtitle": "Paris — the American mission to France · 1777–1781",
      "accentColor": "#7B3F00",
      "role": "Benjamin Franklin in Paris, winning France's help for a union so fearful of central power that it can't pay its own way.",
      "setting": "Paris — the American mission to France",
      "years": "1777–1781",
      "quote": "",
      "quoteSource": "",
      "context": [
        "You are in Paris, three thousand miles from the union you serve. After Albany's failure, after twenty years, the thirteen states have finally agreed to bind themselves together — in the Articles of Confederation. But look at what they built. Having just fought a king for taking too much power, the states have created a central government almost too weak to function: no power to tax, no power to enforce, thirteen states still guarding their sovereignty like the day they refused you at Albany. Now you must ask a foreign king to bet on it. The question is whether the bond will hold — or whether it proves, again, how hard it is for people who share a cause to truly stand together."
      ],
      "decisions": [
        {
          "year": "1777",
          "situation": "You've been in Paris since December 1776, asking France to help the American war. Back home, Congress has just approved the Articles of Confederation and sent them to the states. Under the Articles, Congress can't tax anyone. It can only ask the states for money, so it is fighting the war with paper money and with whatever it can borrow, and much of that borrowing will have to come from France. In early December 1777, news of the American victory at Saratoga reaches Paris, and the French begin to talk seriously about an alliance. The French want to know whether the Americans will hold together and keep fighting, or make peace with Britain.",
          "question": "What do you tell the French about the union you represent?",
          "options": [
            {
              "label": "A",
              "text": "Promise them it's stronger than it looks",
              "consequence": "You talk up the union's strength. France signs an alliance with the United States in February 1778, and the loans begin. But you've promised more than this Congress can deliver. A government that can't tax can't repay, and every loan you win is a debt the weak bond will have to answer for.",
              "meters": {
                "Unity": 1,
                "Interest": -1
              }
            },
            {
              "label": "B",
              "text": "Be honest that it's weak, and ask for help anyway",
              "consequence": "You tell them plainly: Congress can only ask, not collect, so it needs its friends. France signs the alliance in February 1778 anyway, because it wants Britain beaten. You've kept your word honest, and you know exactly what you're borrowing against: a union too weak to pay its own way.",
              "meters": {
                "Unity": 1,
                "Interest": 1
              }
            }
          ],
          "hooks": "Explicit setup for 11.2 — the weakness of the Articles is the problem the Constitutional Convention exists to solve."
        },
        {
          "year": "1781",
          "situation": "On March 1, 1781, Maryland, the last state to hold out, signs the Articles, and the union is official at last. Congress still can't tax. For years it has been drawing bills of exchange on you in Paris, often without first knowing whether you have the money, and you've had to get most of it from the French government. You are 75, and you've asked Congress to let you retire. Before you close this chapter of your life, you must decide how to hand this fragile, unfinished union to the generation that comes next.",
          "question": "How do you pass on the union you've built?",
          "options": [
            {
              "label": "A",
              "text": "As an unfinished problem for the next generation",
              "consequence": "You hand it forward honestly: a union achieved but not yet made to work, a promise declared but not yet kept, a problem — how do self-interested people truly unite? — that each generation will have to solve again. You are not leaving them a finished nation. You are leaving them the same question you carried from Albany, and the tools to keep working on it.",
              "meters": {
                "Unity": 1,
                "Liberty": 1
              }
            },
            {
              "label": "B",
              "text": "As a finished triumph to be preserved",
              "consequence": "You frame the union as a completed achievement to be guarded and preserved. It inspires pride — but it also tempts the next generation to treat a fragile, flawed union as sacred and finished, rather than as unfinished work. You wonder if you've done them a favor or a disservice.",
              "meters": {
                "Unity": -1,
                "Interest": 1
              }
            }
          ],
          "hooks": "The closing FORWARD-PREDICTION beat. Hands the student the through-line into 11.2 and the whole year."
        }
      ],
      "hingeQuestion": {
        "question": "PREDICTION — The states united at last, but into a bond so weak many feared it would break at the first real crisis. Based on everything you've just lived through, predict: what happens when this fragile union faces its first serious test? Write your prediction now — you'll return to it when you reach the next era.",
        "reflection": true,
        "prediction": true
      }
    }
  ],
  "verdicts": [
    {
      "meter": "Unity",
      "title": "The Unifier",
      "subtitle": "High Unity",
      "color": "#C17700",
      "description": "You spent yourself building cooperation across factions that had every reason to distrust each other. Like Franklin, you learned that union is never free — it is bought with surrendered interest and, too often, with someone else's liberty. You held people together. Now the harder question: was the union you built just?"
    },
    {
      "meter": "Interest",
      "title": "The Realist",
      "subtitle": "High Interest",
      "color": "#BD5B3A",
      "description": "You protected your own stake and your people's, refusing to sacrifice yourself for a union whose costs others would pay. You saw clearly that 'the common good' often means 'my good, dressed up' — and you were not wrong. But a nation of pure self-interest is no nation at all, and you may have preserved yourself at the cost of something larger."
    },
    {
      "meter": "Liberty",
      "title": "The Conscience",
      "subtitle": "High Liberty",
      "color": "#3E9B68",
      "description": "You would not build union on the backs of the excluded — the enslaved, Brant's people, the voiceless. You kept faith with the promise of equality even when it cost you the union. History will vindicate your principle and question your timing, and both may be fair. The unfinished promise you protected is now everyone's to keep."
    }
  ]
}

export default game
