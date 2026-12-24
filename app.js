const FH1 = {
  label: "Fear & Hunger",
  starts: [
    { id: "cahara", name: "Cahara", role: "Mercenary", soul: "Endless soul (Endless skill tree)", gear: "Scimitar, Leather vest. 3 Torch + 2 Lucky coin if main character. Stats 30 Atk / 16 Def / 16 MAtk / 16 MDef / 10 Agi / 32 Luck.", limits: "Any weapon except Dagger and Skeletal arm; no armor limits. Can be a Marriage and a Marriage (Fusion). Cannot be sacrificed at ritual circles.", skipGain: "Skipping the intro gives Lockpicking and Escape plan.", picks: "Avoid-everything line: Become a burglar (Lockpicking), Abandon your comrades (Escape plan), Rush straight to the mission (Dash). Cahara needs only one choice for Dash. Beginner-friendly per the GameFAQs guide." },
    { id: "darce", name: "D'arce", role: "Holy knight", soul: "Domination soul (Domination skill tree)", gear: "Intro choice sets the kit. Skipping gives Long sword, Eagle crest shield, Plate mail. Stats 30 / 16 / 16 / 16 / 10 / 32.", limits: "Any weapon except Dagger and Skeletal arm; no armor limits. Can be a Marriage but refuses Fusion. Cannot be sacrificed.", skipGain: "Skipping the intro gives Long sword, Eagle crest shield, Plate mail, plus Fast attack and Defence stance.", picks: "Do not skip. Wiki best-start line: dodge the sword (Fast stance), Break ties with family (enables Dash), Spearhead the assault (Iron spear, Iron cuirass, Arm guards) or Take the rear (Long sword, Eagle crest shield, Plate mail, Leg guards), then Rush straight after him (teaches Dash). Fighter pick." },
    { id: "enki", name: "Enki", role: "High priest", soul: "Enlightened soul (Enlightenment skill tree)", gear: "Short sword, High priest's robe, Counter-magic skill. 3 Torch + 2 Lucky coin if main character. Stats 30 / 16 / 16 / 16 / 10 / 32.", limits: "ONLY one-handed swords and maces. Cannot wear Plate helmet, Gaunt bascinet, Plate mail, Iron cuirass, Gaunt plate armor, Arm guards or Leg guards. Can be a Marriage, refuses Fusion.", skipGain: "Skipping the intro gives Necromancy and Needle worm.", picks: "Magic-leaning start with a restricted loadout. Good for a variety run if you want to lean on spells and companions." },
    { id: "ragnvaldr", name: "Ragnvaldr", role: "Outlander", soul: "Tormented soul (Torment skill tree)", gear: "Attack 40 instead of 30 (the only start with it). 3 Torch + 2 Lucky coin if main character. Intro picks set weapons.", limits: "Any weapon except Dagger and Skeletal arm; no armor limits. Can be a Marriage but refuses Fusion. Cannot be sacrificed.", skipGain: "Skipping the intro gives 5 Iron arrows, 1 Bear trap, plus Devour and War cry.", picks: "Wiki calls it the most limited intro, recommended for players with some experience. Best-start line: Choose bow and arrows, Devour your fallen comrades, Don't touch anything and flee (enables Dash; avoids the Vinland coin flip), Rush straight after him (teaches Dash)." }
  ],
  diffs: [
    { id: "fh", name: "Fear & Hunger", blurb: "The default experience. The GameFAQs guide strongly suggests learning the game here before the harder modes.", mods: [
      "Intended experience; starting characters you do not pick can be recruited.",
      "Le'garde is alive if you reach his cell in Level 7 Catacombs within 30 minutes (menu time excluded).",
      "Saving: beds need a won coin flip; Book of enlightenment saves once."
    ] },
    { id: "ts", name: "Terror & Starvation", blurb: "Harder than the default. The wiki lists these changes.", mods: [
      "Reduced escape chances.",
      "Rotten food replaces some drops.",
      "Darkness blocks much more of your vision.",
      "Jaggedjaw enemies can follow you into the dungeon unless you take the side passage.",
      "Enemies deal more damage and have more health.",
      "Failing the coin flip on specific bookshelves triggers a rat event that infects you.",
      "Starting characters you did not pick may succumb to the dungeon if not recruited (Ragnvaldr dies if not recruited before Ma'habre).",
      "New ambush events. Walking past a huge hole in a Ma'habre building with the Girl in your party makes an enemy grab her (she can still be rescued).",
      "Exclusive enemies: Traces of Sylvian (The Void), Black Witch in the present Grand Library."
    ] },
    { id: "hard", name: "Hard Mode", blurb: "Unlocked by beating the game once. Includes everything from Terror & Starvation.", mods: [
      "All forms of saving are unavailable.",
      "Empty loot replaces some drops.",
      "The only party members you can get are the Ghoul and the Skeleton.",
      "Endings A and C are unavailable (they need party members you cannot recruit).",
      "Each starter has an exclusive Ending S in this mode (Cahara: Happy ending. D'arce: The true god of Fear and Hunger. Enki: The enlightenment. Ragnvaldr: The god of ultra-violence).",
      "Ending S is not possible if you become a Marriage or Marriage (Fusion) first."
    ] }
  ],
  hardDiffId: "hard",
  challenges: [
    { id: "solo", name: "No companions", rule: "Do not recruit any party member (Girl, Le'garde, starters, summons)." },
    { id: "pacifist", legacy: true, name: "Pacifist-ish", rule: "Run whenever you can. Only fight if you cannot run, get around or talk your way out, including common enemies in your path. Optional bosses: never." },
    { id: "nohealing", name: "No healing items in combat", rule: "During a battle, use no vials, herbs or healing food. Outside battle you can heal with anything." },
    { id: "skipintro", name: "Skip the intro", rule: "Take the skipped-intro kit and skills, no choices." },
    { id: "ironman", name: "Ironman", rule: "No reloading after a death. The run ends where it ends." },
    { id: "nomagic", name: "No magic", rule: "No spells and no Hexen Table skills. Weapons and items only." },
    { id: "nobook", name: "No Book of enlightenment", rule: "Beds with coin flips are your only saves." },
    { id: "undead", name: "Undead crew only", rule: "Only the Ghoul and Skeleton (Necromancy) may join you." },
    { id: "nomarriage", name: "No Marriage", rule: "Never perform Show love at a ritual circle: no Marriage and no Marriage (Fusion)." },
    { id: "noscroll", name: "No Empty scrolls", rule: "Do not use any Empty scroll, so no wishes (items, skills or souls)." },
    { id: "nobooks", name: "No books", rule: "Never read any book: no saves from the Book of enlightenment, no recipes, no Passages of Ma'habre. Maps and scrolls are still allowed. Blue sin and D'arce's Ending S become impossible." },
    { id: "noeastern", name: "No Eastern sword", rule: "Do not use the Eastern sword or the Purified eastern sword, found or wished for." },
    { id: "latemind", name: "Mind only after Panophobia", rule: "Restore Mind only after you get Panophobia. Do not use bugs to remove the phobia." },
    { id: "nofasttravel", name: "No fast travel", rule: "Never open a Blood portal. Every trip between ritual circles is on foot." },
    { id: "nocoins", name: "No Lucky coins", rule: "Never spend a Lucky coin on a coin flip. Every flip is decided by a single coin." },
    { id: "noarmor", name: "No armor", rule: "Take off what you start with and keep the head, body and shield slots empty, on you and on your party. Accessories are allowed." },
    { id: "noaccess", name: "No accessories", rule: "Keep the accessory slot empty, on you and on your party. Picking accessories up is fine, wearing them is not." },
    { id: "oneweapon", name: "One weapon", rule: "The first weapon you equip after the start is the only one you use until the end. Your starting weapon and bare hands do not count. If you lose it, fight without one." },
    { id: "norun", name: "No running from battle", rule: "Once a battle starts, never use the option to run. Avoiding enemies on the map, talking and setting up the fight beforehand are fine." },
    { id: "vegetarian", name: "Vegetarian", rule: "Eat no meat: no Dried meat, Salami, Raw or Grilled meat, Salmonsnake meat, Meatpie, Bacon & eggs, arms or legs. Vegetables, eggs, cheese, bread, mushrooms and dishes made with them are fine." },
    { id: "sober", name: "Sober", rule: "No Ale, whiskey, Wine vial, Tobacco or Opium powder. Restore Mind in other ways, like the Elixir of mind." },
    { id: "onegod", name: "One god", rule: "Choose a god at the start. At the Hexen, learn god skills only from that one. Prayers, rituals and spells you get in other ways are free." },
    { id: "loyal", name: "Loyal party", rule: "Never dismiss, trade away, sacrifice or attack someone who joined your party. Think before recruiting: whoever comes in stays while alive." },
    { id: "onehand", name: "One-handed weapons only", rule: "Use no two-handed weapon: no spears, bows, claymores or scythes. The free hand can hold a shield." },
    { id: "nothrow", name: "No throwables", rule: "In battle, use no Throwing knives, darts, stones, Priest's lantern, Murky vial or Explosive vial. Clearing rubble with an Explosive vial is fine." }
  ],
  companions: [
    { id: "legarde", text: "Le'garde", meta: "Level 7 Catacombs. Arrive within 30 minutes of starting the run or he is dead. Needed alive for Ending C." },
    { id: "girl", text: "The Girl", meta: "Cage on the first floor. Open with Lockpicking, a small key or a red vial. Must stay alive in the party for Ending A." },
    { id: "cahara", text: "Cahara (if not chosen)", meta: "Level 3 Prisons. He leaves with some supplies when you change area; find him again at the Mines to Catacombs passage to make him stay." },
    { id: "darce", text: "D'arce (if not chosen)", meta: "Cavedweller village, being attacked. Killing the Cavedweller recruits her but the village turns hostile. Wiki suggests getting the Cube of the Depths or Stone crown first. Needs Fear & Hunger or Terror & Starvation." },
    { id: "enki", text: "Enki (if not chosen)", meta: "Library: ask only his name. Get the Eclipse Talisman, talk to him again in the Catacombs library, refuse to give the talisman, then accept his services." },
    { id: "ragnvaldr", text: "Ragnvaldr (if not chosen)", meta: "Courtyard, exhaust dialogue; find him again on the fourth Thicket level and exhaust dialogue again. Dies before Ma'habre in Terror & Starvation if not recruited." },
    { id: "nashrah", text: "Nas'hrah", meta: "Level 2 Blood Pit, search the piles of bodies. Needs the Eclipse Talisman equipped and the Cube of the Depths in your inventory. Talk each turn and answer his questions correctly. Not in Hard Mode." },
    { id: "moonless", text: "Moonless", meta: "Cavern below the blood pit. Use Talk in battle and offer two Rotten Meats, one after another." },
    { id: "demonkid", text: "Demon Kid", meta: "Use the Demon Seed on a corpse. Grows large enough to help in fights after a while." },
    { id: "undead", text: "Ghoul", meta: "Necromancy on a dead ghoul." },
    { id: "skeleton", text: "Skeleton", meta: "Necromancy on a dead skeleton. A failed coin flip turns it hostile." }
  ],
  routes: [
    { title: "Opening: Level 1", items: [
      { id: "torch", text: "Light a torch (T) before entering the Basement or main dungeon", meta: "Do not idle on the start screen: dogs attack if you wait too long." },
      { id: "bed1", text: "First save: bed in Level 1 Inner Hall near Buckman", meta: "Saving needs a won coin flip (hold Shift to add an extra coin). A loss spawns an enemy; leave the room and re-enter to retry." },
      { id: "priests", text: "Kill the two dark priests at the Inner Hall entrance", meta: "Cut the arm holding the lantern and they only have the coin flip. One drops a Soul stone, the other a Purifying talisman." },
      { id: "blood", text: "Alll-mer affinity, then Blood Portal", meta: "Pray at the Level 1 ritual circle and at the Backyard Alll-mer statue, and sacrifice the crucified man in the Inner Hall, next to the dark priests. Learn Blood Portal at the Hexen Table behind the Eastern-symbol door (dispel it with Purifying talisman or counter magic). Then open portals at ritual circles for fast travel." },
      { id: "soul", text: "Use Soul stones on normal corpses for Lesser Souls", meta: "Lesser Souls pay for Hexen Table skills." }
    ] },
    { title: "First path split: Thicket or Mines", items: [
      { id: "thicket", text: "Thicket route (fastest to Le'garde; needed for Endings A and B)", meta: "Explosive vial on the rubble in the top right of the Backyard, then the Hidden Backyard (dogs: Talk, throw the stick). Level 3 has an infinite Lucky coin. Do not fight mumblers. Falling through the Deeper Thicket leads to Level 7 Catacombs." },
      { id: "mines", text: "Mines route (you need it eventually for the Cube of the Depths)", meta: "Fall through the Inner Hall floor (coin flip) or take the 2F key from Trortur to reach the prison. Get the 3F key from the stair guard, pull the lever to enable the Blood Pit elevator, then Level 4 Cavern and Level 5 Mines." },
      { id: "legtimer", text: "Reach Le'garde's cell inside 30 minutes if you want him alive", meta: "Menu time does not count. Not possible in Hard Mode." },
      { id: "cube", text: "Cube of the Depths", meta: "Needed to open the way to the second half (Ma'habre). The Cavedwellers guard it. Also needed to recruit Nas'hrah." },
      { id: "eclipse", text: "Eclipse talisman", meta: "Steal it from a Yellow mage. Used for Enki's recruitment and Nas'hrah." }
    ] },
    { title: "Ma'habre and souls", items: [
      { id: "present", text: "Enter Ma'habre the first time in the Present", meta: "GameFAQs: the first entrance cutscene needs the Present, so do not touch the Beacon first." },
      { id: "beacon", text: "Cube in the Center Square Beacon, then pray to Gro-goroth at the Past statue", meta: "The Present statue then tells you to collect souls." },
      { id: "enlsoul", text: "Enlightened soul", meta: "Valteil in the Grand Library, or Enki's corpse with a Soul stone." },
      { id: "tormsoul", text: "Tormented soul", meta: "The Tormented One in the Temple of Torment, or Ragnvaldr's corpse with a Soul stone." },
      { id: "endsoul", text: "Endless soul", meta: "Sleep in the Tower of Endless bed for the dream sequence, or use a Soul stone on Cahara's corpse." },
      { id: "francois", text: "Kill Francois and sit on the Throne of Ascension", meta: "Needed for Endings C, C-II and D. It drops you into the Void." }
    ] },
    { title: "Pick an ending target", items: [
      { id: "endA", text: "Ending A: The God of Fear and Hunger", meta: "Keep the Girl alive in the party, destroy the God of the Depths' organs, go through its mouth, fight the God of Fear and Hunger. Not possible in Hard Mode." },
      { id: "endB", text: "Ending B: The Older one", meta: "Same route without the Girl; you fight Traces of Gro-goroth." },
      { id: "endC", text: "Ending C / C-II: The Yellow King / The prophecy", meta: "Le'garde alive in the party, three souls, kill Francois, throne, Void. Fight the Yellow King, or kneel for C-II. Not possible in Hard Mode." },
      { id: "endD", text: "Ending D: A new god", meta: "As Ending C but without Le'garde alive in the party." },
      { id: "endE", text: "Ending E: Escape?", meta: "Find Le'garde, dead or alive, then leave through the starting gate." },
      { id: "endS", text: "Ending S (Hard Mode, one per starter)", meta: "Cahara: all three Isayah map treasures in Ma'habre. D'arce: find Le'garde dead and resurrect him with Rebirth of the beloved. Enki: befriend Nosramus and get the Soul anchor, then follow the Ending D path. Ragnvaldr: collect every specific soul and solve the tomb statue puzzle." }
    ] }
  ],
  bosses: [
    { id: "crow", name: "Crow Mauler (avoid)", where: "Starts spawning once you enter the Mines, the Thicket or the stairs from the Prisons to the Catacombs", note: "Do not fight early. The double-headed version is worse, and falling through floor holes in the Gauntlet spawns it." },
    { id: "salmon", name: "Salmonsnake (optional)", where: "Level 5 Mines", note: "Drops the Stone crown and 6 Salmonsnake meat. Leg guards or the Salmonsnake soul help against limb loss." },
    { id: "valteil", name: "Valteil", where: "Grand Library, Past Ma'habre", note: "Kill the right brain first (Hurting and Black Orb), the third eye next (Whispers of Gro-goroth kills in 5 turns), left brain last. Talk and answer the trivia right for 400 to 600 damage to every part. Gives the Enlightened soul." },
    { id: "tormented", name: "The Tormented One", where: "Temple of Torment", note: "Needs a husk or party member sacrificed. Phase 1: cut the right arm and keep the left, because losing both makes it cast Chains of torment. Phase 2: jam both outer wheels in the same turn, then hit the 1st circle. Gives the Tormented soul." },
    { id: "granny", name: "Skin Granny (dream)", where: "Tower of Endless dream", note: "Does not attack on turn 1, transforms on turn 2, coin flip on turn 3. Arms first." },
    { id: "angel", name: "White Angel (optional)", where: "Past Ma'habre, on the way to the Center", note: "A Soul stone on it gives a soul that grants an extra turn to whoever equips it." },
    { id: "francois", name: "Francois", where: "Golden Temple throne room", note: "Two phases. Cut both arms, ignore the head, work the body. The right Talk lines make him skip three turns." },
    { id: "sylvian", name: "Traces of Sylvian", where: "The Void (Terror & Starvation and Hard Mode only)", note: "Fought on the way to the Yellow King or the new god." },
    { id: "yellow", name: "Yellow King", where: "The Void", note: "The snake heals him a little, but the wiki advises against spending turns on it. Guard on Salvation, a coin flip every fifth turn from turn 3. Black Orb hits hard, so keep everyone topped up." },
    { id: "godfh", name: "God of Fear and Hunger", where: "Bottom of the Gauntlet, with the Girl", note: "Five stages. Spend the first four turns setting up; damage before the final stage does not matter." },
    { id: "gro", name: "Traces of Gro-goroth", where: "Bottom of the Gauntlet, without the Girl", note: "The hardest boss. Whispers of Gro-goroth, cast at the start, kills the cursed character in five turns unless you use a Purifying talisman." }
  ],
  tips: [
    { id: "t1", text: "Treat it like a roguelike: you will die and lose progress, so go in expecting to learn.", meta: "GameFAQs, ABSOLUTE BASICS" },
    { id: "t2", text: "Start on Fear & Hunger difficulty before Terror & Starvation or Hard Mode." },
    { id: "t3", text: "Avoid fights early. There is no EXP, and most fights can be skipped.", meta: "GameFAQs. Wait for enemy backs to turn, or use Dash." },
    { id: "t4", text: "Search every barrel, chest and bed. Loot is randomized, and re-rolls after you die.", meta: "Hold off on coin-flip searches until you have spare Lucky coins." },
    { id: "t5", text: "Guard on the turn a coin-flip attack lands. Guards use theirs on turn 2, then every two turns, with no warning.", meta: "Guard also stops limb loss and cuts damage. Attack the cleaver arm first." },
    { id: "t6", text: "Kite: destroy a leg, Run, then take the headshot when the fight restarts.", meta: "Body parts do not regenerate for most enemies." },
    { id: "t7", text: "Do not fight mumblers, Elite Guards, cave gnomes or infected enemies.", meta: "Mumblers lower your max mind and poison; brain flowers take control of a party member and only worm juice cures it." },
    { id: "t8", text: "Jaggedjaws: use Talk and throw the stick so they stop using normal attacks.", meta: "It does not stop the coin-flip attack." },
    { id: "t9", text: "Ghouls: destroy the head and arms on turn 1 or they infect you.", meta: "Infection kills after 7 map changes unless cured (Green herb, or cut off the limb with a bone saw)." },
    { id: "t10", text: "Watch Hunger and Mind. Mind at 50 or less makes party members try to leave; at 0 you gain Panophobia.", meta: "Tobacco, opium and alcohol restore Mind. The Sorcerer's stone restores 10 Mind per battle turn." },
    { id: "t11", text: "Do not start with a bad coin-flip build: carry Lucky coins and hold Shift to add one before a flip.", meta: "Two extra heads or tails can still lose." },
    { id: "t12", text: "Bring Purifying talismans and a healing stock before Gro-goroth and the Gauntlet. You cannot leave the Altar of Darkness once inside.", meta: "GameFAQs" }
  ],
  maso: {
    title: "Hard Mode (the closest to Masochist mode in Fear & Hunger 1)",
    intro: "Masoχ-S/M is a Termina mode. In the first game the hardest setting is Hard Mode, which includes everything from Terror & Starvation.",
    rules: [
      { id: "r1", text: "No saving of any kind", meta: "Beds and the Book of enlightenment stop working. Plan whole-run routes, not checkpoints." },
      { id: "r2", text: "Only the Ghoul and Skeleton can be recruited", meta: "Choose a start that can raise them (Enki starts with Necromancy if you skip the intro)." },
      { id: "r3", text: "Endings A and C are locked; Endings B, D, E and your Ending S remain", meta: "Pick your target before you commit." },
      { id: "r4", text: "Le'garde is not alive, and Ragnvaldr cannot be recruited", meta: "Ragnvaldr only shows up after Ma'habre, infected, in the Thicket." },
      { id: "r5", text: "Empty loot replaces some drops", meta: "Expect fewer consumables than on Terror & Starvation." }
    ],
    threats: [
      { id: "h1", text: "Everything from Terror & Starvation applies", meta: "More enemy health and damage, worse escape odds, much heavier darkness, extra ambushes." },
      { id: "h2", text: "Ending S routes demand the hardest content", meta: "Ragnvaldr needs every specific soul; Cahara needs all three Isayah treasures." }
    ],
    tips: [
      { id: "m1", text: "Clear Fear & Hunger and Terror & Starvation first, because Hard Mode unlocks after one clear.", meta: "Wiki" },
      { id: "m2", text: "Use Dash and Escape plan to skip fights; this mode has no safety net.", meta: "Dash needs two intro picks for everyone except Cahara." },
      { id: "m3", text: "Stock Purifying talismans and mind items early, since you cannot reload.", meta: "General" }
    ],
    prep: [
      { id: "p1", text: "Ending target chosen", meta: "B, D, E or your starter's Ending S." },
      { id: "p2", text: "Start picked with a plan for Dash", meta: "See the start picker." },
      { id: "p3", text: "Soul stones and Lucky coins gathered before leaving Level 1" }
    ]
  }
};

const FH2 = {
  label: "Fear & Hunger 2: Termina",
  starts: [
    { id: "levi", name: "Levi", role: "Ex-soldier", soul: "Solitary soul", gear: "Knife, Army jumpsuit. 4 Shillings + Lucky coin if main character.", limits: "Can use two-handed weapons and firearms.", skipGain: "Skipping the history gives a Lugr Pistol, 10 9mm Bullets, 1 Blue vial (4 on Easy(er)), Moldy bread and Gunslinger.", picks: "The history lets you pray to one of the gods for +1 affinity and take +25 Max Body for standing up to your father. Gunslinger is the quick-start route." },
    { id: "marina", name: "Marina", role: "Occultist", soul: "Changeling soul", gear: "Knife, Collared blouse. 4 Shillings, Chalk, Lucky coin if main character.", limits: "No two-handed weapons. Can use firearms.", skipGain: "Skipping gives 1 Blue vial (4 on Easy(er)), Moldy bread, Engrave and Necromancy.", picks: "One Masoχ-S/M clearer's write-up used Marina and recommends the Alchemy Research history pick (Alchemillia Vol. 1 and 2) plus maxing one god's affinity." },
    { id: "daan", name: "Daan", role: "Doctor", soul: "Blank soul", gear: "Scalpel, Silk vest. Knife, 4 Shillings, Lucky coin if main character.", limits: "Can use two-handed weapons and firearms.", skipGain: "Skipping gives Pep pills, Green herb, 2 Blue vials (5 on Easy(er)), Moldy bread, Medicinal, Organ harvest, +1 Sylvian affinity.", picks: "Healer kit. Good for a slower, supply-driven run." },
    { id: "abella", name: "Abella", role: "Mechanic", soul: "Caressing soul", gear: "Pipe wrench, Sturdy overalls. Knife, 4 Shillings, Lucky coin if main character.", limits: "Can use two-handed weapons and firearms.", skipGain: "Skipping gives 2 Duct tape, 4 Bolts, 2 Blue vials (5 on Easy(er)), Moldy bread, Wrench toss and Trapcraft.", picks: "Learn electronics (Short circuit) or mechanics (Wrench toss). Trapcraft pairs with a bear-trap style run. Playing as Abella, Needles can show up in Tunnel 7 if you have not entered the city yet." },
    { id: "osaa", name: "O'saa", role: "Yellow mage", soul: "Enlightened soul", gear: "Yellow mage robes, Beheaded wizard. 125 Max Body (100 if you lose the full-text-adventure coin flip). Knife, 4 Shillings, Lucky coin.", limits: "Can use two-handed weapons. Cannot use firearms.", skipGain: "Skipping gives 2 Tobacco, Condensed lavender, Skin Bible - Rher, 3 Blue vials on Easy(er), La Danse Macabre, Hurting, +1 Gro-goroth affinity.", picks: "Magic start. With O'saa as the player, August does not fire on Kaiser at the Ending A duel on Day 1." },
    { id: "olivia", name: "Olivia", role: "Botanist", soul: "Shadowed soul", gear: "Knife, Turtleneck shirt, Foldable wheelchair, One-winged necklace. 4 Shillings, Lucky coin.", limits: "No two-handed weapons. Can use firearms. Wheelchair cannot climb stairs: unequip with C to climb at half speed; without it you cannot use Attack until you re-equip.", skipGain: "Skipping gives Blue herb, Green herb, Mixed herbs, Moldy bread, (3 Blue vials on Easy(er)), Undergrowth awareness, Advanced botanism.", picks: "Mobility challenge by design. Losing both arms leaves her unable to move." },
    { id: "marcoh", name: "Marcoh", role: "Thug / boxer", soul: "Tainted soul", gear: "Combat jacket. Knife, 4 Shillings, Lucky coin if main character.", limits: "Can use two-handed weapons and firearms. Uses Quick jabs unarmed.", skipGain: "Skipping gives 2 Blue vials (5 on Easy(er)), Moldy bread, Bob and weave, Bare-fisted proficiency, +1 Attack, +1 Defense.", picks: "Pickpocket (Steal) or burglar (Lockpicking) early history choices. Bare-fisted build option." },
    { id: "karin", name: "Karin", role: "Journalist", soul: "Endless soul", gear: "Knife, Pilot jacket. 4 Shillings, Lucky coin if main character.", limits: "No two-handed weapons. Can use firearms.", skipGain: "Skipping gives a Lugr Pistol, 6 9mm Bullets, 2 Blue vials (5 on Easy(er)), Moldy bread, Escape plan and Persuade.", picks: "Escape plan plus Persuade make her the evasive, talk-first start." }
  ],
  diffs: [
    { id: "easy", name: "Easy(er)", blurb: "A softer mode. The wiki lists these changes.", mods: [
      "Player and recruitable characters take 50% less Physical and Magical Attack damage.",
      "Most overworld traps are absent.",
      "Hunger -1 every 23.31 s and Mind -1 every 26.67 s.",
      "Chest loot is more common, and pipe bombs can drop from chests.",
      "No Mob or Death mask ambushes. Logic's second phase is absent.",
      "More starting items if you skip the character history.",
      "Talking to Marina on the train gives a Skin Bible - God of Fear and Hunger at the start.",
      "God of Fear and Hunger sigils allow three saves at matching ritual circles.",
      "The Tes'tich Table in the Orphanage works."
    ] },
    { id: "fh", name: "Fear & Hunger", blurb: "The intended experience.", mods: [
      "Hunger and Mind -1 every 20 s.",
      "All overworld traps except rusty nails are present.",
      "Some enemy ambushes. Two random Death masks are active: passing through any of their spawn tiles three times makes them appear. The two in Old Town Gate and Slums wait until you enter the sewers, the main city or the Deeper Woods.",
      "The Mob may appear on certain tiles.",
      "The Tes'tich Table in the Orphanage cannot be used."
    ] },
    { id: "maso", name: "Masoχ-S/M", blurb: "Added challenge for players who have beaten the game.", mods: [
      "The game starts on Day 3 Night. Every contestant is moonscorched or dead, so you cannot recruit and you cannot save by sleeping (sleeping is an instant game over).",
      "Save with a Book of enlightenment, or by drawing the God of Fear and Hunger sigil (needs the Skin Bible - God of Fear and Hunger).",
      "All shops are open. The Orphanage Tes'tich Table can be used once before the Gull bros destroy it and attack.",
      "About 68 s outdoors kills you once the Moon God has noticed you (see the wiki guide for timer details).",
      "All enemies except doors take 50% less Physical and Magical Attack damage.",
      "You and your party take 150% Blunt, Slashing, Piercing, Fire and Otherworldly damage.",
      "Rusty nails are back: 1 damage, Bleeding and Leg infection.",
      "Hunger -1 every 13.33 s and Mind -1 every 6.67 s.",
      "Crate loot replaces Cloth fragment with Dirty toilet paper.",
      "More frequent ambushes. Extra Bellends on rooftops. All Death masks are active. Poes spawn when you enter a room with a radio.",
      "If the Tunnel 1 Telelectroscope is on, a Platoon ambushes you in Prehevil Ruined Streets before the north staircase."
    ] }
  ],
  hardDiffId: "maso",
  challenges: [
    { id: "solo", name: "No companions", rule: "Do not recruit anyone. Ghouls, the villager and the goat are NOT allowed either: they and summons count as companions." },
    { id: "pacifist", legacy: true, name: "Pacifist-ish", rule: "Run whenever you can. Only fight if you cannot run, get around or talk your way out, including common enemies in your path. Optional bosses: never." },
    { id: "nohealing", name: "No healing items in combat", rule: "During a battle, use no vials, herbs or healing food. Outside battle you can heal with anything." },
    { id: "skiphist", name: "Skip the history", rule: "Take the skipped-history kit and skills." },
    { id: "ironman", name: "Ironman", rule: "No reloading after a death. The run ends where it ends." },
    { id: "nofire", name: "No firearms", rule: "Melee, traps, spells and bombs only." },
    { id: "nosleep", name: "No sleeping", rule: "Never use a bed. Sleeping saves the game, moves the time forward and opens the Hexen, so you need other ways: save with a Book of enlightenment or the God of Fear and Hunger sigil, and learn skills at the Hexen table in Donnovan's House." },
    { id: "nobook", name: "No Book of enlightenment", rule: "Save only by sleeping or with the God of Fear and Hunger sigil, as far as the mode allows each one." },
    { id: "nogrinder", name: "No Meat grinder", rule: "Do not craft or use the Meat grinder (Bench grinder + Duct tape + Saw blade + Scrap metal, needs Weaponcraft)." },
    { id: "noshards", name: "No heads for shards", rule: "Do not trade severed heads for Soul stone shards at an Imperfect circle. Pocketcat trades are still allowed." },
    { id: "noregrow", name: "Cannot regrow limbs", rule: "Never draw the Sylvian sigil on an Asymmetric circle to restore lost limbs." },
    { id: "latemind", name: "Mind only after Panophobia", rule: "Restore Mind only after you get Panophobia. Do not use bugs to remove the phobia, such as dying to Needles." },
    { id: "nofasttravel", name: "No fast travel", rule: "Never draw the Alll-mer sigil on a Perfection circle, so no portals between circles." },
    { id: "nomagic", name: "No magic", rule: "Cast no spells and learn no skills at the Hexen. Weapons, items, traps and sigils are fine." },
    { id: "ownsoul", name: "Own soul only", rule: "Learn nothing from another contestant's skill tree, even if you killed them and have their soul. Your own tree and the gods' skills are allowed." },
    { id: "notrade", name: "No trading", rule: "Do not buy or trade with Pocketcat, Dr. Kefer, the Bandage Man or The Radiating One. Everything you use has to be found or crafted." },
    { id: "nocoins", name: "No Lucky coins", rule: "Never spend a Lucky coin on a coin flip. Every flip is decided by a single coin." },
    { id: "noarmor", name: "No armor", rule: "Take off what you start with and keep the head and body slots empty, on you and on your party. Accessories are allowed." },
    { id: "noaccess", name: "No accessories", rule: "Keep all three accessory slots empty, on you and on your party. The only exception is Olivia's Foldable wheelchair." },
    { id: "oneweapon", name: "One weapon", rule: "The first weapon you equip after the start is the only one you use until the end. Your starting weapon and bare hands do not count. If you lose it, fight without one." },
    { id: "norun", name: "No running from battle", rule: "Once a battle starts, never use the option to run. Avoiding enemies on the map, talking and setting up the fight beforehand are fine." },
    { id: "vegetarian", name: "Vegetarian", rule: "Eat no meat: no Dried meat, Rotten meat, Meatpie, Goulash, C-ration, Goat hoof, arms or legs. Vegetables, eggs, bread, mushrooms and dishes made with them are fine." },
    { id: "sober", name: "Sober", rule: "No Beer, Vodka, Wine vial, Tobacco, Wild dagga, Heroin or Pep pills. Restore Mind in other ways, like Lavender and Condensed lavender." },
    { id: "onegod", name: "One god", rule: "Choose a god at the start. At the Hexen, learn god skills only from that one. Any sigil can still be drawn, and skills from souls are free." },
    { id: "loyal", name: "Loyal party", rule: "Never dismiss, trade away, sacrifice or attack someone who joined your party. Think before recruiting: whoever comes in stays while alive." },
    { id: "onehand", name: "One-handed weapons only", rule: "Use no two-handed weapon, rifle and shotgun included. Pistols and one-handed weapons are fine." },
    { id: "nopocketcat", name: "No Pocketcat deals", rule: "Trade no heads with Pocketcat. Find Skin Bibles, recipe books and the Book of enlightenment somewhere else." }
  ],
  companions: [
    { id: "levi", text: "Levi", meta: "Day 1 Morning: he flees from the basement of the Old House. Day 1 Morning or Evening: give him Heroin in the Restaurant Bilý Vul kitchen. Day 2 Morning: save him from Caligura at Prehevil West (News Agency), then find him at the Orphanage." },
    { id: "marina", text: "Marina", meta: "Day 1 Night: if Henryk moonscorched, recruit her in the Mayor's Manor (leaves after six room changes, unless you sleep to Day 2 Evening or play as Levi). Otherwise ask her about the Church of Alll-mer in the Book Store." },
    { id: "daan", text: "Daan", meta: "Day 1 Evening: temporarily at the Lake shack (leaves if you go to the Mayor's Manor, Tunnel 5 or Riverside, or take the Church of Alll-mer's elevator). Day 2: White Mold Apartments, second floor." },
    { id: "abella", text: "Abella", meta: "Day 1 Morning: appears when you try to enter Tunnel 7, unless you entered the Mayor's Manor first." },
    { id: "osaa", text: "O'saa", meta: "Any time before Day 3 Night: lower floor of Tunnel 1. Be insistent about helping; fail there and he cannot be recruited." },
    { id: "olivia", text: "Olivia", meta: "Day 2: if you step in and save Marcoh, he brings her the wheelchair. If Pav kills him, pick it up in front of Restaurant Bilý Vul and bring it to her yourself. Tanaka or Marcoh try it themselves but Pav interrupts." },
    { id: "marcoh", text: "Marcoh", meta: "Day 2 Morning: save him from Pav in front of Restaurant Bilý Vul. Available Day 2 Night even if Tanaka lives." },
    { id: "karin", text: "Karin", meta: "Day 2: in front of the News Agency. Day 2 Evening: save her from the Weeping Scope if Levi became it." },
    { id: "ghoul", text: "Ghoul", meta: "Necromancy on a dead sickle villager or soldier." },
    { id: "kalev", text: "Black Kalev", meta: "Draw and enter a Rher sigil in the basement of the Abandoned House." }
  ],
  routes: [
    { title: "Day 1 setup", items: [
      { id: "train", text: "Take the Map and the Combat Manual from the train before heading out", meta: "Community beginner advice. If you do not, Caligura waits in the train after the intro." },
      { id: "party", text: "Keep a party slot free before recruitment windows (max 4)", meta: "A full party can permanently lock you out of a recruit. Drop members at the train or PRHVL Bop." },
      { id: "day3", text: "Plan around Day 3 Night: every contestant moonscorches then, recruited or not" }
    ] },
    { title: "Saves, trade and shops", items: [
      { id: "boe", text: "Book of enlightenment (one save)", meta: "Steal from Father Hugo (Orphanage 2F), buy for 3 contestant heads from Pocketcat, or bookshelf loot." },
      { id: "sigil", text: "Skin Bible - God of Fear and Hunger (draw a save sigil)", meta: "3 heads at Pocketcat. On Easy(er) you can get it from Marina on the train." },
      { id: "pocketcat", text: "Pocketcat trades contestant heads for books and Skin Bibles", meta: "Book of enlightenment 3, Skin Bibles (Gro-goroth, Sylvian, Alll-mer, Rher, Vinushka, God of F and H) 3 each, Recipes 2, Alchemillia 1 each." },
      { id: "pearls", text: "Rust-coloured pearls for The Radiating One", meta: "Leechmonger ring 8, Ring of wraiths 4, Yggaegetsu amulet 9, 12-gauge Trenchgun 4, Mauler 10." },
      { id: "kefer", text: "Dr. Kefer (shillings)", meta: "Betel's stone 40, Soul devour necklace 35, Small thing's amulet 50, Ring of the still-blood 50, Thorned ring 50, Purifying talisman 50, Hardened heart 99, Pipe 7, Tobacco 4, Wild dagga 25, Soul stone 50." },
      { id: "bandage", text: "Bandage Man (Old Town small hut, Day 2 or later)", meta: "Meatpie, Dried meat, Green herb, Blue vial, 9mm Bullet, Chalk, Matches, Cloth fragment." }
    ] },
    { title: "Ending A: The Machine God", items: [
      { id: "fortune", text: "Fortune Teller hint (1 shilling)", meta: "Gives hints on the three effigies and the three Telelectroscopes." },
      { id: "scopes", text: "Activate all three Telelectroscopes", meta: "Opens the White Bunker. On Masoχ-S/M, turning on the Tunnel 1 scope triggers the Platoon in Ruined Streets." },
      { id: "bunker", text: "White Bunker: Platoon and Sylvian Trooper (level 3), then Kaiser, then Logic (level 5)", meta: "Kaiser appears right after the Platoon fight. On Day 1, August interrupts the Kaiser duel unless you play O'saa." }
    ] },
    { title: "Endings B and C: the Hollow Tower", items: [
      { id: "tower", text: "Eliminate every other contestant, then enter the Hollow Tower", meta: "Per'kele waits on top. Ending B: refuse his deal, then Rher descends. If you enter before Day 3 the Rher fight does not happen (listed as a bug)." },
      { id: "sulfur", text: "Ending C: The Sulfur God", meta: "Get into the tower before Day 3 with all other 13 contestants eliminated, and accept Per'kele's sacrificial deal." }
    ] },
    { title: "Side routes", items: [
      { id: "effigies", text: "Three effigies for the hidden passage in the Church of Alll-mer", meta: "Fellatio effigy: White Mold Apartments (Rher Dimension). Hunger effigy: Orphanage (Rher Dimension). Martyr effigy: Church of Alll-mer basement. Craftsman's notes (left stairwell, Church) mark effigies on the map." },
      { id: "crow", text: "Dead crow, then the Tormented One", meta: "Dead crow lies in Prehevil Central next to the sewer grate. Offer it at an Imperfect circle." },
      { id: "heartless", text: "Heartless One (superboss)", meta: "Do not drop the chandelier in the Church of Alll-mer, which locks you out. Take the Sewage Treatment Plant puzzle to the Foundations of Decay, beat Moonless, Tunnel 4 right elevator, crawl the left pillar hole to the elevator, pull the north-west lever in the Church basement, take the Rusty key from the unlocked cell, get the Church keys from the mutilated corpse, draw the Rher sigil, use the Rusty key on the chained entity for the Heart-shaped lock, and offer it at an Imperfect circle. Drops Red virtue." }
    ] }
  ],
  bosses: [
    { id: "hugo", name: "Father Hugo (optional)", where: "Orphanage 2F", note: "Steal a Book of enlightenment; drops the Headmaster's key." },
    { id: "gull", name: "Gull bros (avoid)", where: "Orphanage, then the city", note: "Triggered by using the Tes'tich Table, or collecting any two of the three effigies. Warning message: A terrifying presence has entered your vicinity. They drop 2 Maulers." },
    { id: "needles", name: "Needles (avoid early)", where: "Tunnel 7 and the city under certain conditions", note: "Signalled by distant laughing. Drops Heroin, rust-coloured pearls on Steal." },
    { id: "tormented", name: "Tormented One (optional)", where: "Imperfect circle, with a Dead crow", note: "Summoned only by the Dead crow offering." },
    { id: "heartless", name: "Heartless One (superboss)", where: "Imperfect circle, with the Heart-shaped lock", note: "Take the Moonless path and do not drop the Church chandelier." },
    { id: "platoon", name: "Platoon and Sylvian Trooper", where: "White Bunker level 3", note: "Start of the Ending A gauntlet." },
    { id: "kaiser", name: "Kaiser", where: "White Bunker, after the Platoon", note: "Always a fight. Drops 3 Lucky coins and 3 Light blue vials on Steal." },
    { id: "logic", name: "Logic", where: "White Bunker level 5, after Kaiser", note: "Final Ending A fight. No second phase on Easy(er)." },
    { id: "perkele", name: "Per'kele", where: "Top of the Hollow Tower", note: "Duel after you refuse (B) or accept (C) his deal." },
    { id: "rher", name: "Rher", where: "Hollow Tower, Day 3, after Per'kele", note: "The Ending B boss. Win it to wake on Day 4." },
    { id: "platoonmaso", name: "Platoon (Masoχ-S/M only)", where: "Prehevil Ruined Streets", note: "Triggered by turning on the Tunnel 1 Telelectroscope. Cannot be harmed in the overworld. Treat as a superboss." }
  ],
  tips: [
    { id: "t1", text: "Grab the Map and Combat Manual from the train before exploring.", meta: "Community beginner post" },
    { id: "t2", text: "Running away is usually better than fighting, and sleeping changes the world around you.", meta: "Community beginner post" },
    { id: "t3", text: "Do not fill your party before a recruitment window. Drop members at the train or PRHVL Bop.", meta: "Wiki: a full party can lock you out of a recruit." },
    { id: "t4", text: "Give Levi Heroin in the Restaurant Bilý Vul kitchen on Day 1, Morning or Evening.", meta: "Wiki" },
    { id: "t5", text: "Olivia: remember C unequips the wheelchair for stairs, and certain attacks knock her out of it.", meta: "Wiki" },
    { id: "t6", text: "On Masoχ-S/M, do not use the Tes'tich Table casually: it brings the Gull bros.", meta: "Wiki. They chase you downstairs; leaving and re-entering makes them disappear." },
    { id: "t7", text: "Death masks: passing their spawn tiles three times makes them appear. Avoid repeated passes.", meta: "Wiki" },
    { id: "t8", text: "The Mob is announced by a thrown bottle; it does not appear on Easy(er).", meta: "Wiki" },
    { id: "t9", text: "Needles announces himself with distant laughing. Leave the area.", meta: "Wiki" },
    { id: "t10", text: "Keep Hunger and Mind topped: every party member has body, mind and hunger bars.", meta: "Drain rate -1 every 20 s each on Fear & Hunger mode." },
    { id: "t11", text: "Do not drop the Church chandelier if you want to try the Heartless One later.", meta: "Wiki" },
    { id: "t12", text: "Rusty nails only return on Masoχ-S/M: 1 damage, Bleeding, Leg infection.", meta: "Wiki" }
  ],
  maso: {
    title: "Masoχ-S/M (Masochist mode)",
    intro: "The wiki's hardest setting for Termina. Pronounced Masochism mode; best attempted after you have cleared the game. The wiki lists what changes; community write-ups cover how people survive it.",
    rules: [
      { id: "r1", text: "Day 3 Night start: no recruiting, no sleep saves", meta: "Sleeping is an instant game over. Save with a Book of enlightenment or the God of Fear and Hunger sigil (needs the Skin Bible - God of Fear and Hunger)." },
      { id: "r2", text: "The outdoor timer: about 68 seconds outside means death", meta: "Starts once you reach Outskirts of Prehevil Broken Shack or Riverside and the message The Moon God has noticed you appears. Reset by entering a building or killing most enemies. Timer segments: 16.65, 16.65, 11.67, 10, 5, 5, 5 s, with a pulse at the end of each of the last four. After the fourth pulse you die almost at once." },
      { id: "r3", text: "Running away or ending a fight through dialogue does NOT reset the timer", meta: "Kills with guns on the overworld do not reset it either. Bugged non-resetters: Olivia (Doppelganger), the Death mask in Prehevil Staircase, and some Bobbies." },
      { id: "r4", text: "Map transitions can end the current timer segment early", meta: "From the first pulse you have roughly 15 seconds. Entering a building resets fully only after waiting 6.67 s or entering twice." },
      { id: "r5", text: "Combat pauses the timer; most dialogue does not", meta: "Talking to Pocketcat on Prehevil Staircase pauses it; at Temple Site (Museum) it does not." },
      { id: "r6", text: "You take 150% of most damage types; enemies take 50% less Physical and Magical damage", meta: "Hunger -1 every 13.33 s, Mind -1 every 6.67 s." },
      { id: "r7", text: "Platoon (Masoχ-S/M) is triggered by the Tunnel 1 Telelectroscope", meta: "Wiki advice: delay turning it on. It has an every-turn coin-flip attack that cannot be guarded." }
    ],
    threats: [
      { id: "d1", text: "Bellends on rooftops across the city", meta: "Wiki: extra Bellends ambush you as you pass under, as in Mausoleum Alley. A community write-up reports them one-shotting characters, so run." },
      { id: "d2", text: "All Death masks active", meta: "Including Old Town Gate and Slums. Three passes over a spawn tile summons one; they chase fast. A community write-up: pin one with a Bear trap, then shoot." },
      { id: "d3", text: "Poes spawn in any room with a radio", meta: "Wiki" },
      { id: "d4", text: "Rusty nails on the ground", meta: "Status resistances and limb guards do not work against overworld traps (community report)." },
      { id: "d5", text: "More frequent Mob and ambush encounters", meta: "Wiki" },
      { id: "d6", text: "Gull bros after using the Orphanage Tes'tich Table", meta: "You get one use before they destroy it and chase you. Plan the run out." }
    ],
    tips: [
      { id: "m1", text: "Community write-up: Marina worked out best; reset until you roll a useful book and the God of Fear and Hunger Skin Bible.", meta: "One player's account, not an official guide." },
      { id: "m2", text: "Escape tips: raise Agility (Marina's Engrave, items, gear); use the Escape key or menu Run rather than the Escape skill.", meta: "One player reports the skill command failing in this mode." },
      { id: "m3", text: "Resource items the same player valued: Salmonsnake rune, Sylvian's eye, Artificial soul, Arm guard, Bear trap, Book of enlightenment." },
      { id: "m4", text: "Standing still at the train or PRHVL Bop recovers Mind (jazz bar also has a Perfection Circle and firearms)." },
      { id: "m5", text: "Use the Prehevil Slums non-moonscorched people as safe head material and recovery targets, and one-shot pistol targets for head farming." },
      { id: "m6", text: "Resist looting barrels while the timer is running. Run indoors first." },
      { id: "m7", text: "Rehearse the Deep Woods run to Tunnel 1 on a lower-difficulty daytime save.", meta: "It is the long outdoor leg for Ending A." }
    ],
    prep: [
      { id: "p1", text: "Start picked (see the start picker) and history decision made" },
      { id: "p2", text: "Save method chosen: Book of enlightenment and/or the God of Fear and Hunger sigil" },
      { id: "p3", text: "Route to Prehevil BOP (jazz bar) memorized as the first safe stop" },
      { id: "p4", text: "Timer reset spots mapped for every outdoor leg" },
      { id: "p5", text: "Plan for Death masks (route around spawn tiles, bear traps, guns)" },
      { id: "p6", text: "Telelectroscope order decided; Tunnel 1 scope last or delayed" },
      { id: "p7", text: "Ending target chosen: A (Machine God) or B (Day 4)" },
      { id: "p8", text: "Mind and Hunger consumables stocked; alcohol and food rationed" }
    ]
  }
};

const DATA = { fh1: FH1, fh2: FH2 };

const KEY = "fh-run-planner-v2";
const OLD_KEY = "fh-run-planner-v1";

function freshGS(game) {
  const d = DATA[game];
  return {
    start: d.starts[0].id,
    diff: d.diffs[1].id,
    challenges: {},
    checks: {},
    notes: {},
    extras: {},
    bossOrder: d.bosses.map((b) => b.id),
    rollDiff: false,
    rollHard: false,
    nChall: "1",
    avoidRecent: true,
    randStart: false,
    ending: "random",
    intensity: "standard",
    custom: []
  };
}
function defaults() { return { game: "fh2", g: { fh1: freshGS("fh1"), fh2: freshGS("fh2") }, history: [] }; }


function getStore() {
  try {
    const s = globalThis.localStorage;
    if (!s) return null;
    s.setItem("__fh_probe", "1");
    s.removeItem("__fh_probe");
    return s;
  } catch (e) { return null; }
}
function sanitizeGS(game, raw) {
  const base = freshGS(game);
  const d = DATA[game];
  const r = raw ?? {};
  const merged = { ...base, ...r };
  const obj = v => v && typeof v === "object" && !Array.isArray(v) ? v : {};
  const entries = v => (Array.isArray(v) ? v : []).filter(x => x && typeof x.text === "string").map(x => ({ id: typeof x.id === "string" ? x.id : uid(), text: x.text, done: !!x.done }));
  merged.challenges = obj(merged.challenges);
  merged.checks = obj(merged.checks);
  merged.notes = Object.fromEntries(Object.entries(obj(merged.notes)).filter(([, v]) => typeof v === "string"));
  merged.extras = Object.fromEntries(Object.entries(obj(merged.extras)).map(([k, v]) => [k, entries(v)]));
  merged.custom = (Array.isArray(merged.custom) ? merged.custom : []).filter(c => c && typeof c.title === "string").map(c => ({ id: typeof c.id === "string" ? c.id : uid(), title: c.title, items: entries(c.items) }));
  if (!Array.isArray(merged.bossOrder)) merged.bossOrder = base.bossOrder;
  if (!d.starts.some((s) => s.id === merged.start)) merged.start = base.start;
  if (!d.diffs.some((x) => x.id === merged.diff)) merged.diff = base.diff;
  const valid = d.bosses.map((b) => b.id);
  const kept = (merged.bossOrder ?? []).filter((id) => valid.includes(id));
  merged.bossOrder = kept.concat(valid.filter((id) => !kept.includes(id)));
  merged.randStart = merged.randStart === true;
  merged.intensity = ["light", "standard", "heavy"].includes(merged.intensity) ? merged.intensity : "standard";
  if (merged.ending !== "random" && !openEndings(game, merged.diff).includes(merged.ending)) merged.ending = "random";
  return merged;
}
function load() {
  const st = getStore();
  const def = defaults();
  if (!st) return def;
  try {
    const raw = st.getItem(KEY);
    if (!raw) return def;
    const p = JSON.parse(raw);
    return {
      game: p.game === "fh1" ? "fh1" : "fh2",
      g: { fh1: sanitizeGS("fh1", p.g?.fh1), fh2: sanitizeGS("fh2", p.g?.fh2) },
      history: Array.isArray(p.history) ? p.history : []
    };
  } catch (e) { return def; }
}
const safeRef = r => typeof r === "string" && !(r in Object.prototype) ? r : null;
function uid() { return Math.random().toString(36).slice(2, 9); }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}



const SOURCES = [
    "https://x.com/i/status/2131186375332352338",
    "https://fearandhunger.wiki.gg/wiki/Characters_List_F&H1",
    "https://fearandhunger.wiki.gg/wiki/Difficulty_Settings_F%26H1",
    "https://fearandhunger.wiki.gg/wiki/Endings_F%26H1",
    "https://fearandhunger.wiki.gg/wiki/Cahara",
    "https://fearandhunger.wiki.gg/wiki/D%27arce",
    "https://fearandhunger.wiki.gg/wiki/Enki",
    "https://fearandhunger.wiki.gg/wiki/Ragnvaldr",
    "https://gamefaqs.gamespot.com/pc/255281-fear-and-hunger/faqs/80594/absolute-basics",
    "https://fearandhunger.wiki.gg/wiki/Characters_List_F&H2",
    "https://fearandhunger.wiki.gg/wiki/Difficulty_Settings_F%26H2",
    "https://fearandhunger.wiki.gg/wiki/Endings_F%26H2",
    "https://fearandhunger.wiki.gg/wiki/Enemies_List_F%26H2",
    "https://fearandhunger.wiki.gg/wiki/Items_List_F%26H2",
    "https://fearandhunger.wiki.gg/wiki/Platoon_(Maso%CF%87-S/M)",
    "https://www.reddit.com/r/FearAndHunger/comments/1cyhjmj/general_beginner_advice_termina/",
    "https://note.com/hayato_kktsr/n/n70c988a4f6fa",
    "https://fearandhunger.wiki.gg/wiki/Heartless_One",
    "https://fearandhunger.wiki.gg/wiki/Red_virtue",
    "https://fearandhunger.wiki.gg/wiki/Black_steel",
    "https://fearandhunger.wiki.gg/wiki/Rancid_the_Sergal",
    "https://fearandhunger.wiki.gg/wiki/Joy_mask",
    "https://fearandhunger.wiki.gg/wiki/White_key",
    "https://fearandhunger.wiki.gg/wiki/Eye_of_Sylvian",
    "https://fearandhunger.wiki.gg/wiki/Hardened_heart",
    "https://fearandhunger.wiki.gg/wiki/Pinecone_Pig_(F%26H2)",
    "https://fearandhunger.wiki.gg/wiki/Sergal_spear",
    "https://fearandhunger.wiki.gg/wiki/Salmonsnake",
    "https://fearandhunger.wiki.gg/wiki/Marriage",
    "https://fearandhunger.wiki.gg/wiki/Ritual_Circles_F%26H1",
    "https://fearandhunger.wiki.gg/wiki/Books_F%26H1",
    "https://fearandhunger.wiki.gg/wiki/Girl",
    "https://fearandhunger.wiki.gg/wiki/Ending_S_-_%22Happy_ending%22",
    "https://fearandhunger.wiki.gg/wiki/Ending_S_-_%22The_enlightenment%22",
    "https://fearandhunger.wiki.gg/wiki/Ending_S_-_%22The_true_god_of_Fear_and_Hunger%22",
    "https://fearandhunger.wiki.gg/wiki/Ending_S_-_%22The_god_of_ultra-violence%22",
    "https://fearandhunger.wiki.gg/wiki/Empty_scroll",
    "https://fearandhunger.wiki.gg/wiki/Eastern_sword",
    "https://fearandhunger.wiki.gg/wiki/Moonscorch",
    "https://fearandhunger.wiki.gg/wiki/Ritual_Circles_F%26H2",
    "https://fearandhunger.wiki.gg/wiki/Bench_grinder",
    "https://fearandhunger.wiki.gg/wiki/Dismemberment",
    "https://fearandhunger.wiki.gg/wiki/Items_List_F%26H1"
  ];

"use strict";
/* ======================= state (v6: randomized active challenges) ======================= */
const VERSION = 6;
let storeOk = getStore() !== null;
const drafts = {};
let rolled = "";
let dragInfo = null;
let confirmEnd = false;
let deathPanelOpen = false;
let ironmanPrompt = null; // { deathId, ruleId } shown right after a death breaks Ironman
let openMember = null; // party member whose fate buttons are showing; never saved
let openRest = null; // "Not met yet" portrait whose action menu is showing; never saved
let viewPlan = false; // while a run is active, allow peeking at the planning page
let rollBack = null; // { gm, g, p }: the plan before the last roll or shuffle, until something else changes; never saved
let S = null;

function today() { return nowStamp().slice(0, 10); } // local date, same clock as the journal
const game = () => S.game;
const data = () => DATA[S.game];
const gs = () => S.g[S.game];

/* ======================= boss classes, boss actions and rule conflicts =======================
   Everything here is derived from wording already in the data above; "basis" quotes the data.
   A boss counts as required only when the data says the fight cannot be skipped or is part of an ending route.
   Anything the data does not say is treated as optional. */
const BOSS_ACTIONS = { defeat: "Defeat", escape: "Escape", spare: "Do not kill" };
/* Only these can actually be run from. SUMMONED bosses appear only if you call them, so "do not kill" is never rolled for them. */
const ESCAPABLE = { fh1: ["crow"], fh2: ["needles", "gull"] };
const SUMMONED = { fh1: [], fh2: ["heartless", "tormented"] };
const canEscape = (game, id) => ESCAPABLE[game].includes(id);
const bossActions = (game, id) => ["defeat"].concat(canEscape(game, id) ? ["escape"] : isOptionalBoss(game, id) ? ["spare"] : []);
const KNOWN_ACTIONS = ["defeat", "escape", "spare", "avoid"]; /* "avoid" only exists in saves from before v5 (migrated away, kept in history) */
const BOSS_CLASS = {
  fh1: {
    crow: { cls: "optional", label: "optional", basis: "Do not fight early." },
    salmon: { cls: "optional", label: "optional", basis: "(optional)" },
    valteil: { cls: "optional", label: "optional", basis: "No required-fight wording in the data." },
    tormented: { cls: "optional", label: "optional", basis: "No required-fight wording in the data." },
    granny: { cls: "optional", label: "optional", basis: "No required-fight wording in the data." },
    angel: { cls: "optional", label: "optional", basis: "(optional)" },
    francois: { cls: "required", label: "required", basis: "Needed for Endings C, C-II and D" },
    sylvian: { cls: "required", label: "required", basis: "Fought on the way to the Yellow King or the new god." },
    yellow: { cls: "optional", label: "optional", basis: "Fight the Yellow King, or kneel for C-II" },
    godfh: { cls: "required", label: "required", basis: "Bottom of the Gauntlet, with the Girl", girl: true },
    gro: { cls: "required", label: "required", basis: "you fight Traces of Gro-goroth" }
  },
  fh2: {
    hugo: { cls: "optional", label: "optional", basis: "(optional)" },
    gull: { cls: "optional", label: "optional", basis: "(avoid)" },
    needles: { cls: "optional", label: "optional", basis: "(avoid early)" },
    tormented: { cls: "optional", label: "optional", basis: "(optional)" },
    heartless: { cls: "optional", label: "superboss", basis: "(superboss)" },
    platoon: { cls: "required", label: "required", basis: "Start of the Ending A gauntlet." },
    kaiser: { cls: "required", label: "required", basis: "Always a fight." },
    logic: { cls: "required", label: "required", basis: "Final Ending A fight." },
    perkele: { cls: "required", label: "required", basis: "Duel after you refuse (B) or accept (C) his deal." },
    rher: { cls: "required", label: "required", basis: "The Ending B boss." },
    platoonmaso: { cls: "optional", label: "superboss", basis: "Treat as a superboss." }
  }
};
function bossInfo(game, id) { return (BOSS_CLASS[game] && BOSS_CLASS[game][id]) || null; }
function bossBase(game, id) {
  const b = DATA[game].bosses.find(x => x.id === id);
  return b ? b.name.replace(/\s*\((avoid|avoid early|optional|superboss)\)\s*$/i, "") : null;
}
function bossTitle(game, id, action) { const base = bossBase(game, id); return base ? (action === "escape" ? "Escape " + base + " alive" : BOSS_ACTIONS[action] + " " + base + (action === "spare" ? " (and use none of its drops)" : "")) : null; }
function ruleName(game, ref) { const c = DATA[game].challenges.find(x => x.id === ref); return c ? c.name : ref; }
function activeRuleRefs(rules) { return [...new Set((rules || []).filter(r => r && r.kind === "rule" && !r.broken).map(r => r.ref))]; }
/* Rules with legacy: true are no longer offered or rolled; plans, runs and links that already have them keep working. */
const offeredRules = game => DATA[game].challenges.filter(c => !c.legacy);
/* Rules that forbid optional fights (by house-rule id). Only Pacifist-ish says this in the data. */
const FORBID_OPTIONAL = ["pacifist"];
const forbidsOptional = refs => refs.some(r => FORBID_OPTIONAL.includes(r));
const isOptionalBoss = (game, id) => { const i = bossInfo(game, id); return !i || i.cls === "optional"; };
const optionalBosses = game => DATA[game].bosses.filter(b => isOptionalBoss(game, b.id));
const wontFight = (game, ruleRef) => FORBID_OPTIONAL.includes(ruleRef) ? optionalBosses(game) : [];
/* Display only: a rule that carries that boss list makes a tall card, so it is shown last and hides no other rule. */
const rulesForDisplay = rules => { const tall = r => r.kind === "rule" && FORBID_OPTIONAL.includes(r.ref); return rules.filter(r => !tall(r)).concat(rules.filter(tall)); };
function withAction(game, it, action, userSet) { return { ...it, action, userSet, text: bossTitle(game, it.ref, action) || it.text }; }
const isResolved = it => it.status === "done" || it.status === "failed";
/* Boss goals from older saves: a legacy Avoid goal is dropped under Pacifist (the rule's boss list replaces it) and becomes Escape otherwise;
   a goal with no action becomes Defeat (dropped when it is an open optional boss under Pacifist). Resolved goals are never dropped. */
function normalizeBosses(game, items, refs) {
  const pac = forbidsOptional(refs), out = [];
  items.forEach(it => {
    if (it.kind !== "boss" || !it.ref || !bossInfo(game, it.ref)) { out.push(it); return; }
    const done = isResolved(it);
    let action = ["defeat", "escape", "spare"].includes(it.action) ? it.action : null, userSet = !!it.userSet;
    if (it.action === "avoid") { if (pac && !done) return; action = "escape"; userSet = false; }
    else if (!action) { if (pac && !done && isOptionalBoss(game, it.ref)) return; action = "defeat"; userSet = false; }
    if (action === "spare" && canEscape(game, it.ref)) action = "escape"; /* bosses you can outrun no longer have "Do not kill" */
    if (!done && !bossActions(game, it.ref).includes(action)) action = isOptionalBoss(game, it.ref) ? "spare" : "defeat";
    out.push(withAction(game, it, action, userSet));
  });
  return out;
}
/* Optional boss goals the rules take over: open, not set by hand, and either Defeat or a rolled Escape. */
const hiddenCandidate = (game, it) => it.kind === "boss" && it.ref && isOptionalBoss(game, it.ref) && (it.action === "defeat" || (it.action === "escape" && it.gen)) && !it.userSet && !isResolved(it);
/* Plan only: when a rule forbidding optional fights is on, those goals leave the list (stashed so turning the rule off brings them back). */
/* Untick house rules that the difficulty hides, so none stays on out of sight. */
const pruneRules = (game, p, diff) => syncPlan(game, { ...p, rules: p.rules.filter(r => r.kind !== "rule" || !banReason(game, "rule", r.ref, { diff })) });
function syncPlan(game, p) {
  let items = p.items, stash = p.stash || [];
  if (forbidsOptional(activeRuleRefs(p.rules))) {
    const mv = items.filter(it => hiddenCandidate(game, it));
    items = items.filter(it => !mv.includes(it));
    stash = stash.concat(mv.filter(m => !stash.some(x => x.ref === m.ref)));
  } else if (stash.length) {
    items = items.concat(stash.filter(x => !items.some(it => it.kind === "boss" && it.ref === x.ref)));
    stash = [];
  }
  return { ...p, items, stash };
}
/* What the list would be for a trial rule set (used by Roll). */
const visibleItems = (game, items, refs) => forbidsOptional(refs) ? items.filter(it => !hiddenCandidate(game, it)) : items;

/* ======================= what is possible: difficulty, target ending, start ======================= */
const ENDINGS = { fh1: ["A", "B", "C", "D", "E", "S"], fh2: ["A", "B", "C"] };
/* Endings a difficulty makes unreachable. Termina's C needs the tower before Day 3; Masochist starts on Day 3 Night. */
const BLOCKED_ENDINGS = { fh1: { hard: ["A", "C"], fh: ["S"], ts: ["S"] }, fh2: { maso: ["C"] } };
/* Bosses and recruits that only exist on some endings. Anything not listed fits every ending. */
const BOSS_ENDINGS = {
  fh1: { godfh: ["A"], gro: ["B"], yellow: ["C"], francois: ["C", "D", "S"], sylvian: ["C", "D", "S"] },
  fh2: { platoon: ["A"], kaiser: ["A"], logic: ["A"], perkele: ["B", "C"], rher: ["B"] }
};
const RECRUIT_NOT_IN_ENDINGS = { fh1: { girl: ["B"], legarde: ["D"] }, fh2: {} };
const CONTESTANTS = ["levi", "marina", "daan", "abella", "osaa", "olivia", "marcoh", "karin"];
/* Fights that happen in a fixed order when both are on the list. */
const BOSS_SEQUENCE = [["platoon", "kaiser", "logic"], ["perkele", "rher"], ["francois", "sylvian", "yellow"]];
const MAX_RECRUIT = 1, MAX_FEAT = 2;

/* Things a difficulty makes impossible ("kind:ref"), with the reason shown in the warning. */
const BANNED = {
  fh1: {
    hard: {
      "rule:nobook": "this mode already has no saving.",
      "rule:ironman": "this mode already has no saving, so there is nothing to reload.",
      "rule:undead": "this mode already allows only the Ghoul and Skeleton.",
      "objective:legtimer": "Le'garde is not alive in this mode."
    }
  },
  fh2: {
    maso: {
      "rule:nosleep": "sleeping is already an instant game over in this mode.",
      "objective:hardheart": "the tied up man needs crows shooed on earlier days, and this mode starts on Day 3 Night."
    }
  }
};
const BOSS_ONLY_ON = { fh1: { sylvian: ["ts", "hard"] }, fh2: { platoonmaso: ["maso"], gull: ["maso"] } };

/* Combinações que não fazem sentido e o wiki não diz.
   Formato: "tipo:ref": "motivo". Tipos: rule, boss, objective, recruit. Modos: "hard" (fh1), "maso" (fh2), "fh", "ts", "easy".
   Exemplo: MINHAS_PROIBICOES.fh2.maso = { "boss:needles": "já aparece de qualquer jeito." };            */
const MINHAS_PROIBICOES = { fh1: {}, fh2: {} };

/* Why something cannot be done with this difficulty / start, or null when it can. */
function banReason(game, kind, ref, ctx) {
  if (!ctx || !ref) return null;
  const key = kind + ":" + ref;
  const fixed = (BANNED[game][ctx.diff] || {})[key] || (MINHAS_PROIBICOES[game][ctx.diff] || {})[key];
  if (fixed) return fixed;
  if (game === "fh2" && key === "rule:nosleep" && ctx.ending === "B") return "Ending B needs Day 3, and time only moves when you sleep.";
  if (game === "fh2" && key === "rule:loyal" && (ctx.ending === "B" || ctx.ending === "C")) return "Endings B and C need every other contestant eliminated, companions included.";
  if (game === "fh2" && key === "rule:pacifist" && (ctx.ending === "B" || ctx.ending === "C")) return "Endings B and C need every other contestant eliminated.";
  if (key === "objective:marry_enki") return "a Marriage with Enki crashes the game (wiki: Marriage).";
  if (game === "fh1" && ctx.ending === "S" && ctx.start) {
    const why = S_BANS.all[key] || (S_BANS[ctx.start] || {})[key];
    if (why) return why;
    if (kind === "objective" && (findObjective(game, ref) || {}).verb === "marry") return "becoming a Marriage locks Ending S.";
  }
  if (kind === "boss") {
    const only = BOSS_ONLY_ON[game][ref];
    if (only && !only.includes(ctx.diff)) return "this boss does not appear on the selected difficulty.";
  }
  if (kind === "recruit") {
    if (ref === ctx.start) return "this is the character you are playing.";
    if (game === "fh1" && ctx.diff === "hard" && !UNDEAD.includes(ref)) return "only the Ghoul and Skeleton can be recruited in Hard Mode.";
    if (game === "fh2" && ctx.diff === "maso" && ref !== "ghoul" && ref !== "kalev") return "every contestant is moonscorched or dead in this mode.";
  }
  if (kind === "objective") {
    const o = findObjective(game, ref);
    if (o && o.person === ctx.start) return "this is the character you are playing.";
    if (o && o.starts && ctx.start && !o.starts.includes(ctx.start)) return "your character cannot form this Marriage.";
    if (o && o.person && game === "fh1" && ctx.diff === "hard" && !UNDEAD.includes(o.person)) return "only the Ghoul and Skeleton can be recruited in Hard Mode.";
    if (o && ctx.diff === "maso" && (o.verb === "save" || o.verb === "sac")) return "everyone is already moonscorched or dead in this mode.";
    if (o && o.onlyStart && ctx.start && o.onlyStart !== ctx.start) return o.onlyWhy;
  }
  return null;
}
/* Which endings an item fits, or null for "any". */
const SOUL_BOSSES = ["valteil", "tormented", "granny"];
const sparesSoul = (game, it) => game === "fh1" && it.kind === "boss" && (it.action === "spare" || it.action === "escape") && SOUL_BOSSES.includes(it.ref);
function itemEndings(game, it) {
  if (sparesSoul(game, it)) return ["A", "B", "E", "S"];
  if (it.kind === "boss") return BOSS_ENDINGS[game][it.ref] || null;
  if (it.kind === "objective") { const o = findObjective(game, it.ref); return o && o.ending ? [o.ending] : (o && o.ends) || null; }
  if (it.kind === "recruit") {
    const not = RECRUIT_NOT_IN_ENDINGS[game][it.ref] || [];
    return not.length ? ENDINGS[game].filter(e => !not.includes(e)) : null;
  }
  return null;
}
const openEndings = (game, diff) => ENDINGS[game].filter(e => !((BLOCKED_ENDINGS[game][diff] || []).includes(e)));
/* "Required" bosses are only required by the ending that contains them. */
function orderBosses(list) {
  const final = BOSS_SEQUENCE.flat().concat("godfh", "gro");
  const isFinal = it => it.kind === "boss" && final.includes(it.ref);
  return list.filter(it => !isFinal(it)).concat(list.filter(isFinal).sort((a, b) => final.indexOf(a.ref) - final.indexOf(b.ref)));
}

/* ---- Objectives: non-combat goals. Every title is built from text in the data; basis is the text it came from (checked verbatim by tests).
   party = the data says the route needs someone in your party; combat = the data says the route needs kills. */
const OBJECTIVES = {
  fh1: [
    { id: "sergal", title: "Get the Sergal spear", feat: true, where: "wiki: Sergal spear", detail: "In the chasm in the Ancient city. Open it by offering four limbs to the altar slab (arms from Ghoul, Skeleton or Demon Kid). Works in Hard Mode: your own arms, a Ghoul's or Skeleton's, or a Guard's." },
    { id: "miasma", title: "Get the Miasma", feat: true, where: "wiki: Items List", detail: "Behind the far left door in the basement: break it down or use the Crow emblem key dropped by the Crow Mauler." },
    { id: "stonecrown", boss: "salmon", title: "Get the Stone crown (beat the Salmonsnake)", feat: true, combat: "Defeating the Salmonsnake", where: "wiki: Salmonsnake", detail: "Level 5 Mines, behind a door in a room with water. Defeat the Salmonsnake." },
    { id: "bluesin", title: "Get the Blue sin", feat: true, where: "wiki: Items List", detail: "Take it in the Level 6 Mines, then use Passages of Ma'habre right away to prevent a game over." },
    { id: "penance", title: "Wear the Penance armor", feat: true, where: "wiki: Penance armor / Trortur", detail: "Level 1 Inner Hall, while Trortur is alive: get his vault key with Steal, or Talk and rat out Buckman, then save Jeanne in Ma'habre and bring her to him. Light everything in his Secret Chamber to reveal the locked gate. The armor never comes off: permanent Bleeding, no Marriage and no Demon seed." },
    { id: "maxaff", title: "Max out a god's affinity", feat: true, where: "wiki: God Affinity", detail: "Reach 3 levels with Gro-goroth, or 2 with Sylvian or the God of the Depths. Alll-mer has a single level, so he does not count, and neither does a god your intro already gave you. Mark the levels in the Tracker." },
    { id: "crow2", ends: ["A", "B"], title: "Kill the Double-headed Crow Mauler", feat: true, combat: "Double-headed Crow Mauler fight", where: "wiki: Crow Mauler (Double-headed)", detail: "Bottom floor of the Gauntlet (Endings A and B): fall through the floor trap on the final pathway and defeat it." },
    { id: "endsoul", boss: "granny", title: "Get the Endless soul", basis: "Endless soul", src: "endsoul", where: "Routes: Ma'habre and souls" },
    { id: "legtimer", title: "Save Le'garde (reach his cell inside 30 minutes)", verb: "save", person: "legarde", basis: "Reach Le'garde's cell inside 30 minutes", src: "legtimer", where: "Routes: First path split" },
    { id: "endA", ending: "A", title: "Reach Ending A: The God of Fear and Hunger", basis: "Ending A: The God of Fear and Hunger", src: "endA", where: "Routes: Pick an ending target", party: "Keep the Girl alive in the party" },
    { id: "endB", ending: "B", title: "Reach Ending B: The Older one", basis: "Ending B: The Older one", src: "endB", where: "Routes: Pick an ending target" },
    { id: "endC", ending: "C", title: "Reach Ending C / C-II: The Yellow King / The prophecy", basis: "Ending C / C-II: The Yellow King / The prophecy", src: "endC", where: "Routes: Pick an ending target", party: "Le'garde alive in the party" },
    { id: "endD", ending: "D", title: "Reach Ending D: A new god", basis: "Ending D: A new god", src: "endD", where: "Routes: Pick an ending target" },
    { id: "endE", ending: "E", title: "Reach Ending E: Escape?", basis: "Ending E: Escape?", src: "endE", where: "Routes: Pick an ending target" }
  ],
  fh2: [
    { id: "redvirtue", title: "Get the Red virtue (Heartless One)", legacy: true, feat: true, boss: "heartless", combat: "Guaranteed drop from the Heartless One", where: "wiki: Red virtue / Heartless One", detail: "Do NOT drop the Church chandelier. Sewage Treatment Plant puzzle, beat Moonless, Tunnel 4, Heart-shaped lock, offer it at an Imperfect circle." },
    { id: "blacksteel", title: "Get the Black steel (Moonless Beast)", feat: true, combat: "Guaranteed drop from Moonless Beast", where: "wiki: Black steel", detail: "Drops from the Moonless Beast only if the Black steel was destroyed or August is dead." },
    { id: "sergal", title: "Beat Rancid and take the Sergal spear", feat: true, combat: "Rancid the Sergal fight", where: "wiki: Rancid the Sergal", detail: "Altar of the One God: destroy at least one arm to get the spear. Killing him only through the head or torso drops none. The second fight (Day 3, Maiden Forest) gives another one and is not needed." },
    { id: "joymask", title: "Get the Joy mask", feat: true, onlyStart: "osaa", onlyWhy: "the White key only comes from O'saa's full text adventure.", where: "wiki: Joy mask / White key", detail: "O'saa only: in the full text adventure, search the desk by the dead archaeologist 11 times in a row without forcing it. White key opens the hidden door between the Mayor's Manor gate and the Orphanage gate." },
    { id: "eyesylvian", title: "Get the Eye of Sylvian", feat: true, combat: "The Ratkin gang ambush", where: "wiki: Eye of Sylvian", detail: "Guaranteed loot from a chest behind the Ratkin gang in Foundations of Decay." },
    { id: "hardheart", ends: ["A", "B"], title: "Get the Hardened heart from the tied up man", legacy: true, feat: true, where: "wiki: Hardened heart", detail: "Sylvian's Square, Day 3 Night, only if you shooed the crows away from him on each day. Buying it does not count." },
    { id: "pinecone", title: "Get the Pinecone Pig", feat: true, where: "wiki: Pinecone Pig", detail: "Draw the Vinushka sigil on the Asymmetric Circle in the Abandoned House basement, then check the left side of the tree on the first floor." },
    { id: "souls5", title: "Take the souls of five contestants", feat: true, combat: "Kill five contestants yourself", where: "wiki: Skills List", detail: "You have to land the kill, on their moonscorched form or before they turn. Your starting soul does not count. Press I killed them on each card and the Souls list keeps count." },
    { id: "maxaff", title: "Max out a god's affinity", feat: true, where: "wiki: God Affinity", detail: "Reach 3 levels with Gro-goroth, Rher, Vinushka or the God of Fear and Hunger, or 2 with Alll-mer or Sylvian. A god your history already gave you affinity with does not count. Mark the levels in the Tracker." },
    { id: "endA", ending: "A", title: "Reach Ending A: The Machine God", basis: "Ending A: The Machine God", src: "bunker", where: "Routes: section title" },
    { id: "endB", ending: "B", title: "Reach Ending B (Day 4)", basis: "B (Day 4)", src: "tower", where: "Planning tip p7", combat: "Eliminate every other contestant, then enter the Hollow Tower" },
    { id: "endC", ending: "C", title: "Reach Ending C: The Sulfur God", basis: "Ending C: The Sulfur God", src: "sulfur", where: "Routes: Endings B and C", combat: "Eliminate every other contestant, then enter the Hollow Tower" }
  ]
};
/* [id, name, moonscorched form, can appear before Day 3, how to save, can join the party] */
const PEOPLE = [
  ["samarie", "Samarie", "Dysmorphia", true, "Day 1 Morning: go to the Church of Alll-mer, find her in the basement (Rher Dimension) and convince her to return to the train.", false],
  ["marcoh", "Marcoh", "Giant", false, "Day 2 Morning: save him from Pav in front of Restaurant Bilý Vul.", true],
  ["abella", "Abella", "Chaugnar", true, "Day 1 Morning: recruit her in Tunnel 7 before entering the Mayor's Manor.", true],
  ["daan", "Daan", "Pocketcat (Daan)", false, "Day 2: White Mold Apartments, second floor.", true],
  ["marina", "Marina", "Cocoon", false, "Before Day 2 Evening: recruit her at the Book Store (ask what she is doing there, say you are also heading to the church, and she joins at the church's front entrance), or Needles kills her.", true],
  ["osaa", "O'saa", "Mastermind", false, "Before Day 3 Night: lower floor of Tunnel 1, insist on helping.", true],
  ["olivia", "Olivia", "Mechanical dance", false, "Day 2: bring her the wheelchair.", true],
  ["levi", "Levi", "Weeping scope", true, "Day 1 Morning or Evening: give him Heroin (Restaurant kitchen), or Day 2 Morning: save him from Caligura at Prehevil West.", true],
  ["karin", "Karin", "Valkyrie", false, "Day 2: in front of the News Agency.", true],
  ["henryk", "Henryk", "Gentleman", true, "Day 1 Morning: meet him in the Mayor's Manor (2nd floor) before meeting Abella, say 'Snap out of it!' and tell him the food supply is in the basement.", false],
  ["tanaka", "Tanaka", "Judgement", false, "Day 1: leave Tunnel 7 before Needles gets him. Day 2: attack Pav in the Pav / Marcoh fight and do not leave the screen (entering and leaving it kills Tanaka and Marcoh).", false],
  ["pav", "Pav", null, false, "Hollow Tower Kaiser scene: help him with a Cloth fragment and take him to the train before Day 3 Evening.", false],
  ["caligura", "Caligura", "Monster", true, null, false]
];
const PEOPLE_GOALS = [].concat(
  PEOPLE.filter(p => p[4]).map(([id, name, , , how, joins]) => ({ id: "save_" + id, title: "Save " + name, verb: "save", person: id, ends: ["A"], party: joins ? "recruit " + name : null, where: "wiki: " + name, detail: how + (joins ? " Recruit and leave them safe at the train or PRHVL Bop." : "") + " Finish Ending A before Day 3 Night: everyone left moonscorches then." })),
  PEOPLE.filter(p => p[2]).map(([id, name, form, early]) => ({ id: "kill_" + id, title: "Kill moonscorched " + name, verb: "kill", person: id, ends: early ? ["A", "B", "C"] : ["A", "B"], combat: "Kill " + form, where: "wiki: Moonscorch", detail: "Moonscorched form: " + form + "." })),
  PEOPLE.filter(p => p[5]).map(([id, name]) => ({ id: "sac_" + id, title: "Sacrifice " + name + " to Gro-goroth", verb: "sac", person: id, combat: "The contestant turns hostile", party: "recruit " + name, where: "wiki: Ritual Circles", detail: "Recruit them, then offer them on an Asymmetric circle with the Gro-goroth sigil (Skin Bible - Gro-goroth and Chalk). They turn hostile: kill them." })));
const VERB_LIMIT = { kill: 4, save: 2, sac: 1, marry: 1 };
/* Only these accept a sacrifice (wiki: Ritual Circles F&H1). Marriage partners depend on who you play. */
const SACRIFICEABLE = ["girl", "moonless", "undead", "skeleton", "demonkid"];
const UNDEAD = ["undead", "skeleton"];
/* raised corpses: a party can hold several, each with its own name */
const SUMMON_ALLY = ["undead", "skeleton", "ghoul"];
const PARTNERS = { cahara: ["darce", "ragnvaldr", "undead"], darce: ["cahara", "ragnvaldr", "undead"], ragnvaldr: ["cahara", "darce", "undead"], enki: ["undead"] };
const FH1_NAMES = { cahara: "Cahara", darce: "D'arce", enki: "Enki", ragnvaldr: "Ragnvaldr", girl: "The Girl", moonless: "Moonless", demonkid: "Demon Kid", undead: "a Ghoul", skeleton: "a Skeleton" };
const FH1_GOALS = [{ id: "save_girl", title: "Save The Girl", verb: "save", person: "girl", ends: ["A", "C", "D", "E"], party: "recruit the Girl", where: "wiki: Girl", detail: "Cage at Level 1 Entrance. Open it with Lockpicking, a Small key or a Red vial, with room in your party." }].concat(
  SACRIFICEABLE.map(id => ({ id: "sac_" + id, title: "Sacrifice " + FH1_NAMES[id] + " to Gro-goroth", verb: "sac", person: id, party: "recruit " + FH1_NAMES[id], ends: id === "girl" ? ["B", "C", "D", "E"] : null, where: "wiki: Ritual Circles", detail: "Sacrifice them at any unused ritual circle (pray there first, the circle is consumed)." })),
  ["cahara", "darce", "ragnvaldr", "undead"].map(id => ({ id: "marry_" + id, title: "Marriage with " + FH1_NAMES[id], verb: "marry", person: id, starts: Object.keys(PARTNERS).filter(s => PARTNERS[s].includes(id)), party: "recruit " + FH1_NAMES[id], where: "wiki: Marriage", detail: "Show love at an unused ritual circle. Remove all your equipment first or it is lost. Needs non-negative Sylvian affinity." })));
/* [final title, final step, ordered route steps], from the four wiki "Ending S" pages */
const S_ROUTES = {
  cahara: ["Happy ending", "Leave the dungeon with the King's Crown.", [
    "Reach Le'garde's corpse in layer 7",
    "Buy both treasure maps and dig up the two chests in the Ancient City",
    "Kill Isayah and take treasure map #3",
    "Solve the statue puzzle in the Tombs of the Gods (Old Passage Key)",
    "Go through the giant door and dig up the King's Crown"]],
  darce: ["The true god of Fear and Hunger", "Interact with Le'garde's corpse until the cast prompt appears and cast Rebirth of the beloved.", [
    "Get Torn Instructions I (pillar with books, grand library)",
    "Get Torn Instructions II (bookcase by the ladder to the Enlightened One)",
    "Get Torn Instructions III (past Ma'habre, journal near the stack of cages)",
    "Craft the full scroll and read it to learn Rebirth of the beloved"]],
  enki: ["The enlightenment", "Sit on the Throne of Ascension with the Soul Anchor equipped and resist the ascension.", [
    "Defeat Valteil in the past Ma'habre, then talk to him in the present (never pick 'Maybe you were too weak')",
    "Get Walk on water and reach Nosramus' second laboratory",
    "Get the Soul Anchor from Nosramus",
    "Gather the New God souls (or use a scroll for the King's Passage Key) and defeat Francois"]],
  ragnvaldr: ["The god of ultra-violence", "Visit Le'garde's corpse, then leave the dungeon.", [
    "Crow Mauler soul (kill it BEFORE entering Ma'habre)", "Iron Shakespeare soul", "Cavemother soul", "Salmonsnake soul",
    "Butterfly soul (spare it, destroy the purple heart in the Temple of the True King, go back)",
    "Black Witch soul (kill her in the Grand Library)", "Nilvan's Endless soul", "Old Guardian soul (do not equip it)",
    "Chambara soul (Tormented One)", "White Angel soul", "Valteil soul", "Francois soul"]]
};
const S_EXTRAS_MAX = 3;
const S_GOALS = [].concat(...Object.entries(S_ROUTES).map(([id, [title, finish, steps]]) => {
  const own = { ending: "S", onlyStart: id, onlyWhy: "this is another character's Ending S.", where: "wiki: Ending S" };
  return steps.map((t, i) => ({ ...own, id: "s_" + id + "_" + (i + 1), step: true, title: t, detail: "Ending S route, step " + (i + 1) + " of " + steps.length + "." }))
    .concat({ ...own, id: "endS_" + id, title: "Reach Ending S: " + title, detail: finish });
}));
const both = (keys, why) => Object.fromEntries(keys.map(k => [k, why]));
const IN_ROUTE = "this is already part of this Ending S route.";
const OFF_ROUTE = "this fight is off this Ending S route.";
/* what would break or repeat each route */
const S_BANS = {
  all: { "rule:nomarriage": "becoming a Marriage already locks Ending S, so this rule adds nothing." },
  cahara: both(["boss:sylvian"], OFF_ROUTE),
  darce: { ...both(["boss:sylvian"], OFF_ROUTE), "rule:nomagic": "Rebirth of the beloved is love magic.", "rule:nobooks": "the Torn Instructions scroll has to be read." },
  enki: { ...both(["boss:valteil", "boss:francois", "boss:tormented", "boss:granny"], IN_ROUTE), "rule:pacifist": "the route needs you to defeat Valteil and Francois.", "rule:noaccess": "the route ends with the Soul Anchor equipped.", "rule:nomagic": "the route needs the Walk on water spell.", "objective:endsoul": IN_ROUTE, "objective:bluesin": "using the Passages of Ma'habre early can close Nosramus' second laboratory." },
  ragnvaldr: { ...both(["boss:crow", "boss:salmon", "boss:angel", "boss:tormented", "boss:valteil", "boss:francois", "boss:granny"], IN_ROUTE), "boss:sylvian": OFF_ROUTE, "rule:pacifist": "collecting every soul needs many kills.", "objective:endsoul": IN_ROUTE }
};
/* With Ending S as the target, the starter's whole route is in the plan and cannot be taken out. */
const isRoute = it => it.kind === "objective" && /^(s_|endS_)/.test(it.ref || "");
function lockRoute(game, p, g) {
  if (game !== "fh1") return p;
  const final = "endS_" + g.start;
  const want = g.diff === "hard" && (g.ending === "S" || (g.ending === "random" && p.items.some(i => i.ref === final)));
  if (!want) return p.items.some(isRoute) ? { ...p, items: p.items.filter(i => !isRoute(i)) } : p;
  const refs = S_ROUTES[g.start][2].map((t, i) => "s_" + g.start + "_" + (i + 1)).concat(final);
  const marry = i => (findObjective(game, i.ref) || {}).verb === "marry";
  if (p.rules.some(r => r.ref === "nomarriage") || p.items.some(marry)) p = { ...p, rules: p.rules.filter(r => r.ref !== "nomarriage"), items: p.items.filter(i => !marry(i)) };
  const have = new Map(p.items.filter(isRoute).map(i => [i.ref, i]));
  if (have.size === refs.length && refs.every(r => have.has(r))) return refreshSoulChallenges(p);
  const get = r => have.get(r) || makeGenItem(game, { kind: "objective", ref: r });
  const late = g.start === "enki" ? 2 : 1;
  return refreshSoulChallenges({ ...p, items: refs.slice(0, -late).map(get).concat(p.items.filter(i => !isRoute(i)), refs.slice(-late).map(get)) });
}
const planToS = () => game() === "fh1" && gs().diff === "hard" && (gs().ending === "S" || plan().items.some(i => i.ref === "endS_" + gs().start));
const relock = () => { S.plan[S.game] = lockRoute(S.game, S.plan[S.game], S.g[S.game]); };
/* ---- Ragnvaldr's Ending S: soul board and random fight challenges ----
   Dying ends the run, so a challenge only removes a shortcut or a comfort, never the way the boss is beaten
   (wiki strategy sections): arm removal on the Black Witch, wheel jamming on the Tormented One, the early third
   eye on Valteil, a tongue stopper on the Salmonsnake. Crow Mauler and White Angel get none. */
const ONE_HEAL = ["Only one healing item in this fight", "nohealing"];
const SOULS = [
  ["Crow Mauler", "Kill it BEFORE entering Ma'habre", []],
  ["Iron Shakespeare", "Basement, level 3", [ONE_HEAL, ["Do not destroy his legs"]]],
  ["Cavemother", "Caverns, two phases", [ONE_HEAL, ["Do not cut her wings"], ["No spells in this fight", "nomagic"]]],
  ["Salmonsnake", "Level 5 Mines", [ONE_HEAL, ["Do not destroy its eye"]]],
  ["Butterfly", "Spare it, destroy the purple heart, go back", []],
  ["Black Witch", "Kill her in the Grand Library", [ONE_HEAL, ["Only one Murky or Explosive vial"]]],
  ["Nilvan (Endless soul)", "Sleep in the Tower of Endless bed and accept her request", []],
  ["Old Guardian", "Ma'habre bridge. Do not equip the soul", [ONE_HEAL, ["Destroy at least one arm before finishing him"], ["No En Garde extra opening turn"]]],
  ["Tormented One", "Temple of Torment (Chambara soul)", [ONE_HEAL, ["No Pheromones"]]],
  ["White Angel", "Chained in a Ma'habre alley", []],
  ["Valteil", "Past Grand Library", [ONE_HEAL, ["Use the Talk trivia only once"]]],
  ["Francois", "Golden Temple throne room", [ONE_HEAL, ["Stun him with Talk only once"]]]
];
const SOUL_CHALLENGES = 3;
const RENAMED_CONDS = { "No Talk tricks to skip his turns": "Stun him with Talk only once", "No Talk: skip the trivia damage": "Use the Talk trivia only once" };
const soulOf = it => { const m = it.kind === "objective" && /^s_ragnvaldr_(\d+)$/.exec(it.ref || ""); return m ? SOULS[m[1] - 1] : null; };
/* Draws the challenges again for the souls still open; a house rule that is already on is never repeated. */
function drawSoulChallenges(items, refs) {
  const open = it => soulOf(it) && !isResolved(it);
  const choices = it => soulOf(it)[2].filter(c => !refs.includes(c[1]));
  const chosen = new Set(shuffle(items.filter(it => open(it) && choices(it).length)).slice(0, SOUL_CHALLENGES).map(it => it.ref));
  return items.map(it => open(it) ? { ...it, cond: chosen.has(it.ref) ? pick(choices(it))[0] : "" } : it);
}
function refreshSoulChallenges(p) {
  if (!p.items.some(soulOf)) return p;
  const refs = activeRuleRefs(p.rules);
  const stale = p.items.some(it => soulOf(it) && it.cond && !soulOf(it)[2].some(c => c[0] === it.cond && !refs.includes(c[1])));
  return stale || !p.items.some(it => soulOf(it) && it.cond) ? { ...p, items: drawSoulChallenges(p.items, refs) } : p;
}
function soulBoard(items, inRun, onReroll) {
  const souls = items.filter(soulOf);
  if (!souls.length) return null;
  const got = souls.filter(i => i.status === "done").length;
  const rolledAny = souls.some(i => i.cond);
  return h("div", { class: "soulboard" },
    h("div", { class: "spread" }, h("h3", null, "Ragnvaldr's souls"), h("span", { class: "count" }, inRun ? got + " of " + souls.length : souls.length + " to collect")),
    meta("All required for Ending S. " + SOUL_CHALLENGES + " fights get a random challenge."),
    h("div", { class: "souls" }, souls.map(it => {
      const [name, where] = soulOf(it);
      return h("div", { class: "soul" + (it.cond ? " hard" : "") + (inRun && it.status !== "open" ? " " + it.status : ""), "data-run": it.id },
        h("b", null, name), h("span", { class: "where" }, where),
        it.cond ? h("span", { class: "cond" }, it.cond) : null,
        inRun ? h("div", { class: "soulbtns" },
          btn("✓ Got it", () => setStatus(it.id, "done"), "small" + (it.status === "done" ? " on-done" : ""), { "aria-pressed": String(it.status === "done"), "aria-label": "Got it: " + name }),
          btn("✗ Failed", () => setStatus(it.id, "failed"), "small quiet" + (it.status === "failed" ? " on-failed" : ""), { "aria-pressed": String(it.status === "failed"), "aria-label": "Failed: " + name })) : null);
    })),
    !inRun || !rolledAny ? h("div", { class: "inline" }, btn("⟳ Reroll fight challenges", onReroll, "small")) : null);
}
/* Condition on a rolled "Kill moonscorched" goal, so the kill is a challenge even where Ending B/C or Masochist already asks
   for it. Each condition takes away something that fight really offers (wiki); a form with none (Tanaka, Levi, Karin) is never rolled. */
const MOON_CONDS = {
  samarie: ["Kill through the torso, without attacking the head", "Destroy only one of her arms"],
  marcoh: "No blinding",
  abella: "No traps",
  daan: "Do not blind the torso",
  marina: "Do not attack the head, no Murky vial and no Run",
  osaa: "No stunning",
  olivia: "Destroy both arms before the kill",
  caligura: "Destroy all six arms before the torso",
  henryk: "Lose no limbs in this fight"
};
const moonCond = (gm, o) => { const c = gm === "fh2" && o.verb === "kill" ? MOON_CONDS[o.person] : ""; return Array.isArray(c) ? pick(c) : c || ""; }; // a list means several challenges, one is drawn
const objectivesFor = gm => gm === "fh2" ? OBJECTIVES.fh2.concat(PEOPLE_GOALS) : gm === "fh1" ? OBJECTIVES.fh1.concat(FH1_GOALS, S_GOALS) : [];
const findObjective = (gm, id) => objectivesFor(gm).find(o => o.id === id) || null;
function objectiveDetail(gm, o) {
  if (o.detail) return o.detail;
  for (const sec of DATA[gm].routes) { const it = sec.items.find(x => x.id === o.src); if (it && it.meta) return it.meta; }
  return "";
}
const objectiveItem = (gm, o) => ({ id: uid(), kind: "objective", ref: o.id, text: o.title, detail: objectiveDetail(gm, o) });
const recruitItem = c => ({ id: uid(), kind: "recruit", ref: c.id, text: "Recruit " + recruitName(c), detail: c.meta || "" });
const RECRUIT_RE = /\b(recruit\w*|party member)/i;
/* active challenge vs persistent rule */
function itemRuleConflict(game, ruleRef, it) {
  const goal = it.kind === "objective" ? findObjective(game, it.ref) : null;
  const drop = { label: "Remove this goal", type: "removeItem" };
  if (game === "fh2" && ruleRef === "nosleep" && needsSleep(it)) return { reason: "this needs a later day, and time only moves when you sleep.", fix: drop };
  if (game === "fh2" && ruleRef === "skiphist" && it.ref === "joymask") return { reason: "skipping the history also skips the text adventure that gives the White key.", fix: drop };
  if (ruleRef === "loyal" && goal && goal.verb === "sac") return { reason: "a loyal party is never sacrificed.", fix: drop };
  if (game === "fh2" && ruleRef === "loyal" && goal && (goal.ending === "B" || goal.ending === "C")) return { reason: "Endings B and C need every other contestant eliminated, companions included.", fix: drop };
  if (ruleRef === "nobooks" && it.ref === "bluesin") return { reason: "without reading the Passages of Ma'habre the mines collapse.", fix: drop };
  if (ruleRef === "nomagic" && ["undead", "skeleton", "demonkid", "ghoul"].includes(it.kind === "recruit" ? it.ref : goal && goal.person)) return { reason: "this companion is raised with a spell (Necromancy or Demon seed).", fix: drop };
  if (ruleRef === "noaccess" && it.kind === "recruit" && it.ref === "nashrah") return { reason: "he only joins if you have the Eclipse Talisman equipped.", fix: drop };
  if (ruleRef === "noarmor" && it.kind === "objective" && it.ref === "penance") return { reason: "this goal is about wearing an armor.", fix: drop };
  if (ruleRef === "nomarriage" && goal && goal.verb === "marry") return { reason: "this goal is a Marriage.", fix: drop };
  if (ruleRef === "pacifist" && it.kind === "objective") {
    const o = findObjective(game, it.ref);
    if (o && o.combat) return { reason: "this goal needs a fight.", fix: { label: "Remove this goal", type: "removeItem" } };
  }
  if (ruleRef === "pacifist" && it.kind === "boss" && it.action === "defeat") {
    const info = bossInfo(game, it.ref);
    if (!info || info.cls !== "required") return { reason: "fight only when you cannot run, and this boss is optional (" + (info ? info.basis : "no required-fight wording in the data") + ").", fix: canEscape(game, it.ref) ? { label: "Switch to Escape", type: "action", action: "escape" } : { label: "Switch to Do not kill", type: "action", action: "spare" }, fix2: { label: "Remove", type: "removeItem" } };
  }
  if (ruleRef === "solo" || ruleRef === "undead") {
    if (it.kind === "recruit" && (ruleRef === "solo" || !UNDEAD.includes(it.ref))) return { reason: ruleRef === "solo" ? "you must not recruit anyone." : "only the Ghoul and Skeleton may join you.", fix: { label: "Remove this goal", type: "removeItem" } };
    const info = it.kind === "boss" ? bossInfo(game, it.ref) : null;
    if (info && info.girl && it.action === "defeat") return { reason: "this fight is fought with the Girl in your party.", fix: { label: "Remove this goal", type: "removeItem" } };
    const ob = it.kind === "objective" ? findObjective(game, it.ref) : null;
    if (ob && ob.party && !(ruleRef === "undead" && UNDEAD.includes(ob.person))) return { reason: "this goal needs someone in your party (\"" + ob.party + "\").", fix: { label: "Remove this goal", type: "removeItem" } };
    if ((it.kind === "custom" || it.kind === "goal") && RECRUIT_RE.test(it.text)) return { reason: "this goal mentions recruiting someone.", fix: { label: "Remove this goal", type: "removeItem" } };
  }
  return null;
}
/* party member added during a run vs persistent rule */
function partyRuleConflict(game, ruleRef, member) {
  if (ruleRef === "solo") return "nobody should join you.";
  if (ruleRef === "undead" && member.ref && !UNDEAD.includes(member.ref)) return "only the Ghoul and Skeleton may join you.";
  return null;
}
/* Two rules that only clash together: Demon seed comes from a book or an Empty scroll (wiki: Demon seed, Demon Kid). */
const NO_DEMON_SEED = "Demon seed is only learned from a book or an Empty scroll, so with No books on too there is no way to get the Demon Kid.";
const noDemonSeed = refs => refs.includes("nobooks") && refs.includes("noscroll");
/* Without sleeping Termina stays on Day 1 Morning (wiki: Saving, Moonscorch). These only happen later: who joins
   after that morning, every moonscorched form except Abella's, the Day 3 Night heart and the Ending B boss. */
const LATE_JOIN = ["marcoh", "daan", "marina", "olivia", "karin"];
function needsSleep(it) {
  if (it.kind === "boss") return it.ref === "rher";
  if (it.kind === "recruit") return LATE_JOIN.includes(it.ref);
  if (it.kind !== "objective") return false;
  const [, verb, who] = /^(save|sac|kill)_(\w+)$/.exec(it.ref || "") || [];
  return verb ? (verb === "kill" ? who !== "abella" : LATE_JOIN.includes(who)) : ["hardheart", "endB"].includes(it.ref);
}
/* Goals that clash in time (wiki: Moonscorch, Abella, Henryk). */
const NIGHT3 = ["hardheart", "kill_karin", "kill_marina", "kill_osaa"];
function timeClashes(items, startId) {
  /* Olivia only turns early once Daan is Pocketcat, which never happens while you play him (wiki: Moonscorch). */
  const night3 = startId === "daan" ? NIGHT3.concat("kill_olivia") : NIGHT3;
  const open = items.filter(i => !isResolved(i)), ref = i => i.kind === "objective" ? i.ref : "";
  const saving = open.some(i => /^save_/.test(ref(i))), henryk = open.some(i => ref(i) === "save_henryk");
  return open.map(it => ({ it, why: saving && night3.includes(ref(it)) ? "this only happens on Day 3 Night, and the people you save have to be out before then."
    : henryk && (/^(save|sac)_abella$/.test(ref(it)) || (it.kind === "recruit" && it.ref === "abella")) ? "saving Henryk means entering the Mayor's Manor before meeting Abella, and then she moonscorches." : "" })).filter(x => x.why);
}
/* rule vs rule, rule vs chosen start */
function ruleLevelConflicts(game, refs, startId, diff) {
  const out = [], has = r => refs.includes(r);
  if (has("nomagic") && has(game === "fh1" ? "nofasttravel" : "ownsoul")) {
    const extra = game === "fh1" ? "nofasttravel" : "ownsoul", nm = ruleName(game, extra);
    out.push({ key: "r:nomagic+" + extra, type: "rules", short: "No magic + " + nm, text: "No magic + " + nm + (game === "fh1" ? ": Blood portal is a spell, so No magic already forbids it." : ": No magic already forbids learning anything at the Hexen."), fix: { label: "Remove " + nm, type: "rule", ref: extra } });
  }
  /* one rule already covers the other */
  const covered = (big, small, why) => { if (has(big) && has(small)) { const b = ruleName(game, big), s = ruleName(game, small); out.push({ key: "r:" + big + "+" + small, type: "rules", short: b + " + " + s, text: b + " + " + s + ": " + why, fix: { label: "Remove " + s, type: "rule", ref: small } }); } };
  covered("nomagic", "onegod", "No magic already forbids learning anything at the Hexen.");
  covered("solo", "loyal", "without companions there is nobody to be loyal to.");
  if (game === "fh2") {
    covered("notrade", "nopocketcat", "No trading already includes Pocketcat.");
    covered("onehand", "nogrinder", "the Meat grinder is two-handed, so it is already out.");
  }
  if (game === "fh1") {
    if (has("nobooks") && has("nobook")) out.push({ key: "r:nobooks+nobook", type: "rules", short: "No books + No Book of enlightenment", text: "No books already covers the Book of enlightenment.", fix: { label: "Remove No Book of enlightenment", type: "rule", ref: "nobook" } });
    if (has("solo") && has("nomarriage")) out.push({ key: "r:solo+nomarriage", type: "rules", short: "No companions + No Marriage", text: "No companions + No Marriage: a Marriage needs a partner in your party, so the first rule already forbids it.", fix: { label: "Remove No Marriage", type: "rule", ref: "nomarriage" } });
    if (has("solo") && has("undead")) out.push({ key: "r:solo+undead", type: "rules", short: "No companions + Undead crew only", text: "No companions + Undead crew only: the first forbids every party member (\"Do not recruit any party member\"), the second needs the Ghoul and Skeleton to join you.", fix: { label: "Remove Undead crew only", type: "rule", ref: "undead" } });
    if (has("nomagic") && has("undead")) out.push({ key: "r:nomagic+undead", type: "rules", short: "No magic + Undead crew only", text: "No magic + Undead crew only: the Ghoul and Skeleton are raised with Necromancy, and No magic forbids spells.", fix: { label: "Remove Undead crew only", type: "rule", ref: "undead" } });
    if (has("nomagic") && has("skipintro") && startId === "enki") out.push({ key: "s:enki+skipintro+nomagic", type: "start", short: "No magic + Skip the intro + Enki", text: "No magic + Skip the intro + Enki: skipping the intro gives Enki Necromancy and Needle worm, but No magic forbids spells.", fix: { label: "Remove No magic", type: "rule", ref: "nomagic" } });
    if (has("nomagic") && has("solo") && diff === "hard") out.push({ key: "r:solo+nomagic", type: "rules", short: "No companions + No magic", text: "No companions + No magic: on Hard Mode only the Ghoul and Skeleton can join, and both are raised with Necromancy, so No companions changes nothing.", fix: { label: "Remove No companions", type: "rule", ref: "solo" } });
    if (has("nomagic") && has("nomarriage") && !has("solo") && (diff === "hard" || startId === "enki")) out.push({ key: "r:nomagic+nomarriage", type: "rules", short: "No Marriage + No magic", text: "No Marriage + No magic: the only partner left here is undead, raised with magic, so No Marriage changes nothing.", fix: { label: "Remove No Marriage", type: "rule", ref: "nomarriage" } });
  } else {
    const who = (DATA.fh2.starts.find(x => x.id === startId) || {}).name;
    const idle = (rule, why) => out.push({ key: "s:" + startId + "+" + rule, type: "start", short: ruleName(game, rule) + " + " + who, text: ruleName(game, rule) + " + " + who + ": " + why + ", so this rule changes nothing.", fix: { label: "Remove " + ruleName(game, rule), type: "rule", ref: rule } });
    if (has("nofire") && startId === "osaa") idle("nofire", "O'saa already cannot use firearms");
    if (has("nogrinder") && ["marina", "olivia", "karin"].includes(startId)) idle("nogrinder", "the Meat grinder is two-handed and " + who + " cannot use two-handed weapons");
    if (has("nomagic") && has("skiphist") && (startId === "marina" || startId === "osaa"))
      out.push({ key: "s:" + startId + "+skiphist+nomagic", type: "start", short: "No magic + Skip the history + " + who, text: "No magic + Skip the history + " + who + ": the skipped-history kit gives " + who + " spells, but No magic forbids them.", fix: { label: "Remove No magic", type: "rule", ref: "nomagic" } });
    if (has("nofire") && has("skiphist") && (startId === "levi" || startId === "karin")) {
      const nm = startId === "levi" ? "Levi" : "Karin";
      out.push({ key: "s:" + startId + "+skiphist+nofire", type: "start", short: "No firearms + Skip the history + " + nm, text: "No firearms + Skip the history + " + nm + ": the skipped-history kit gives " + nm + " a Lugr Pistol, but No firearms forbids guns.", fix: { label: "Remove Skip the history", type: "rule", ref: "skiphist" } });
    }
  }
  return out;
}
/* Every conflict for a set of rules, challenges and (in a run) party members. Rules with broken:true are ignored. */
function collectConflicts(game, startId, rules, items, keep, party, withRuleLevel, mode) {
  const refs = activeRuleRefs(rules), out = [];
  const add = c => { c.dismissed = keep.includes(c.key); out.push(c); };
  if (withRuleLevel) ruleLevelConflicts(game, refs, startId, mode && mode.diff).forEach(add);
  if (mode) {
    const toS = mode.ending === "S" || items.some(i => i.kind === "objective" && (findObjective(game, i.ref) || {}).ending === "S");
    const ctx = { diff: mode.diff, start: startId, ending: toS ? "S" : mode.ending };
    if (withRuleLevel) refs.forEach(ref => {
      const why = banReason(game, "rule", ref, ctx);
      if (why) add({ key: "d:" + ctx.diff + ":" + ref, type: "rules", short: ruleName(game, ref), text: ruleName(game, ref) + ": " + why, fix: { label: "Remove " + ruleName(game, ref), type: "rule", ref } });
    });
    /* Walk the list narrowing the endings still reachable: an item that leaves none is the contradiction. */
    let possible = mode.ending && mode.ending !== "random" ? [mode.ending] : toS && openEndings(game, ctx.diff).includes("S") ? ["S"] : openEndings(game, ctx.diff);
    const people = new Map();
    const isLegPair = (a, b) => (a.kind === "objective" && a.ref === "legtimer" && b.kind === "recruit" && b.ref === "legarde") || (b.kind === "objective" && b.ref === "legtimer" && a.kind === "recruit" && a.ref === "legarde");
    const spared = items.filter(i => i.kind === "boss" && (i.action === "spare" || i.action === "escape")).map(i => i.ref);
    const penance = game === "fh1" && items.some(i => i.kind === "objective" && i.ref === "penance" && i.status !== "failed");
    items.forEach(it => {
      if (it.status === "done" || it.status === "failed") return;
      const ob = it.kind === "objective" ? findObjective(game, it.ref) : null;
      const who = ob ? ob.person : it.kind === "recruit" ? it.ref : null;
      if (who) {
        const prev = people.get(who) || [];
        if (prev.some(p => !isLegPair(p, it))) add({ key: "w:" + it.id, type: "item", itemId: it.id, short: it.text, text: it.text + ": this character already has another goal in this run.", fix: { label: "Remove this goal", type: "removeItem" } });
        people.set(who, prev.concat([it]));
      }
      if (ob && ob.boss && spared.includes(ob.boss)) add({ key: "s:" + it.id, type: "item", itemId: it.id, short: it.text, text: it.text + ": you promised not to kill the boss that drops it.", fix: { label: "Remove this goal", type: "removeItem" } });
      const remove = { label: "Remove this goal", type: "removeItem" };
      if (ob && (ob.verb === "marry" || ob.verb === "sac") && penance) add({ key: "n:" + it.id, type: "item", itemId: it.id, short: it.text, text: it.text + (ob.verb === "marry" ? ": the Penance armor never comes off and blocks Marriage." : ": the Penance armor never comes off and can block rituals."), fix: remove });
      if (penance && ((it.kind === "recruit" && it.ref === "demonkid") || (ob && ob.person === "demonkid" && ob.verb !== "sac"))) add({ key: "n:" + it.id, type: "item", itemId: it.id, short: it.text, text: it.text + ": the Penance armor never comes off and blocks Demon seed.", fix: remove });
      const why = banReason(game, it.kind, it.ref, ctx);
      if (why) { add({ key: "b:" + it.id, type: "item", itemId: it.id, short: it.text, text: it.text + ": " + why, fix: remove }); return; }
      const ends = itemEndings(game, it);
      if (!ends) return;
      const left = possible.filter(e => ends.includes(e));
      if (left.length) possible = left;
      else if (sparesSoul(game, it)) add({ key: "e:" + it.id, type: "item", itemId: it.id, short: it.text, text: it.text + ": Endings C and D need this boss's soul.", fix: remove });
      else add({ key: "e:" + it.id, type: "item", itemId: it.id, short: it.text, text: it.text + ": only fits Ending " + ends.join(" or ") + ", but this run is heading to Ending " + (possible.join(" or ") || "none") + ".", fix: remove });
    });
  }
  if (mode && game === "fh2") timeClashes(items, startId).forEach(({ it, why }) => add({ key: "t:" + it.id, type: "item", itemId: it.id, short: it.text, text: it.text + ": " + why, fix: { label: "Remove this goal", type: "removeItem" } }));
  items.forEach(it => {
    if (it.status === "done" || it.status === "failed") return;
    refs.forEach(ref => {
      const c = itemRuleConflict(game, ref, it);
      if (c) add({ key: "i:" + it.id + ":" + ref, type: "item", itemId: it.id, ruleRef: ref, short: ruleName(game, ref), text: ruleName(game, ref) + ": " + c.reason, fix: c.fix, fix2: c.fix2 });
    });
    const who = it.kind === "recruit" ? it.ref : it.kind === "objective" ? (findObjective(game, it.ref) || {}).person : null;
    if (who === "demonkid" && noDemonSeed(refs)) add({ key: "i:" + it.id + ":demonseed", type: "item", itemId: it.id, ruleRef: "noscroll", short: ruleName(game, "noscroll"), text: ruleName(game, "noscroll") + ": " + NO_DEMON_SEED, fix: { label: "Remove this goal", type: "removeItem" } });
  });
  if (noDemonSeed(refs)) (party || []).filter(m => m.ref === "demonkid" && m.joined !== false).forEach(m => add({ key: "p:" + m.id + ":demonseed", type: "party", memberId: m.id, ruleRef: "noscroll", short: ruleName(game, "noscroll"), text: ruleName(game, "noscroll") + ": " + NO_DEMON_SEED + " (" + m.name + " joined)", fix: { label: "Mark " + ruleName(game, "noscroll") + " Broken", type: "break", ref: "noscroll" } }));
  (party || []).filter(m => m.joined !== false).forEach(m => refs.forEach(ref => {
    const reason = partyRuleConflict(game, ref, m);
    if (reason) add({ key: "p:" + m.id + ":" + ref, type: "party", memberId: m.id, ruleRef: ref, short: ruleName(game, ref), text: ruleName(game, ref) + ": " + reason + " (" + m.name + " joined)", fix: { label: "Mark " + ruleName(game, ref) + " Broken", type: "break", ref } });
  }));
  return out;
}

function freshPlan() { return { rules: [], items: [], keep: [], stash: [], seeded: false }; }
const strArr = v => Array.isArray(v) ? v.filter(x => typeof x === "string") : [];
function sanitizePlanItem(it) {
  if (!it || typeof it !== "object" || typeof it.text !== "string") return null;
  const kind = ["rule", "custom", "boss", "goal", "recruit", "objective"].includes(it.kind) ? it.kind : "custom";
  const out = { id: typeof it.id === "string" ? it.id : uid(), kind, ref: safeRef(it.ref), text: it.text.replace(/Ghoul \/ (Skeleton|Black Kalev) \/ Blood golem/, "Ghoul"), detail: typeof it.detail === "string" ? it.detail : "" };
  if (typeof it.action === "string" && KNOWN_ACTIONS.includes(it.action)) out.action = it.action;
  if (it.rolled === true) out.rolled = true;
  if (it.gen === true) out.gen = true;
  if (typeof it.cond === "string") out.cond = RENAMED_CONDS[it.cond] || it.cond;
  if (typeof it.userSet === "boolean") out.userSet = it.userSet;
  return out;
}
const isRuleItem = it => it.kind === "rule";
/* Rule and objective descriptions are stored with the save: take them from the data so a rewording reaches old saves. */
const freshText = gm => it => {
  const o = it.kind === "objective" && findObjective(gm, it.ref);
  const detail = it.kind === "rule" ? (DATA[gm].challenges.find(c => c.id === it.ref) || {}).rule : o && objectiveDetail(gm, o);
  return detail ? { ...it, detail } : it;
};
/* Plans store persistent rules in rules and active challenges in items (v2 plans kept both in items: house-rule items become rules).
   Boss goals saved before boss actions existed get an action from the data and rules, marked userSet:false. */
function sanitizePlan(p, game) {
  const out = freshPlan();
  if (p && typeof p === "object") {
    const items = Array.isArray(p.items) ? p.items.map(sanitizePlanItem).filter(Boolean) : [];
    if (Array.isArray(p.rules)) {
      out.rules = p.rules.map(sanitizePlanItem).filter(Boolean);
      out.items = items.filter(it => !isRuleItem(it));
      items.filter(isRuleItem).forEach(it => { if (!out.rules.some(r => r.id === it.id)) out.rules.push(it); });
    } else {
      out.rules = items.filter(isRuleItem);
      out.items = items.filter(it => !isRuleItem(it));
    }
    out.keep = strArr(p.keep);
    out.stash = Array.isArray(p.stash) ? p.stash.map(sanitizePlanItem).filter(x => x && x.kind === "boss") : [];
    out.seeded = !!p.seeded;
  }
  out.rules = out.rules.map(freshText(game));
  out.items = normalizeBosses(game, out.items.map(freshText(game)), activeRuleRefs(out.rules));
  out.stash = normalizeBosses(game, out.stash, []);
  return syncPlan(game, out);
}
function sanitizeRunItem(it) {
  const b = sanitizePlanItem(it);
  if (!b) return null;
  b.status = ["done", "failed"].includes(it.status) ? it.status : "open";
  return b;
}
function sanitizeRunRule(it) {
  const b = sanitizePlanItem(it);
  if (!b) return null;
  // v2 runs tracked rules with Done/Failed: a rule marked Failed counts as broken.
  b.broken = typeof it.broken === "boolean" ? it.broken : it.status === "failed";
  b.brokenAt = typeof it.brokenAt === "string" ? it.brokenAt : "";
  b.brokenBy = typeof it.brokenBy === "string" ? it.brokenBy : "";
  b.brokenReason = typeof it.brokenReason === "string" ? it.brokenReason : "";
  b.brokenDeathId = typeof it.brokenDeathId === "string" ? it.brokenDeathId : "";
  return b;
}
function sanitizeParty(arr) {
  if (!Array.isArray(arr)) return [];
  return arr.filter(x => x && typeof x === "object" && typeof x.name === "string").map(x => ({ id: typeof x.id === "string" ? x.id : uid(), name: x.name.replace(/^Ghoul \/ (Skeleton|Black Kalev) \/ Blood golem$/, "Ghoul"), ref: safeRef(x.ref), state: ["with", "left", "train", "bop", "met", "moonscorched", "sacrificed", "married", "dead"].includes(x.state) ? x.state : "with", joined: x.joined !== false, ...(x.soul === true ? { soul: true } : {}) })).map(p => (["caligura", "august"].includes(p.ref) && ["train", "bop"].includes(p.state) ? { ...p, state: "met" } : p.ref === "august" && p.state === "moonscorched" ? { ...p, state: "dead" } : p.ref === "pav" && p.state === "bop" ? { ...p, state: "train" } : p));
}
/* ---------- run journal: what happened, in order ---------- */
const PHASES = [1, 2, 3].flatMap(d => ["Morning", "Evening", "Night"].map(p => "Day " + d + " " + p));
const LOG_KINDS = ["start", "fate", "done", "failed", "broken", "sleep", "death", "note", "end"];
const FATE_STATES = ["with", "left", "train", "bop", "met", "moonscorched", "sacrificed", "married", "dead"];
const LOG_MAX = 400;
const FATE_LINE = { with: "{name} joined the party.", left: "{name} was left behind.", train: "{name} was left on the train.", bop: "{name} was left at PRHVL Bop.", met: "Met {name}.", moonscorched: "{name} turned moonscorched.", sacrificed: "{name} was sacrificed.", married: "{name} was married.", dead: "{name} died." };
const LOG_LINE = { start: "Run started as {name}.", done: "Done: {name}", failed: "Failed: {name}", broken: "Broke a rule: {name}", sleep: "Slept. Now it is {name}." };
const END_LINE = { win: "The run ended in a win.", death: "The run ended in death.", abandoned: "The run was abandoned." };
const clip = (v, n) => typeof v === "string" ? v.slice(0, n) : "";
/* Termina only, and only while the No sleeping rule is not in force */
/* Masochist starts on Day 3 Night and sleeping there is a game over, so it has no clock */
const tracksTime = a => a.game === "fh2" && a.diff !== FH2.diffs.find(x => x.id === "maso").name && !(a.rules || []).some(r => r.ref === "nosleep" && !r.broken);
function sanitizeLog(arr) {
  if (!Array.isArray(arr)) return [];
  return arr.filter(e => e && typeof e === "object" && LOG_KINDS.includes(e.k)).slice(-LOG_MAX).map(e => ({
    id: typeof e.id === "string" ? e.id.slice(0, 20) : uid(),
    at: clip(e.at, 40),
    ph: Number.isInteger(e.ph) && e.ph >= 0 && e.ph < PHASES.length ? e.ph : -1,
    k: e.k, n: clip(e.n, 300), r: safeRef(e.r), s: FATE_STATES.includes(e.s) ? e.s : "", t: clip(e.t, 2000), x: clip(e.x, 20)
  }));
}
/* what a shared run link carries: no notes, no plan, just what happened */
function sanitizeSnapshot(p) {
  if (!p || typeof p !== "object" || p.v !== 1 || !["fh1", "fh2"].includes(p.game)) return null;
  const arr = v => Array.isArray(v) ? v.filter(x => x && typeof x === "object") : [];
  return {
    v: 1, game: p.game, start: clip(p.start, 120), own: safeRef(p.own), diff: clip(p.diff, 60),
    started: clip(p.started, 20), ended: clip(p.ended, 20),
    phase: Number.isInteger(p.phase) && p.phase >= -1 && p.phase < PHASES.length ? p.phase : -1,
    outcome: ["win", "death", "abandoned"].includes(p.outcome) ? p.outcome : "", ending: clip(p.ending, 200),
    items: arr(p.items).slice(0, 200).map(i => ({ t: clip(i.t, 500), k: clip(i.k, 20), c: clip(i.c, 200), s: ["done", "failed"].includes(i.s) ? i.s : "open" })),
    rules: arr(p.rules).slice(0, 100).map(x => ({ t: clip(x.t, 500), b: x.b === true, k: clip(x.k, 20) })),
    party: arr(p.party).slice(0, 60).map(m => ({ n: clip(m.n, 120), r: safeRef(m.r), s: FATE_STATES.includes(m.s) ? m.s : "with", ...(m.q === true ? { q: true } : {}) })),
    log: sanitizeLog(p.log),
    notes: clip(p.notes, 5000)
  };
}
/* aff: [key, name, how many levels that god has] (wiki: God Affinity, God Affinity F&H2) */
const TRACK_DEF = {
  fh1: {
    aff: [["gro", "Gro-goroth", 3], ["syl", "Sylvian", 2], ["alll", "Alll-mer", 1], ["depths", "God of the Depths", 2]],
    counts: [["circles", "Circles used"], ["portals", "Blood portals"], ["stones", "Soul stones"], ["scrolls", "Empty scrolls"]],
    checks: [["cube", "Cube of the Depths"], ["eclipse", "Eclipse talisman"], ["enlsoul", "Enlightened soul"], ["tormsoul", "Tormented soul"], ["endsoul", "Endless soul"], ["beacon", "Ma'habre Beacon"]]
  },
  fh2: {
    aff: [["gro", "Gro-goroth", 3], ["syl", "Sylvian", 2], ["alll", "Alll-mer", 2], ["rher", "Rher", 3], ["vin", "Vinushka", 3], ["fh", "God of F&H", 3]],
    counts: [["fh", "F&H sigils"], ["syl", "Sylvian sigils"], ["gro", "Gro-goroth sigils"], ["rher", "Rher sigils"], ["vin", "Vinushka sigils"], ["heads", "Heads"], ["stones", "Soul stones"]],
    checks: [["eff_f", "Fellatio effigy"], ["eff_h", "Hunger effigy"], ["eff_m", "Martyr effigy"], ["t1", "Tunnel 1 scope"], ["t7", "Tunnel 7 scope"], ["t4", "Tunnel 4 scope"]]
  }
};
function sanitizeTrack(gm, t) {
  const def = TRACK_DEF[gm], src = (t && typeof t === "object") ? t : {};
  const aff = {}, counts = {}, checks = {};
  def.aff.forEach(([k]) => { const v = src.affinity && src.affinity[k]; aff[k] = Number.isInteger(v) && v >= 0 && v <= 3 ? v : 0; });
  def.counts.forEach(([k]) => { const v = src.counts && src.counts[k]; counts[k] = Number.isInteger(v) && v >= 0 && v <= 999 ? v : 0; });
  def.checks.forEach(([k]) => { checks[k] = !!(src.checks && src.checks[k]); });
  return { affinity: aff, counts, checks };
}
function sanitizeActive(a) {
  if (!a || typeof a !== "object") return null;
  const gm = a.game === "fh1" ? "fh1" : "fh2";
  const rawItems = Array.isArray(a.items) ? a.items.filter(x => x && typeof x === "object") : [];
  let rules, items;
  if (Array.isArray(a.rules)) {
    rules = a.rules.map(sanitizeRunRule).filter(Boolean);
    items = rawItems.filter(x => x.kind !== "rule").map(sanitizeRunItem).filter(Boolean);
    rawItems.filter(x => x.kind === "rule").map(sanitizeRunRule).filter(Boolean).forEach(r => { if (!rules.some(q => q.id === r.id)) rules.push(r); });
  } else {
    rules = rawItems.filter(x => x.kind === "rule").map(sanitizeRunRule).filter(Boolean);
    items = rawItems.filter(x => x.kind !== "rule").map(sanitizeRunItem).filter(Boolean);
  }
  rules = rules.map(freshText(gm));
  items = normalizeBosses(gm, items.map(freshText(gm)), activeRuleRefs(rules));
  items = items.map(it => {
    const soul = soulOf(it);
    if (!soul || !it.cond || soul[2].some(c => c[0] === it.cond)) return it;
    const next = soul[2].find(c => !activeRuleRefs(rules).includes(c[1]));
    return { ...it, cond: next ? next[0] : "" };
  });
  return {
    id: typeof a.id === "string" ? a.id : uid(),
    game: gm,
    keep: strArr(a.keep),
    start: typeof a.start === "string" ? a.start : "",
    diff: typeof a.diff === "string" ? a.diff : "",
    ending: ENDINGS[gm].includes(a.ending) ? a.ending : "random",
    started: typeof a.started === "string" ? a.started : "",
    rules, items,
    party: sanitizeParty(a.party),
    notes: typeof a.notes === "string" ? a.notes : "",
    phase: Number.isInteger(a.phase) && a.phase >= 0 && a.phase < PHASES.length ? a.phase : 0,
    log: sanitizeLog(a.log),
    track: sanitizeTrack(gm, a.track)
  };
}
function sanitizeHistory(arr) {
  if (!Array.isArray(arr)) return [];
  return arr.filter(x => x && typeof x === "object").map(x => {
    let results = Array.isArray(x.results) ? x.results.filter(r => r && typeof r === "object").map(r => {
      const kind = String(r.kind ?? "custom");
      let action = (typeof r.action === "string" && KNOWN_ACTIONS.includes(r.action)) ? r.action : null;
      if (!action && kind === "boss") { const m = /^(Defeat|Avoid|Escape)\b/i.exec(String(r.text ?? "")); if (m) action = m[1].toLowerCase(); }
      return { text: String(r.text ?? ""), kind, action, status: ["done", "failed"].includes(r.status) ? r.status : "open" };
    }) : null;
    let rules = Array.isArray(x.rules) ? x.rules.filter(r => r && typeof r === "object").map(r => ({ text: String(r.text ?? ""), kind: String(r.kind ?? "rule"), broken: !!r.broken, brokenAt: typeof r.brokenAt === "string" ? r.brokenAt : "", brokenBy: typeof r.brokenBy === "string" ? r.brokenBy : "", brokenReason: typeof r.brokenReason === "string" ? r.brokenReason : "" })) : null;
    if (!rules && results) {
      // v2 history: split house-rule entries out of the ordered results.
      rules = results.filter(r => r.kind === "rule").map(r => ({ text: r.text, kind: r.kind, broken: r.status === "failed", brokenAt: "" }));
      results = results.filter(r => r.kind !== "rule");
    }
    return {
      id: typeof x.id === "string" ? x.id : uid(),
      date: typeof x.date === "string" ? x.date : "",
      started: typeof x.started === "string" ? x.started : "",
      game: x.game === "fh1" ? "fh1" : "fh2",
      start: String(x.start ?? ""), diff: String(x.diff ?? ""),
      challenges: Array.isArray(x.challenges) ? x.challenges.map(String) : [],
      results, rules,
      party: Array.isArray(x.party) ? x.party.map(String) : null,
      outcome: ["win", "death", "abandoned"].includes(x.outcome) ? x.outcome : null,
      ending: typeof x.ending === "string" ? x.ending : "",
      note: typeof x.note === "string" ? x.note : "",
      deaths: Number.isInteger(x.deaths) && x.deaths >= 0 ? x.deaths : null,
      snap: x.snap ? sanitizeSnapshot(x.snap) : null,
      track: x.track ? sanitizeTrack(x.game === "fh1" ? "fh1" : "fh2", x.track) : null
    };
  });
}
/* Build a plan from what an older (v1) save had selected: ticked house rules (persistent), own house rules and own boss entries (active). */
function seedPlan(game, g) {
  const d = DATA[game];
  const rules = [], items = [];
  d.challenges.forEach(c => { if (g.challenges && g.challenges[c.id]) rules.push({ id: uid(), kind: "rule", ref: c.id, text: c.name, detail: c.rule }); });
  ((g.extras && g.extras.challenges) || []).forEach(x => { if (x && typeof x.text === "string") items.push({ id: uid(), kind: "custom", ref: null, text: x.text, detail: "" }); });
  ((g.extras && g.extras.bosses) || []).forEach(x => { if (x && typeof x.text === "string") items.push({ id: uid(), kind: "goal", ref: null, text: x.text, detail: "" }); });
  return { rules, items, keep: [], stash: [], seeded: true };
}
function migrate(p) {
  p = (p && typeof p === "object") ? p : {};
  const out = { version: VERSION, game: p.game === "fh1" ? "fh1" : "fh2", g: {}, plan: {}, active: sanitizeActive(p.active), history: sanitizeHistory(p.history) };
  ["fh1", "fh2"].forEach(gm => {
    const raw = p.g && p.g[gm];
    out.g[gm] = sanitizeGS(gm, raw);
    if (p.plan && p.plan[gm]) out.plan[gm] = sanitizePlan(p.plan[gm], gm);
    else out.plan[gm] = seedPlan(gm, out.g[gm]);
    out.plan[gm] = pruneRules(gm, out.plan[gm], out.g[gm].diff);
    out.plan[gm] = lockRoute(gm, out.plan[gm], out.g[gm]);
    out.plan[gm].seeded = true;
  });
  return out;
}
function nowStamp() {
  const d = new Date(), p = n => String(n).padStart(2, "0");
  return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) + " " + p(d.getHours()) + ":" + p(d.getMinutes());
}
let lastSavedRaw = "";
function loadV2() {
  rollBack = null;
  const st = getStore();
  if (!st) { lastSavedRaw = ""; return migrate(null); }
  try {
    const raw = st.getItem(KEY);
    if (raw) { lastSavedRaw = raw; return migrate(JSON.parse(raw)); }
    lastSavedRaw = "";
    const old = st.getItem(OLD_KEY); // first open: bring history over, with the new "no re-draw on start" default
    const p = old ? JSON.parse(old) : null;
    if (p && p.g) Object.values(p.g).forEach(g => { if (g) g.randStart = false; });
    return migrate(p);
  } catch (e) { return migrate(null); }
}
S = loadV2();

function syncLatest() {
  const st = getStore();
  if (!st) return;
  try {
    const raw = st.getItem(KEY) || "";
    if (raw && raw !== lastSavedRaw) S = loadV2();
  } catch (e) {}
}
const syncChannel = typeof BroadcastChannel !== "undefined" ? new BroadcastChannel("fh-run-planner-sync") : null;
const notifySync = kind => { if (syncChannel) try { syncChannel.postMessage(kind); } catch (e) {} };
function save() {
  const st = getStore();
  if (!st) { storeOk = false; updateStoreMsg(); return; }
  try {
    const raw = JSON.stringify(S);
    st.setItem(KEY, raw);
    lastSavedRaw = raw;
    storeOk = true;
    notifySync("state");
  } catch (e) { storeOk = false; }
  updateStoreMsg();
}
function updateStoreMsg() {
  const el = document.getElementById("storeState");
  if (el) el.textContent = tr(storeOk ? "Saving is on." : "This browser blocks saving, so nothing is kept after you close the page.");
}
function upd(fn) { syncLatest(); rollBack = null; S.g[S.game] = fn(S.g[S.game]); relock(); save(); render(); }
const plan = () => S.plan[S.game];
function updPlan(fn) { syncLatest(); rollBack = null; S.plan[S.game] = fn(S.plan[S.game]); relock(); save(); render(); }
function updActive(fn, rerender) {
  syncLatest();
  if (!S.active) return;
  S.active = fn(S.active);
  save();
  if (rerender !== false) render();
  else syncNotesSilent();
}

/* ======================= language =======================
   Data and saves stay in English; text is translated only when it is drawn, so switching languages also
   translates runs already saved. Game terms (bosses, items, skills, places) keep their in-game English names. */
const LANG_KEY = "fh-run-planner-lang";
let LANG = typeof navigator !== "undefined" && /^pt/i.test(navigator.language || "") ? "pt" : "en";
try { const saved = localStorage.getItem(LANG_KEY); if (saved === "pt" || saved === "en") LANG = saved; } catch (e) {}
const PT = {
 "Mind only after Panophobia": "Mind só depois da Panophobia",
 "Restore Mind only after you get Panophobia. Do not use bugs to remove the phobia.": "Só recupere Mind depois de pegar Panophobia. Não use bugs para tirar a fobia.",
 "Restore Mind only after you get Panophobia. Do not use bugs to remove the phobia, such as dying to Needles.": "Só recupere Mind depois de pegar Panophobia. Não use bugs para tirar a fobia, como morrer para o Needles.",
 "Any time before Day 3 Night: lower floor of Tunnel 1. Be insistent about helping; fail there and he cannot be recruited.": "A qualquer momento antes da noite do Dia 3: andar de baixo do Tunnel 1. Insista em ajudar; se falhar ali, não dá mais para recrutar.",
 "Before Day 3 Night: lower floor of Tunnel 1, insist on helping.": "Antes da noite do Dia 3: andar de baixo do Tunnel 1, insista em ajudar.",
 "Day 1 Morning: he flees from the basement of the Old House. Day 1 Morning or Evening: give him Heroin in the Restaurant Bilý Vul kitchen. Day 2 Morning: save him from Caligura at Prehevil West (News Agency), then find him at the Orphanage.": "Manhã do Dia 1: ele foge do porão da Old House. Manhã ou fim de tarde do Dia 1: dê Heroin a ele na cozinha do Restaurant Bilý Vul. Manhã do Dia 2: salve-o do Caligura em Prehevil West (News Agency) e depois encontre-o no Orphanage.",
 "Day 1 Morning: he flees from the basement of the Old House. Day 1 Morning or Evening: give him Heroin in the Restaurant Bilý Vul kitchen. Day 1 Night to Day 2 Morning: save him from Caligura at Prehevil West (News Agency), then go to the Orphanage.": "Manhã do Dia 1: ele foge do porão da Old House. Manhã ou fim de tarde do Dia 1: dê Heroin a ele na cozinha do Restaurant Bilý Vul. Noite do Dia 1 até manhã do Dia 2: salve-o do Caligura em Prehevil West (News Agency) e vá para o Orphanage.",
 "Day 1 Morning or Evening: give him Heroin (Restaurant kitchen), or Day 2 Morning: save him from Caligura at Prehevil West.": "Manhã ou fim de tarde do Dia 1: dê Heroin (cozinha do restaurante), ou manhã do Dia 2: salve-o do Caligura em Prehevil West.",
 "Give Levi Heroin in the Restaurant Bilý Vul kitchen on Day 1, Morning or Evening.": "Dê Heroin ao Levi na cozinha do Restaurant Bilý Vul no Dia 1, de manhã ou no fim de tarde.",
 "Day 2: in front of the News Agency. Day 2 Evening: save her from the Weeping Scope if Levi became it.": "Dia 2: em frente à News Agency. Fim de tarde do Dia 2: salve-a do Weeping Scope, se o Levi tiver virado ele.",
 "Mercenary": "Mercenário",
 "Endless soul (Endless skill tree)": "Endless soul (árvore de skills Endless)",
 "Scimitar, Leather vest. 3 Torch + 2 Lucky coin if main character. Stats 30 Atk / 16 Def / 16 MAtk / 16 MDef / 10 Agi / 32 Luck.": "Scimitar, Leather vest. 3 Torch + 2 Lucky coin se for o personagem principal. Atributos: 30 Atk / 16 Def / 16 MAtk / 16 MDef / 10 Agi / 32 Luck.",
 "Any weapon except Dagger and Skeletal arm; no armor limits. Can be a Marriage and a Marriage (Fusion). Cannot be sacrificed at ritual circles.": "Qualquer arma exceto Dagger e Skeletal arm; sem limite de armadura. Pode virar Marriage e Marriage (Fusion). Não pode ser sacrificado em círculos de ritual.",
 "Skipping the intro gives Lockpicking and Escape plan.": "Pular a intro dá Lockpicking e Escape plan.",
 "Avoid-everything line: Become a burglar (Lockpicking), Abandon your comrades (Escape plan), Rush straight to the mission (Dash). Cahara needs only one choice for Dash. Beginner-friendly per the GameFAQs guide.": "Linha para evitar tudo: Become a burglar (Lockpicking), Abandon your comrades (Escape plan), Rush straight to the mission (Dash). Cahara precisa de só uma escolha para ter Dash. Bom para iniciantes, segundo o guia do GameFAQs.",
 "Holy knight": "Cavaleira sagrada",
 "Domination soul (Domination skill tree)": "Domination soul (árvore de skills Domination)",
 "Intro choice sets the kit. Skipping gives Long sword, Eagle crest shield, Plate mail. Stats 30 / 16 / 16 / 16 / 10 / 32.": "A escolha na intro define o kit. Pular dá Long sword, Eagle crest shield, Plate mail. Atributos: 30 / 16 / 16 / 16 / 10 / 32.",
 "Any weapon except Dagger and Skeletal arm; no armor limits. Can be a Marriage but refuses Fusion. Cannot be sacrificed.": "Qualquer arma exceto Dagger e Skeletal arm; sem limite de armadura. Pode virar Marriage, mas recusa Fusion. Não pode ser sacrificada.",
 "Skipping the intro gives Long sword, Eagle crest shield, Plate mail, plus Fast attack and Defence stance.": "Pular a intro dá Long sword, Eagle crest shield, Plate mail, mais Fast attack e Defence stance.",
 "Do not skip. Wiki best-start line: dodge the sword (Fast stance), Break ties with family (enables Dash), Spearhead the assault (Iron spear, Iron cuirass, Arm guards) or Take the rear (Long sword, Eagle crest shield, Plate mail, Leg guards), then Rush straight after him (teaches Dash). Fighter pick.": "Não pule. Melhor linha segundo a wiki: desvie da espada (Fast stance), Break ties with family (libera Dash), Spearhead the assault (Iron spear, Iron cuirass, Arm guards) ou Take the rear (Long sword, Eagle crest shield, Plate mail, Leg guards), depois Rush straight after him (ensina Dash). Escolha de lutadora.",
 "High priest": "Alto sacerdote",
 "Enlightened soul (Enlightenment skill tree)": "Enlightened soul (árvore de skills Enlightenment)",
 "Short sword, High priest's robe, Counter-magic skill. 3 Torch + 2 Lucky coin if main character. Stats 30 / 16 / 16 / 16 / 10 / 32.": "Short sword, High priest's robe, skill Counter-magic. 3 Torch + 2 Lucky coin se for o personagem principal. Atributos: 30 / 16 / 16 / 16 / 10 / 32.",
 "Short sword, High priest's robe. 3 Torch + 2 Lucky coin if main character. Stats 30 / 16 / 16 / 16 / 10 / 32.": "Short sword, High priest's robe. 3 Torch + 2 Lucky coin se for o personagem principal. Atributos: 30 / 16 / 16 / 16 / 10 / 32.",
 "ONLY one-handed swords and maces. Cannot wear Plate helmet, Gaunt bascinet, Plate mail, Iron cuirass, Gaunt plate armor, Arm guards or Leg guards. Can be a Marriage, refuses Fusion.": "SÓ espadas e maças de uma mão. Não usa Plate helmet, Gaunt bascinet, Plate mail, Iron cuirass, Gaunt plate armor, Arm guards nem Leg guards. Pode virar Marriage, recusa Fusion.",
 "Skipping the intro gives Necromancy and Needle worm.": "Pular a intro dá Necromancy e Needle worm.",
 "Magic-leaning start with a restricted loadout. Good for a variety run if you want to lean on spells and companions.": "Começo voltado para magia, com equipamento restrito. Bom para variar se você quiser se apoiar em magias e companheiros.",
 "Outlander": "Forasteiro",
 "Tormented soul (Torment skill tree)": "Tormented soul (árvore de skills Torment)",
 "Attack 40 instead of 30 (the only start with it). 3 Torch + 2 Lucky coin if main character. Intro picks set weapons.": "Ataque 40 em vez de 30 (o único começo com isso). 3 Torch + 2 Lucky coin se for o personagem principal. As escolhas da intro definem as armas.",
 "Skipping the intro gives 5 Iron arrows, 1 Bear trap, plus Devour and War cry.": "Pular a intro dá 5 Iron arrows, 1 Bear trap, mais Devour e War cry.",
 "Wiki calls it the most limited intro, recommended for players with some experience. Best-start line: Choose bow and arrows, Devour your fallen comrades, Don't touch anything and flee (enables Dash; avoids the Vinland coin flip), Rush straight after him (teaches Dash).": "A wiki chama de intro mais limitada, recomendada para quem já tem alguma experiência. Melhor linha: Choose bow and arrows, Devour your fallen comrades, Don't touch anything and flee (libera Dash e evita o cara ou coroa de Vinland), Rush straight after him (ensina Dash).",
 "The default experience. The GameFAQs guide strongly suggests learning the game here before the harder modes.": "A experiência padrão. O guia do GameFAQs recomenda muito aprender o jogo aqui antes dos modos mais difíceis.",
 "Intended experience; starting characters you do not pick can be recruited.": "A experiência pretendida; os personagens iniciais que você não escolher podem ser recrutados.",
 "Le'garde is alive if you reach his cell in Level 7 Catacombs within 30 minutes (menu time excluded).": "Le'garde está vivo se você chegar à cela dele nas Catacombs (nível 7) em até 30 minutos (sem contar o tempo de menu).",
 "Saving: beds need a won coin flip; Book of enlightenment saves once.": "Saves: camas exigem vencer um cara ou coroa; o Book of enlightenment salva uma vez.",
 "Harder than the default. The wiki lists these changes.": "Mais difícil que o padrão. A wiki lista estas mudanças.",
 "Reduced escape chances.": "Chance de fuga reduzida.",
 "Rotten food replaces some drops.": "Comida podre substitui alguns drops.",
 "Darkness blocks much more of your vision.": "A escuridão bloqueia muito mais a visão.",
 "Jaggedjaw enemies can follow you into the dungeon unless you take the side passage.": "Inimigos Jaggedjaw podem te seguir para dentro da masmorra, a menos que você pegue a passagem lateral.",
 "Enemies deal more damage and have more health.": "Inimigos causam mais dano e têm mais vida.",
 "Failing the coin flip on specific bookshelves triggers a rat event that infects you.": "Perder o cara ou coroa em certas estantes dispara um evento de ratos que te infecta.",
 "Starting characters you did not pick may succumb to the dungeon if not recruited (Ragnvaldr dies if not recruited before Ma'habre).": "Personagens iniciais não escolhidos podem morrer na masmorra se não forem recrutados (Ragnvaldr morre se não for recrutado antes de Ma'habre).",
 "New ambush events. Walking past a huge hole in a Ma'habre building with the Girl in your party makes an enemy grab her (she can still be rescued).": "Novas emboscadas. Passar por um buraco enorme em um prédio de Ma'habre com a Girl no grupo faz um inimigo agarrá-la (ainda dá para resgatar).",
 "Exclusive enemies: Traces of Sylvian (The Void), Black Witch in the present Grand Library.": "Inimigos exclusivos: Traces of Sylvian (The Void), Black Witch na Grand Library do presente.",
 "Unlocked by beating the game once. Includes everything from Terror & Starvation.": "Liberado depois de zerar uma vez. Inclui tudo do Terror & Starvation.",
 "All forms of saving are unavailable.": "Nenhuma forma de save está disponível.",
 "Empty loot replaces some drops.": "Loot vazio substitui alguns drops.",
 "The only party members you can get are the Ghoul and the Skeleton.": "Os únicos membros de grupo possíveis são o Ghoul e o Skeleton.",
 "Endings A and C are unavailable (they need party members you cannot recruit).": "Os finais A e C ficam indisponíveis (precisam de companheiros que você não pode recrutar).",
 "Each starter has an exclusive Ending S in this mode (Cahara: Happy ending. D'arce: The true god of Fear and Hunger. Enki: The enlightenment. Ragnvaldr: The god of ultra-violence).": "Cada personagem inicial tem um Final S exclusivo neste modo (Cahara: Happy ending. D'arce: The true god of Fear and Hunger. Enki: The enlightenment. Ragnvaldr: The god of ultra-violence).",
 "Ending S is not possible if you become a Marriage or Marriage (Fusion) first.": "O Final S não é possível se você virar Marriage ou Marriage (Fusion) antes.",
 "No companions": "Sem companheiros",
 "Do not recruit any party member (Girl, Le'garde, starters, summons).": "Não recrute ninguém (Girl, Le'garde, personagens iniciais, invocações).",
 "Pacifist-ish": "Quase pacifista",
 "Only fight when you cannot run or sneak. Use Talk, Dash and kiting instead.": "Só lute quando não der para correr nem se esconder. Use Talk, Dash e kiting.",
 "No healing items": "Sem itens de cura",
 "No healing items in combat": "Sem itens de cura em combate",
 "During a battle, use no vials, herbs or healing food. Outside battle you can heal with anything.": "Durante a batalha, não use frascos, ervas nem comida de cura. Fora da batalha pode se curar com o que quiser.",
 "No vials, herbs or healing food in battle. Beds, rest and the Hexen are fine.": "Nada de frascos, ervas ou comida de cura em batalha. Camas, descanso e o Hexen podem.",
 "Skip the intro": "Pular a intro",
 "Take the skipped-intro kit and skills, no choices.": "Pegue o kit e as skills de intro pulada, sem escolhas.",
 "No reloading after a death. The run ends where it ends.": "Sem recarregar depois de morrer. A run acaba onde acabar.",
 "No magic": "Sem magia",
 "No spells and no Hexen Table skills. Weapons and items only.": "Nada de magias nem skills do Hexen Table. Só armas e itens.",
 "No Book of enlightenment": "Sem Book of enlightenment",
 "Beds with coin flips are your only saves.": "Camas com cara ou coroa são seus únicos saves.",
 "Undead crew only": "Só mortos-vivos",
 "Only the Ghoul and Skeleton (Necromancy) may join you.": "Só o Ghoul e o Skeleton (Necromancy) podem entrar no grupo.",
 "No Marriage": "Sem Marriage",
 "Never perform Show love at a ritual circle: no Marriage and no Marriage (Fusion).": "Nunca use Show love em um círculo de ritual: nada de Marriage nem Marriage (Fusion).",
 "No Empty scrolls": "Sem Empty scrolls",
 "Do not use any Empty scroll, so no wishes (items, skills or souls).": "Não use nenhum Empty scroll, ou seja, sem desejos (itens, skills ou almas).",
 "No books": "Sem livros",
 "Never read any book: no saves from the Book of enlightenment, no recipes, no Passages of Ma'habre. Maps and scrolls are still allowed. Blue sin and D'arce's Ending S become impossible.": "Nunca leia livros: sem saves do Book of enlightenment, sem receitas, sem Passages of Ma'habre. Mapas e pergaminhos ainda valem. Blue sin e o Final S da D'arce ficam impossíveis.",
 "No Eastern sword": "Sem Eastern sword",
 "Do not use the Eastern sword or the Purified eastern sword, found or wished for.": "Não use a Eastern sword nem a Purified eastern sword, achada ou desejada.",
 "Level 7 Catacombs. Arrive within 30 minutes of starting the run or he is dead. Needed alive for Ending C.": "Catacombs, nível 7. Chegue em até 30 minutos do início da run ou ele estará morto. Precisa estar vivo para o Final C.",
 "Cage on the first floor. Open with Lockpicking, a small key or a red vial. Must stay alive in the party for Ending A.": "Jaula no primeiro andar. Abra com Lockpicking, uma small key ou um red vial. Precisa continuar viva no grupo para o Final A.",
 "Cahara (if not chosen)": "Cahara (se não escolhido)",
 "Level 3 Prisons. He leaves with some supplies when you change area; find him again at the Mines to Catacombs passage to make him stay.": "Prisons, nível 3. Ele sai com alguns suprimentos quando você muda de área; encontre-o de novo na passagem das Mines para as Catacombs para ele ficar.",
 "D'arce (if not chosen)": "D'arce (se não escolhida)",
 "Cavedweller village, being attacked. Killing the Cavedweller recruits her but the village turns hostile. Wiki suggests getting the Cube of the Depths or Stone crown first. Needs Fear & Hunger or Terror & Starvation.": "Vila dos Cavedwellers, sendo atacada. Matar o Cavedweller a recruta, mas a vila fica hostil. A wiki sugere pegar antes o Cube of the Depths ou a Stone crown. Precisa de Fear & Hunger ou Terror & Starvation.",
 "Enki (if not chosen)": "Enki (se não escolhido)",
 "Library: ask only his name. Get the Eclipse Talisman, talk to him again in the Catacombs library, refuse to give the talisman, then accept his services.": "Library: pergunte só o nome dele. Pegue o Eclipse Talisman, fale de novo com ele na biblioteca das Catacombs, recuse entregar o talismã e depois aceite os serviços dele.",
 "Ragnvaldr (if not chosen)": "Ragnvaldr (se não escolhido)",
 "Courtyard, exhaust dialogue; find him again on the fourth Thicket level and exhaust dialogue again. Dies before Ma'habre in Terror & Starvation if not recruited.": "Courtyard: esgote o diálogo; encontre-o de novo no quarto nível da Thicket e esgote o diálogo outra vez. Em Terror & Starvation, morre antes de Ma'habre se não for recrutado.",
 "Backyard, exhaust dialogue; find him again on the fourth Thicket level and exhaust dialogue again. Dies before Ma'habre in Terror & Starvation if not recruited.": "Backyard, esgote o diálogo; encontre-o de novo no quarto nível da Thicket e esgote o diálogo outra vez. Em Terror & Starvation, morre antes de Ma'habre se não for recrutado.",
 "Level 2 Blood Pit, search the piles of bodies. Needs the Eclipse Talisman equipped and the Cube of the Depths in your inventory. Talk each turn and answer his questions correctly. Not in Hard Mode.": "Level 2 Blood Pit: vasculhe as pilhas de corpos. Precisa do Eclipse Talisman equipado e do Cube of the Depths no inventário. Use Talk a cada turno e responda certo. Não dá no Hard Mode.",
 "Needs the Eclipse Talisman equipped and the Cube of the Depths in your inventory. Talk each turn and answer his questions correctly.": "Precisa do Eclipse Talisman equipado e do Cube of the Depths no inventário. Use Talk a cada turno e responda certo.",
 "Cavern below the blood pit. Use Talk in battle and offer two Rotten Meats, one after another.": "Caverna abaixo do poço de sangue. Use Talk na batalha e ofereça duas Rotten Meats, uma depois da outra.",
 "Use the Demon Seed on a corpse. Grows large enough to help in fights after a while.": "Use o Demon Seed em um cadáver. Depois de um tempo cresce o bastante para ajudar nas lutas.",
 "Necromancy on a dead ghoul or skeleton; the Blood golem skill in battle.": "Necromancy em um ghoul ou skeleton morto; a skill Blood golem em batalha.",
 "Opening: Level 1": "Início: nível 1",
 "Light a torch (T) before entering the Basement or main dungeon": "Acenda uma tocha (T) antes de entrar no Basement ou na masmorra principal",
 "Do not idle on the start screen: dogs attack if you wait too long.": "Não fique parado na tela inicial: os cachorros atacam se você demorar.",
 "First save: bed in Level 1 Inner Hall near Buckman": "Primeiro save: cama no Inner Hall (nível 1), perto do Buckman",
 "Saving needs a won coin flip (hold Shift to add an extra coin). A loss spawns an enemy; leave the room and re-enter to retry.": "Salvar exige vencer um cara ou coroa (segure Shift para usar uma moeda extra). Se perder, surge um inimigo; saia da sala e volte para tentar de novo.",
 "Kill the two dark priests at the Inner Hall entrance": "Mate os dois dark priests na entrada do Inner Hall",
 "Cut the arm holding the lantern and they only have the coin flip. One drops a Soul stone, the other a Purifying talisman.": "Corte o braço que segura a lanterna e eles ficam só com o ataque de cara ou coroa. Um dropa Soul stone, o outro Purifying talisman.",
 "Alll-mer affinity, then Blood Portal": "Afinidade com Alll-mer e depois Blood Portal",
 "Pray at the Level 1 ritual circle and at the Backyard Alll-mer statue, and sacrifice the crucified man in the Inner Hall, next to the dark priests. Learn Blood Portal at the Hexen Table behind the Eastern-symbol door (dispel it with Purifying talisman or counter magic). Then open portals at ritual circles for fast travel.": "Reze no círculo de ritual do nível 1 e na estátua de Alll-mer no Backyard, e sacrifique o homem crucificado no Inner Hall, ao lado dos dark priests. Aprenda Blood Portal no Hexen Table atrás da porta com o símbolo oriental (dissipe com Purifying talisman ou counter magic). Depois abra portais nos círculos de ritual para viajar rápido.",
 "Pray at the Level 1 ritual circle and at the Backyard Alll-mer statue, and sacrifice the crucified man in the Courtyard. Learn Blood Portal at the Hexen Table behind the Eastern-symbol door (dispel it with Purifying talisman or counter magic). Then open portals at ritual circles for fast travel.": "Reze no círculo de ritual do nível 1 e na estátua de Alll-mer no Backyard, e sacrifique o homem crucificado no Courtyard. Aprenda Blood Portal no Hexen Table atrás da porta com o símbolo oriental (dissipe com Purifying talisman ou counter magic). Depois abra portais nos círculos de ritual para viajar rápido.",
 "Use Soul stones on normal corpses for Lesser Souls": "Use Soul stones em cadáveres comuns para obter Lesser Souls",
 "Lesser Souls pay for Hexen Table skills.": "Lesser Souls pagam as skills do Hexen Table.",
 "First path split: Thicket or Mines": "Primeira divisão: Thicket ou Mines",
 "Thicket route (fastest to Le'garde; needed for Endings A and B)": "Rota da Thicket (mais rápida até o Le'garde; necessária para os Finais A e B)",
 "Explosive vial on the rubble in the top right of the Backyard, then the Hidden Backyard (dogs: Talk, throw the stick). Level 3 has an infinite Lucky coin. Do not fight mumblers. Falling through the Deeper Thicket leads to Level 7 Catacombs.": "Explosive vial no entulho no canto superior direito do Backyard, depois o Hidden Backyard (cachorros: Talk, jogue o graveto). O nível 3 tem uma Lucky coin infinita. Não lute com mumblers. Cair pela Deeper Thicket leva às Catacombs (nível 7).",
 "Mines route (you need it eventually for the Cube of the Depths)": "Rota das Mines (você vai precisar dela pelo Cube of the Depths)",
 "Fall through the Inner Hall floor (coin flip) or take the 2F key from Trortur to reach the prison. Get the 3F key from the stair guard, pull the lever to enable the Blood Pit elevator, then Level 4 Cavern and Level 5 Mines.": "Caia pelo chão do Inner Hall (cara ou coroa) ou pegue a chave do 2F com o Trortur para chegar à prisão. Pegue a chave do 3F com o guarda da escada, puxe a alavanca para liberar o elevador do Blood Pit, depois Cavern (nível 4) e Mines (nível 5).",
 "Reach Le'garde's cell inside 30 minutes if you want him alive": "Chegue à cela do Le'garde em 30 minutos se quiser ele vivo",
 "Menu time does not count. Not possible in Hard Mode.": "Tempo de menu não conta. Impossível no Hard Mode.",
 "Needed to open the way to the second half (Ma'habre). The Cavedwellers guard it. Also needed to recruit Nas'hrah.": "Necessário para abrir caminho para a segunda metade (Ma'habre). Os Cavedwellers guardam. Também necessário para recrutar Nas'hrah.",
 "Steal it from a Yellow mage. Used for Enki's recruitment and Nas'hrah.": "Roube de um Yellow mage. Usado no recrutamento do Enki e do Nas'hrah.",
 "Ma'habre and souls": "Ma'habre e almas",
 "Enter Ma'habre the first time in the Present": "Entre em Ma'habre pela primeira vez no Presente",
 "GameFAQs: the first entrance cutscene needs the Present, so do not touch the Beacon first.": "GameFAQs: a cutscene da primeira entrada precisa do Presente, então não toque no Beacon antes.",
 "Cube in the Center Square Beacon, then pray to Gro-goroth at the Past statue": "Cube no Beacon da Center Square, depois reze para Gro-goroth na estátua do Passado",
 "The Present statue then tells you to collect souls.": "A estátua do Presente então manda você coletar almas.",
 "Valteil in the Grand Library, or Enki's corpse with a Soul stone.": "Valteil na Grand Library, ou o cadáver do Enki com uma Soul stone.",
 "The Tormented One in the Temple of Torment, or Ragnvaldr's corpse with a Soul stone.": "O Tormented One no Temple of Torment, ou o cadáver do Ragnvaldr com uma Soul stone.",
 "Sleep in the Tower of Endless bed for the dream sequence, or use a Soul stone on Cahara's corpse.": "Durma na cama da Tower of Endless para entrar na sequência de sonho, ou use uma Soul stone no cadáver do Cahara.",
 "Dream sequence in the Tower of Endless (the bed there is the only fully safe save), or Cahara's corpse with a Soul stone.": "Sequência de sonho na Tower of Endless (a cama de lá é o único save totalmente seguro), ou o cadáver do Cahara com uma Soul stone.",
 "Kill Francois and sit on the Throne of Ascension": "Mate Francois e sente no Throne of Ascension",
 "Needed for Endings C, C-II and D. It drops you into the Void.": "Necessário para os Finais C, C-II e D. Te joga no Void.",
 "Pick an ending target": "Escolha um final",
 "Ending A: The God of Fear and Hunger": "Final A: The God of Fear and Hunger",
 "Keep the Girl alive in the party, destroy the God of the Depths' organs, go through its mouth, fight the God of Fear and Hunger. Not possible in Hard Mode.": "Mantenha a Girl viva no grupo, destrua os órgãos do God of the Depths, atravesse a boca dele e lute contra o God of Fear and Hunger. Impossível no Hard Mode.",
 "Ending B: The Older one": "Final B: The Older one",
 "Same route without the Girl; you fight Traces of Gro-goroth.": "Mesma rota sem a Girl; você luta contra Traces of Gro-goroth.",
 "Ending C / C-II: The Yellow King / The prophecy": "Final C / C-II: The Yellow King / The prophecy",
 "Le'garde alive in the party, three souls, kill Francois, throne, Void. Fight the Yellow King, or kneel for C-II. Not possible in Hard Mode.": "Le'garde vivo no grupo, três almas, mate Francois, trono, Void. Lute contra o Yellow King ou se ajoelhe para o C-II. Impossível no Hard Mode.",
 "Ending D: A new god": "Final D: A new god",
 "As Ending C but without Le'garde alive in the party.": "Igual ao Final C, mas sem o Le'garde vivo no grupo.",
 "Ending E: Escape?": "Final E: Escape?",
 "Find Le'garde, dead or alive, then leave through the starting gate.": "Encontre o Le'garde, vivo ou morto, e saia pelo portão inicial.",
 "Ending S (Hard Mode, one per starter)": "Final S (Hard Mode, um por personagem)",
 "Cahara: all three Isayah map treasures in Ma'habre. D'arce: find Le'garde dead and resurrect him with Rebirth of the beloved. Enki: befriend Nosramus and get the Soul anchor, then follow the Ending D path. Ragnvaldr: collect every specific soul and solve the tomb statue puzzle.": "Cahara: os três tesouros dos mapas do Isayah em Ma'habre. D'arce: ache o Le'garde morto e ressuscite com Rebirth of the beloved. Enki: faça amizade com Nosramus, pegue o Soul anchor e siga o caminho do Final D. Ragnvaldr: colete cada alma específica e resolva o puzzle das estátuas da tumba.",
 "Crow Mauler (avoid)": "Crow Mauler (evitar)",
 "Starts spawning once you enter the Mines, the Thicket or the stairs from the Prisons to the Catacombs": "Começa a aparecer depois que você entra nas Mines, na Thicket ou na escada das Prisons para as Catacombs",
 "Starts spawning after certain areas (Thicket stairs, Cavern door)": "Começa a aparecer depois de certas áreas (escadas da Thicket, porta da Cavern)",
 "Do not fight early. The double-headed version is worse, and falling through floor holes in the Gauntlet spawns it.": "Não lute cedo. A versão de duas cabeças é pior, e cair em buracos no Gauntlet faz ele aparecer.",
 "Salmonsnake (optional)": "Salmonsnake (opcional)",
 "Drops the Stone crown and 6 Salmonsnake meat. Leg guards or the Salmonsnake soul help against limb loss.": "Dropa a Stone crown e 6 Salmonsnake meat. Leg guards ou a alma da Salmonsnake ajudam contra perda de membros.",
 "Grand Library, Past Ma'habre": "Grand Library, Ma'habre do Passado",
 "Kill the right brain first (Hurting and Black Orb), the third eye next (Whispers of Gro-goroth kills in 5 turns), left brain last. Talk and answer the trivia right for 400 to 600 damage to every part. Gives the Enlightened soul.": "Mate primeiro o cérebro direito (Hurting e Black Orb), depois o terceiro olho (Whispers of Gro-goroth mata em 5 turnos) e por último o cérebro esquerdo. Use Talk e acerte o quiz para causar de 400 a 600 de dano em cada parte. Dá a Enlightened soul.",
 "Kill the right brain first (Hurting and Black Orb), the third eye next (Whispers of Gro-goroth kills in 5 turns), left brain last. Talk and answer the trivia right for 500 damage to every part. Gives the Enlightened soul.": "Mate primeiro o cérebro direito (Hurting e Black Orb), depois o terceiro olho (Whispers of Gro-goroth mata em 5 turnos) e por último o cérebro esquerdo. Use Talk e acerte o quiz para causar 500 de dano em cada parte. Dá a Enlightened soul.",
 "Needs a husk or party member sacrificed. Phase 1: cut the right arm and keep the left, because losing both makes it cast Chains of torment. Phase 2: jam both outer wheels in the same turn, then hit the 1st circle. Gives the Tormented soul.": "Precisa sacrificar um husk ou um companheiro. Fase 1: corte o braço direito e deixe o esquerdo, porque sem os dois ele usa Chains of torment. Fase 2: trave as duas rodas externas no mesmo turno e então ataque o 1º círculo. Dá a Tormented soul.",
 "Needs a husk sacrificed on the chains. Two phases: take his arms first, then attack the 1st circle after damaging the 2nd and 3rd. Gives the Tormented soul.": "Precisa de um husk sacrificado nas correntes. Duas fases: tire os braços primeiro, depois ataque o 1º círculo após danificar o 2º e o 3º. Dá a Tormented soul.",
 "Skin Granny (dream)": "Skin Granny (sonho)",
 "Tower of Endless dream": "Sonho da Tower of Endless",
 "Does not attack on turn 1, transforms on turn 2, coin flip on turn 3. Arms first.": "Não ataca no turno 1, se transforma no turno 2, cara ou coroa no turno 3. Braços primeiro.",
 "White Angel (optional)": "White Angel (opcional)",
 "Past Ma'habre, on the way to the Center": "Ma'habre do Passado, a caminho do Center",
 "A Soul stone on it gives a soul that grants an extra turn to whoever equips it.": "Uma Soul stone nele dá uma alma que concede um turno extra a quem equipar.",
 "Golden Temple throne room": "Sala do trono do Golden Temple",
 "Two phases. Cut both arms, ignore the head, work the body. The right Talk lines make him skip three turns.": "Duas fases. Corte os dois braços, ignore a cabeça e ataque o corpo. As falas certas no Talk fazem ele perder três turnos.",
 "Two phases. Cut both arms, ignore the head, work the body. One Talk option makes him skip two turns.": "Duas fases. Corte os dois braços, ignore a cabeça e ataque o corpo. Uma opção de Talk faz ele perder dois turnos.",
 "The Void (Terror & Starvation and Hard Mode only)": "The Void (só Terror & Starvation e Hard Mode)",
 "Fought on the way to the Yellow King or the new god.": "Enfrentada a caminho do Yellow King ou do novo deus.",
 "The snake heals him a little, but the wiki advises against spending turns on it. Guard on Salvation, a coin flip every fifth turn from turn 3. Black Orb hits hard, so keep everyone topped up.": "A cobra cura um pouco, mas a wiki desaconselha gastar turnos nela. Defenda no Salvation, um cara ou coroa a cada cinco turnos a partir do turno 3. Black Orb bate forte, então mantenha todos com vida cheia.",
 "Kill the snake first so he cannot heal. Black Orb is devastating, so keep everyone topped up.": "Mate a cobra primeiro para ele não se curar. Black Orb é devastador, então mantenha todos com vida cheia.",
 "Bottom of the Gauntlet, with the Girl": "Fundo do Gauntlet, com a Girl",
 "Five stages. Spend the first four turns setting up; damage before the final stage does not matter.": "Cinco estágios. Gaste os quatro primeiros turnos se preparando; o dano antes do estágio final não importa.",
 "Bottom of the Gauntlet, without the Girl": "Fundo do Gauntlet, sem a Girl",
 "The hardest boss. Whispers of Gro-goroth, cast at the start, kills the cursed character in five turns unless you use a Purifying talisman.": "O chefe mais difícil. O Whispers of Gro-goroth, lançado no começo, mata o personagem amaldiçoado em cinco turnos se você não usar um Purifying talisman.",
 "The GameFAQs guide calls it the hardest boss. Bring body and mind items; Whispers of Gro-goroth is removable with a Purifying talisman. Vulnerable to poison.": "O guia do GameFAQs chama de chefe mais difícil. Leve itens de body e mind; Whispers of Gro-goroth sai com Purifying talisman. Vulnerável a veneno.",
 "Treat it like a roguelike: you will die and lose progress, so go in expecting to learn.": "Encare como um roguelike: você vai morrer e perder progresso, então entre esperando aprender.",
 "Start on Fear & Hunger difficulty before Terror & Starvation or Hard Mode.": "Comece no Fear & Hunger antes do Terror & Starvation ou Hard Mode.",
 "Demon seed is only learned from a book or an Empty scroll, so with No books on too there is no way to get the Demon Kid.": "A Demon seed só se aprende em um livro ou com um Empty scroll, então com Sem livros junto não há como conseguir o Demon Kid.",
 "this needs a later day, and time only moves when you sleep.": "isso pede um dia mais adiante, e o tempo só passa quando você dorme.",
 "Ending B needs Day 3, and time only moves when you sleep.": "o Final B pede o Dia 3, e o tempo só passa quando você dorme.",
 "Avoid fights early. There is no EXP, and most fights can be skipped.": "Evite lutas no começo. Não existe EXP, e a maioria das lutas dá para pular.",
 "Avoid fights early. There is no EXP; only two fights are required in the whole game, both late bosses.": "Evite lutas no começo. Não existe EXP; só duas lutas são obrigatórias no jogo todo, ambas chefes do fim.",
 "GameFAQs. Wait for enemy backs to turn, or use Dash.": "GameFAQs. Espere os inimigos virarem de costas ou use Dash.",
 "Search every barrel, chest and bed. Loot is randomized, and re-rolls after you die.": "Vasculhe todo barril, baú e cama. O loot é aleatório e é sorteado de novo quando você morre.",
 "Hold off on coin-flip searches until you have spare Lucky coins.": "Deixe as buscas de cara ou coroa para quando tiver Lucky coins sobrando.",
 "Guard on the turn a coin-flip attack lands. Guards use theirs on turn 2, then every two turns, with no warning.": "Use Guard no turno em que o ataque de cara ou coroa acerta. Guards usam o deles no turno 2 e depois a cada dois turnos, sem aviso.",
 "Guard also stops limb loss and cuts damage. Attack the cleaver arm first.": "Guard também impede perda de membros e reduz dano. Ataque primeiro o braço do cutelo.",
 "Kite: destroy a leg, Run, then take the headshot when the fight restarts.": "Kite: destrua uma perna, use Run e depois acerte a cabeça quando a luta recomeçar.",
 "Body parts do not regenerate for most enemies.": "Partes do corpo não se regeneram na maioria dos inimigos.",
 "Do not fight mumblers, Elite Guards, cave gnomes or infected enemies.": "Não lute com mumblers, Elite Guards, cave gnomes nem inimigos infectados.",
 "Mumblers lower your max mind and poison; brain flowers take control of a party member and only worm juice cures it.": "Mumblers reduzem sua mind máxima e envenenam; brain flowers tomam o controle de um membro do grupo e só worm juice cura.",
 "Jaggedjaws: use Talk and throw the stick so they stop using normal attacks.": "Jaggedjaws: use Talk e jogue o graveto para eles pararem os ataques normais.",
 "It does not stop the coin-flip attack.": "Isso não impede o ataque de cara ou coroa.",
 "Ghouls: destroy the head and arms on turn 1 or they infect you.": "Ghouls: destrua cabeça e braços no turno 1 ou eles te infectam.",
 "Infection kills after 7 map changes unless cured (Green herb, or cut off the limb with a bone saw).": "A infecção mata depois de 7 mudanças de mapa se não for curada (Green herb, ou amputar o membro com bone saw).",
 "Watch Hunger and Mind. Mind at 50 or less makes party members try to leave; at 0 you gain Panophobia.": "Cuide de Hunger e Mind. Com Mind em 50 ou menos os companheiros tentam ir embora; em 0 você ganha Panophobia.",
 "Tobacco, opium and alcohol restore Mind. The Sorcerer's stone restores 10 Mind per battle turn.": "Tabaco, ópio e álcool recuperam Mind. O Sorcerer's stone recupera 10 Mind por turno de batalha.",
 "Do not start with a bad coin-flip build: carry Lucky coins and hold Shift to add one before a flip.": "Não comece com um jeito de jogar que depende de cara ou coroa: leve Lucky coins e segure Shift para usar uma antes.",
 "Two extra heads or tails can still lose.": "Mesmo com duas caras ou coroas extras ainda dá para perder.",
 "Bring Purifying talismans and a healing stock before Gro-goroth and the Gauntlet. You cannot leave the Altar of Darkness once inside.": "Leve Purifying talismans e estoque de cura antes de Gro-goroth e do Gauntlet. Não dá para sair do Altar of Darkness depois de entrar.",
 "Hard Mode (the closest to Masochist mode in Fear & Hunger 1)": "Hard Mode (o mais perto do modo Masochist no Fear & Hunger 1)",
 "Masoχ-S/M is a Termina mode. In the first game the hardest setting is Hard Mode, which includes everything from Terror & Starvation.": "Masoχ-S/M é um modo do Termina. No primeiro jogo o mais difícil é o Hard Mode, que inclui tudo do Terror & Starvation.",
 "No saving of any kind": "Nenhum tipo de save",
 "Beds and the Book of enlightenment stop working. Plan whole-run routes, not checkpoints.": "Camas e o Book of enlightenment param de funcionar. Planeje rotas da run inteira, não checkpoints.",
 "Only the Ghoul and Skeleton can be recruited": "Só o Ghoul e o Skeleton podem ser recrutados",
 "Choose a start that can raise them (Enki starts with Necromancy if you skip the intro).": "Escolha um começo que consiga criá-los (Enki começa com Necromancy se pular a intro).",
 "Endings A and C are locked; Endings B, D, E and your Ending S remain": "Finais A e C bloqueados; sobram B, D, E e o seu Final S",
 "Pick your target before you commit.": "Escolha o alvo antes de se comprometer.",
 "Le'garde is not alive, and Ragnvaldr cannot be recruited": "Le'garde não está vivo, e Ragnvaldr não pode ser recrutado",
 "Ragnvaldr only shows up after Ma'habre, infected, in the Thicket.": "Ragnvaldr só aparece depois de Ma'habre, infectado, na Thicket.",
 "Empty loot replaces some drops": "Loot vazio substitui alguns drops",
 "Expect fewer consumables than on Terror & Starvation.": "Espere menos consumíveis que no Terror & Starvation.",
 "Everything from Terror & Starvation applies": "Tudo do Terror & Starvation vale aqui",
 "More enemy health and damage, worse escape odds, much heavier darkness, extra ambushes.": "Inimigos com mais vida e dano, fuga mais difícil, escuridão bem mais pesada, emboscadas extras.",
 "Ending S routes demand the hardest content": "As rotas do Final S exigem o conteúdo mais difícil",
 "Ragnvaldr needs every specific soul; Cahara needs all three Isayah treasures.": "Ragnvaldr precisa de cada alma específica; Cahara precisa dos três tesouros do Isayah.",
 "Clear Fear & Hunger and Terror & Starvation first, because Hard Mode unlocks after one clear.": "Zere antes no Fear & Hunger e no Terror & Starvation, porque o Hard Mode libera depois de zerar uma vez.",
 "Use Dash and Escape plan to skip fights; this mode has no safety net.": "Use Dash e Escape plan para pular lutas; este modo não tem rede de segurança.",
 "Dash needs two intro picks for everyone except Cahara.": "Dash exige duas escolhas na intro para todos, menos o Cahara.",
 "Stock Purifying talismans and mind items early, since you cannot reload.": "Estoque Purifying talismans e itens de mind cedo, já que não dá para recarregar.",
 "General": "Geral",
 "Ending target chosen": "Final escolhido",
 "B, D, E or your starter's Ending S.": "B, D, E ou o Final S do seu personagem.",
 "Start picked with a plan for Dash": "Personagem escolhido com um plano para ter Dash",
 "See the start picker.": "Veja o seletor de personagem.",
 "Soul stones and Lucky coins gathered before leaving Level 1": "Soul stones e Lucky coins juntadas antes de sair do nível 1",
 "Ex-soldier": "Ex-soldado",
 "Knife, Army jumpsuit. 4 Shillings + Lucky coin if main character.": "Faca, Army jumpsuit. 4 Shillings + Lucky coin se for o personagem principal.",
 "Can use two-handed weapons and firearms.": "Pode usar armas de duas mãos e armas de fogo.",
 "Skipping the history gives a Lugr Pistol, 10 9mm Bullets, 1 Blue vial (4 on Easy(er)), Moldy bread and Gunslinger.": "Pular a história dá uma Lugr Pistol, 10 9mm Bullets, 1 Blue vial (4 no Easy(er)), Moldy bread e Gunslinger.",
 "The history lets you pray to one of the gods for +1 affinity and take +25 Max Body for standing up to your father. Gunslinger is the quick-start route.": "A história permite rezar para um dos deuses (+1 afinidade) e ganhar +25 de Body máximo por enfrentar o pai. Gunslinger é a rota de começo rápido.",
 "Occultist": "Ocultista",
 "Knife, Collared blouse. 4 Shillings, Chalk, Lucky coin if main character.": "Faca, Collared blouse. 4 Shillings, Chalk, Lucky coin se for a personagem principal.",
 "No two-handed weapons. Can use firearms.": "Sem armas de duas mãos. Pode usar armas de fogo.",
 "Skipping gives 1 Blue vial (4 on Easy(er)), Moldy bread, Engrave and Necromancy.": "Pular dá 1 Blue vial (4 no Easy(er)), Moldy bread, Engrave e Necromancy.",
 "One Masoχ-S/M clearer's write-up used Marina and recommends the Alchemy Research history pick (Alchemillia Vol. 1 and 2) plus maxing one god's affinity.": "O relato de quem zerou o Masoχ-S/M usou a Marina e recomenda a escolha Alchemy Research (Alchemillia Vol. 1 e 2) e maximizar a afinidade de um deus.",
 "Doctor": "Médico",
 "Scalpel, Silk vest. Knife, 4 Shillings, Lucky coin if main character.": "Scalpel, Silk vest. Faca, 4 Shillings, Lucky coin se for o personagem principal.",
 "Skipping gives Pep pills, Green herb, 2 Blue vials (5 on Easy(er)), Moldy bread, Medicinal, Organ harvest, +1 Sylvian affinity.": "Pular dá Pep pills, Green herb, 2 Blue vials (5 no Easy(er)), Moldy bread, Medicinal, Organ harvest, +1 afinidade com Sylvian.",
 "Healer kit. Good for a slower, supply-driven run.": "Kit de curandeiro. Bom para uma run mais lenta, baseada em suprimentos.",
 "Mechanic": "Mecânica",
 "Pipe wrench, Sturdy overalls. Knife, 4 Shillings, Lucky coin if main character.": "Pipe wrench, Sturdy overalls. Faca, 4 Shillings, Lucky coin se for a personagem principal.",
 "Skipping gives 2 Duct tape, 4 Bolts, 2 Blue vials (5 on Easy(er)), Moldy bread, Wrench toss and Trapcraft.": "Pular dá 2 Duct tape, 4 Bolts, 2 Blue vials (5 no Easy(er)), Moldy bread, Wrench toss e Trapcraft.",
 "Learn electronics (Short circuit) or mechanics (Wrench toss). Trapcraft pairs with a bear-trap style run. Playing as Abella, Needles can show up in Tunnel 7 if you have not entered the city yet.": "Aprenda eletrônica (Short circuit) ou mecânica (Wrench toss). Trapcraft combina com uma run de bear traps. Jogando com a Abella, o Needles pode aparecer no Tunnel 7 se você ainda não entrou na cidade.",
 "Learn electronics (Short circuit) or mechanics (Wrench toss). Trapcraft pairs with a bear-trap style run. Needles can stalk Abella if you skip the Mayor's Manor before Tunnel 7 on Day 1 Morning (see wiki conditions).": "Aprenda eletrônica (Short circuit) ou mecânica (Wrench toss). Trapcraft combina com uma run de bear traps. O Needles pode perseguir a Abella se você pular a Mayor's Manor antes do Tunnel 7 na manhã do Dia 1 (veja as condições na wiki).",
 "Yellow mage": "Mago amarelo",
 "Yellow mage robes, Beheaded wizard. 125 Max Body (100 if you lose the full-text-adventure coin flip). Knife, 4 Shillings, Lucky coin.": "Yellow mage robes, Beheaded wizard. 125 de Body máximo (100 se perder o cara ou coroa da aventura em texto). Faca, 4 Shillings, Lucky coin.",
 "Can use two-handed weapons. Cannot use firearms.": "Pode usar armas de duas mãos. Não usa armas de fogo.",
 "Skipping gives 2 Tobacco, Condensed lavender, Skin Bible - Rher, 3 Blue vials on Easy(er), La Danse Macabre, Hurting, +1 Gro-goroth affinity.": "Pular dá 2 Tobacco, Condensed lavender, Skin Bible - Rher, 3 Blue vials no Easy(er), La Danse Macabre, Hurting, +1 afinidade com Gro-goroth.",
 "Magic start. With O'saa as the player, August does not fire on Kaiser at the Ending A duel on Day 1.": "Começo mágico. Jogando com O'saa, o August não atira no Kaiser no duelo do Final A no Dia 1.",
 "Botanist": "Botânica",
 "Knife, Turtleneck shirt, Foldable wheelchair, One-winged necklace. 4 Shillings, Lucky coin.": "Faca, Turtleneck shirt, Foldable wheelchair, One-winged necklace. 4 Shillings, Lucky coin.",
 "No two-handed weapons. Can use firearms. Wheelchair cannot climb stairs: unequip with C to climb at half speed; without it you cannot use Attack until you re-equip.": "Sem armas de duas mãos. Pode usar armas de fogo. A cadeira de rodas não sobe escadas: desequipe com C para subir na metade da velocidade; sem ela você não usa Attack até reequipar.",
 "Skipping gives Blue herb, Green herb, Mixed herbs, Moldy bread, (3 Blue vials on Easy(er)), Undergrowth awareness, Advanced botanism.": "Pular dá Blue herb, Green herb, Mixed herbs, Moldy bread, (3 Blue vials no Easy(er)), Undergrowth awareness, Advanced botanism.",
 "Mobility challenge by design. Losing both arms leaves her unable to move.": "Desafio de mobilidade de propósito. Perder os dois braços a deixa sem conseguir se mover.",
 "Thug / boxer": "Capanga / boxeador",
 "Combat jacket. Knife, 4 Shillings, Lucky coin if main character.": "Combat jacket. Faca, 4 Shillings, Lucky coin se for o personagem principal.",
 "Can use two-handed weapons and firearms. Uses Quick jabs unarmed.": "Pode usar armas de duas mãos e armas de fogo. Usa Quick jabs desarmado.",
 "Skipping gives 2 Blue vials (5 on Easy(er)), Moldy bread, Bob and weave, Bare-fisted proficiency, +1 Attack, +1 Defense.": "Pular dá 2 Blue vials (5 no Easy(er)), Moldy bread, Bob and weave, Bare-fisted proficiency, +1 Attack, +1 Defense.",
 "Pickpocket (Steal) or burglar (Lockpicking) early history choices. Bare-fisted build option.": "Escolhas iniciais de batedor de carteira (Steal) ou ladrão (Lockpicking). Opção de build sem armas.",
 "Journalist": "Jornalista",
 "Knife, Pilot jacket. 4 Shillings, Lucky coin if main character.": "Faca, Pilot jacket. 4 Shillings, Lucky coin se for a personagem principal.",
 "Skipping gives a Lugr Pistol, 6 9mm Bullets, 2 Blue vials (5 on Easy(er)), Moldy bread, Escape plan and Persuade.": "Pular dá uma Lugr Pistol, 6 9mm Bullets, 2 Blue vials (5 no Easy(er)), Moldy bread, Escape plan e Persuade.",
 "Escape plan plus Persuade make her the evasive, talk-first start.": "Escape plan e Persuade fazem dela o começo evasivo, de conversar primeiro.",
 "A softer mode. The wiki lists these changes.": "Um modo mais leve. A wiki lista estas mudanças.",
 "Player and recruitable characters take 50% less Physical and Magical Attack damage.": "Jogador e personagens recrutáveis recebem 50% menos dano de Physical e Magical Attack.",
 "Most overworld traps are absent.": "A maioria das armadilhas do mapa não existe.",
 "Hunger -1 every 23.31 s and Mind -1 every 26.67 s.": "Hunger -1 a cada 23,31 s e Mind -1 a cada 26,67 s.",
 "Chest loot is more common, and pipe bombs can drop from chests.": "Loot de baú é mais comum, e pipe bombs podem vir de baús.",
 "No Mob or Death mask ambushes. Logic's second phase is absent.": "Sem emboscadas do Mob ou das Death masks. Sem a segunda fase do Logic.",
 "More starting items if you skip the character history.": "Mais itens iniciais se você pular a história do personagem.",
 "Talking to Marina on the train gives a Skin Bible - God of Fear and Hunger at the start.": "Falar com a Marina no trem dá uma Skin Bible - God of Fear and Hunger no começo.",
 "God of Fear and Hunger sigils allow three saves at matching ritual circles.": "Sigilos do God of Fear and Hunger permitem três saves em círculos correspondentes.",
 "The Tes'tich Table in the Orphanage works.": "A Tes'tich Table do Orphanage funciona.",
 "The intended experience.": "A experiência pretendida.",
 "Hunger and Mind -1 every 20 s.": "Hunger e Mind - 1 a cada 20s.",
 "All overworld traps except rusty nails are present.": "Todas as armadilhas do mapa estão presentes, menos os pregos enferrujados.",
 "Some enemy ambushes. Two random Death masks are active: passing through any of their spawn tiles three times makes them appear. The two in Old Town Gate and Slums wait until you enter the sewers, the main city or the Deeper Woods.": "Algumas emboscadas. Duas Death masks aleatórias ficam ativas: passar três vezes por um ponto de surgimento faz elas aparecerem. As duas de Old Town Gate e Slums esperam até você entrar nos esgotos, na cidade principal ou na Deeper Woods.",
 "The Mob may appear on certain tiles.": "O Mob pode aparecer em certos pontos.",
 "The Tes'tich Table in the Orphanage cannot be used.": "A Tes'tich Table do Orphanage não pode ser usada.",
 "Added challenge for players who have beaten the game.": "Desafio extra para quem já zerou.",
 "The game starts on Day 3 Night. Every contestant is moonscorched or dead, so you cannot recruit and you cannot save by sleeping (sleeping is an instant game over).": "O jogo começa na noite do Dia 3. Todo participante está moonscorched ou morto, então não dá para recrutar nem salvar dormindo (dormir é game over na hora).",
 "Save with a Book of enlightenment, or by drawing the God of Fear and Hunger sigil (needs the Skin Bible - God of Fear and Hunger).": "Salve com um Book of enlightenment ou desenhando o sigilo do God of Fear and Hunger (precisa da Skin Bible - God of Fear and Hunger).",
 "All shops are open. The Orphanage Tes'tich Table can be used once before the Gull bros destroy it and attack.": "Todas as lojas abertas. A Tes'tich Table do Orphanage pode ser usada uma vez antes de os Gull bros a destruírem e atacarem.",
 "About 68 s outdoors kills you once the Moon God has noticed you (see the wiki guide for timer details).": "Cerca de 68 s ao ar livre te matam depois que o Moon God te notar (veja o guia da wiki para detalhes do cronômetro).",
 "Open difficulty guide on wiki": "Abrir guia de dificuldade na wiki",
 "All enemies except doors take 50% less Physical and Magical Attack damage.": "Todos os inimigos, menos portas, recebem 50% menos dano de Physical e Magical Attack.",
 "You and your party take 150% Blunt, Slashing, Piercing, Fire and Otherworldly damage.": "Você e seu grupo recebem 150% de dano Blunt, Slashing, Piercing, Fire e Otherworldly.",
 "Rusty nails are back: 1 damage, Bleeding and Leg infection.": "Os pregos enferrujados voltam: 1 de dano, Bleeding e Leg infection.",
 "Hunger -1 every 13.33 s and Mind -1 every 6.67 s.": "Hunger -1 a cada 13,33 s e Mind -1 a cada 6,67 s.",
 "Crate loot replaces Cloth fragment with Dirty toilet paper.": "O loot de caixote troca Cloth fragment por Dirty toilet paper.",
 "More frequent ambushes. Extra Bellends on rooftops. All Death masks are active. Poes spawn when you enter a room with a radio.": "Emboscadas mais frequentes. Bellends extras nos telhados. Todas as Death masks ativas. Poes surgem quando você entra em uma sala com rádio.",
 "If the Tunnel 1 Telelectroscope is on, a Platoon ambushes you in Prehevil Ruined Streets before the north staircase.": "Se o Telelectroscope do Tunnel 1 estiver ligado, um Platoon te embosca nas Prehevil Ruined Streets antes da escada norte.",
 "Do not recruit anyone. Ghouls, the villager and the goat are NOT allowed either: they and summons count as companions.": "Não recrute ninguém. Ghouls, o villager e a cabra também NÃO são permitidos: eles e as invocações contam como companheiros.",
 "Fight only when you cannot run. Use Talk, Persuade, traps and stealth.": "Lute só quando não der para correr. Use Talk, Persuade, armadilhas e furtividade.",
 "No vials, herbs or healing food in battle.": "Nada de frascos, ervas ou comida de cura em batalha.",
 "Skip the history": "Pular a história",
 "Take the skipped-history kit and skills.": "Pegue o kit e as skills de história pulada.",
 "No firearms": "Sem armas de fogo",
 "Melee, traps, spells and bombs only.": "Só corpo a corpo, armadilhas, magias e bombas.",
 "No sleeping": "Sem dormir",
 "Never use a bed. Sleeping saves the game, moves the time forward and opens the Hexen, so you need other ways: save with a Book of enlightenment or the God of Fear and Hunger sigil, and learn skills at the Hexen table in Donnovan's House.": "Nunca use uma cama. Dormir salva o jogo, avança o tempo e abre o Hexen, então você precisa de outros meios: salve com um Book of enlightenment ou o sigilo do God of Fear and Hunger, e aprenda skills na mesa do Hexen na Donnovan's House.",
 "Save only by sleeping or with the God of Fear and Hunger sigil, as far as the mode allows each one.": "Salve só dormindo ou com o sigilo do God of Fear and Hunger, conforme o modo permitir cada um.",
 "No Meat grinder": "Sem Meat grinder",
 "Do not craft or use the Meat grinder (Bench grinder + Duct tape + Saw blade + Scrap metal, needs Weaponcraft).": "Não fabrique nem use o Meat grinder (Bench grinder + Duct tape + Saw blade + Scrap metal, precisa de Weaponcraft).",
 "No heads for shards": "Sem trocar cabeças",
 "Do not trade severed heads for Soul stone shards at an Imperfect circle. Pocketcat trades are still allowed.": "Não troque cabeças cortadas por Soul stone shards em um círculo Imperfect. Trocas com o Pocketcat ainda valem.",
 "Cannot regrow limbs": "Sem regenerar membros",
 "Never draw the Sylvian sigil on an Asymmetric circle to restore lost limbs.": "Nunca desenhe o sigilo de Sylvian em um círculo Asymmetric para recuperar membros perdidos.",
 "Day 1 Morning: villager's basement in Old House, then the basement of Restaurant Bilý Vul; give him Heroin or he flees. Day 1 Night to Day 2 Morning: save him from Caligura at Prehevil West (News Agency), then go to the Orphanage.": "Manhã do Dia 1: porão do aldeão na Old House, depois o porão do Restaurant Bilý Vul; dê Heroin ou ele foge. Noite do Dia 1 até manhã do Dia 2: salve-o do Caligura em Prehevil West (News Agency) e vá para o Orphanage.",
 "Day 1 Night: if Henryk moonscorched, recruit her in the Mayor's Manor (leaves after six room changes, unless you sleep to Day 2 Evening or play as Levi). Otherwise ask her about the Church of Alll-mer in the Book Store.": "Noite do Dia 1: se o Henryk virou moonscorched, recrute-a na Mayor's Manor (sai depois de seis trocas de sala, a menos que você durma até o fim de tarde do Dia 2 ou jogue de Levi). Se não, pergunte sobre a Church of Alll-mer na Book Store.",
 "Day 1 Evening: temporarily at the Lake shack (leaves if you go to the Mayor's Manor, Tunnel 5 or Riverside, or take the Church of Alll-mer's elevator). Day 2: White Mold Apartments, second floor.": "Fim de tarde do Dia 1: temporariamente na cabana do lago (sai se você for à Mayor's Manor, ao Tunnel 5 ou ao Riverside, ou pegar o elevador da Church of Alll-mer). Dia 2: White Mold Apartments, segundo andar.",
 "Day 1 Morning: appears when you try to enter Tunnel 7, unless you entered the Mayor's Manor first.": "Manhã do Dia 1: aparece quando você tenta entrar no Tunnel 7, a menos que tenha entrado antes na Mayor's Manor.",
 "Day 1 to Day 3 Afternoon: second floor of Tunnel 1. Be insistent about helping.": "Do Dia 1 até a tarde do Dia 3: segundo andar do Tunnel 1. Insista em ajudar.",
 "Day 2: if you step in and save Marcoh, he brings her the wheelchair. If Pav kills him, pick it up in front of Restaurant Bilý Vul and bring it to her yourself. Tanaka or Marcoh try it themselves but Pav interrupts.": "Dia 2: se você intervir e salvar o Marcoh, ele leva a cadeira de rodas até ela. Se o Pav o matar, pegue a cadeira em frente ao Restaurant Bilý Vul e leve até ela você mesmo. Tanaka ou Marcoh tentam, mas o Pav interrompe.",
 "Day 2 Morning: save him from Pav in front of Restaurant Bilý Vul. Available Day 2 Night even if Tanaka lives.": "Manhã do Dia 2: salve-o do Pav em frente ao Restaurant Bilý Vul. Disponível na noite do Dia 2 mesmo que o Tanaka viva.",
 "Day 2: in front of the News Agency. Day 2 Evening: hiding in Ruined Streets if Levi became the Weeping Scope.": "Dia 2: em frente à News Agency. Fim de tarde do Dia 2: escondida nas Ruined Streets se o Levi virou o Weeping Scope.",
 "Ghoul: Necromancy on a dead sickle villager or soldier. Black Kalev: draw and enter a Rher sigil in the basement of the Abandoned House. Blood golem: use the skill in battle.": "Ghoul: Necromancy em um aldeão de foice ou soldado morto. Black Kalev: desenhe e entre em um sigilo de Rher no porão da Abandoned House. Blood golem: use a skill em batalha.",
 "Day 1 setup": "Preparação do Dia 1",
 "Take the Map and the Combat Manual from the train before heading out": "Pegue o Map e o Combat Manual no trem antes de sair",
 "Community beginner advice. If you do not, Caligura waits in the train after the intro.": "Conselho da comunidade para iniciantes. Se não pegar, o Caligura fica esperando no trem depois da intro.",
 "Keep a party slot free before recruitment windows (max 4)": "Deixe uma vaga no grupo antes das janelas de recrutamento (máx. 4)",
 "A full party can permanently lock you out of a recruit. Drop members at the train or PRHVL Bop.": "Grupo cheio pode te fazer perder um recruta para sempre. Deixe membros no trem ou no PRHVL Bop.",
 "Plan around Day 3 Night: every contestant moonscorches then, recruited or not": "Planeje em torno da noite do Dia 3: todo participante vira moonscorched, recrutado ou não",
 "Saves, trade and shops": "Saves, trocas e lojas",
 "Book of enlightenment (one save)": "Book of enlightenment (um save)",
 "Steal from Father Hugo (Orphanage 2F), buy for 3 contestant heads from Pocketcat, or bookshelf loot.": "Roube do Father Hugo (Orphanage 2F), compre por 3 cabeças de participantes com o Pocketcat ou ache em estantes.",
 "Skin Bible - God of Fear and Hunger (draw a save sigil)": "Skin Bible - God of Fear and Hunger (desenhar sigilo de save)",
 "3 heads at Pocketcat. On Easy(er) you can get it from Marina on the train.": "3 cabeças no Pocketcat. No Easy(er) a Marina te dá no trem.",
 "Pocketcat trades contestant heads for books and Skin Bibles": "Pocketcat troca cabeças de participantes por livros e Skin Bibles",
 "Book of enlightenment 3, Skin Bibles (Gro-goroth, Sylvian, Alll-mer, Rher, Vinushka, God of F and H) 3 each, Recipes 2, Alchemillia 1 each.": "Book of enlightenment 3, Skin Bibles (Gro-goroth, Sylvian, Alll-mer, Rher, Vinushka, God of F and H) 3 cada, Receitas 2, Alchemillia 1 cada.",
 "Rust-coloured pearls for The Radiating One": "Rust-coloured pearls para The Radiating One",
 "Betel's stone 40, Soul devour necklace 35, Small thing's amulet 50, Ring of the still-blood 50, Thorned ring 50, Purifying talisman 50, Hardened heart 99, Pipe 7, Tobacco 4, Wild dagga 25, Soul stone 50.": "Betel's stone 40, Soul devour necklace 35, Small thing's amulet 50, Ring of the still-blood 50, Thorned ring 50, Purifying talisman 50, Hardened heart 99, Pipe 7, Tobacco 4, Wild dagga 25, Soul stone 50.",
 "Bandage Man (Old Town small hut, Day 2 or later)": "Bandage Man (cabana pequena de Old Town, Dia 2 em diante)",
 "Ending A: The Machine God": "Final A: The Machine God",
 "Fortune Teller hint (1 shilling)": "Dica da Fortune Teller (1 shilling)",
 "Gives hints on the three effigies and the three Telelectroscopes.": "Dá dicas sobre as três efígies e os três Telelectroscopes.",
 "Activate all three Telelectroscopes": "Ative os três Telelectroscopes",
 "Opens the White Bunker. On Masoχ-S/M, turning on the Tunnel 1 scope triggers the Platoon in Ruined Streets.": "Abre o White Bunker. No Masoχ-S/M, ligar o do Tunnel 1 faz o Platoon aparecer nas Ruined Streets.",
 "White Bunker: Platoon and Sylvian Trooper (level 3), then Kaiser, then Logic (level 5)": "White Bunker: Platoon e Sylvian Trooper (nível 3), depois Kaiser, depois Logic (nível 5)",
 "Kaiser appears right after the Platoon fight. On Day 1, August interrupts the Kaiser duel unless you play O'saa.": "O Kaiser aparece logo após a luta com o Platoon. No Dia 1, o August interrompe o duelo, a menos que você jogue de O'saa.",
 "Endings B and C: the Hollow Tower": "Finais B e C: a Hollow Tower",
 "Eliminate every other contestant, then enter the Hollow Tower": "Elimine todos os outros participantes e entre na Hollow Tower",
 "Per'kele waits on top. Ending B: refuse his deal, then Rher descends. If you enter before Day 3 the Rher fight does not happen (listed as a bug).": "Per'kele espera no topo. Final B: recuse o acordo dele e Rher desce. Se entrar antes do Dia 3, a luta com Rher não acontece (listado como bug).",
 "Ending C: The Sulfur God": "Final C: The Sulfur God",
 "Get into the tower before Day 3 with all other 13 contestants eliminated, and accept Per'kele's sacrificial deal.": "Entre na torre antes do Dia 3 com os outros 13 participantes eliminados e aceite o acordo de sacrifício do Per'kele.",
 "Side routes": "Rotas paralelas",
 "Three effigies for the hidden passage in the Church of Alll-mer": "Três efígies para a passagem secreta na Church of Alll-mer",
 "Fellatio effigy: White Mold Apartments (Rher Dimension). Hunger effigy: Orphanage (Rher Dimension). Martyr effigy: Church of Alll-mer basement. Craftsman's notes (left stairwell, Church) mark effigies on the map.": "Efígie Fellatio: White Mold Apartments (Rher Dimension). Efígie Hunger: Orphanage (Rher Dimension). Efígie Martyr: porão da Church of Alll-mer. As Craftsman's notes (escada esquerda, Church) marcam as efígies no mapa.",
 "Dead crow, then the Tormented One": "Dead crow e depois o Tormented One",
 "Dead crow lies in Prehevil Central next to the sewer grate. Offer it at an Imperfect circle.": "O Dead crow fica em Prehevil Central, ao lado da grade do esgoto. Ofereça em um círculo Imperfect.",
 "Heartless One (superboss)": "Heartless One (superchefe)",
 "Do not drop the chandelier in the Church of Alll-mer, which locks you out. Take the Sewage Treatment Plant puzzle to the Foundations of Decay, beat Moonless, Tunnel 4 right elevator, crawl the left pillar hole to the elevator, pull the north-west lever in the Church basement, take the Rusty key from the unlocked cell, get the Church keys from the mutilated corpse, draw the Rher sigil, use the Rusty key on the chained entity for the Heart-shaped lock, and offer it at an Imperfect circle. Drops Red virtue.": "Não derrube o lustre da Church of Alll-mer, isso te bloqueia. Faça o puzzle da estação de esgoto até Foundations of Decay, vença o Moonless, elevador direito do Tunnel 4, rasteje pelo buraco do pilar esquerdo até o elevador, puxe a alavanca noroeste no porão da Church, pegue a Rusty key na cela aberta, pegue as Church keys no cadáver mutilado, desenhe o sigilo de Rher, use a Rusty key na entidade acorrentada para obter o Heart-shaped lock e ofereça em um círculo Imperfect. Dropa Red virtue.",
 "Father Hugo (optional)": "Father Hugo (opcional)",
 "Steal a Book of enlightenment; drops the Headmaster's key.": "Roube um Book of enlightenment; dropa a Headmaster's key.",
 "Gull bros (avoid)": "Gull bros (evitar)",
 "Orphanage, then the city": "Orphanage, depois a cidade",
 "Triggered by using the Tes'tich Table, or collecting any two of the three effigies. Warning message: A terrifying presence has entered your vicinity. They drop 2 Maulers.": "Disparados ao usar a Tes'tich Table ou pegar duas das três efígies. Aviso: A terrifying presence has entered your vicinity. Dropam 2 Maulers.",
 "Needles (avoid early)": "Needles (evitar no começo)",
 "Tunnel 7 and the city under certain conditions": "Tunnel 7 e a cidade, sob certas condições",
 "Signalled by distant laughing. Drops Heroin, rust-coloured pearls on Steal.": "Anunciado por risadas distantes. Dropa Heroin, rust-coloured pearls com Steal.",
 "Tormented One (optional)": "Tormented One (opcional)",
 "Imperfect circle, with a Dead crow": "Círculo Imperfect, com um Dead crow",
 "Summoned only by the Dead crow offering.": "Invocado só pela oferta do Dead crow.",
 "Imperfect circle, with the Heart-shaped lock": "Círculo Imperfect, com o Heart-shaped lock",
 "Take the Moonless path and do not drop the Church chandelier.": "Faça o caminho da Moonless e não derrube o lustre da Church.",
 "White Bunker level 3": "White Bunker nível 3",
 "Start of the Ending A gauntlet.": "Início da sequência do Final A.",
 "White Bunker, after the Platoon": "White Bunker, depois do Platoon",
 "Always a fight. Drops 3 Lucky coins and 3 Light blue vials on Steal.": "Sempre tem luta. Dropa 3 Lucky coins e 3 Light blue vials com Steal.",
 "White Bunker level 5, after Kaiser": "White Bunker nível 5, depois do Kaiser",
 "Final Ending A fight. No second phase on Easy(er).": "Luta final do Final A. Sem segunda fase no Easy(er).",
 "Top of the Hollow Tower": "Topo da Hollow Tower",
 "Duel after you refuse (B) or accept (C) his deal.": "Duelo depois que você recusa (B) ou aceita (C) o acordo dele.",
 "Hollow Tower, Day 3, after Per'kele": "Hollow Tower, Dia 3, depois do Per'kele",
 "The Ending B boss. Win it to wake on Day 4.": "Chefe do Final B. Vença para acordar no Dia 4.",
 "Platoon (Masoχ-S/M only)": "Platoon (só Masoχ-S/M)",
 "Triggered by turning on the Tunnel 1 Telelectroscope. Cannot be harmed in the overworld. Treat as a superboss.": "Disparado ao ligar o Telelectroscope do Tunnel 1. Não leva dano no mapa. Trate como superchefe.",
 "Grab the Map and Combat Manual from the train before exploring.": "Pegue o Map e o Combat Manual no trem antes de explorar.",
 "Community beginner post": "Post de iniciante da comunidade",
 "Running away is usually better than fighting, and sleeping changes the world around you.": "Correr costuma ser melhor que lutar, e dormir muda o mundo ao seu redor.",
 "Do not fill your party before a recruitment window. Drop members at the train or PRHVL Bop.": "Não encha o grupo antes de uma janela de recrutamento. Deixe membros no trem ou no PRHVL Bop.",
 "Wiki: a full party can lock you out of a recruit.": "Wiki: grupo cheio pode te fazer perder um recruta.",
 "Give Levi Heroin in the Restaurant Bilý Vul basement on Day 1 Morning or he flees.": "Dê Heroin ao Levi no porão do Restaurant Bilý Vul na manhã do Dia 1 ou ele foge.",
 "Olivia: remember C unequips the wheelchair for stairs, and certain attacks knock her out of it.": "Olivia: lembre que C desequipa a cadeira para escadas, e certos ataques a derrubam dela.",
 "On Masoχ-S/M, do not use the Tes'tich Table casually: it brings the Gull bros.": "No Masoχ-S/M, não use a Tes'tich Table à toa: ela traz os Gull bros.",
 "Wiki. They chase you downstairs; leaving and re-entering makes them disappear.": "Wiki. Eles te perseguem escada abaixo; sair e entrar de novo faz sumirem.",
 "Death masks: passing their spawn tiles three times makes them appear. Avoid repeated passes.": "Death masks: passar três vezes pelos pontos de surgimento faz elas aparecerem. Evite repetir o caminho.",
 "The Mob is announced by a thrown bottle; it does not appear on Easy(er).": "O Mob é anunciado por uma garrafa arremessada; não aparece no Easy(er).",
 "Needles announces himself with distant laughing. Leave the area.": "O Needles se anuncia com risadas distantes. Saia da área.",
 "Keep Hunger and Mind topped: every party member has body, mind and hunger bars.": "Mantenha Hunger e Mind cheios: cada membro tem barras de body, mind e hunger.",
 "Drain rate -1 every 20 s each on Fear & Hunger mode.": "No modo Fear & Hunger cada um cai -1 a cada 20 s.",
 "Do not drop the Church chandelier if you want to try the Heartless One later.": "Não derrube o lustre da Church se quiser tentar o Heartless One depois.",
 "Rusty nails only return on Masoχ-S/M: 1 damage, Bleeding, Leg infection.": "Pregos enferrujados só voltam no Masoχ-S/M: 1 de dano, Bleeding, Leg infection.",
 "Masoχ-S/M (Masochist mode)": "Masoχ-S/M (modo Masochist)",
 "The wiki's hardest setting for Termina. Pronounced Masochism mode; best attempted after you have cleared the game. The wiki lists what changes; community write-ups cover how people survive it.": "O modo mais difícil do Termina segundo a wiki. Pronuncia-se Masochism mode; melhor tentar depois de zerar. A wiki lista as mudanças; relatos da comunidade contam como sobreviver.",
 "Day 3 Night start: no recruiting, no sleep saves": "Começa na noite do Dia 3: sem recrutar, sem save dormindo",
 "Sleeping is an instant game over. Save with a Book of enlightenment or the God of Fear and Hunger sigil (needs the Skin Bible - God of Fear and Hunger).": "Dormir é game over na hora. Salve com um Book of enlightenment ou o sigilo do God of Fear and Hunger (precisa da Skin Bible - God of Fear and Hunger).",
 "The outdoor timer: about 68 seconds outside means death": "Cronômetro ao ar livre: cerca de 68 segundos fora significa morte",
 "Starts once you reach Outskirts of Prehevil Broken Shack or Riverside and the message The Moon God has noticed you appears. Reset by entering a building or killing most enemies. Timer segments: 16.65, 16.65, 11.67, 10, 5, 5, 5 s, with a pulse at the end of each of the last four. After the fourth pulse you die almost at once.": "Começa quando você chega em Outskirts of Prehevil Broken Shack ou Riverside e aparece a mensagem The Moon God has noticed you. Zera ao entrar em um prédio ou matar a maioria dos inimigos. Segmentos: 16,65, 16,65, 11,67, 10, 5, 5, 5 s, com um pulso no fim de cada um dos quatro últimos. Depois do quarto pulso você morre quase na hora.",
 "Running away or ending a fight through dialogue does NOT reset the timer": "Fugir ou terminar a luta por diálogo NÃO zera o cronômetro",
 "Kills with guns on the overworld do not reset it either. Bugged non-resetters: Olivia (Doppelganger), the Death mask in Prehevil Staircase, and some Bobbies.": "Mortes a tiro no mapa também não zeram. Bugados que não zeram: Olivia (Doppelganger), a Death mask da Prehevil Staircase e alguns Bobbies.",
 "Map transitions can end the current timer segment early": "Mudar de mapa pode encerrar o segmento atual antes",
 "From the first pulse you have roughly 15 seconds. Entering a building resets fully only after waiting 6.67 s or entering twice.": "A partir do primeiro pulso você tem uns 15 segundos. Entrar em um prédio só zera de vez depois de esperar 6,67 s ou entrar duas vezes.",
 "Combat pauses the timer; most dialogue does not": "Combate pausa o cronômetro; a maioria dos diálogos não",
 "Talking to Pocketcat on Prehevil Staircase pauses it; at Temple Site (Museum) it does not.": "Falar com o Pocketcat na Prehevil Staircase pausa; no Temple Site (Museum) não.",
 "You take 150% of most damage types; enemies take 50% less Physical and Magical damage": "Você recebe 150% da maioria dos tipos de dano; inimigos recebem 50% menos dano físico e mágico",
 "Hunger -1 every 13.33 s, Mind -1 every 6.67 s.": "Hunger -1 a cada 13,33 s, Mind -1 a cada 6,67 s.",
 "Platoon (Masoχ-S/M) is triggered by the Tunnel 1 Telelectroscope": "O Platoon (Masoχ-S/M) é disparado pelo Telelectroscope do Tunnel 1",
 "Wiki advice: delay turning it on. It has an every-turn coin-flip attack that cannot be guarded.": "Conselho da wiki: demore para ligar. Ele tem um ataque de cara ou coroa todo turno que não dá para defender.",
 "Bellends on rooftops across the city": "Bellends nos telhados pela cidade",
 "Wiki: extra Bellends ambush you as you pass under, as in Mausoleum Alley. A community write-up reports them one-shotting characters, so run.": "Wiki: Bellends extras te emboscam quando você passa embaixo, como na Mausoleum Alley. Um relato diz que eles matam de um golpe, então corra.",
 "All Death masks active": "Todas as Death masks ativas",
 "Including Old Town Gate and Slums. Three passes over a spawn tile summons one; they chase fast. A community write-up: pin one with a Bear trap, then shoot.": "Incluindo Old Town Gate e Slums. Três passagens por um ponto invocam uma; elas perseguem rápido. Um relato: prenda com Bear trap e atire.",
 "Poes spawn in any room with a radio": "Poes surgem em qualquer sala com rádio",
 "Rusty nails on the ground": "Pregos enferrujados no chão",
 "Status resistances and limb guards do not work against overworld traps (community report).": "Resistências a status e proteções de membros não funcionam contra armadilhas do mapa (relato da comunidade).",
 "More frequent Mob and ambush encounters": "Mob e emboscadas mais frequentes",
 "Gull bros after using the Orphanage Tes'tich Table": "Gull bros depois de usar a Tes'tich Table do Orphanage",
 "You get one use before they destroy it and chase you. Plan the run out.": "Você tem um uso antes de eles destruírem e te perseguirem. Planeje.",
 "Community write-up: Marina worked out best; reset until you roll a useful book and the God of Fear and Hunger Skin Bible.": "Relato da comunidade: a Marina funcionou melhor; recomece até sortear um livro útil e a Skin Bible do God of Fear and Hunger.",
 "One player's account, not an official guide.": "Relato de um jogador, não é guia oficial.",
 "Escape tips: raise Agility (Marina's Engrave, items, gear); use the Escape key or menu Run rather than the Escape skill.": "Dicas de fuga: aumente Agility (Engrave da Marina, itens, equipamento); use a tecla Escape ou o Run do menu em vez da skill Escape.",
 "One player reports the skill command failing in this mode.": "Um jogador relata que o comando da skill falha neste modo.",
 "Resource items the same player valued: Salmonsnake rune, Sylvian's eye, Artificial soul, Arm guard, Bear trap, Book of enlightenment.": "Recursos que o mesmo jogador valorizou: Salmonsnake rune, Sylvian's eye, Artificial soul, Arm guard, Bear trap, Book of enlightenment.",
 "Same source.": "Mesma fonte.",
 "Standing still at the train or PRHVL Bop recovers Mind (jazz bar also has a Perfection Circle and firearms).": "Ficar parado no trem ou no PRHVL Bop recupera Mind (o jazz bar também tem um Perfection Circle e armas de fogo).",
 "Day 3 Night: every other contestant moonscorches, your party included. Pav and August die instead.": "Noite do Dia 3: todos os outros contestantes viram moonscorched, inclusive os do seu grupo. Pav e August morrem.",
 "this only happens on Day 3 Night, and the people you save have to be out before then.": "isso só acontece na noite do Dia 3, e quem você salvar precisa sair antes disso.",
 "saving Henryk means entering the Mayor's Manor before meeting Abella, and then she moonscorches.": "salvar o Henryk exige entrar na Mayor's Manor antes de encontrar a Abella, e aí ela vira moonscorched.",
 "Standing still at the train or PRHVL Bop recovers Mind (jazz bar also has a Perfect Symmetry Circle and firearms).": "Ficar parado no trem ou no PRHVL Bop recupera Mind (o jazz bar também tem um Perfect Symmetry Circle e armas de fogo).",
 "Use the Prehevil Slums non-moonscorched people as safe head material and recovery targets, and one-shot pistol targets for head farming.": "Use os não moonscorched de Prehevil Slums como fonte segura de cabeças e alvos de recuperação, e alvos de um tiro para farmar cabeças.",
 "Resist looting barrels while the timer is running. Run indoors first.": "Resista a saquear barris com o cronômetro correndo. Entre primeiro.",
 "Rehearse the Deep Woods run to Tunnel 1 on a lower-difficulty daytime save.": "Treine a corrida da Deep Woods até o Tunnel 1 em um save diurno de dificuldade menor.",
 "It is the long outdoor leg for Ending A.": "É o trecho longo ao ar livre do Final A.",
 "Start picked (see the start picker) and history decision made": "Personagem escolhido (veja o seletor) e história decidida",
 "Save method chosen: Book of enlightenment and/or the God of Fear and Hunger sigil": "Método de save escolhido: Book of enlightenment e/ou sigilo do God of Fear and Hunger",
 "Route to Prehevil BOP (jazz bar) memorized as the first safe stop": "Rota até o Prehevil BOP (jazz bar) decorada como primeira parada segura",
 "Timer reset spots mapped for every outdoor leg": "Pontos para zerar o cronômetro mapeados em cada trecho ao ar livre",
 "Plan for Death masks (route around spawn tiles, bear traps, guns)": "Plano para as Death masks (desviar dos pontos, bear traps, armas)",
 "Telelectroscope order decided; Tunnel 1 scope last or delayed": "Ordem dos Telelectroscopes decidida; o do Tunnel 1 por último",
 "Ending target chosen: A (Machine God) or B (Day 4)": "Final escolhido: A (Machine God) ou B (Dia 4)",
 "Mind and Hunger consumables stocked; alcohol and food rationed": "Estoque de Mind e Hunger; álcool e comida racionados",
 "Get the Sergal spear": "Pegar a Sergal spear",
 "In the chasm in the Ancient city. Open it by offering four limbs to the altar slab (arms from Ghoul, Skeleton or Demon Kid). Works in Hard Mode: your own arms, a Ghoul's or Skeleton's, or a Guard's.": "No abismo da cidade antiga. Abra oferecendo quatro membros à laje do altar (braços de Ghoul, Skeleton ou Demon Kid). Funciona no Hard Mode: seus próprios braços, de um Ghoul ou Skeleton, ou de um Guard.",
 "Get the Miasma": "Pegar o Miasma",
 "Behind the far left door in the basement: break it down or use the Crow emblem key dropped by the Crow Mauler.": "Atrás da porta mais à esquerda no porão: arrombe ou use a Crow emblem key que o Crow Mauler dropa.",
 "Get the Stone crown (beat the Salmonsnake)": "Pegar a Stone crown (vencer a Salmonsnake)",
 "Defeating the Salmonsnake": "Vencer a Salmonsnake",
 "Level 5 Mines, behind a door in a room with water. Defeat the Salmonsnake.": "Mines (nível 5), atrás de uma porta em uma sala com água. Vença a Salmonsnake.",
 "Get the Blue sin": "Pegar o Blue sin",
 "Kill the Double-headed Crow Mauler": "Matar o Crow Mauler de duas cabeças",
 "Double-headed Crow Mauler fight": "Luta contra o Crow Mauler de duas cabeças",
 "Bottom floor of the Gauntlet (Endings A and B): fall through the floor trap on the final pathway and defeat it.": "Andar final do Gauntlet (Finais A e B): caia pela armadilha no piso do caminho final e derrote-o.",
 "Take it in the Level 6 Mines, then use Passages of Ma'habre right away to prevent a game over.": "Pegue no nível 6 das Mines e use Passages of Ma'habre logo em seguida para evitar game over.",
 "Draw it from the stone in the cave, then use Passages of Ma'habre right away to prevent a game over.": "Tire da pedra na caverna e use Passages of Ma'habre logo em seguida para evitar game over.",
 "Get the Endless soul": "Pegar a Endless soul",
 "Routes: Ma'habre and souls": "Rotas: Ma'habre e almas",
 "Save Le'garde (reach his cell inside 30 minutes)": "Salvar o Le'garde (chegar à cela em 30 minutos)",
 "Routes: First path split": "Rotas: primeira divisão",
 "Reach Ending A: The God of Fear and Hunger": "Chegar ao Final A: The God of Fear and Hunger",
 "Routes: Pick an ending target": "Rotas: escolha um final",
 "Keep the Girl alive in the party": "Manter a Girl viva no grupo",
 "Reach Ending B: The Older one": "Chegar ao Final B: The Older one",
 "Reach Ending C / C-II: The Yellow King / The prophecy": "Chegar ao Final C / C-II: The Yellow King / The prophecy",
 "Le'garde alive in the party": "Le'garde vivo no grupo",
 "Reach Ending D: A new god": "Chegar ao Final D: A new god",
 "Reach Ending E: Escape?": "Chegar ao Final E: Escape?",
 "Get the Red virtue (Heartless One)": "Pegar a Red virtue (Heartless One)",
 "Guaranteed drop from the Heartless One": "Drop garantido do Heartless One",
 "Do NOT drop the Church chandelier. Sewage Treatment Plant puzzle, beat Moonless, Tunnel 4, Heart-shaped lock, offer it at an Imperfect circle.": "NÃO derrube o lustre da Church. Puzzle da estação de esgoto, vença o Moonless, Tunnel 4, Heart-shaped lock, ofereça em um círculo Imperfect.",
 "Get the Black steel (Moonless Beast)": "Pegar o Black steel (Moonless Beast)",
 "Guaranteed drop from Moonless Beast": "Drop garantido do Moonless Beast",
 "Drops from the Moonless Beast only if the Black steel was destroyed or August is dead.": "Só dropa do Moonless Beast se o Black steel foi destruído ou o August morreu.",
 "Beat Rancid and take the Sergal spear": "Vencer o Rancid e pegar a Sergal spear",
 "Rancid the Sergal fight": "Luta contra Rancid the Sergal",
 "Altar of the One God: destroy at least one arm to get the spear. Killing him only through the head or torso drops none. The second fight (Day 3, Maiden Forest) gives another one and is not needed.": "Altar of the One God: destrua pelo menos um braço para ganhar a lança. Matar só pelo tronco ou pela cabeça não dá a lança. A segunda luta (Dia 3, Maiden Forest) dá outra e não é necessária.",
 "Get the Joy mask": "Pegar a Joy mask",
 "the White key only comes from O'saa's full text adventure.": "a White key só vem da aventura em texto completa do O'saa.",
 "O'saa only: in the full text adventure, search the desk by the dead archaeologist 11 times in a row without forcing it. White key opens the hidden door between the Mayor's Manor gate and the Orphanage gate.": "Só O'saa: na aventura em texto, procure 11 vezes seguidas na mesa perto do arqueólogo morto, sem forçar. A White key abre a porta escondida entre o portão da Mayor's Manor e o do Orphanage.",
 "Get the Eye of Sylvian": "Pegar o Eye of Sylvian",
 "Guaranteed loot from a chest behind the Ratkin gang in Foundations of Decay.": "Loot garantido de um baú atrás da gangue Ratkin em Foundations of Decay.",
 "Get the Hardened heart from the tied up man": "Pegar o Hardened heart do homem amarrado",
 "Sylvian's Square, Day 3 Night, only if you shooed the crows away from him on each day. Buying it does not count.": "Sylvian's Square, noite do Dia 3, só se você espantou os corvos dele em cada dia. Comprar não vale.",
 "Get the Pinecone Pig": "Pegar o Pinecone Pig",
 "Draw the Vinushka sigil on the Asymmetric Circle in the Abandoned House basement, then check the left side of the tree on the first floor.": "Desenhe o sigilo de Vinushka no círculo Asymmetric no porão da Abandoned House e veja o lado esquerdo da árvore no primeiro andar.",
 "Reach Ending A: The Machine God": "Chegar ao Final A: The Machine God",
 "Routes: section title": "Rotas: título da seção",
 "Reach Ending B (Day 4)": "Chegar ao Final B (Dia 4)",
 "Planning tip p7": "Dica de planejamento p7",
 "Reach Ending C: The Sulfur God": "Chegar ao Final C: The Sulfur God",
 "Routes: Endings B and C": "Rotas: Finais B e C",
 "Day 1 Morning: go to the Church of Alll-mer, find her in the basement (Rher Dimension) and convince her to return to the train.": "Manhã do Dia 1: vá à Church of Alll-mer, encontre-a no porão (Rher Dimension) e convença-a a voltar ao trem.",
 "Day 2 Morning: save him from Pav in front of Restaurant Bilý Vul.": "Manhã do Dia 2: salve-o do Pav em frente ao Restaurant Bilý Vul.",
 "Day 1 Morning: recruit her in Tunnel 7 before entering the Mayor's Manor.": "Manhã do Dia 1: recrute-a no Tunnel 7 antes de entrar na Mayor's Manor.",
 "Day 2: White Mold Apartments, second floor.": "Dia 2: White Mold Apartments, segundo andar.",
 "Before Day 2 Evening: recruit her at the Book Store (ask what she is doing there, say you are also heading to the church, and she joins at the church's front entrance), or Needles kills her.": "Antes do fim de tarde do Dia 2: recrute-a na Book Store (pergunte o que ela faz ali, diga que também está indo à igreja, e ela entra no grupo na entrada da frente da igreja), ou o Needles a mata.",
 "Day 1 to Day 3 Afternoon: second floor of Tunnel 1, insist on helping.": "Do Dia 1 até a tarde do Dia 3: segundo andar do Tunnel 1, insista em ajudar.",
 "Day 2: bring her the wheelchair.": "Dia 2: leve a cadeira de rodas até ela.",
 "Day 1 Morning: give him Heroin (Restaurant basement), or Day 2 Morning: save him from Caligura at Prehevil West.": "Manhã do Dia 1: dê Heroin (porão do restaurante), ou manhã do Dia 2: salve-o do Caligura em Prehevil West.",
 "Day 2: in front of the News Agency.": "Dia 2: em frente à News Agency.",
 "Day 1 Morning: meet him in the Mayor's Manor (2nd floor) before meeting Abella, say 'Snap out of it!' and tell him the food supply is in the basement.": "Manhã do Dia 1: encontre-o na Mayor's Manor (2º andar) antes de encontrar a Abella, diga 'Snap out of it!' e conte a ele que o estoque de comida está no porão.",
 "Day 1: leave Tunnel 7 before Needles gets him. Day 2: attack Pav in the Pav / Marcoh fight and do not leave the screen (entering and leaving it kills Tanaka and Marcoh).": "Dia 1: saia do Tunnel 7 antes que o Needles o pegue. Dia 2: ataque o Pav na luta Pav / Marcoh e não saia da tela (entrar e sair mata o Tanaka e o Marcoh).",
 "Hollow Tower Kaiser scene: help him with a Cloth fragment and take him to the train before Day 3 Evening.": "Cena do Kaiser na Hollow Tower: ajude-o com um Cloth fragment e leve-o ao trem antes do fim de tarde do Dia 3.",
 "Leave the dungeon with the King's Crown.": "Saia da masmorra com a King's Crown.",
 "Reach Le'garde's corpse in layer 7": "Encontrar o cadáver do Le'garde na camada 7",
 "Buy both treasure maps and dig up the two chests in the Ancient City": "Comprar os dois mapas do tesouro e cavar os dois baús na Ancient City",
 "Kill Isayah and take treasure map #3": "Matar o Isayah e pegar o mapa do tesouro nº 3",
 "Solve the statue puzzle in the Tombs of the Gods (Old Passage Key)": "Resolver o puzzle das estátuas nas Tombs of the Gods (Old Passage Key)",
 "Go through the giant door and dig up the King's Crown": "Passar pela porta gigante e desenterrar a King's Crown",
 "Interact with Le'garde's corpse until the cast prompt appears and cast Rebirth of the beloved.": "Interaja com o cadáver do Le'garde até aparecer a opção e conjure Rebirth of the beloved.",
 "Get Torn Instructions I (pillar with books, grand library)": "Pegar Torn Instructions I (pilar com livros, grand library)",
 "Get Torn Instructions II (bookcase by the ladder to the Enlightened One)": "Pegar Torn Instructions II (estante perto da escada para o Enlightened One)",
 "Get Torn Instructions III (past Ma'habre, journal near the stack of cages)": "Pegar Torn Instructions III (Ma'habre do Passado, diário perto da pilha de jaulas)",
 "Craft the full scroll and read it to learn Rebirth of the beloved": "Montar o pergaminho completo e lê-lo para aprender Rebirth of the beloved",
 "Sit on the Throne of Ascension with the Soul Anchor equipped and resist the ascension.": "Sente no Throne of Ascension com o Soul Anchor equipado e resista à ascensão.",
 "Defeat Valteil in the past Ma'habre, then talk to him in the present (never pick 'Maybe you were too weak')": "Vencer Valteil na Ma'habre do Passado e falar com ele no presente (nunca escolha 'Maybe you were too weak')",
 "Get Walk on water and reach Nosramus' second laboratory": "Pegar Walk on water e chegar ao segundo laboratório do Nosramus",
 "Get the Soul Anchor from Nosramus": "Pegar o Soul Anchor com o Nosramus",
 "Gather the New God souls (or use a scroll for the King's Passage Key) and defeat Francois": "Juntar as almas dos New Gods (ou usar um pergaminho para a King's Passage Key) e derrotar Francois",
 "Visit Le'garde's corpse, then leave the dungeon.": "Visite o cadáver do Le'garde e saia da masmorra.",
 "Crow Mauler soul (kill it BEFORE entering Ma'habre)": "Alma do Crow Mauler (mate ANTES de entrar em Ma'habre)",
 "Iron Shakespeare soul": "Alma do Iron Shakespeare",
 "Cavemother soul": "Alma da Cavemother",
 "Salmonsnake soul": "Alma da Salmonsnake",
 "Butterfly soul (spare it, destroy the purple heart in the Temple of the True King, go back)": "Alma da Butterfly (poupe, destrua o coração roxo no Temple of the True King e volte)",
 "Black Witch soul (kill her in the Grand Library)": "Alma da Black Witch (mate-a na Grand Library)",
 "Nilvan's Endless soul": "Alma Endless da Nilvan",
 "Old Guardian soul (do not equip it)": "Alma do Old Guardian (não equipe)",
 "Chambara soul (Tormented One)": "Alma Chambara (Tormented One)",
 "White Angel soul": "Alma do White Angel",
 "Valteil soul": "Alma do Valteil",
 "Francois soul": "Alma do Francois",
 "Kill it BEFORE entering Ma'habre": "Mate ANTES de entrar em Ma'habre",
 "Basement, level 3": "Porão, nível 3",
 "Only one healing item in this fight": "Só um item de cura nesta luta",
 "Do not destroy his legs": "Não destrua as pernas dele",
 "Caverns, two phases": "Cavernas, duas fases",
 "Do not cut her wings": "Não corte as asas dela",
 "No spells in this fight": "Sem magias nesta luta",
 "Do not destroy its eye": "Não destrua o olho dela",
 "Spare it, destroy the purple heart, go back": "Poupe, destrua o coração roxo e volte",
 "Kill her in the Grand Library": "Mate-a na Grand Library",
 "Only one Murky or Explosive vial": "Só um Murky ou Explosive vial",
 "Sleep in the Tower of Endless bed and accept her request": "Durma na cama da Tower of Endless e aceite o pedido dela",
 "Ma'habre bridge. Do not equip the soul": "Ponte de Ma'habre. Não equipe a alma",
 "Destroy at least one arm before finishing him": "Destrua pelo menos um braço antes de finalizar",
 "No En Garde extra opening turn": "Sem o turno extra de abertura do En Garde",
 "Temple of Torment (Chambara soul)": "Temple of Torment (alma Chambara)",
 "No Pheromones": "Sem Pheromones",
 "Kill through the torso, without attacking the head": "Mate pelo torso, sem atacar a cabeça",
 "Destroy only one of her arms": "Destrua só um dos braços dela",
 "No blinding": "Sem cegar",
 "No traps": "Sem armadilhas",
 "Do not blind the torso": "Sem cegar o torso",
 "Do not attack the head, no Murky vial and no Run": "Não ataque a cabeça, não use Murky vial nem Run",
 "No stunning": "Sem atordoar",
 "Destroy both arms before the kill": "Destrua os dois braços antes de matar",
 "Destroy all six arms before the torso": "Destrua os seis braços antes do torso",
 "Lose no limbs in this fight": "Não perca nenhum membro nesta luta",
 "Chained in a Ma'habre alley": "Acorrentado em um beco de Ma'habre",
 "Past Grand Library": "Grand Library do Passado",
 "Use the Talk trivia only once": "Use o quiz do Talk só uma vez",
 "Stun him with Talk only once": "Atordoe com Talk só uma vez",
 "this mode already has no saving.": "este modo já não tem save.",
 "this mode already has no saving, so there is nothing to reload.": "este modo já não tem save, então não há o que recarregar.",
 "this mode already allows only the Ghoul and Skeleton.": "este modo já só permite Ghoul e Skeleton.",
 "Le'garde is not alive in this mode.": "Le'garde não está vivo neste modo.",
 "sleeping is already an instant game over in this mode.": "dormir já é game over neste modo.",
 "the tied up man needs crows shooed on earlier days, and this mode starts on Day 3 Night.": "o homem amarrado precisa que você espante os corvos em dias anteriores, e este modo começa na noite do Dia 3.",
 "(optional)": "(opcional)",
 "treated as optional": "tratado como opcional",
 "Save The Girl": "Salvar a Girl",
 "Cage at Level 1 Entrance. Open it with Lockpicking, a Small key or a Red vial, with room in your party.": "Jaula na entrada do nível 1. Abra com Lockpicking, uma Small key ou um Red vial, com vaga no grupo.",
 "Sacrifice them at any unused ritual circle (pray there first, the circle is consumed).": "Sacrifique em qualquer círculo de ritual não usado (reze antes, o círculo é consumido).",
 "Show love at an unused ritual circle. Remove all your equipment first or it is lost. Needs non-negative Sylvian affinity.": "Use Show love em um círculo de ritual não usado. Tire todo o equipamento antes ou ele é perdido. Precisa de afinidade não negativa com Sylvian.",
 "Save Daan": "Salvar Daan",
 "Game, start and difficulty": "Jogo, personagem e dificuldade",
 "Starting character": "Personagem inicial",
 "Difficulty": "Dificuldade",
 "Target ending": "Final escolhido",
 "Random": "Aleatório",
 "Roll a run": "Sortear uma run",
 "Avoid the last two starts I logged": "Evitar os dois últimos personagens registrados",
 "Let the roll pick the difficulty too": "Sortear a dificuldade também",
 "House rules to roll": "Regras da casa a sortear",
 "⟳ Roll a run": "⟳ Sortear run",
 "Game": "Jogo",
 "Start": "Personagem",
 "Run rules (persistent)": "Regras da run (permanentes)",
 "Active challenges": "Desafios ativos",
 "None": "Nenhuma",
 "Type of custom entry": "Tipo da sua entrada",
 "Active challenge": "Desafio ativo",
 "Persistent rule": "Regra permanente",
 "Kill": "Matar",
 "Escape (survive, no fight)": "Escapar (sobreviver sem lutar)",
 "Do not kill (no drops)": "Não matar (sem drops)",
 "optional": "opcional",
 "required": "obrigatório",
 "superboss": "superchefe",
 "set by you": "definido por você",
 "You set this action by hand; rules will not change it.": "Você definiu esta ação; as regras não vão mudar.",
 "unavoidable fight, allowed by rule": "luta inevitável, permitida pela regra",
 "Undo": "Desfazer",
 "Show this conflict again": "Mostrar este conflito de novo",
 "⚠ Conflict. ": "⚠ Conflito. ",
 "Keep anyway": "Manter assim",
 "Switch to Escape": "Trocar para Escapar",
 "Switch to Do not kill": "Trocar para Não matar",
 "Remove": "Remover",
 "Remove this goal": "Remover este objetivo",
 "✓ No conflicts between your rules and challenges": "✓ Nenhum conflito entre regras e desafios",
 "You can still start the run; conflicts are only warnings.": "Você ainda pode começar; conflitos são só avisos.",
 "Bosses you won't fight": "Chefes que você não vai enfrentar",
 "fought it": "lutou",
 "Fought it": "Lutei",
 "Optional bosses are not challenges while this rule is on; if you end up fighting one, press Fought it to mark the rule Broken. Required bosses stay as Defeat challenges.": "Chefes opcionais não viram desafio com essa regra; se acabar lutando com um, aperte Lutei para marcar a regra como Quebrada. Os obrigatórios continuam como Derrotar.",
 "Optional bosses are not challenges while this rule is on. Required bosses stay as Defeat challenges.": "Chefes opcionais não viram desafio com essa regra. Os obrigatórios continuam como Derrotar.",
 "Type your own rule or challenge and press Add": "Digite sua regra ou desafio e aperte Adicionar",
 "Add your own rule or challenge": "Adicione sua regra ou desafio",
 "Conditions that stay on for the whole run, like No companions or No magic. They have no order. Tick house rules to add them; rolled house rules are added automatically. The colored label beside each rule is its weight in the roll intensity.": "Condições que valem a run inteira, como Sem companheiros ou Sem magia. Não têm ordem. Marque as regras da casa para adicionar; as sorteadas entram sozinhas. A etiqueta colorida ao lado de cada regra é o peso dela na intensidade do sorteio.",
 "house rule": "regra da casa",
 "custom rule": "regra sua",
 "Make active": "Tornar ativo",
 "Move to active challenges": "Mover para desafios ativos",
 "No run rules yet.": "Nenhuma regra ainda.",
 "Add": "Adicionar",
 "Choose Persistent rule for a condition that lasts the whole run, or Active challenge for an objective you complete in order.": "Escolha Regra permanente para algo que dura a run toda, ou Desafio ativo para um objetivo que você cumpre em ordem.",
 "e.g. Beat a boss, reach an ending": "ex.: vencer um chefe, chegar a um final",
 "Add an active challenge or goal": "Adicionar um desafio ou meta",
 "Drag to reorder": "Arraste para reordenar",
 "Roll intensity": "Intensidade do sorteio",
 "Light": "Leve",
 "Standard": "Padrão",
 "Heavy": "Pesada",
 "custom": "seu",
 "boss": "chefe",
 "goal": "meta",
 "recruit": "recruta",
 "objective": "objetivo",
 "rule": "regra",
 "Action ": "Ação",
 "▲ Up": "▲ Subir",
 "▼ Down": "▼ Descer",
 "Make persistent": "Tornar permanente",
 "Move to run rules": "Mover para regras da run",
 "Things you complete during the run, like killing a boss or reaching an ending. Put them in the order you want to tackle them: drag by the handle or use Up/Down.": "O que você cumpre durante a run, como matar um chefe ou chegar a um final. Coloque na ordem que quiser: arraste pela alça ou use Subir/Descer.",
 "Each boss goal has an action. Kill works for any boss. Do not kill (no drops) is for optional bosses, and Escape replaces it for the ones you can outrun.": "Cada chefe tem uma ação. Matar vale para qualquer chefe. Não matar (sem drops) é para os opcionais, e Escapar fica no lugar dele nos chefes dos quais dá para fugir.",
 "With Pacifist-ish on, optional bosses are not challenges: they are in the rule's \"Bosses you won't fight\" list.": "Com Quase pacifista, chefes opcionais não viram desafio: ficam na lista \"Chefes que você não vai enfrentar\" da regra.",
 "No active challenges yet. Add a goal, a boss goal, or your own challenge in step 2.": "Nenhum desafio ainda. Adicione uma meta, um chefe ou um desafio seu no passo 2.",
 "Add a goal": "Adicionar meta",
 "Optional boss: already in the Pacifist-ish list. This adds an Escape challenge.": "Chefe opcional: já está na lista do Quase pacifista. Isto adiciona um desafio de Escapar.",
 "★ marks goals that fit Pacifist-ish: no fight needed.": "★ marca os objetivos que combinam com Quase pacifista: não exigem luta.",
 "Dashed goals do not fit the current difficulty, character or ending. Hover one, or add it, to see why.": "Os tracejados não combinam com a dificuldade, o personagem ou o final atual. Passe o mouse, ou adicione, para ver o motivo.",
 "Endings": "Finais",
 "Items and feats": "Itens e feitos",
 "Save someone": "Salvar alguém",
 "Kill a moonscorched contestant": "Matar um participante moonscorched",
 "Sacrifice to Gro-goroth": "Sacrificar para Gro-goroth",
 "Marriage": "Marriage",
 "Recruit": "Recrutar",
 "Undo the roll": "Desfazer o sorteio",
 "Back to the plan from before the roll.": "De volta ao plano de antes do sorteio.",
 "Random: the roll picks an ending that fits the difficulty and the rules.": "Aleatório: o sorteio escolhe um final que combine com a dificuldade e as regras.",
 "Light: easier rules and goals come first. 2 to 4 active challenges.": "Leve: regras e objetivos mais fáceis vêm primeiro. De 2 a 4 desafios ativos.",
 "Standard: any rule or goal can come up. 4 to 8 active challenges.": "Padrão: qualquer regra ou objetivo pode sair. De 4 a 8 desafios ativos.",
 "Heavy: the hardest rules and goals come first. 6 to 8 active challenges.": "Pesada: regras e objetivos mais difíceis vêm primeiro. De 6 a 8 desafios ativos.",
 "Delete": "Apagar",
 "Delete this run from the history? This cannot be undone.": "Apagar esta run do histórico? Não dá para desfazer.",
 "Run deleted.": "Run apagada.",
 "Coin flip": "Cara ou coroa",
 "No fast travel": "Sem viagem rápida",
 "Never open a Blood portal. Every trip between ritual circles is on foot.": "Nunca abra um Blood portal. Todo caminho entre círculos de ritual é a pé.",
 "Never draw the Alll-mer sigil on a Perfection circle, so no portals between circles.": "Nunca desenhe o sigilo de Alll-mer em um círculo Perfection, ou seja, nada de portais entre círculos.",
 "No Lucky coins": "Sem Lucky coins",
 "Never spend a Lucky coin on a coin flip. Every flip is decided by a single coin.": "Nunca gaste uma Lucky coin em um cara ou coroa. Todo lance é decidido por uma moeda só.",
 "No armor": "Sem armadura",
 "Take off what you start with and keep the head, body and shield slots empty, on you and on your party. Accessories are allowed.": "Tire o que vier no começo e deixe vazios os espaços de cabeça, corpo e escudo, seus e do grupo. Acessórios podem.",
 "Take off what you start with and keep the head and body slots empty, on you and on your party. Accessories are allowed.": "Tire o que vier no começo e deixe vazios os espaços de cabeça e corpo, seus e do grupo. Acessórios podem.",
 "No accessories": "Sem acessórios",
 "Vegetarian": "Vegetariano",
 "Sober": "Sóbrio",
 "One god": "Um deus só",
 "Loyal party": "Grupo leal",
 "One-handed weapons only": "Só armas de uma mão",
 "No throwables": "Sem arremessos",
 "No Pocketcat deals": "Sem trocas com o Pocketcat",
 "Eat no meat: no Dried meat, Salami, Raw or Grilled meat, Salmonsnake meat, Meatpie, Bacon & eggs, arms or legs. Vegetables, eggs, cheese, bread, mushrooms and dishes made with them are fine.": "Não coma carne: nada de Dried meat, Salami, Raw ou Grilled meat, Salmonsnake meat, Meatpie, Bacon & eggs, braços ou pernas. Vegetais, ovos, queijo, pão, cogumelos e pratos feitos com eles podem.",
 "Eat no meat: no Dried meat, Rotten meat, Meatpie, Goulash, C-ration, Goat hoof, arms or legs. Vegetables, eggs, bread, mushrooms and dishes made with them are fine.": "Não coma carne: nada de Dried meat, Rotten meat, Meatpie, Goulash, C-ration, Goat hoof, braços ou pernas. Vegetais, ovos, pão, cogumelos e pratos feitos com eles podem.",
 "No Ale, whiskey, Wine vial, Tobacco or Opium powder. Restore Mind in other ways, like the Elixir of mind.": "Nada de Ale, whiskey, Wine vial, Tobacco ou Opium powder. Recupere Mind de outros jeitos, como o Elixir of mind.",
 "No Beer, Vodka, Wine vial, Tobacco, Wild dagga, Heroin or Pep pills. Restore Mind in other ways, like Lavender and Condensed lavender.": "Nada de Beer, Vodka, Wine vial, Tobacco, Wild dagga, Heroin ou Pep pills. Recupere Mind de outros jeitos, como Lavender e Condensed lavender.",
 "Choose a god at the start. At the Hexen, learn god skills only from that one. Prayers, rituals and spells you get in other ways are free.": "Escolha um deus no começo. No Hexen, aprenda skills de deus só dele. Orações, rituais e magias que você consegue de outros jeitos são livres.",
 "Choose a god at the start. At the Hexen, learn god skills only from that one. Any sigil can still be drawn, and skills from souls are free.": "Escolha um deus no começo. No Hexen, aprenda skills de deus só dele. Qualquer sigilo ainda pode ser desenhado, e as skills das almas são livres.",
 "Never dismiss, trade away, sacrifice or attack someone who joined your party. Think before recruiting: whoever comes in stays while alive.": "Nunca dispense, troque, sacrifique nem ataque quem entrou no seu grupo. Pense antes de recrutar: quem entra fica enquanto estiver vivo.",
 "Use no two-handed weapon: no spears, bows, claymores or scythes. The free hand can hold a shield.": "Não use armas de duas mãos: nada de lanças, arcos, claymores ou foices. A mão livre pode levar um escudo.",
 "Use no two-handed weapon, rifle and shotgun included. Pistols and one-handed weapons are fine.": "Não use armas de duas mãos, incluindo rifle e escopeta. Pistolas e armas de uma mão podem.",
 "In battle, use no Throwing knives, darts, stones, Priest's lantern, Murky vial or Explosive vial. Clearing rubble with an Explosive vial is fine.": "Na batalha, não use Throwing knives, dardos, pedras, Priest's lantern, Murky vial nem Explosive vial. Limpar escombros com Explosive vial pode.",
 "Trade no heads with Pocketcat. Find Skin Bibles, recipe books and the Book of enlightenment somewhere else.": "Não troque cabeças com o Pocketcat. Consiga Skin Bibles, livros de receita e o Book of enlightenment em outro lugar.",
 "a loyal party is never sacrificed.": "um grupo leal nunca é sacrificado.",
 "Endings B and C need every other contestant eliminated, companions included.": "os Finais B e C exigem eliminar todos os outros participantes, inclusive companheiros.",
 "No magic + One god": "Sem magia + Um deus só",
 "No magic + One god: No magic already forbids learning anything at the Hexen.": "Sem magia + Um deus só: Sem magia já proíbe aprender qualquer coisa no Hexen.",
 "No companions + Loyal party": "Sem companheiros + Grupo leal",
 "No companions + Loyal party: without companions there is nobody to be loyal to.": "Sem companheiros + Grupo leal: sem companheiros não há a quem ser leal.",
 "No trading + No Pocketcat deals": "Sem comércio + Sem trocas com o Pocketcat",
 "No trading + No Pocketcat deals: No trading already includes Pocketcat.": "Sem comércio + Sem trocas com o Pocketcat: Sem comércio já inclui o Pocketcat.",
 "One-handed weapons only + No Meat grinder": "Só armas de uma mão + Sem Meat grinder",
 "One-handed weapons only + No Meat grinder: the Meat grinder is two-handed, so it is already out.": "Só armas de uma mão + Sem Meat grinder: o Meat grinder é de duas mãos, então já está fora.",
 "One weapon": "Uma arma só",
 "The first weapon you equip after the start is the only one you use until the end. Your starting weapon and bare hands do not count. If you lose it, fight without one.": "A primeira arma que você equipar depois do começo é a única que usa até o fim. A arma inicial e as mãos vazias não contam. Se perder, lute sem arma.",
 "No running from battle": "Sem fugir da batalha",
 "Once a battle starts, never use the option to run. Avoiding enemies on the map, talking and setting up the fight beforehand are fine.": "Depois que a batalha começa, nunca use a opção de fugir. Desviar de inimigos no mapa, conversar e preparar a luta antes podem.",
 "Keep the accessory slot empty, on you and on your party. Picking accessories up is fine, wearing them is not.": "Deixe vazio o espaço de acessório, seu e do grupo. Pegar acessórios pode, usar não.",
 "Keep all three accessory slots empty, on you and on your party. The only exception is Olivia's Foldable wheelchair.": "Deixe vazios os três espaços de acessório, seus e do grupo. A única exceção é a Foldable wheelchair da Olivia.",
 "Cast no spells and learn no skills at the Hexen. Weapons, items, traps and sigils are fine.": "Não use magias nem aprenda skills no Hexen. Armas, itens, armadilhas e sigilos podem.",
 "Own soul only": "Só a própria alma",
 "Ending S, which Random can still pick, is impossible with this rule:": "O Final S, que o Aleatório ainda pode sortear, é impossível com esta regra:",
 "Learn nothing from another contestant's skill tree, even if you killed them and have their soul. Your own tree and the gods' skills are allowed.": "Não aprenda nada da árvore de skills de outro participante, mesmo que você o tenha matado e tenha a alma. A sua árvore e as skills dos deuses podem.",
 "No trading": "Sem comércio",
 "Do not buy or trade with Pocketcat, Dr. Kefer, the Bandage Man or The Radiating One. Everything you use has to be found or crafted.": "Não compre nem troque nada com Pocketcat, Dr. Kefer, Bandage Man ou The Radiating One. Tudo que você usar tem que ser achado ou fabricado.",
 "Wear the Penance armor": "Vestir a Penance armor",
 "Level 1 Inner Hall, while Trortur is alive: get his vault key with Steal, or Talk and rat out Buckman, then save Jeanne in Ma'habre and bring her to him. Light everything in his Secret Chamber to reveal the locked gate. The armor never comes off: permanent Bleeding, no Marriage and no Demon seed.": "Inner Hall (nível 1), com o Trortur vivo: pegue a chave do cofre com Steal, ou use Talk e entregue o Buckman, depois salve a Jeanne em Ma'habre e leve ela até ele. Acenda tudo na Secret Chamber dele para revelar o portão trancado. A armadura não sai mais: Bleeding permanente, sem Marriage e sem Demon seed.",
 "Max out a god's affinity": "Chegar à afinidade máxima com um deus",
 "Reach 3 levels with Gro-goroth, or 2 with Sylvian or the God of the Depths. Alll-mer has a single level, so he does not count, and neither does a god your intro already gave you. Mark the levels in the Tracker.": "Chegue a 3 níveis com Gro-goroth, ou a 2 com Sylvian ou God of the Depths. Alll-mer tem um nível só, então não vale, nem um deus que a sua intro já deu. Marque os níveis no Rastreador.",
 "Reach 3 levels with Gro-goroth, Rher, Vinushka or the God of Fear and Hunger, or 2 with Alll-mer or Sylvian. A god your history already gave you affinity with does not count. Mark the levels in the Tracker.": "Chegue a 3 níveis com Gro-goroth, Rher, Vinushka ou God of Fear and Hunger, ou a 2 com Alll-mer ou Sylvian. Não vale um deus com quem a sua história já deu afinidade. Marque os níveis no Rastreador.",
 "Take the souls of five contestants": "Pegar a alma de cinco participantes",
 "Kill five contestants yourself": "Mate cinco participantes você mesmo",
 "You have to land the kill, on their moonscorched form or before they turn. Your starting soul does not count. Press I killed them on each card and the Souls list keeps count.": "Quem mata tem que ser você, na forma moonscorched ou antes de virarem. A sua alma inicial não conta. Aperte Matei no card de cada um e a lista de Almas faz a conta.",
 "the route ends with the Soul Anchor equipped.": "a rota termina com o Soul Anchor equipado.",
 "he only joins if you have the Eclipse Talisman equipped.": "ele só entra se você estiver com o Eclipse Talisman equipado.",
 "this goal is about wearing an armor.": "este objetivo é vestir uma armadura.",
 "the Penance armor never comes off and blocks Marriage.": "a Penance armor não sai mais e bloqueia Marriage.",
 "the Penance armor never comes off and can block rituals.": "a Penance armor não sai mais e pode bloquear rituais.",
 "the Penance armor never comes off and blocks Demon seed.": "a Penance armor não sai mais e bloqueia o Demon seed.",
 "No magic + No fast travel": "Sem magia + Sem viagem rápida",
 "No magic + No fast travel: Blood portal is a spell, so No magic already forbids it.": "Sem magia + Sem viagem rápida: Blood portal é uma magia, então Sem magia já proíbe.",
 "No magic + Own soul only": "Sem magia + Só a própria alma",
 "No magic + Own soul only: No magic already forbids learning anything at the Hexen.": "Sem magia + Só a própria alma: Sem magia já proíbe aprender qualquer coisa no Hexen.",
 "⇄ Shuffle challenges": "⇄ Embaralhar desafios",
 "Randomize the active challenges; your own challenges and boss goals you set by hand stay": "Sorteia os desafios; os seus e os chefes que você ajustou à mão ficam",
 "Add all bosses that fit": "Adicionar todos os chefes que cabem",
 "Adds, in the order above, every boss that fits this difficulty, target ending and rules": "Adiciona, na ordem acima, todo chefe que combina com a dificuldade, o final e as regras",
 "No other boss fits this plan.": "Nenhum outro chefe cabe neste plano.",
 "Clear active challenges": "Limpar desafios",
 "Challenges shuffled.": "Desafios embaralhados.",
 "Required while the target is Ending S. Change the target ending to remove it.": "Obrigatório enquanto o alvo for o Final S. Troque o final para remover.",
 "A run is already in progress. End it first.": "Já existe uma run em andamento. Encerre antes.",
 "Your party is full. Leave someone behind first.": "Seu grupo está cheio. Deixe alguém para trás antes.",
 "Run saved to history.": "Run salva no histórico.",
 "Backup saved to a file.": "Backup salvo em um arquivo.",
 "Restore this backup? It replaces the plan, any run in progress, notes, your sections and the run history for both games.": "Restaurar este backup? Ele substitui o plano, a run em andamento, notas, suas seções e o histórico dos dois jogos.",
 "Restore failed: this is not a planner backup.": "Falha ao restaurar: não é um backup deste planejador.",
 "Backup restored.": "Backup restaurado.",
 "Planner reset.": "Planejador zerado.",
 "Restore failed: could not read the file.": "Falha ao restaurar: não deu para ler o arquivo.",
 "Reset the planner? This erases the plan, any run in progress, all ticks, notes, your sections and the run history for both games. Save a backup first if you want to keep it.": "Zerar o planejador? Isso apaga o plano, a run em andamento, marcações, notas, suas seções e o histórico dos dois jogos. Salve um backup antes se quiser guardar.",
 "Clear the run history?": "Limpar o histórico de runs?",
 "Start the run": "Começar a run",
 "Plan notes for this run (saved to history when the run ends)": "Notas do plano (vão para o histórico quando a run acabar)",
 "Plan, route, ideas": "Plano, rota, ideias",
 "Randomize active challenges on start": "Sortear desafios ao começar",
 "Off: the run starts with exactly what is on screen. On: Start Run first draws a new set that fits the difficulty, target ending and rules. The roll intensity in step 1 sets how many; with Ending S it is the whole route plus 1 to 3 extras. Your own challenges stay.": "Desligado: a run começa com o que está na tela. Ligado: Começar run sorteia antes um novo conjunto que combina com a dificuldade, o final e as regras. A intensidade do passo 1 define quantos; no Final S é a rota inteira mais 1 a 3 extras. Os seus desafios ficam.",
 "▶ Start Run": "▶ Começar run",
 "A run is already in progress.": "Já existe uma run em andamento.",
 "Ragnvaldr's souls": "Almas do Ragnvaldr",
 "✓ Got it": "✓ Peguei",
 "✗ Failed": "✗ Falhei",
 "⟳ Reroll fight challenges": "⟳ Sortear de novo os desafios de luta",
 "Soul": "Alma",
 "Gear and stats": "Equipamento e atributos",
 "Limits": "Limites",
 "If you skip the intro": "Se pular a intro",
 "Intro picks and notes": "Escolhas da intro e notas",
 "Builds that worked, mistakes to avoid": "Builds que funcionaram, erros a evitar",
 "All starts at a glance": "Todos os personagens de uma vez",
 "Role": "Classe",
 "Skipped intro gives": "Intro pulada dá",
 "Tick a modifier once you have a plan for it.": "Marque cada modificador quando tiver um plano para ele.",
 "Key item routes": "Rotas de itens-chave",
 "Tick things off as you go. Routes marked with an ending are alternatives, so pick your target first.": "Vá marcando conforme avança. Rotas com final são alternativas, então escolha o alvo antes.",
 "Add your own route step": "Adicione seu passo de rota",
 "Route notes (kept across runs)": "Notas de rota (ficam entre runs)",
 "Shortcuts and item locations you found": "Atalhos e locais de itens que você achou",
 "Companions and recruits": "Companheiros e recrutas",
 "Max party size is 4. Tick what you have recruited this run.": "O grupo tem no máximo 4. Marque quem você recrutou nesta run.",
 "Add a recruit or summon": "Adicione um recruta ou invocação",
 "Your additions": "Suas adições",
 "Type an item and press Add": "Digite um item e aperte Adicionar",
 "✓ In plan": "✓ No plano",
 "Plan": "Plano",
 "Boss priorities": "Prioridade de chefes",
 "Default order is a sensible progression for this game. Reorder it for your run and tick bosses as they fall.": "A ordem padrão é uma progressão sensata. Reordene para a sua run e marque os chefes que caírem.",
 "Add your own boss or encounter": "Adicione um chefe ou encontro",
 "Avoiding early wipes": "Como não morrer cedo",
 "Tick a tip when it is in your muscle memory, or use the list as a pre-run read.": "Marque a dica quando já for automática, ou leia a lista antes da run.",
 "Add a lesson you learned the hard way": "Adicione uma lição aprendida na marra",
 "What killed me early (kept across runs)": "O que me matou cedo (fica entre runs)",
 "Cause of death, what to do differently": "Causa da morte, o que fazer diferente",
 "Selected mode": "Modo selecionado",
 "Rules to plan around": "Regras a considerar",
 "Threats": "Ameaças",
 "Adjusted tips": "Dicas ajustadas",
 "Pre-run checklist": "Checklist antes da run",
 "Add your own masochist rule, threat or prep step": "Adicione uma regra, ameaça ou preparo",
 "My masochist run notes (kept across runs)": "Minhas notas do modo masochist (ficam entre runs)",
 "What worked, what killed the run, build and route that got furthest": "O que funcionou, o que acabou com a run, build e rota que foram mais longe",
 "Delete section": "Apagar seção",
 "e.g. Heroin routes, Shop timings": "ex.: rotas de Heroin, horários de lojas",
 "New section title": "Título da nova seção",
 "Your sections": "Suas seções",
 "+ Add section": "+ Adicionar seção",
 "Win / ending": "Vitória / final",
 "Death": "Morte",
 "Abandoned": "Abandonada",
 "done": "feito",
 "failed": "falhou",
 "open": "aberto",
 "defeat": "matar",
 "escape": "escapar",
 "spare": "não matar",
 "avoid": "evitar",
 "kept": "mantida",
 "fought": "lutou com",
 "Date": "Data",
 "Mode": "Modo",
 "Outcome": "Resultado",
 "Notes": "Notas",
 "Party": "Grupo",
 "Run history": "Histórico de runs",
 "Clear history": "Limpar histórico",
 "Sources": "Fontes",
 "Reference": "Referência",
 "Companions": "Companheiros",
 "Masochist section": "Seção Masochist",
 "Back to active run": "Voltar para a run",
 "With you": "Com você",
 "Recruited": "Recrutei",
 "Left behind": "Deixado para trás",
 "Sacrificed": "Sacrificado",
 "Married": "Casado",
 "Died": "Morreu",
 "Left on the train": "Deixado no trem",
  "Left at PRHVL Bop": "Deixado no PRHVL Bop",
 "Met, still out there": "Encontrado, segue por aí",
 "Moonscorched": "Moonscorched",
 "Clear": "Limpar",
 "Empty slot": "Vaga livre",
 "Alive, not with you": "Vivos, fora do grupo",
 "Dead": "Mortos",
 "⚠ Conflict": "⚠ Conflito",
 "Ritual circle": "Círculo de ritual",
 "Nobody.": "Ninguém.",
 "Someone else's name": "Nome de outra pessoa",
 "Companion name": "Nome do companheiro",
 "Not met yet": "Ainda não encontrados",
 "Souls": "Almas",
 "I killed them": "Matei",
 "I killed them ✓": "Matei ✓",
 "Your starting soul": "Sua alma inicial",
 "Open {name}": "Abrir {name}",
 "Not possible in this mode: they start dead and cannot be fought.": "Impossível neste modo: já começam mortos e não dá para lutar.",
 "Kill them yourself, in their moonscorched form or before they turn, and mark it on their card. Your own start already counts. A doppelgänger gives nothing.": "Você mesmo precisa matar, na forma moonscorched ou antes de virarem, e marcar no card da pessoa. A sua própria alma inicial já conta. Doppelgänger não dá nada.",
 "Click a face to mark what happened. Hard Mode only lets the Ghoul and Skeleton join.": "Clique em um rosto para marcar. No Hard Mode só entram o Ghoul e o Skeleton.",
 "Click a face to choose what happened.": "Clique em um rosto para marcar o que aconteceu.",
 "Everyone is moonscorched or dead in this mode: click a face to mark it.": "Todos estão moonscorched ou mortos neste modo: clique em um rosto para marcar.",
 "Click a face to recruit or mark what happened.": "Clique em um rosto para recrutar ou marcar o que aconteceu.",
 "No active challenges were planned for this run.": "Nenhum desafio foi planejado para esta run.",
 "View plan and reference": "Ver plano e referência",
 "Copy plan link": "Copiar link do plano",
 "Copy run link": "Copiar link da run",
 "Include your run notes in the link? Whoever opens it will read them.": "Incluir suas notas da run no link? Quem abrir vai conseguir ler.",
 "Morning": "Manhã", "Evening": "Fim de tarde", "Night": "Noite",
 "Day 1": "Dia 1", "Day 2": "Dia 2", "Day 3": "Dia 3",
 "Day 1 Morning": "Manhã do Dia 1", "Day 1 Evening": "Fim de tarde do Dia 1", "Day 1 Night": "Noite do Dia 1",
 "Day 2 Morning": "Manhã do Dia 2", "Day 2 Evening": "Fim de tarde do Dia 2", "Day 2 Night": "Noite do Dia 2",
 "Day 3 Morning": "Manhã do Dia 3", "Day 3 Evening": "Fim de tarde do Dia 3", "Day 3 Night": "Noite do Dia 3",
 "{name} joined the party.": "{name} entrou no grupo.",
 "{name} was left behind.": "{name} ficou para trás.",
 "{name} was left on the train.": "{name} ficou no trem.",
 "{name} was left at PRHVL Bop.": "{name} ficou no PRHVL Bop.",
 "Met {name}.": "Encontrou {name}.",
 "{name} turned moonscorched.": "{name} virou moonscorched.",
 "{name} was sacrificed.": "{name} foi sacrificado(a).",
 "{name} was married.": "{name} se casou.",
 "{name} died.": "{name} morreu.",
 "Run started as {name}.": "A run começou com {name}.",
 "Done: {name}": "Concluído: {name}",
 "Move up": "Mover para cima",
 "Move down": "Mover para baixo",
 "Failed: {name}": "Falhou: {name}",
 "Broke a rule: {name}": "Quebrou uma regra: {name}",
 "Slept. Now it is {name}.": "Dormiu. Agora é {name}.",
 "The run ended in a win.": "A run terminou em vitória.",
 "The run ended in death.": "A run terminou em morte.",
 "The run was abandoned.": "A run foi abandonada.",
 "Time": "Tempo",
 "Termina lasts three days of Morning, Evening and Night. Mark each sleep here and it goes in the journal. Click a phase to fix the time.": "O Termina dura três dias, cada um com manhã, fim de tarde e noite. Marque aqui cada vez que dormir e isso entra no diário. Clique numa fase para corrigir o horário.",
 "I slept": "Dormi",
 "Day 3 Night: everyone still out there moonscorches.": "Noite do Dia 3: todo mundo que ainda está por aí vira moonscorched.",
 "Journal": "Diário",
 "Recruits, fates, finished challenges, broken rules and sleep go in by themselves. Add your own comments too. The run link shows this journal as slides.": "Recrutas, destinos, desafios concluídos, regras quebradas e sono entram sozinhos. Você também pode escrever seus comentários. O link da run mostra este diário em slides.",
 "Write what happened": "Escreva o que aconteceu",
 "Journal entry": "Registro do diário",
 "Nothing yet.": "Nada ainda.",
 "Could not build the link.": "Não deu para montar o link.",
 "Link copied. It is long, so some apps may cut it.": "Link copiado. Ele é longo, então alguns apps podem cortar.",
 "Link copied. Whoever opens it sees this run and its journal.": "Link copiado. Quem abrir vê esta run e o diário dela.",
 "Ended": "Terminou",
 "Status": "Situação",
 "In progress": "Em andamento",
 "Someone shared this run with you. Nothing here changes your own planner.": "Alguém compartilhou esta run com você. Nada aqui muda o seu planejador.",
 "Close and open my planner": "Fechar e abrir meu planejador",
 "Show as slides": "Ver em slides",
 "Show all entries": "Ver todos os registros",
 "This run has no journal entries.": "Esta run não tem registros no diário.",
 "Previous": "Anterior",
 "Next": "Próximo",
 "Nobody joined or was met.": "Ninguém entrou nem foi encontrado.",
 "No active challenges.": "Nenhum desafio ativo.",
 "No persistent rules.": "Nenhuma regra permanente.",
 "Open": "Aberto",
 "Kept": "Mantida",
 "Suggest ideas or report a bug": "Sugerir ideias ou reportar um bug",
 "Found a bug or have an idea? Email me:": "Achou um bug ou tem uma ideia? Me escreva:",
 "If it is about a run, paste its link too (“Copy plan link” or “Copy run link”).": "Se for sobre uma run, cole o link dela também (“Copiar link do plano” ou “Copiar link da run”).",
 "Copy email": "Copiar e-mail",
 "Copied": "Copiado",
 "Open email app": "Abrir no app de e-mail",
 "Close": "Fechar",
 "Copy this link:": "Copie este link:",
 "This run is too long for a link. Use Save backup instead.": "Esta run é grande demais para um link. Use Salvar backup.",
 "Link copied. Whoever opens it gets this run as their plan.": "Link copiado. Quem abrir recebe esta run como plano.",
 "This share link is broken or incomplete.": "Este link de run está quebrado ou incompleto.",
 "Shared run loaded into your plan.": "Run compartilhada carregada no seu plano.",
 "Always on for the whole run. If you break a rule, mark it Broken; click again to undo.": "Valem a run inteira. Se quebrar uma regra, marque como Quebrada; clique de novo para desfazer.",
 "current": "atual",
 "On": "Ativa",
 "Broken": "Quebrada",
 "Undo broken": "Desfazer quebra",
 "No persistent rules for this run.": "Nenhuma regra permanente nesta run.",
 "In your order. Mark each one Done or Failed; the current one is highlighted.": "Na sua ordem. Marque Feito ou Falhou; o atual fica destacado.",
 "✓ Done": "✓ Feito",
 "Run notes": "Notas da run",
 "Reminders: where you are, what to do next": "Lembretes: onde você está, o que fazer agora",
 "Ending reached (optional), e.g. Ending A": "Final alcançado (opcional), ex.: Final A",
 "Ending reached": "Final alcançado",
 "End run": "Encerrar run",
 "End Run": "Encerrar run",
 "Saves the run to history with its rules, challenges, party, outcome and date.": "Salva no histórico com regras, desafios, grupo, resultado e data.",
 "How did the run end?": "Como a run terminou?",
 "Cancel": "Cancelar",
 "Rules kept": "Regras mantidas",
 "Conflicts": "Conflitos",
 "Started": "Começou",
 "Saving is on.": "O salvamento está ativo.",
 "This browser blocks saving, so nothing is kept after you close the page.": "Este navegador bloqueia o salvamento, então nada fica guardado depois de fechar a página.",
 "No books + No Book of enlightenment": "Sem livros + Sem Book of enlightenment",
 "No books already covers the Book of enlightenment.": "Sem livros já inclui o Book of enlightenment.",
 "No companions + No Marriage": "Sem companheiros + Sem Marriage",
 "No companions + No Marriage: a Marriage needs a partner in your party, so the first rule already forbids it.": "Sem companheiros + Sem Marriage: o Marriage precisa de um parceiro no grupo, então a primeira regra já proíbe.",
 "No companions + Undead crew only": "Sem companheiros + Só mortos-vivos",
 "No companions + Undead crew only: the first forbids every party member (\"Do not recruit any party member\"), the second needs the Ghoul and Skeleton to join you.": "Sem companheiros + Só mortos-vivos: a primeira proíbe qualquer companheiro, a segunda precisa do Ghoul e do Skeleton no grupo.",
 "No magic + Undead crew only": "Sem magia + Só mortos-vivos",
 "No magic + Undead crew only: the Ghoul and Skeleton are raised with Necromancy, and No magic forbids spells.": "Sem magia + Só mortos-vivos: o Ghoul e o Skeleton são criados com Necromancy, e Sem magia proíbe magias.",
 "No magic + Skip the intro + Enki": "Sem magia + Pular a intro + Enki",
 "No magic + Skip the intro + Enki: skipping the intro gives Enki Necromancy and Needle worm, but No magic forbids spells.": "Sem magia + Pular a intro + Enki: pular a intro dá Necromancy e Needle worm ao Enki, mas Sem magia proíbe magias.",
 "without reading the Passages of Ma'habre the mines collapse.": "sem ler as Passages of Ma'habre as minas desabam.",
 "this companion is raised with a spell (Necromancy or Demon seed).": "este companheiro é criado com magia (Necromancy ou Demon seed).",
 "this goal is a Marriage.": "este objetivo é um Marriage.",
 "this goal needs a fight.": "este objetivo exige luta.",
 "you must not recruit anyone.": "você não pode recrutar ninguém.",
 "only the Ghoul and Skeleton may join you.": "só o Ghoul e o Skeleton podem entrar no grupo.",
 "this fight is fought with the Girl in your party.": "esta luta acontece com a Girl no grupo.",
 "this goal mentions recruiting someone.": "este objetivo fala em recrutar alguém.",
 "nobody should join you.": "ninguém deve entrar no grupo.",
 "becoming a Marriage locks Ending S.": "virar Marriage bloqueia o Final S.",
 "this boss does not appear on the selected difficulty.": "este chefe não aparece na dificuldade escolhida.",
 "this is the character you are playing.": "é o personagem que você está jogando.",
 "only the Ghoul and Skeleton can be recruited in Hard Mode.": "no Hard Mode só dá para recrutar o Ghoul e o Skeleton.",
 "every contestant is moonscorched or dead in this mode.": "neste modo todo participante está moonscorched ou morto.",
 "your character cannot form this Marriage.": "seu personagem não pode fazer esse Marriage.",
 "everyone is already moonscorched or dead in this mode.": "neste modo todos já estão moonscorched ou mortos.",
 "this is another character's Ending S.": "este é o Final S de outro personagem.",
 "a Marriage with Enki crashes the game (wiki: Marriage).": "um Marriage com Enki trava o jogo (wiki: Marriage).",
 "this character already has another goal in this run.": "este personagem já tem outro objetivo nesta run.",
 "you promised not to kill the boss that drops it.": "você prometeu não matar o chefe que dropa isso.",
 "this is already part of this Ending S route.": "isso já faz parte desta rota do Final S.",
 "this fight is off this Ending S route.": "essa luta fica fora desta rota do Final S.",
 "becoming a Marriage already locks Ending S, so this rule adds nothing.": "virar Marriage já bloqueia o Final S, então esta regra não muda nada.",
 "the Torn Instructions scroll has to be read.": "o pergaminho das Torn Instructions precisa ser lido.",
 "Rebirth of the beloved is love magic.": "Rebirth of the beloved é magia.",
 "the route needs the Walk on water spell.": "a rota precisa da magia Walk on water.",
 "using the Passages of Ma'habre early can close Nosramus' second laboratory.": "usar as Passages of Ma'habre cedo pode fechar o segundo laboratório do Nosramus.",
 "collecting every soul needs many kills.": "juntar todas as almas exige muitas mortes.",
 "Do not fight early.": "Não lute cedo.",
 "Light theme": "Tema claro",
 "Dark theme": "Tema escuro",
 "Give it a name": "Dê um nome",
 "Necromancy on a dead ghoul.": "Necromancy em um ghoul morto.",
 "Necromancy on a dead skeleton. A failed coin flip turns it hostile.": "Necromancy em um skeleton morto. Se perder o cara ou coroa, ele fica hostil.",
 "Necromancy on a dead sickle villager or soldier.": "Necromancy em um aldeão de foice ou soldado morto.",
 "Draw and enter a Rher sigil in the basement of the Abandoned House.": "Desenhe e entre em um sigilo de Rher no porão da Abandoned House.",
 "Endings C and D need this boss's soul.": "os Finais C e D precisam da alma deste chefe.",
 "Needed for Endings C, C-II and D": "Necessário para os Finais C, C-II e D",
 "No required-fight wording in the data.": "Nada nos dados diz que a luta é obrigatória.",
 "Fight the Yellow King, or kneel for C-II": "Lute contra o Yellow King ou se ajoelhe para o C-II",
 "you fight Traces of Gro-goroth": "você luta contra Traces of Gro-goroth",
 "Always a fight.": "Sempre tem luta.",
 "Final Ending A fight.": "Luta final do Final A.",
 "The Ending B boss.": "O chefe do Final B.",
 "Treat as a superboss.": "Trate como superchefe.",
 "The contestant turns hostile": "O participante fica hostil",
 "The Ratkin gang ambush": "A emboscada da gangue de Ratkin",
 "Ironman": "Ironman",
 "These no longer fit with this change:": "Com essa mudança, isto fica em conflito:",
 "Rerolling swaps only what is listed here. Everything else stays, and so does anything you typed.": "Sortear de novo troca só o que está listado aqui. O resto continua, inclusive o que você escreveu.",
 "Conflicts rerolled.": "Conflitos sorteados de novo.",
 "⟳ Reroll challenges": "⟳ Sortear de novo",
 "Go back": "Voltar como estava",
 "Done": "Feito",
 "Failed": "Falhou",
 "Marked done": "Marcado como feito",
 "Marked failed": "Marcado como falhou",
 "Reopened": "Reaberto",
 "Reorder": "Reordenar",
 "Done reordering": "Concluir ordem",
 "All games": "Todos os jogos",
 "All characters": "Todos os personagens",
 "All difficulties": "Todas as dificuldades",
 "Show all": "Ver todos",
 "All outcomes": "Todos os resultados",
 "Search notes, rules, challenges...": "Buscar notas, regras, desafios...",
 "Clear filters": "Limpar filtros",
 "No runs match these filters.": "Nenhuma run corresponde aos filtros.",
 "Win rate": "Taxa de vitória",
 "Challenges done": "Desafios feitos",
 "Most played": "Mais jogado",
 "wins": "vitórias",
 "win": "vitória",
 "deaths": "mortes",
 "death": "morte",
 "abandoned": "abandonada",
 "of": "de",
 "run": "run",
 "runs": "runs",
 "recruit the Girl": "recrutar The Girl",
 "Run whenever you can. Only fight if you cannot run, get around or talk your way out, including common enemies in your path. Optional bosses: never.": "Fuja sempre que puder. Só lute se não der para correr, contornar ou conversar, inclusive contra inimigos comuns no caminho. Chefes opcionais: nunca.",
 "Endings B and C need every other contestant eliminated.": "Os Finais B e C exigem eliminar todos os outros participantes.",
 "the route needs you to defeat Valteil and Francois.": "a rota exige derrotar Valteil e Francois.",
 "skipping the history also skips the text adventure that gives the White key.": "pular a história também pula a aventura em texto que dá a White key.",
 "No companions + No magic": "Sem companheiros + Sem magia",
 "No companions + No magic: on Hard Mode only the Ghoul and Skeleton can join, and both are raised with Necromancy, so No companions changes nothing.": "Sem companheiros + Sem magia: no Hard Mode só entram o Ghoul e o Skeleton, e os dois são criados com Necromancy, então Sem companheiros não muda nada.",
 "No Marriage + No magic": "Sem Marriage + Sem magia",
 "No Marriage + No magic: the only partner left here is undead, raised with magic, so No Marriage changes nothing.": "Sem Marriage + Sem magia: o único parceiro que sobra aqui é um morto-vivo, criado com magia, então Sem Marriage não muda nada.",
 "Recruit them, then offer them on an Asymmetric circle with the Gro-goroth sigil (Skin Bible - Gro-goroth and Chalk). They turn hostile: kill them.": "Recrute e depois ofereça em um círculo Asymmetric com o sigilo de Gro-goroth (Skin Bible - Gro-goroth e Chalk). A pessoa fica hostil: mate-a.",
 "Mini window": "Mini janela",
 "Close mini window": "Fechar mini janela",
 "Opens a compact floating window for this run (stays on top in Chrome/Edge/Brave)": "Abre uma janela flutuante compacta para esta run (fica por cima no Chrome/Edge/Brave)",
 "Pop-up blocked. Allow pop-ups for this site to open the mini window.": "Pop-up bloqueado. Libere pop-ups para este site para abrir a mini janela.",
 "No active run": "Nenhuma run em andamento",
 "Start a run in the main window to track it here.": "Comece uma run na janela principal para acompanhar por aqui.",
 "Current": "Atual",
 "Challenges": "Desafios",
 "Souls": "Almas",
 "Rules": "Regras",
 "Add / mark person...": "Adicionar / marcar pessoa...",
 "Add / mark": "Adicionar / marcar",
 "Mark as moonscorched": "Marcar como moonscorched",
 "Mark as dead": "Marcar como morto",
 "Elsewhere / lost": "Fora do grupo / perdidos",
 "No companions yet.": "Nenhum companheiro ainda.",
 "Open full planner": "Abrir planejador completo",
 "Tracker": "Rastreador",
 "God affinity": "Afinidade com deuses",
 "Sigils & items": "Sigilos e itens",
 "Circles & items": "Círculos e itens",
 "Key progress": "Progresso-chave",
 "key items": "itens-chave",
 "F&H sigils": "Sigilos de F&H",
 "Sylvian sigils": "Sigilos de Sylvian",
 "Gro-goroth sigils": "Sigilos de Gro-goroth",
 "Rher sigils": "Sigilos de Rher",
 "Vinushka sigils": "Sigilos de Vinushka",
 "Heads": "Cabeças",
 "Circles used": "Círculos usados",
 "Tunnel 1 scope": "Telelectroscope Tunnel 1",
 "Tunnel 7 scope": "Telelectroscope Tunnel 7",
 "Tunnel 4 scope": "Telelectroscope Tunnel 4",
 "Fellatio effigy": "Efígie Fellatio",
 "Hunger effigy": "Efígie Hunger",
 "Martyr effigy": "Efígie Martyr",
 "Ma'habre Beacon": "Beacon de Ma'habre",
 "Track affinity, sigils, circles and key route items during the run.": "Marque afinidades, sigilos, círculos e itens-chave durante a run.",
 "Tap a row to add one. Affinity shows as many marks as that god has levels: tap one to fill up to it, and tap it again to step back.": "Toque a linha para somar um. A afinidade mostra tantas marcas quantos níveis o deus tem: toque uma para preencher até ela e toque de novo para voltar.",
 "Tap again to step back": "Toque de novo para voltar",
 "Save card (PNG)": "Salvar cartão (PNG)",
 "Run summary card": "Cartão resumo da run",
 "Download PNG": "Baixar PNG",
 "Light card": "Cartão claro",
 "Dark card": "Cartão escuro",
 "Victory": "Vitória",
 "Card downloaded.": "Cartão baixado.",
 "+ Death / reset": "+ Morte / reset",
 "Deaths / resets": "Mortes / resets",
 "death / reset": "morte / reset",
 "deaths / resets": "mortes / resets",
 "Death / reset": "Morte / reset",
 "Undo death / reset": "Desfazer morte / reset",
 "Log death / reset": "Registrar morte / reset",
 "How did you die or why reset? (optional)": "Como morreu ou por que resetou? (opcional)",
 "How did you die / reset? Reason for breaking Ironman": "Como morreu / resetou? Motivo de quebrar o Ironman",
 "Ironman is active — logging a death / reset will mark it Broken.": "Ironman ativo — registrar uma morte / reset marcará a regra como Quebrada.",
 "Ironman broken. Run lost?": "Ironman quebrado. Run perdida?",
 "Reason for breaking Ironman (optional)": "Motivo de quebrar o Ironman (opcional)",
 "Yes, end run (Death)": "Sim, encerrar run (Morte)",
 "No, keep playing": "Não, continuar jogando",
 "Last death / reset undone.": "Última morte / reset desfeito.",
 "Death / reset undone and Ironman restored.": "Morte / reset desfeito e Ironman restaurado.",
 "Enemy / boss": "Inimigo / chefe",
 "Trap": "Armadilha",
 "Bleeding / infection": "Sangramento / infecção",
 "Hunger / Mind": "Fome / Mente",
 "Limb loss": "Perda de membro",
 "Ambush": "Emboscada",
 "Reset": "Reset"
};
let ptNames = null;
function ptInit() {
  const names = new Set(Object.values(FH1_NAMES).concat(PEOPLE.map(p => p[1]), PEOPLE.map(p => p[2]).filter(Boolean)));
  ["fh1", "fh2"].forEach(g => {
    DATA[g].bosses.forEach(b => {
      names.add(bossBase(g, b.id));
      PT[b.where + ". " + b.note] = (PT[b.where] || b.where) + ". " + (PT[b.note] || b.note);
    });
    DATA[g].companions.forEach(c => names.add(recruitName(c)));
    names.add("August");
    FATES[g].forEach(([, l]) => { if (PT[l]) PT[l.toLowerCase()] = ptLower(PT[l]); });
  });
  ptNames = names;
}
const ptN = (n, one, many) => n + " " + (n === "1" ? one : many);
const ptCounts = (a, b, c) => ptN(a, "feito", "feitos") + ", " + ptN(b, "falho", "falhos") + ", " + ptN(c, "aberto", "abertos");
const ptJoin = s => s.split(" or ").map(tr).join(" ou ");
const ptRolled = s => s.replace(" on ", " em ").replace("no house rules", "sem regras da casa")
  .replace(/(\d+) house rules?/, (m, n) => n + (n === "1" ? " regra da casa" : " regras da casa"))
  .replace("(fewer than asked: the rest would have conflicted)", "(menos que o pedido: o resto daria conflito)")
  .replace(/(\d+) active challenges?/, (m, n) => n + (n === "1" ? " desafio ativo" : " desafios ativos"));
/* A pattern may return null to say "not mine". Patterns that start a sentence with a verb only accept known names,
   so a goal typed by the player is never half-translated. */
const known = (n, out) => ptNames.has(n) ? out : null;
const PT_RE = [
  [/^Ending ([A-Z]+)$/, e => "Final " + e],
  [/^Death \/ reset #(\d+) logged\.$/, n => "Morte / reset #" + n + " registrado."],
  [/^\+ Death \/ reset \((\d+)\)$/, n => "+ Morte / reset (" + n + ")"],
  [/^Undo last death \/ reset: (.+)$/, t => "Desfazer última morte / reset: " + t],
  [/^Deaths \/ resets: (\d+)$/, n => "Mortes / resets: " + n],
  [/^(.+)'s run$/, n => "Run de " + n],
  [/^(\d+) (?:entry|entries)$/, n => n + (n === "1" ? " registro" : " registros")],
  [/^Entry (\d+) of (\d+)(.*)$/, (i, n, rest) => "Registro " + i + " de " + n + rest],
  [/^Moves the clock to (.+)\.$/, p => "Avança o relógio para " + p.charAt(0).toLowerCase() + p.slice(1) + "."],
  [/^Remove entry: (.+)$/, t => "Remover registro: " + t],
  [/^Active challenges: (\d+) done, (\d+) failed, (\d+) open\. Rules kept: (\d+)\/(\d+)\.$/, (a, b, c, d, e) => "Desafios ativos: " + ptN(a, "concluído", "concluídos") + ", " + ptN(b, "falhou", "falharam") + ", " + ptN(c, "aberto", "abertos") + ". Regras mantidas: " + d + "/" + e + "."],
  [/^Active challenges: (\d+) done, (\d+) failed, (\d+) open\.$/, (a, b, c) => "Desafios ativos: " + ptN(a, "concluído", "concluídos") + ", " + ptN(b, "falhou", "falharam") + ", " + ptN(c, "aberto", "abertos") + "."],
  [/^Load the shared run as your (.+) plan\? It replaces that plan\. Your active run and history stay\.$/, l => "Carregar a run compartilhada como seu plano de " + l + "? Ela substitui esse plano. Sua run ativa e o histórico continuam."],
  /* history cells add a space after the text */
  [/^(.*\S)(\s+)$/, (a, sp) => tr(a) + sp],
  [/^(✓ |★ |\+ )(.+)$/, (p, x) => p + tr(x)],
  [/^Defeat (.+)$/, n => known(n, "Derrotar " + tr(n))],
  [/^Escape (.+) alive$/, n => known(n, "Escapar de " + tr(n) + " com vida")],
  [/^Escape (.+)$/, n => known(n, "Escapar: " + tr(n))],
  [/^Do not kill (.+) \(and use none of its drops\)$/, n => known(n, "Não matar " + tr(n) + " (sem usar os drops)")],
  [/^Kill moonscorched (.+)$/, n => known(n, "Matar " + n + " moonscorched")],
  [/^Kill (.+)$/, n => known(n, "Matar " + n)],
  [/^Moonscorched form: (.+)\.$/, n => "Forma moonscorched: " + n + "."],
  [/^Save (.+)$/, n => known(n, "Salvar " + n)],
  [/^Sacrifice (.+) to Gro-goroth$/, n => known(n, "Sacrificar " + tr(n) + " para Gro-goroth")],
  [/^Marriage with (.+)$/, n => known(n, "Marriage com " + tr(n))],
  [/^Recruit (.+)$/, n => known(n, "Recrutar " + tr(n))],
  [/^recruit (.+)$/, n => known(n, "recrutar " + tr(n))],
  [/^a (Ghoul|Skeleton)$/, n => "um " + n],
  [/^Name of (.+)$/, n => "Nome do " + n],
  [/^Ending S route, step (\d+) of (\d+)\.$/, (a, b) => "Rota do Final S, passo " + a + " de " + b + "."],
  [/^Reach Ending S: ([^:]+)$/, x => "Chegar ao Final S: " + x],
  [/^(.+?) Recruit and leave them safe at the train or PRHVL Bop\.( Finish Ending A before Day 3 Night: everyone left moonscorches then\.)?$/, (how, end) => tr(how) + " Recrute e deixe em segurança no trem ou no PRHVL Bop." + (end ? " Termine o Final A antes da noite do Dia 3: quem ficar vira moonscorched." : "")],
  [/^(.+?) Finish Ending A before Day 3 Night: everyone left moonscorches then\.$/, how => tr(how) + " Termine o Final A antes da noite do Dia 3: quem ficar vira moonscorched."],
  [/^Not reachable on (.+): Ending (.+)\.$/, (d, e) => "Impossível no " + d + ": Final " + e + "."],
  [/^Allow (.+) in the roll$/, d => "Permitir " + d + " no sorteio"],
  [/^Rolled: (.+)\. The rolled house rules are in Run rules \(persistent\) below, and the active challenges were randomized too\.$/, x => "Sorteado: " + ptRolled(x) + ". As regras sorteadas estão em Regras da run abaixo, e os desafios também foram sorteados."],
  [/^Locks this plan into the active-run view: (.+), (.+), (.+), (\d+) persistent rules?, (\d+) active challenges?\.$/, (g, s, d, r, c) => "Trava este plano na tela da run: " + g + ", " + s + ", " + d + ", " + r + (r === "1" ? " regra" : " regras") + ", " + c + (c === "1" ? " desafio" : " desafios") + "."],
  [/^⚠ (\d+) conflicts? in this plan$/, n => "⚠ " + n + (n === "1" ? " conflito" : " conflitos") + " neste plano"],
  [/^Fought it: (.+) \(breaks (.+)\)$/, (b, r) => "Lutei: " + tr(b) + " (quebra " + tr(r) + ")"],
  [/^Your run rules \((\d+)\)$/, n => "Suas regras (" + n + ")"],
  [/^Required for (.+)'s Ending S\. It cannot be removed\.$/, n => "Obrigatório para o Final S de " + n + ". Não dá para remover."],
  [/^Required for (.+)'s Ending S\.$/, n => "Obrigatório para o Final S de " + n + "."],
  [/^Move (.+) up$/, x => "Subir " + tr(x)],
  [/^Move (.+) down$/, x => "Descer " + tr(x)],
  [/^Boss goals \((.+)\)$/, g => "Chefes (" + g + ")"],
  [/^Objectives \((.+)\)$/, g => "Objetivos (" + g + ")"],
  [/^Reference \((.+)\)$/, g => "Referência (" + g + ")"],
  [/^Your own sections \((.+)\)$/, g => "Suas seções (" + g + ")"],
  [/^Source: (.+?)\. The data says this route needs kills: (.+)$/, (w, c) => "Fonte: " + tr(w) + ". Esta rota exige mortes: " + tr(c)],
  [/^Clear the active challenges for (.+)\?$/, g => "Limpar os desafios de " + g + "?"],
  [/^Heads up: (.+)$/, x => "Atenção: " + tr(x)],
  [/^(\d+) of (\d+) with you$/, (a, b) => a + " de " + b + " com você"],
  [/^(\d+) of (\d+)$/, (a, b) => a + " de " + b],
  [/^(\d+) to collect$/, n => n + " para coletar"],
  [/^All required for Ending S\. (\d+) fights get a random challenge\.$/, n => "Todas obrigatórias para o Final S. " + n + " lutas ganham um desafio aleatório."],
  [/^Permanent notes about (.+) \(kept across runs\)$/, n => "Notas permanentes sobre " + tr(n) + " (ficam entre runs)"],
  [/^Add your own note for (.+)$/, n => "Sua nota sobre " + n],
  [/^Add an item to (.+)$/, n => "Adicionar item em " + n],
  [/^(.+) is the mode currently selected\.$/, n => n + " é o modo selecionado agora."],
  [/^A run is in progress: (.+), (.+), (.+)\.$/, (g, s, d) => "Há uma run em andamento: " + g + ", " + tr(s) + ", " + d + "."],
  [/^Where is (.+)$/, n => "Onde está " + tr(n)],
  [/^Playing as (.+)$/, n => "Jogando de " + tr(n)],
  [/^(\d+) done, (\d+) failed, (\d+) open$/, (a, b, c) => ptCounts(a, b, c)],
  [/^Active challenges: (\d+) done, (\d+) failed, (\d+) open\. Current: (\d+)\.$/, (a, b, c, n) => "Desafios: " + ptCounts(a, b, c) + ". Atual: " + n + "."],
  [/^Active challenges: (\d+) done, (\d+) failed, (\d+) open\. All challenges resolved\.$/, (a, b, c) => "Desafios: " + ptCounts(a, b, c) + ". Tudo resolvido."],
  [/^Kept (\d+)\/(\d+)$/, (a, b) => "Mantidas " + a + "/" + b],
  [/^Kept (\d+)$/, n => "Mantidas " + n],
  [/^Broken (\d+)$/, n => "Quebradas " + n],
  [/^Broken( at (.+?))?( \(fought (.+)\))?$/, (x, at, y, b) => "Quebrada" + (at ? " em " + at : "") + (b ? " (lutou com " + tr(b) + ")" : "")],
  [/^\(broken(.*)\)$/, x => "(quebrada" + x.replace(", fought ", ", lutou com ") + ")"],
  [/^\((defeat|escape|spare|avoid|done|failed|open|kept)(?:, (done|failed|open))?\)$/, (a, b) => "(" + tr(a) + (b ? ", " + tr(b) : "") + ")"],
  [/^No firearms \+ Skip the history \+ (\w+): the skipped-history kit gives \w+ a Lugr Pistol, but No firearms forbids guns\.$/, n => "Sem armas de fogo + Pular a história + " + n + ": o kit de história pulada dá uma Lugr Pistol, mas a regra proíbe armas de fogo."],
  [/^No magic \+ Skip the history \+ (.+?)(: the skipped-history kit gives .+ spells, but No magic forbids them\.)?$/, (n, why) => "Sem magia + Pular a história + " + n + (why ? ": o kit de história pulada dá magias, mas Sem magia proíbe." : "")],
  [/^Does not fit this plan: (.+)$/, x => "Não combina com este plano: " + tr(x)],
  [/^Ending ([A-S]) is impossible with this rule:$/, e => "O Final " + e + " é impossível com esta regra:"],
  [/^Delete run: (.+)$/, x => "Apagar run: " + x],
  [/^(.+) \+ (.+): O'saa already cannot use firearms, so this rule changes nothing\.$/, (r, n) => tr(r) + " + " + n + ": O'saa já não usa armas de fogo, então esta regra não muda nada."],
  [/^(.+) \+ (.+): the Meat grinder is two-handed and \S+ cannot use two-handed weapons, so this rule changes nothing\.$/, (r, n) => tr(r) + " + " + n + ": o Meat grinder é de duas mãos e " + n + " não usa armas de duas mãos, então esta regra não muda nada."],
  [/^only fits Ending (.+), but this run is heading to Ending (.+)\.$/, (a, b) => "só combina com o Final " + ptJoin(a) + ", mas esta run vai para o Final " + (b === "none" ? "nenhum" : ptJoin(b)) + "."],
  [/^this goal needs someone in your party \("(.+)"\)\.$/, p => "este objetivo precisa de alguém no grupo (\"" + tr(p) + "\")."],
  [/^fight only when you cannot run, and this boss is optional \((.+)\)\.$/, b => "lute só quando não der para correr, e este chefe é opcional (" + tr(b) + ")."],
  [/^Conflict kept: (.+)$/, x => "Conflito mantido: " + tr(x)],
  [/^Mark (.+) Broken$/, r => "Marcar " + tr(r) + " como Quebrada"],
  [/^Mark (.+)$/, n => "Marcar " + tr(n)],
  [/^Remove (.+)$/, x => "Remover " + tr(x)],
  [/^Clear (.+)$/, x => "Limpar " + tr(x)],
  [/^Make persistent: (.+)$/, x => "Tornar permanente: " + tr(x)],
  [/^Make active: (.+)$/, x => "Tornar ativo: " + tr(x)],
  [/^(.+) died$/, n => known(n, n + " morreu")],
  [/^(\d+)\. (.+)$/, (n, x) => n + ". " + tr(x)],
  [/^(.+?): (.+) \((.+) joined\)$/, (a, b, n) => tr(a) + ": " + tr(b) + " (" + n + " entrou)"],
  [/^(Boss action|Boss class from the data|Recruit goal|Goal|Got it|Done|Failed|Broken|Undo broken|Start|Difficulty|Source|Target ending): (.+)$/, (a, b) => ({ "Boss action": "Ação do chefe", "Boss class from the data": "Classe do chefe", "Recruit goal": "Meta de recrutar", "Goal": "Meta", "Got it": "Peguei", "Done": "Feito", "Failed": "Falhou", "Broken": "Quebrada", "Undo broken": "Desfazer quebra", "Start": "Personagem", "Difficulty": "Dificuldade", "Source": "Fonte", "Target ending": "Final escolhido" })[a] + ": " + tr(b)],
  /* "goal title: reason" in conflict messages */
  [/^(.+: .+)$/, s => {
    if (s.split(": ").length > 5) return null; // every split recurses, so long text would take minutes
    let partial = null;
    for (let i = s.indexOf(": "); i >= 0; i = s.indexOf(": ", i + 2)) {
      const a = s.slice(0, i), b = s.slice(i + 2), x = tr(a), y = tr(b);
      if (x !== a && y !== b) return x + ": " + y;
      if (!partial && (x !== a || y !== b)) partial = x + ": " + y;
    }
    return partial;
  }],
  [/^(Marina|Abella|Olivia|Karin|Samarie|D'arce|The Girl|Moonless) \(([^()]+)\)$/, (n, fate) => { const k = Object.keys(PT_F).find(x => x.toLowerCase() === fate); return k ? tr(n) + " (" + ptLower(PT_F[k]) + ")" : null; }],
  /* party list in the history: "Name (fate), Name, ..." */
  [/^((?:[^,()]+(?: \([^()]+\))?, )+[^,()]+(?: \([^()]+\))?)$/, s => s.includes("(") ? s.split(/, (?![^()]*\))/).map(tr).join(", ") : null],
  [/^(.+) \((.+)\)$/, (a, b) => { const x = tr(a), y = tr(b); return x === a && y === b ? null : x + " (" + y + ")"; }]
];
/* Portuguese agrees with the person's gender. Saved data stays in English, so this is picked at display time. */
const FEMALE = new Set(["marina", "abella", "olivia", "karin", "samarie", "darce", "girl", "moonless"]);
const PT_F = {
  "Left behind": "Deixada para trás", "Sacrificed": "Sacrificada", "Married": "Casada",
  "Left on the train": "Deixada no trem", "Left at PRHVL Bop": "Deixada no PRHVL Bop",
  "Met, still out there": "Encontrada, segue por aí", "{name} was sacrificed.": "{name} foi sacrificada."
};
/* no ref means a name the player typed: keep the "(a)" form */
function trFor(ref, s) {
  if (LANG !== "pt") return s;
  if (FEMALE.has(ref) && Object.hasOwn(PT_F, s)) return PT_F[s];
  return ref ? tr(s).replace("(a)", "") : tr(s);
}
const ptLower = s => s.toLowerCase().replace("prhvl bop", "PRHVL Bop");
function tr(s) {
  if (LANG !== "pt" || typeof s !== "string" || !s) return s;
  if (!ptNames) ptInit();
  if (Object.prototype.hasOwnProperty.call(PT, s)) return PT[s];
  if (s.length > 1000) return s; // nothing of ours is this long, and a crafted link could freeze the patterns below
  for (const [re, fn] of PT_RE) {
    const m = re.exec(s);
    if (!m) continue;
    const out = fn(...m.slice(1));
    if (out !== null) return out;
  }
  const parts = s.split(", ");
  return parts.length > 1 && parts.every(p => PT[p]) ? parts.map(p => PT[p]).join(", ") : s;
}
/* The header is plain HTML, so it keeps its own two versions. */
const HEADER_PT = {
  summary: "Sorteia personagem, dificuldade e desafios para Fear &amp; Hunger e Termina, sem combinações impossíveis. Durante a run, guarda seus objetivos, seu grupo e suas notas.",
  callout: "<b>Feito por fã.</b> Esta página não é oficial e não foi feita pelo Miro Haverinen. Os retratos são arte dos jogos, &copy; Miro Haverinen, tirados da wiki da comunidade. As informações vêm da wiki e de guias de fãs. <b>Contém spoilers.</b> O código foi escrito com ajuda de IA. Seu progresso fica salvo neste navegador. As visitas são contadas com o Google Analytics, que grava cookies no seu navegador. <span id=\"storeState\"></span>",
  h1: "Fear &amp; Hunger: planejador de runs", exportBtn: "Salvar backup", importBtn: "Restaurar backup", resetBtn: "Zerar tudo"
};
let headerEN = null;
function applyHeader() {
  const slot = { summary: document.querySelector("header.top .summary"), callout: document.querySelector("header.top .callout"), h1: document.querySelector("header.top h1"), exportBtn: document.getElementById("exportBtn"), importBtn: document.getElementById("importBtn"), resetBtn: document.getElementById("resetBtn") };
  if (!headerEN) { headerEN = {}; for (const k in slot) headerEN[k] = slot[k].innerHTML; }
  const src = LANG === "pt" ? HEADER_PT : headerEN;
  for (const k in slot) slot[k].innerHTML = src[k];
  document.documentElement.lang = LANG === "pt" ? "pt-BR" : "en";
  document.getElementById("langBtn").textContent = LANG === "pt" ? "English" : "Português";
  if (isMiniOpen()) miniWin.document.documentElement.lang = document.documentElement.lang;
}

/* light or dark plate: follows the system until the person picks one */
const THEME_KEY = "fh-run-planner-theme";
function applyTheme() {
  const bl = document.getElementById("bugLink"); if (bl) bl.textContent = tr("Suggest ideas or report a bug");
  const tb = document.getElementById("themeBtn");
  if (!tb) return;
  let t = null; try { t = localStorage.getItem(THEME_KEY); } catch (e) {}
  if (t !== "light" && t !== "dark") t = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  document.documentElement.dataset.theme = t;
  if (isMiniOpen()) miniWin.document.documentElement.dataset.theme = t;
  tb.textContent = tr(t === "dark" ? "Light theme" : "Dark theme");
}
function toggleTheme() {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
  applyTheme();
  notifySync("theme");
}
function toggleLang() {
  LANG = LANG === "pt" ? "en" : "pt";
  try { localStorage.setItem(LANG_KEY, LANG); } catch (e) {}
  applyHeader();
  applyTheme();
  render();
  notifySync("lang");
}

/* ======================= DOM helpers ======================= */
/* h() translates strings; what the player typed goes in as a ready text node so it stays as typed. */
let DOC = document;
const raw = s => DOC.createTextNode(s);
const typed = it => it.kind === "custom" || it.kind === "goal" ? raw(it.text) : it.text;
const logNode = e => e.k === "note" ? raw(e.t)
  : e.k === "death" ? (e.t ? [tr("Death / reset") + ": ", raw(e.t)] : tr("Death / reset"))
  : logLine(e);
function h(tag, attrs, ...kids) {
  const el = DOC.createElement(tag);
  if (attrs) for (const k of Object.keys(attrs)) {
    const v = attrs[k];
    if (v === null || v === undefined || v === false) continue;
    if (k === "class") el.className = v;
    else if (k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2), v);
    else if (k === "text") el.textContent = tr(v);
    else el.setAttribute(k, v === true ? "" : k === "title" || k === "placeholder" || k === "aria-label" ? tr(v) : v);
  }
  for (const c of kids.flat(Infinity)) {
    if (c === null || c === undefined || c === false) continue;
    el.appendChild(typeof c === "string" || typeof c === "number" ? DOC.createTextNode(tr(String(c))) : c);
  }
  return el;
}
function btn(label, onClick, cls, extra) {
  return h("button", Object.assign({ type: "button", class: "btn" + (cls ? " " + cls : ""), onclick: onClick }, extra || {}), label);
}
function segmented(options, value, onChange, cls, again) { // again: clicking the selected option also counts
  return h("div", { class: "seg" + (cls ? " " + cls : ""), role: "group" }, options.map(o =>
    h("button", { type: "button", "aria-pressed": String(o.value === value), "data-value": o.value, onclick: () => { if (o.value !== value || again) onChange(o.value); }, title: o.title || null }, o.label)));
}
const tierTag = t => h("span", { class: "tier " + t }, { light: "Light", standard: "Standard", heavy: "Heavy" }[t]);
function check(label, value, onChange, opts) {
  opts = opts || {};
  const inp = h("input", { type: "checkbox" });
  inp.checked = !!value;
  inp.addEventListener("change", () => onChange(inp.checked));
  const txt = h("span", { class: "txt" + (value && !opts.sw ? " done" : "") }, label, opts.tier ? tierTag(opts.tier) : null);
  inp.disabled = !!opts.disabled;
  return h("label", { class: "chk" + (opts.sw ? " sw" : "") }, inp, txt);
}
function props(items) {
  const dl = h("dl", { class: "props" });
  items.forEach(it => { dl.appendChild(h("dt", null, it.label)); dl.appendChild(h("dd", null, it.value)); });
  return dl;
}
function label(t) { return h("div", { class: "label" }, t); }
function meta(...t) { return h("div", { class: "meta" }, ...t); }
function textInput(draftKey, placeholder, onEnter, aria) {
  const input = h("input", { type: "text", placeholder, "aria-label": aria || placeholder, "data-draft": draftKey });
  input.value = drafts[draftKey] || "";
  input.addEventListener("input", () => { drafts[draftKey] = input.value; });
  if (onEnter) input.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); onEnter(); } });
  return input;
}
function checkItem(id, text, m) {
  const full = game() + ":" + id;
  return h("div", { class: "row item" },
    check(text, gs().checks[full], v => upd(g => ({ ...g, checks: { ...g.checks, [full]: v } }))),
    m ? meta(m) : null);
}
function itemList(prefix, items) { return h("div", null, items.map(it => checkItem(prefix + it.id, it.text, it.meta))); }
function extras(k, lbl) {
  const items = gs().extras[k] || [];
  const dk = "ex:" + game() + ":" + k;
  let input;
  const add = () => {
    const text = input.value.trim();
    if (!text) return;
    drafts[dk] = "";
    upd(g => ({ ...g, extras: { ...g.extras, [k]: (g.extras[k] || []).concat([{ id: uid(), text, done: false }]) } }));
  };
  input = textInput(dk, "Type an item and press Add", add, lbl);
  return h("div", { class: "extras" },
    items.length > 0 ? label("Your additions") : null,
    items.map(it => h("div", { class: "row item" },
      h("div", { class: "spread" },
        check(raw(it.text), it.done, v => upd(g => ({ ...g, extras: { ...g.extras, [k]: (g.extras[k] || []).map(x => x.id === it.id ? { ...x, done: v } : x) } }))),
        btn("Remove", () => upd(g => ({ ...g, extras: { ...g.extras, [k]: (g.extras[k] || []).filter(x => x.id !== it.id) } })), "quiet small")))),
    h("label", { class: "field" }, h("span", null, lbl), h("div", { class: "addline" }, input, btn("Add", add))));
}
function notes(id, lbl, placeholder) {
  const ta = h("textarea", { placeholder: placeholder || "", "aria-label": lbl, "data-note": id });
  ta.value = gs().notes[id] || "";
  const g0 = game();
  ta.addEventListener("input", () => { const v = ta.value; S.g[g0] = { ...S.g[g0], notes: { ...S.g[g0].notes, [id]: v } }; save(); });
  return h("div", { class: "notes" }, h("span", null, lbl), ta);
}
function makeDraggable(row, list, id, onDrop) {
  row.setAttribute("draggable", "true");
  row.addEventListener("dragstart", e => { dragInfo = { list, id }; row.classList.add("dragging"); try { e.dataTransfer.setData("text/plain", id); e.dataTransfer.effectAllowed = "move"; } catch (err) {} });
  row.addEventListener("dragend", () => { dragInfo = null; document.querySelectorAll(".dragging,.over").forEach(x => x.classList.remove("dragging", "over")); });
  row.addEventListener("dragover", e => { if (dragInfo && dragInfo.list === list && dragInfo.id !== id) { e.preventDefault(); row.classList.add("over"); } });
  row.addEventListener("dragleave", () => row.classList.remove("over"));
  row.addEventListener("drop", e => { e.preventDefault(); row.classList.remove("over"); const from = (dragInfo && dragInfo.list === list) ? dragInfo.id : null; if (from) onDrop(from, id); });
}
function moveIn(arr, id, dir) {
  const a = arr.slice(); const i = a.indexOf(id), j = i + dir;
  if (i < 0 || j < 0 || j >= a.length) return arr;
  const t = a[i]; a[i] = a[j]; a[j] = t; return a;
}
function dropIn(arr, from, to) {
  if (from === to) return arr;
  const a = arr.slice(); const i = a.indexOf(from);
  if (i < 0) return arr;
  a.splice(i, 1);
  const j = a.indexOf(to);
  if (j < 0) return arr;
  a.splice(i < arr.indexOf(to) ? j + 1 : j, 0, from);
  return a;
}

/* ======================= planning actions ======================= */
function planHas(kind, ref) { return plan().items.some(it => it.kind === kind && it.ref === ref); }
function planHasRule(ref) { return plan().rules.some(it => it.kind === "rule" && it.ref === ref); }
function ruleRefsOf(p) { return activeRuleRefs(p.rules); }
function recruitName(c) { return c.text.replace(/\s*\(.*\)\s*$/, ""); }
function bossItem(b, action, userSet) {
  return { id: uid(), kind: "boss", ref: b.id, text: bossTitle(game(), b.id, action) || (BOSS_ACTIONS[action] + " " + b.name), detail: b.where + ". " + b.note, action, userSet: !!userSet };
}
function toggleRule(c, on) {
  updPlan(p => {
    const rules = on ? (p.rules.some(it => it.kind === "rule" && it.ref === c.id) ? p.rules : p.rules.concat([{ id: uid(), kind: "rule", ref: c.id, text: c.name, detail: c.rule }])) : p.rules.filter(it => !(it.kind === "rule" && it.ref === c.id));
    return syncPlan(game(), { ...p, rules });
  });
}
function toggleBossGoal(b, on) {
  updPlan(p => ({ ...p, items: on ? (p.items.some(it => it.kind === "boss" && it.ref === b.id) ? p.items : p.items.concat([forbidsOptional(ruleRefsOf(p)) && isOptionalBoss(game(), b.id) ? bossItem(b, canEscape(game(), b.id) ? "escape" : "spare", true) : bossItem(b, "defeat", false)])) : p.items.filter(it => !(it.kind === "boss" && it.ref === b.id)) }));
}
function toggleRecruit(c, on) {
  updPlan(p => ({ ...p, items: on ? (p.items.some(it => it.kind === "recruit" && it.ref === c.id) ? p.items : p.items.concat([recruitItem(c)])) : p.items.filter(it => !(it.kind === "recruit" && it.ref === c.id)) }));
}
function toggleObjective(o, on) {
  if (!on && o.ending === "S") {
    if (gs().ending === "S" && !gs().autoEnding) { toast("Required while the target is Ending S. Change the target ending to remove it."); return; }
    S.g[S.game] = { ...gs(), ending: "random" };
    updPlan(p => ({ ...p, items: p.items.filter(i => !isRoute(i)) }));
    return;
  }
  updPlan(p => ({ ...p, items: on ? (p.items.some(it => it.kind === "objective" && it.ref === o.id) ? p.items : p.items.concat([objectiveItem(game(), o)])) : p.items.filter(it => !(it.kind === "objective" && it.ref === o.id)) }));
}
function setPlanAction(id, action) {
  updPlan(p => ({ ...p, items: p.items.map(it => it.id === id && it.kind === "boss" ? withAction(game(), it, action, true) : it) }));
}
function planKeep(key, on) { updPlan(p => ({ ...p, keep: on ? Array.from(new Set(p.keep.concat([key]))) : p.keep.filter(k => k !== key) })); }
function planFix(c, f) {
  f = f || c.fix;
  if (f.type === "action") setPlanAction(c.itemId, f.action);
  else if (f.type === "removeItem") removePlanItem(c.itemId);
  else if (f.type === "rule") { const r = plan().rules.find(x => x.kind === "rule" && x.ref === f.ref); if (r) removePlanRule(r.id); }
}
/* The "Reach Ending" goal follows the target: same place in the list, new ending. For S, lockRoute brings the route. */
function retargetGoal(v) {
  const gm = game(), isEnd = it => { const o = it.kind === "objective" && findObjective(gm, it.ref); return !!(o && o.ending && !o.step); };
  const items = plan().items, at = items.findIndex(isEnd);
  const o = v !== "S" && objectivesFor(gm).find(x => x.ending === v && !x.step);
  if (at < 0 || v === "random" || items[at].ref === (o ? o.id : "endS_" + gs().start)) return;
  const rest = items.filter(it => !isEnd(it));
  if (o) rest.splice(at, 0, { ...objectiveItem(gm, o), gen: items[at].gen });
  S.plan[gm] = { ...plan(), items: rest };
}
/* Changing the setup can strand goals and rules: list them and let the player reroll or go back. */
function changeSetup(title, apply) {
  const gm = game(), before = { g: S.g[gm], p: S.plan[gm] };
  const had = new Set(planConflicts().map(c => c.key));
  apply();
  const fresh = planConflicts().filter(c => !c.dismissed && !had.has(c.key));
  if (!fresh.length) return;
  const undo = () => { S.g[gm] = before.g; S.plan[gm] = before.p; save(); render(); };
  const reroll = () => rerollConflicts(had);
  const close = then => () => { dlg.close(); dlg.remove(); then(); };
  const dlg = h("dialog", { class: "setupdlg", "aria-labelledby": "setupdlgTitle" },
    h("h2", { id: "setupdlgTitle" }, title),
    h("p", { class: "t" }, "These no longer fit with this change:"),
    h("ul", null, fresh.map(c => h("li", null, c.text))),
    meta("Rerolling swaps only what is listed here. Everything else stays, and so does anything you typed."),
    h("div", { class: "inline" }, btn("⟳ Reroll challenges", () => close(reroll)(), "primary"), btn("Go back", () => close(undo)())));
  dlg.addEventListener("cancel", e => { e.preventDefault(); close(undo)(); }); // Escape loses nothing
  document.body.appendChild(dlg);
  dlg.showModal();
  dlg.scrollTop = 0; // focusing the first button scrolls a small screen past the title
}
/* The address is joined here so scrapers do not find it written out, and is only drawn after a click. */
function reportDialog() {
  const mail = ["fhrunplanner", "gmail.com"].join("@");
  const copy = btn("Copy email", () => {
    const done = () => { copy.textContent = tr("Copied"); };
    const ask = () => window.prompt(tr("Copy email"), mail);
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(mail).then(done, ask); else ask();
  }, "primary");
  const dlg = h("dialog", { class: "setupdlg", "aria-labelledby": "reportTitle" },
    h("h2", { id: "reportTitle" }, "Suggest ideas or report a bug"),
    h("p", { class: "t" }, "Found a bug or have an idea? Email me:"),
    h("p", { class: "t" }, h("strong", null, mail)),
    meta("If it is about a run, paste its link too (“Copy plan link” or “Copy run link”)."),
    h("div", { class: "inline" }, copy, h("a", { class: "btn", href: "mailto:" + mail + "?subject=F%26H%20Run%20Planner" }, "Open email app"), btn("Close", () => dlg.close())));
  dlg.addEventListener("close", () => dlg.remove());
  document.body.appendChild(dlg);
  dlg.showModal();
  dlg.scrollTop = 0;
}
/* Custom entry: goes to the persistent rules or to the active challenges depending on the chosen type (default Active). */
function addCustom(draftKey, typeKey) {
  const text = (drafts[draftKey] || "").trim();
  if (!text) return;
  drafts[draftKey] = "";
  const persistent = drafts[typeKey] === "persistent";
  updPlan(p => persistent
    ? { ...p, rules: p.rules.concat([{ id: uid(), kind: "custom", ref: null, text, detail: "" }]) }
    : { ...p, items: p.items.concat([{ id: uid(), kind: "custom", ref: null, text, detail: "" }]) });
}
function addPlanText(draftKey, kind) {
  const text = (drafts[draftKey] || "").trim();
  if (!text) return;
  drafts[draftKey] = "";
  updPlan(p => ({ ...p, items: p.items.concat([{ id: uid(), kind, ref: null, text, detail: "" }]) }));
}
function removePlanItem(id) { updPlan(p => ({ ...p, items: p.items.filter(it => it.id !== id) })); }
function removePlanRule(id) { updPlan(p => syncPlan(game(), { ...p, rules: p.rules.filter(it => it.id !== id) })); }
function movePlanRule(id, toActive) {
  updPlan(p => { const r = p.rules.find(x => x.id === id); if (!r) return p; const rules = p.rules.filter(x => x.id !== id); return syncPlan(game(), { ...p, rules, items: p.items.concat([{ ...r, kind: "custom" }]) }); });
}
function movePlanItemToRules(id) {
  updPlan(p => { const r = p.items.find(x => x.id === id); if (!r || r.kind === "boss") return p; return { ...p, items: p.items.filter(x => x.id !== id), rules: p.rules.concat([{ ...r, kind: "custom" }]) }; });
}
function movePlanItem(id, dir) { updPlan(p => { const rest = p.items.filter(x => !soulOf(x)); const ids = moveIn(rest.map(x => x.id), id, dir); return { ...p, items: p.items.filter(soulOf).concat(ids.map(i => rest.find(x => x.id === i))) }; }); }
function dropPlanItem(from, to) { updPlan(p => { const ids = dropIn(p.items.map(x => x.id), from, to); return { ...p, items: ids.map(i => p.items.find(x => x.id === i)) }; }); }
function addBossesInPriorityOrder() {
  const d = data(), g = gs();
  let added = 0;
  updPlan(p => {
    const pac = forbidsOptional(ruleRefsOf(p));
    // Under Pacifist-ish the optional bosses live in the rule's "Bosses you won't fight" list, so only the others are added.
    // A boss is skipped when it would bring a new conflict: wrong difficulty, or an ending this plan is not heading to.
    const count = list => collectConflicts(game(), g.start, p.rules, list, [], [], true, { diff: g.diff, ending: g.ending }).length;
    const items = g.bossOrder.map(id => d.bosses.find(b => b.id === id)).filter(b => b && !p.items.some(it => it.kind === "boss" && it.ref === b.id) && !(pac && isOptionalBoss(game(), b.id)))
      .map(b => bossItem(b, "defeat", false))
      .reduce((list, it) => count(list.concat([it])) > count(list) ? list : list.concat([it]), p.items);
    added = items.length - p.items.length;
    return { ...p, items };
  });
  if (!added) toast("No other boss fits this plan.");
}
/* Non-combat suggestions: objectives whose route does not need kills, plus recruit goals. */
function suggestedObjectives(gm) {
  return objectivesFor(gm).filter(o => !o.legacy && !o.combat).map(o => objectiveItem(gm, o)).concat(DATA[gm].companions.map(recruitItem));
}

/* ---- Random active-challenge generator ----
   Candidates: boss Defeat goals, boss Escape goals (optional bosses only), non-combat objectives, recruit goals.
   Generated items carry gen:true so the next generation can replace them while the user's own items stay. */
const GEN_MIN = 4, GEN_MAX = 8;
const INTENSITY_RANGE = { light: [2, 4], standard: [GEN_MIN, GEN_MAX], heavy: [6, 8] };
const INTENSITY_HINT = {
  light: "Light: easier rules and goals come first. 2 to 4 active challenges.",
  standard: "Standard: any rule or goal can come up. 4 to 8 active challenges.",
  heavy: "Heavy: the hardest rules and goals come first. 6 to 8 active challenges."
};
const RULE_TIER = {
  fh1: {
    nomarriage: "light", vegetarian: "light", sober: "light", onegod: "light", loyal: "light", onehand: "light", nothrow: "light",
    noeastern: "standard", oneweapon: "standard", norun: "heavy", nofasttravel: "standard", nocoins: "heavy", noarmor: "heavy", noaccess: "standard", skipintro: "standard", noscroll: "standard", undead: "standard", nobook: "standard",
    latemind: "heavy", nobooks: "heavy", nomagic: "heavy", nohealing: "heavy", pacifist: "heavy", solo: "heavy", ironman: "heavy"
  },
  fh2: {
    skiphist: "light", nofire: "light", nofasttravel: "light", vegetarian: "light", sober: "light", onegod: "light", loyal: "light", onehand: "light", nopocketcat: "light",
    oneweapon: "standard", norun: "heavy", ownsoul: "standard", nocoins: "heavy", noaccess: "standard", notrade: "standard", noarmor: "heavy", nomagic: "heavy",
    nobook: "standard",
    nogrinder: "heavy", noshards: "heavy", latemind: "heavy", noregrow: "heavy", pacifist: "heavy", nohealing: "heavy", nosleep: "heavy", solo: "heavy", ironman: "heavy"
  }
};
const ruleTier = (gm, id) => (RULE_TIER[gm] && RULE_TIER[gm][id]) || "standard";
const HEAVY_BOSSES = { fh1: ["sylvian", "yellow", "godfh", "gro"], fh2: ["tormented", "heartless", "gull", "platoonmaso", "logic", "rher"] };
const HEAVY_KILLS = ["abella", "marcoh", "daan", "marina", "caligura"];
function endingTier(gm, e, diff) {
  if (gm === "fh2") return e === "C" ? "heavy" : "standard";
  if (e === "E") return "light";
  if (e === "B" || e === "S") return "heavy";
  if (e === "C" || e === "D") return diff === "ts" || diff === "hard" ? "heavy" : "standard";
  return "standard";
}
function itemTier(gm, it, diff) {
  if (it.kind === "boss") {
    if (it.action === "spare") return "light";
    if (it.action === "escape") return gm === "fh2" && it.ref === "needles" ? "light" : "standard";
    return HEAVY_BOSSES[gm].includes(it.ref) ? "heavy" : "standard";
  }
  if (it.kind === "recruit") return gm === "fh1" && (it.ref === "nashrah" || it.ref === "demonkid") ? "standard" : "light";
  if (it.kind === "objective") {
    const o = findObjective(gm, it.ref);
    if (!o) return "standard";
    if (o.ending) return endingTier(gm, o.ending, diff);
    if (gm === "fh2") {
      if (o.verb === "save" || o.verb === "sac" || o.id === "pinecone" || o.id === "joymask") return "light";
      if (o.id === "souls5") return "heavy";
      if (o.verb === "kill") return HEAVY_KILLS.includes(o.person) ? "heavy" : "standard";
      return "standard";
    }
    if (o.id === "crow2" || o.id === "penance") return "heavy";
    if (o.id === "miasma" || o.id === "bluesin" || o.verb === "marry" || o.verb === "sac" || o.id === "save_girl") return "light";
    return "standard";
  }
  return "standard";
}
function orderByIntensity(list, tierOf, intensity, dropHeavy) {
  if (intensity === "standard") return shuffle(list);
  const buckets = { light: [], standard: [], heavy: [] };
  list.forEach(x => { (buckets[tierOf(x)] || buckets.standard).push(x); });
  if (intensity === "light") return shuffle(buckets.light).concat(shuffle(buckets.standard), dropHeavy ? [] : shuffle(buckets.heavy));
  return shuffle(buckets.heavy).concat(shuffle(buckets.standard), shuffle(buckets.light));
}
/* Items the user owns: their own custom/typed challenges, and boss goals whose action they set by hand ("set by you"). */
const isOwnItem = it => it.kind === "custom" || it.kind === "goal" || (it.kind === "boss" && it.userSet === true);
function genCandidates(gm, refs) {
  const pac = forbidsOptional(refs), out = [];
  DATA[gm].bosses.forEach(b => {
    const opt = isOptionalBoss(gm, b.id);
    // Under a rule that forbids optional fights, optional bosses are never rolled: they are in the rule's own list.
    if (pac && opt) return;
    out.push({ kind: "boss", ref: b.id, action: "defeat" });
    if (canEscape(gm, b.id)) out.push({ kind: "boss", ref: b.id, action: "escape" });
    if (opt && !canEscape(gm, b.id) && !SUMMONED[gm].includes(b.id)) out.push({ kind: "boss", ref: b.id, action: "spare" });
  });
  objectivesFor(gm).forEach(o => {
    if (o.legacy) return;
    if (pac && (o.combat || (o.boss && isOptionalBoss(gm, o.boss)))) return; // nothing that needs a kill or an optional boss under Pacifist-ish
    if (gm === "fh2" && o.verb === "kill" && !moonCond(gm, o)) return;
    out.push({ kind: "objective", ref: o.id });
  });
  DATA[gm].companions.forEach(c => out.push({ kind: "recruit", ref: c.id }));
  return out;
}
function makeGenItem(gm, c) {
  let it;
  if (c.kind === "boss") it = bossItem(DATA[gm].bosses.find(b => b.id === c.ref), c.action, false);
  else if (c.kind === "objective") {
    const o = findObjective(gm, c.ref), cond = moonCond(gm, o);
    it = objectiveItem(gm, o);
    if (cond) it.cond = cond;
  }
  else it = recruitItem(DATA[gm].companions.find(x => x.id === c.ref));
  it.gen = true;
  return it;
}
const sameThing = (a, b) => a.kind === b.kind && a.ref === b.ref;
/* Returns a random list shaped by intensity (light 2-4, standard 4-8, heavy 6-8), with zero conflicts and a 2nd-pass variety fallback when restrictive rules shrink the pool. */
function generateChallenges(gm, startId, rules, kept, mode, swap) { // swap: { n, ending } fills holes only
  const refs = activeRuleRefs(rules);
  const intensity = INTENSITY_RANGE[mode.intensity] ? mode.intensity : "standard";
  const [lo, hi] = INTENSITY_RANGE[intensity];
  const target = lo + Math.floor(Math.random() * (hi - lo + 1));
  const pool = orderByIntensity(genCandidates(gm, refs), c => itemTier(gm, c, mode.diff), intensity, intensity === "light");
  const count = list => collectConflicts(gm, startId, rules, list, [], [], true, mode).length;
  /* Pick the target ending first: it must be reachable with this difficulty, rules and the items you kept. */
  const wanted = mode.ending && mode.ending !== "random" ? [mode.ending] : orderByIntensity(openEndings(gm, mode.diff), e => endingTier(gm, e, mode.diff), intensity, false);
  let ending = null, goal = null;
  for (const e of swap && !swap.ending && mode.ending === "random" ? [] : wanted) {
    const o = objectivesFor(gm).find(x => x.ending === e && !x.step && !(x.onlyStart && x.onlyStart !== startId));
    if (!o || (forbidsOptional(refs) && o.combat)) continue;
    if (swap && e === "S" && mode.ending !== "S") continue; // a swap never turns the run into an Ending S run
    if (e === "S" && mode.ending !== "S" && refs.some(r => banReason(gm, "rule", r, { diff: mode.diff, start: startId, ending: "S" }))) continue;
    const have = kept.find(k => k.kind === "objective" && k.ref === o.id);
    const it = have ? null : makeGenItem(gm, { kind: "objective", ref: o.id });
    const ctxE = { diff: mode.diff, ending: e };
    // a swap also has to fit the goals that stay, so it counts them as they stand now
    const before = collectConflicts(gm, startId, rules, kept, [], [], true, swap ? mode : ctxE).length;
    if (!it || collectConflicts(gm, startId, rules, kept.concat([it]), [], [], true, ctxE).length === before) { ending = e; goal = it; break; }
  }
  const origEnding = mode.ending;
  if (ending) mode = { diff: mode.diff, ending };
  if (swap && !swap.ending) goal = null;
  /* Ending S: the whole route goes in first, in order, then a few random extras that do not get in its way. */
  const route = ending === "S" && !swap ? objectivesFor(gm).filter(o => o.step && o.onlyStart === startId && !kept.some(k => k.ref === o.id)).map(o => makeGenItem(gm, { kind: "objective", ref: o.id })) : [];
  const extras = 1 + Math.floor(Math.random() * S_EXTRAS_MAX);
  const limit = swap ? swap.n - (goal ? 1 : 0) : ending === "S" ? extras : target - (goal ? 1 : 0);
  /* Problems already in the items you kept must not block the whole draw. */
  const baseline = count(kept.concat(route, goal ? [goal] : []));
  const picked = [];
  /* Pass 1 obeys variety caps (VERB_LIMIT, MAX_RECRUIT, MAX_FEAT); Pass 2 relaxes them if restrictive rules left the draw short. */
  for (const relax of [false, true]) {
    if (picked.length >= limit) break;
    for (const c of pool) {
      if (picked.length >= limit) break;
      if (c.kind === "objective" && findObjective(gm, c.ref).ending) continue; // only the target ending
      const it = makeGenItem(gm, c);
      if (ending && it.kind === "boss" && it.action === "defeat" && !isOptionalBoss(gm, it.ref) && (BOSS_ENDINGS[gm][it.ref] || []).includes(ending)) continue;
      if (!ending && origEnding && origEnding !== "random" && !swap && it.kind === "boss" && (BOSS_ENDINGS[gm][it.ref] || []).includes(origEnding)) continue;
      const all = kept.concat(picked);
      if (all.some(k => sameThing(k, it))) continue;
      if (it.kind === "boss" && picked.some(p => p.kind === "boss" && p.ref === it.ref)) continue;
      const o = it.kind === "objective" ? findObjective(gm, it.ref) : null;
      if (it.kind === "recruit" && CONTESTANTS.includes(it.ref)) continue; // replaced by "Save"
      if (!relax) {
        if (o && o.verb && all.filter(k => k.kind === "objective" && (findObjective(gm, k.ref) || {}).verb === o.verb).length >= VERB_LIMIT[o.verb]) continue;
        if (it.kind === "recruit" && all.filter(k => k.kind === "recruit").length >= MAX_RECRUIT) continue;
        if (o && o.feat && all.filter(k => k.kind === "objective" && (findObjective(gm, k.ref) || {}).feat).length >= MAX_FEAT) continue;
      }
      /* A feat that needs a boss dead must not sit next to a goal for that same boss. */
      if (o && o.boss && all.some(k => k.kind === "boss" && k.ref === o.boss)) continue;
      if (it.kind === "boss" && all.some(k => k.kind === "objective" && (findObjective(gm, k.ref) || {}).boss === it.ref)) continue;
      if (count(all.concat(route, goal ? [goal] : [], [it])) === baseline) picked.push(it);
    }
  }
  const steps = drawSoulChallenges(route, refs), late = ending === "S" && startId === "enki" ? 1 : 0;
  return steps.slice(0, steps.length - late).concat(orderBosses(shuffle(picked)), steps.slice(steps.length - late), goal ? [goal] : []);
}
/* Replace the generated / built-in challenges of a plan with a fresh random set; the user's own items stay, in their order. */
function randomizePlanItems(gm, p, startId) {
  const own = p.items.filter(isOwnItem);
  const g = S.g[gm], want = g.autoEnding ? "random" : g.ending;
  const drawn = generateChallenges(gm, startId, p.rules, own, { diff: g.diff, ending: want, intensity: g.intensity || "standard" });
  /* A drawn ending shows on the switcher; autoEnding makes the next draw pick again. */
  const goal = want === "random" && drawn.map(it => it.kind === "objective" && findObjective(gm, it.ref)).find(o => o && o.ending && !o.step);
  S.g[gm] = { ...g, ending: goal ? goal.ending : want, autoEnding: !!goal };
  return syncPlan(gm, { ...p, items: own.concat(drawn) });
}
const rememberPlan = () => { rollBack = { gm: game(), g: gs(), p: plan() }; };
function undoRoll() {
  if (!rollBack || rollBack.gm !== game()) return;
  const { gm, g, p } = rollBack;
  S.g[gm] = { ...g, notes: S.g[gm].notes }; // notes typed after the roll stay
  S.plan[gm] = p;
  rollBack = null; rolled = "";
  save(); render();
  toast("Back to the plan from before the roll.");
}
const undoRollBtn = () => rollBack && rollBack.gm === game() ? btn("Undo the roll", undoRoll, "quiet small", { class: "btn quiet small undoroll" }) : null;
function shuffleChallenges() {
  syncLatest();
  rememberPlan();
  S.plan[S.game] = randomizePlanItems(game(), plan(), gs().start);
  save(); render();
  toast("Challenges shuffled.");
}
/* Swaps only what a setup change broke, each new goal in the old one's place. had: conflict keys from before the change. */
function rerollConflicts(had) {
  syncLatest();
  const gm = game(), g = gs(), mode = { diff: g.diff, ending: g.ending };
  const fresh = list => list.filter(c => !c.dismissed && !had.has(c.key));
  const badRules = new Set(fresh(planConflicts()).filter(c => c.type !== "item").map(c => c.fix.ref));
  const size = plan().rules.length;
  // dropping a rule can bring stashed boss goals back, so goals are checked after it
  const p = syncPlan(gm, { ...plan(), rules: plan().rules.filter(r => !(r.kind === "rule" && badRules.has(r.ref))) });
  const badIds = new Set(fresh(collectConflicts(gm, g.start, p.rules, p.items, p.keep, [], true, mode)).map(c => c.itemId));
  const out = p.items.filter(it => badIds.has(it.id) && it.kind !== "custom" && it.kind !== "goal" && !isRoute(it));
  const kept = p.items.filter(it => !out.includes(it));
  let rules = p.rules;
  const clashes = list => collectConflicts(gm, g.start, list, kept, [], [], true, mode).length;
  for (const c of shuffle(offeredRules(gm))) {
    if (rules.length >= size) break;
    if (badRules.has(c.id) || rules.some(r => r.ref === c.id) || sNeeds(c.id, gm, g.start, g.diff, g.ending)) continue;
    if (visibleItems(gm, kept, [c.id]).length < kept.length) continue; // must not hide a goal that stays
    const next = rules.concat([{ id: uid(), kind: "rule", ref: c.id, text: c.name, detail: c.rule }]);
    if (clashes(next) <= clashes(rules)) rules = next;
  }
  const isEnding = it => it.kind === "objective" && !!(findObjective(gm, it.ref) || {}).ending;
  const picked = out.length ? generateChallenges(gm, g.start, rules, kept, mode, { n: out.length, ending: out.some(isEnding) }) : [];
  let goal = picked.find(isEnding);
  const rest = picked.filter(x => x !== goal);
  const items = p.items.map(it => {
    if (!out.includes(it)) return it;
    if (goal && isEnding(it)) { const next = goal; goal = null; return next; }
    return rest.shift();
  }).filter(Boolean);
  updPlan(() => ({ ...p, rules, items }));
  toast("Conflicts rerolled.");
}
function doRoll() {
  syncLatest();
  rememberPlan();
  const d = data(), g = gs();
  const recent = S.history.filter(x => x.game === game()).slice(-2).map(x => x.start);
  let pool = d.starts;
  if (g.avoidRecent) {
    const filtered = pool.filter(s => !recent.includes(s.name) && !recent.includes(s.name + " (" + s.role + ")"));
    if (filtered.length > 0) pool = filtered;
  }
  const s = pick(pool);
  let diffId = g.diff;
  if (g.rollDiff) {
    const dpool = d.diffs.filter(x => g.rollHard || x.id !== d.hardDiffId);
    diffId = pick(dpool).id;
  }
  const endingPick = !g.autoEnding && openEndings(game(), diffId).includes(g.ending) ? g.ending : "random";
  const n = parseInt(g.nChall, 10);
  const want = isNaN(n) ? 0 : Math.max(0, n);
  // Greedy pick: a house rule is only added when the resulting rules, start and active challenges have no conflict.
  const p0 = { ...plan(), items: plan().items.filter(it => !it.rolled && !it.gen) };
  const customRules = p0.rules.filter(it => it.kind !== "rule");
  const mkRules = list => customRules.concat(list.map(c => ({ id: "x", kind: "rule", ref: c.id, text: c.name, detail: c.rule })));
  const chosen = [];
  const mode = { diff: diffId, ending: endingPick };
  const clashes = list => collectConflicts(game(), s.id, mkRules(list), visibleItems(game(), p0.items, activeRuleRefs(mkRules(list))), [], [], true, mode).length;
  const intensity = INTENSITY_RANGE[g.intensity] ? g.intensity : "standard";
  for (const c of orderByIntensity(offeredRules(game()), x => ruleTier(game(), x.id), intensity, false)) {
    if (chosen.length >= want) break;
    if (sNeeds(c.id, game(), s.id, diffId, endingPick)) continue;
    if (clashes(chosen.concat([c])) <= clashes(chosen)) chosen.push(c);
  }
  const ch = {};
  chosen.forEach(c => { ch[c.id] = true; });
  // Replace the built-in house rules among the persistent rules; keep custom persistent rules and all active challenges.
  const p = plan();
  const rolledRules = chosen.map(c => ({ id: uid(), kind: "rule", ref: c.id, text: c.name, detail: c.rule }));
  const firstRule = p.rules.findIndex(it => it.kind === "rule");
  const keptCustom = p.rules.filter(it => it.kind !== "rule");
  const at = firstRule < 0 ? keptCustom.length : p.rules.slice(0, firstRule).filter(it => it.kind !== "rule").length;
  const rules = keptCustom.slice(0, at).concat(rolledRules, keptCustom.slice(at));
  S.g[S.game] = { ...g, start: s.id, diff: diffId, ending: endingPick, challenges: ch };
  let np = syncPlan(game(), { ...p, rules, items: p0.items });
  np = randomizePlanItems(game(), np, s.id);
  const genCount = np.items.filter(it => it.gen).length;
  S.plan[S.game] = np;
  const skipped = want - rolledRules.length;
  rolled = s.name + (g.rollDiff ? " on " + (d.diffs.find(x => x.id === diffId) || {}).name : "") + (rolledRules.length ? ", " + rolledRules.length + " house rule" + (rolledRules.length > 1 ? "s" : "") : ", no house rules") + (skipped > 0 ? " (fewer than asked: the rest would have conflicted)" : "") + ", " + genCount + " active challenge" + (genCount === 1 ? "" : "s");
  save(); render();
}
function startRun() {
  syncLatest();
  if (S.active) { toast("A run is already in progress. End it first."); return; }
  rollBack = null;
  if (gs().randStart === true) { S.plan[S.game] = randomizePlanItems(game(), plan(), gs().start); }
  const d = data(), g = gs(); // read after the draw: it can set the ending
  const start = d.starts.find(s => s.id === g.start) || d.starts[0];
  const diff = d.diffs.find(x => x.id === g.diff) || d.diffs[0];
  S.active = {
    id: uid(), game: game(), start: start.name + " (" + start.role + ")", diff: diff.name, started: today(),
    keep: plan().keep.slice(),
    rules: plan().rules.map(it => ({ ...it, broken: false, brokenAt: "" })),
    items: plan().items.map(it => ({ ...it, status: "open" })),
    party: [], notes: g.notes.run || "", ending: g.ending, phase: 0, log: [],
    track: sanitizeTrack(game(), null)
  };
  S.active.log = [logEntry(S.active, "start", { n: start.name, r: start.id })];
  confirmEnd = false; deathPanelOpen = false; ironmanPrompt = null; drafts.deathCause = ""; drafts.ironmanReason = ""; viewPlan = false; rolled = "";
  save(); render();
  window.scrollTo(0, 0);
}
function moveBoss(id, dir) { upd(g => ({ ...g, bossOrder: moveIn(g.bossOrder, id, dir) })); }
function reorderBoss(from, to) { upd(g => ({ ...g, bossOrder: dropIn(g.bossOrder, from, to) })); }

/* ======================= active run actions ======================= */
function logEntry(a, k, fields) { return { id: uid(), at: nowStamp(), ph: tracksTime(a) ? (a.phase || 0) : -1, k, n: "", r: null, s: "", t: "", x: "", ...fields }; }
const addLog = (a, e) => (a.log || []).concat([e]).slice(-LOG_MAX);
function currentRunItem(a) {
  if (!a || !a.items) return null;
  return a.items.find(x => !soulOf(x) && x.status === "open") || a.items.find(x => soulOf(x) && x.status === "open") || null;
}
function clearMiniUndo() {
  if (!miniUndo) return;
  clearTimeout(miniUndo.timer);
  miniUndo = null;
  const docs = [miniIsStandalone ? document : null, isMiniOpen() ? miniWin.document : null].filter(Boolean);
  for (const d of docs) {
    const el = d.querySelector(".mini-toast");
    if (el) el.remove();
  }
}
function undoMiniStatus() {
  if (!miniUndo) return;
  const { id, prev } = miniUndo;
  clearMiniUndo();
  const prevCur = currentRunItem(S.active);
  const nextCur = S.active ? currentRunItem({ items: S.active.items.map(x => x.id === id ? { ...x, status: prev } : x) }) : null;
  if ((prevCur && prevCur.id) !== (nextCur && nextCur.id)) {
    const d = miniIsStandalone ? document : isMiniOpen() ? miniWin.document : null;
    const w = miniIsStandalone ? window : isMiniOpen() ? miniWin : null;
    const curBox = d && d.querySelector(".mini-cur");
    const curBoxVisible = curBox && w && curBox.getBoundingClientRect().bottom > 0 && curBox.getBoundingClientRect().top < w.innerHeight;
    if (!curBoxVisible) miniScrollToCur = true;
  }
  updActive(a => {
    const it = a.items.find(x => x.id === id);
    if (!it) return a;
    let log = (a.log || []).filter(e => !(e.x === id && (e.k === "done" || e.k === "failed")));
    if (prev !== "open") log = addLog({ log }, logEntry(a, prev, { n: it.text, x: id }));
    return { ...a, items: a.items.map(x => x.id === id ? { ...x, status: prev } : x), log };
  });
}
function setStatus(id, status, opts) {
  const before = S.active ? S.active.items.find(x => x.id === id) : null;
  const prevStatus = before ? before.status : null;
  const prevCur = currentRunItem(S.active);
  const nextStatus = before && before.status === status ? "open" : status;
  clearMiniUndo();
  if (before && prevStatus !== nextStatus) {
    const soul = soulOf(before);
    miniUndo = {
      id,
      prev: prevStatus,
      next: nextStatus,
      label: soul ? soul[0] : (before.kind === "custom" || before.kind === "goal" ? before.text : tr(before.text)),
      timer: setTimeout(clearMiniUndo, 5000)
    };
  }
  if (opts && opts.fromList && before) {
    const nextCur = currentRunItem({ items: S.active.items.map(x => x.id === id ? { ...x, status: nextStatus } : x) });
    if ((prevCur && prevCur.id) !== (nextCur && nextCur.id)) miniScrollToCur = true;
  }
  updActive(a => {
    const it = a.items.find(x => x.id === id);
    if (!it) return a;
    const next = it.status === status ? "open" : status;
    let log = (a.log || []).filter(e => !(e.x === id && (e.k === "done" || e.k === "failed")));
    if (next !== "open") log = addLog({ log }, logEntry(a, next, { n: it.text, x: id }));
    return { ...a, items: a.items.map(x => x.id === id ? { ...x, status: next } : x), log };
  });
}
function setRunAction(id, action) {
  updActive(a => ({ ...a, items: a.items.map(it => it.id === id && it.kind === "boss" ? withAction(a.game, it, action, true) : it) }));
}
/* Reorders a challenge by swapping it with the next visible one (souls are listed apart, so they are skipped). */
function moveItem(id, dir) {
  updActive(a => {
    const from = a.items.findIndex(x => x.id === id);
    if (from < 0) return a;
    let to = from + dir;
    while (to >= 0 && to < a.items.length && soulOf(a.items[to])) to += dir;
    if (to < 0 || to >= a.items.length) return a;
    const items = a.items.slice();
    [items[from], items[to]] = [items[to], items[from]];
    return { ...a, items };
  });
}
const moveBtns = (it, mini) => h("div", { class: "movebtns" },
  btn("▲", () => moveItem(it.id, -1), "small quiet" + (mini ? " mini-act" : ""), { title: "Move up", "aria-label": tr("Move up") + " " + it.text }),
  btn("▼", () => moveItem(it.id, 1), "small quiet" + (mini ? " mini-act" : ""), { title: "Move down", "aria-label": tr("Move down") + " " + it.text }));
function removeRunItem(id) { updActive(a => ({ ...a, items: a.items.filter(it => it.id !== id) })); }
function runKeep(key, on) { updActive(a => ({ ...a, keep: on ? Array.from(new Set((a.keep || []).concat([key]))) : (a.keep || []).filter(k => k !== key) })); }
function runFix(c, f) {
  f = f || c.fix;
  if (f.type === "action") setRunAction(c.itemId, f.action);
  else if (f.type === "removeItem") removeRunItem(c.itemId);
  else if (f.type === "rule") updActive(a => ({ ...a, rules: a.rules.filter(r => !(r.kind === "rule" && r.ref === f.ref)) }));
  else if (f.type === "break") { const r = (S.active.rules || []).find(x => x.kind === "rule" && x.ref === f.ref && !x.broken); if (r) toggleBroken(r.id); }
}
function brokenLog(a, r, on) {
  const log = (a.log || []).filter(e => !(e.x === r.id && e.k === "broken"));
  return on ? addLog({ log }, logEntry(a, "broken", { n: r.text, x: r.id })) : log;
}
function toggleBroken(id) {
  updActive(a => {
    const r = a.rules.find(x => x.id === id);
    if (!r) return a;
    return { ...a, rules: a.rules.map(x => x.id === id ? { ...x, broken: !x.broken, brokenAt: x.broken ? "" : nowStamp(), brokenBy: "", brokenReason: "", brokenDeathId: "" } : x), log: brokenLog(a, r, !r.broken) };
  });
}
/* "Fought it" on a boss in a rule's list: the rule is Broken and remembers which boss. */
function foughtIt(ruleId, bossName) {
  updActive(a => {
    const r = a.rules.find(x => x.id === ruleId && !x.broken);
    if (!r) return a;
    return { ...a, rules: a.rules.map(x => x === r ? { ...x, broken: true, brokenAt: nowStamp(), brokenBy: bossName } : x), log: brokenLog(a, r, true) };
  });
}
/* ---- roster: portraits are the game's own art, saved from the community wiki next to this file ---- */
const PORTRAIT_FILES = {
  fh1: { cahara: "Cahara_portrait.png", darce: "D'arce_portrait.png", enki: "Enki_portrait.png", ragnvaldr: "Ragnvaldr_portrait.png", legarde: "Le'garde_portrait.png", girl: "Girl_portrait.png", nashrah: "Nas'hrah_portrait2.png", moonless: "Moonless_portrait.png", demonkid: "Demon_Kid_portrait.png", undead: "Ghoul_portrait1.png", skeleton: "Skeleton_portrait.png" },
  fh2: { ghoul: "Ghoul_portrait1.png", kalev: "Black_Kalev_portrait2.png" }
};
["Levi", "Marina", "Daan", "Abella", "O'saa", "Olivia", "Marcoh", "Karin", "Samarie", "Henryk", "Tanaka", "Pav", "August", "Caligura"].forEach(n => { PORTRAIT_FILES.fh2[n.toLowerCase().replace("'", "")] = n + "_portrait2.png"; });
const portraitPath = f => "fear-hunger-portraits/" + f.replace(/'/g, "");
const assetUrl = p => DOC === document ? p : new URL(p, location.href).href;
const MAX_COMPANIONS = 3; // party of 4 counting you
const FATES = {
  fh1: [["with", "With you"], ["left", "Left behind"], ["sacrificed", "Sacrificed"], ["married", "Married"], ["dead", "Died"]],
  fh2: [["with", "With you"], ["train", "Left on the train"], ["bop", "Left at PRHVL Bop"], ["met", "Met, still out there"], ["sacrificed", "Sacrificed"], ["moonscorched", "Moonscorched"], ["dead", "Died"]]
};
/* Everyone the run can track: the companion list plus, in Termina, the contestants who never join. */
function rosterFor(gm, own) {
  const list = DATA[gm].companions.map(c => ({ ref: c.id, name: recruitName(c), joins: true, title: c.meta || "" }));
  if (gm === "fh2") {
    PEOPLE.filter(p => !p[5]).forEach(p => list.splice(list.findIndex(x => x.ref === "ghoul"), 0, { ref: p[0], name: p[1], joins: false, title: p[4] || "" }));
    list.push({ ref: "august", name: "August", joins: false, title: "" });
  }
  return list.filter(x => x.ref !== own);
}
/* a.start is stored as "Olivia (Botanist)" */
const ownRef = a => (DATA[a.game].starts.find(s => a.start === s.name + " (" + s.role + ")") || {}).id || null;
/* full-body art: where the square crop should sit so the face shows */
const FACE_POSITION = { moonless: "center 70%", demonkid: "center 39%", girl: "center 33%", skeleton: "center top" };
/* Termina: what each contestant turns into (wiki "Moonscorch" table). Pav and August have no form. */
const MOON_FORMS = { levi: "Weeping_scope", marina: "Cocoon", daan: "Pocketcat_Daan", abella: "Chaugnar", osaa: "Mastermind", olivia: "Mechanical_dance", marcoh: "Giant", karin: "Valkyrie", henryk: "Gentleman", samarie: "Dysmorphia", tanaka: "Judgement", caligura: "Monster" };
/* where the face sits in each form, as x% y% and a zoom */
const MOON_FACE = { Weeping_scope: [62, 9, 1.3], Cocoon: [40, 76, 3], Pocketcat_Daan: [36, 9, 1.3], Chaugnar: [47, 12, 1.3], Mastermind: [50, 14, 1.3], Mechanical_dance: [46, 8, 1.3], Giant: [58, 22, 1.3], Valkyrie: [42, 44, 3], Gentleman: [41, 20, 1.3], Dysmorphia: [42, 12, 1.15], Judgement: [33, 14, 1.15], Monster: [44, 12, 1.3] };
function portrait(gm, ref, name, cls, state) {
  const lazy = DOC === document ? "lazy" : null;
  if (gm === "fh2" && state === "moonscorched" && MOON_FORMS[ref]) {
    const box = h("span", { class: "face monster " + (cls || "") }, h("span", { class: "initial", "aria-hidden": "true" }, name.charAt(0)));
    const img = h("img", { src: assetUrl("fear-hunger-portraits/" + MOON_FORMS[ref] + "_moonscorched.png"), alt: "", loading: lazy, draggable: "false" });
    img.addEventListener("load", () => box.classList.add("loaded"));
    img.addEventListener("error", () => img.remove());
    const [fx, fy, z] = MOON_FACE[MOON_FORMS[ref]] || [50, 10, 1.5];
    /* scale the art so its width is z times the frame, then slide the face to the middle */
    img.addEventListener("load", () => {
      const ratio = img.naturalHeight / img.naturalWidth;
      img.style.cssText = "position:absolute;max-width:none;width:" + (z * 100) + "%;height:auto;left:" + (50 - fx * z) + "%;top:calc(" + (z > 2 ? 45 : 28) + "% - " + (fy / 100 * z * ratio * 100) + "cqw)";
    });
    box.appendChild(img);
    return box;
  }
  const box = h("span", { class: "face " + (cls || "") }, h("span", { class: "initial", "aria-hidden": "true" }, name.charAt(0)));
  const f = ref && PORTRAIT_FILES[gm][ref];
  if (f) {
    const img = h("img", { src: assetUrl(portraitPath(f)), alt: "", loading: lazy, draggable: "false" });
    img.addEventListener("load", () => box.classList.add("loaded")); // transparent art: hide the initial behind it
    img.addEventListener("error", () => img.remove()); // missing file: the initial stays visible
    if (FACE_POSITION[ref]) img.style.objectPosition = FACE_POSITION[ref];
    box.appendChild(img);
  }
  return box;
}
/* Termina: killing a contestant (their moonscorched form, or the person before they turn) gives their soul, which opens their
   skill tree at the Hexen table (wiki: Skills List F&H2). The player has to land the kill. Doppelgangers give nothing, and
   Pav and August have no moonscorched form, so only their death counts (and they are already dead in Masochist). */
const TERMINA_SOULS = { daan: "Blank", abella: "Caressing", osaa: "Enlightened", olivia: "Shadowed", karin: "Endless", marcoh: "Tainted", levi: "Solitary", marina: "Changeling", tanaka: "Latent", henryk: "Suffocated", samarie: "Radiating", caligura: "Decrepit", pav: "Chaotic", august: "Tormented" };
const SOUL_STATES = ["moonscorched", "dead"];
const SOUL_BTN_STATES = ["train", "bop", "met", "moonscorched", "dead"];
const soulName = ref => TERMINA_SOULS[ref] + " soul";
const soulImpossible = (ref, diffId) => diffId === "maso" && ["pav", "august"].includes(ref);
/* the starting character already has their own tree, so it counts without a kill */
const soulsGot = a => Object.keys(TERMINA_SOULS).filter(ref => ref === ownRef(a) || a.party.some(p => p.ref === ref && p.soul === true));
function toggleSoul(entry) {
  if (!SOUL_STATES.includes(entry.state)) {
    if (openMember === entry.id) openMember = null;
    updActive(x => ({
      ...x,
      party: x.party.map(p => p.id === entry.id ? { ...p, state: "dead", soul: true } : p),
      log: addLog(x, logEntry(x, "fate", { n: entry.name, r: entry.ref, s: "dead", x: entry.id }))
    }));
    return;
  }
  updActive(x => ({ ...x, party: x.party.map(p => p.id === entry.id ? (p.soul ? { ...p, soul: undefined } : { ...p, soul: true }) : p) }));
}
function setFate(person, state, opts) {
  const a = S.active;
  if (!a) return;
  const cur = person.id ? a.party.find(p => p.id === person.id) : SUMMON_ALLY.includes(person.ref) ? undefined : a.party.find(p => person.ref && p.ref === person.ref);
  if (state === null) {
    if (cur && openMember === cur.id) openMember = null;
    updActive(x => {
      const log = x.log || [], last = cur ? log.map(e => e.x).lastIndexOf(cur.id) : -1;
      return { ...x, party: x.party.filter(p => p !== cur), log: log.filter((e, i) => i !== last) };
    });
    return;
  }
  if (state === "with" && (!cur || cur.state !== "with") && a.party.filter(p => p.state === "with").length >= MAX_COMPANIONS) {
    toast("Your party is full. Leave someone behind first.");
    return;
  }
  let name = person.name;
  if (SUMMON_ALLY.includes(person.ref)) for (let i = 2; a.party.some(p => p.name === name); i++) name = person.name + " " + i;
  const next = { ...(cur || { id: uid(), name, ref: person.ref || null }), state, joined: ["with", "sacrificed", "married"].includes(state) || !!(cur && cur.joined) };
  if (opts && opts.soul) next.soul = true;
  if (!SOUL_STATES.includes(state)) delete next.soul; // the soul comes from the kill, so it only stays while they are moonscorched or dead
  const changed = !cur || cur.state !== state;
  if (cur && openMember === cur.id) openMember = null;
  if (openRest === person.ref) openRest = null;
  updActive(x => ({ ...x, party: cur ? x.party.map(p => (p === cur ? next : p)) : x.party.concat([next]), log: changed ? addLog(x, logEntry(x, "fate", { n: next.name, r: next.ref, s: state, x: next.id })) : x.log }));
  if (state === "with") {
    const cs = collectConflicts(a.game, "", a.rules, [], [], [next], false);
    if (cs.length) toast("Heads up: " + cs[0].text);
  }
}
function addParty(name, ref) {
  name = (name || "").trim();
  if (name) setFate({ name, ref: ref || null }, "with");
}
function endRun(outcome) {
  syncLatest();
  const a = S.active;
  if (!a) return;
  const entry = {
    id: uid(), date: today(), started: a.started, game: a.game, start: a.start, diff: a.diff,
    challenges: a.items.map(it => it.text),
    results: a.items.map(it => ({ text: it.text + (it.cond ? " (" + it.cond + ")" : ""), kind: it.kind, action: it.kind === "boss" ? (it.action || null) : null, status: it.status })),
    rules: a.rules.map(r => ({ text: r.text, kind: r.kind, broken: !!r.broken, brokenAt: r.brokenAt || "", brokenBy: r.brokenBy || "", brokenReason: r.brokenReason || "" })),
    party: a.party.map(p => p.name + (p.state && p.state !== "with" ? " (" + (FATES[a.game].find(f => f[0] === p.state) || [, p.state])[1].toLowerCase() + ")" : "")),
    outcome, ending: outcome === "win" ? (drafts.ending || "").trim() : "",
    note: a.notes,
    deaths: runDeaths(a).length,
    track: sanitizeTrack(a.game, a.track)
  };
  const closing = { ...a, log: addLog(a, logEntry(a, "end", { t: outcome, n: entry.ending })) };
  entry.snap = runSnapshot(closing, { outcome, ending: entry.ending, date: entry.date });
  S.history = S.history.concat([entry]);
  S.game = a.game;
  S.active = null;
  drafts.ending = ""; confirmEnd = false; deathPanelOpen = false; ironmanPrompt = null; openMember = null; openRest = null; drafts.deathCause = ""; drafts.ironmanReason = ""; viewPlan = false;
  save(); render();
  window.scrollTo(0, 0);
  toast("Run saved to history.");
  if (!miniIsStandalone) openRunCard(entry);
}

/* ---------- sleep and time (Termina) ---------- */
/* Reaching Day 3 Night turns every contestant still alive in the list moonscorched, in the party or not.
   Pav and August never turn: the wiki says they always die first, so they go to Dead. Summoned allies are
   not contestants and the already dead stay as they are. */
const NIGHT3_DIES = ["pav", "august"];
function night3Fate(p) {
  if (!p.ref || !["with", "left", "train", "bop", "met"].includes(p.state)) return null;
  if (NIGHT3_DIES.includes(p.ref)) return "dead";
  return PEOPLE.some(x => x[0] === p.ref && x[2]) ? "moonscorched" : null;
}
function moonscorchAtNight3(a) {
  if (a.game !== "fh2" || (a.phase || 0) !== PHASES.length - 1) return a;
  const b = { ...a, party: a.party.map(p => night3Fate(p) ? { ...p, state: night3Fate(p) } : p) };
  return a.party.filter(p => night3Fate(p)).reduce((acc, p) => ({ ...acc, log: addLog(acc, logEntry(acc, "fate", { n: p.name, r: p.ref, s: night3Fate(p), x: p.id })) }), b);
}
function sleepOnce() {
  updActive(a => {
    const ph = a.phase || 0;
    if (ph >= PHASES.length - 1) return a;
    const b = { ...a, phase: ph + 1 };
    return moonscorchAtNight3({ ...b, log: addLog(b, logEntry(b, "sleep", {})) });
  });
}
function setPhase(i) { updActive(a => ((a.phase || 0) < i ? moonscorchAtNight3({ ...a, phase: i }) : { ...a, phase: i })); }
function addJournalNote(val) {
  const v = (typeof val === "string" ? val : (drafts.journal || "")).trim();
  if (!v || !S.active) return false;
  if (typeof val !== "string") drafts.journal = "";
  updActive(a => ({ ...a, log: addLog(a, logEntry(a, "note", { t: v.slice(0, 2000) })) }));
  return true;
}
function setTrackAff(id, val) {
  updActive(a => {
    const t = sanitizeTrack(a.game, a.track);
    t.affinity[id] = val;
    return { ...a, track: t };
  });
}
function bumpTrackCount(id, delta) {
  updActive(a => {
    const t = sanitizeTrack(a.game, a.track);
    t.counts[id] = Math.max(0, Math.min(999, (t.counts[id] || 0) + delta));
    return { ...a, track: t };
  });
}
function toggleTrackCheck(id, val) {
  updActive(a => {
    const t = sanitizeTrack(a.game, a.track);
    t.checks[id] = !!val;
    return { ...a, track: t };
  });
}
const DEATH_CAUSES = ["Coin flip", "Enemy / boss", "Trap", "Bleeding / infection", "Hunger / Mind", "Limb loss", "Ambush", "Reset"];
const runDeaths = a => ((a && a.log) || []).filter(e => e.k === "death");
const histDeathCount = x => Number.isInteger(x && x.deaths) ? x.deaths : ((x && x.snap && Array.isArray(x.snap.log)) ? x.snap.log.filter(e => e.k === "death").length : 0);
const activeIronman = a => ((a && a.rules) || []).find(r => r.kind === "rule" && r.ref === "ironman" && !r.broken) || null;
function openDeathPanel() {
  if (!S.active) return;
  deathPanelOpen = true;
  ironmanPrompt = null;
  render();
  const el = document.querySelector('[data-note="death-cause"]');
  if (el) el.focus();
}
function closeDeathPanel() {
  deathPanelOpen = false;
  ironmanPrompt = null;
  drafts.deathCause = "";
  drafts.ironmanReason = "";
  render();
}
function logDeath(rawCause) {
  if (!S.active) return;
  const cause = (typeof rawCause === "string" ? rawCause : (drafts.deathCause || "")).trim().slice(0, 300);
  let brokeIm = null, deathId = null, total = 0;
  updActive(a => {
    const entry = logEntry(a, "death", { t: cause });
    deathId = entry.id;
    let log = addLog(a, entry);
    let rules = a.rules;
    const im = activeIronman(a);
    if (im) {
      brokeIm = im.id;
      rules = a.rules.map(x => x.id === im.id ? { ...x, broken: true, brokenAt: nowStamp(), brokenBy: "", brokenReason: cause, brokenDeathId: entry.id } : x);
      log = brokenLog({ ...a, log }, im, true);
    }
    total = log.filter(e => e.k === "death").length;
    return { ...a, rules, log };
  }, false);
  drafts.deathCause = "";
  deathPanelOpen = false;
  if (brokeIm) {
    ironmanPrompt = { deathId, ruleId: brokeIm };
    drafts.ironmanReason = cause;
    render();
  } else {
    ironmanPrompt = null;
    render();
    toast("Death / reset #" + total + " logged.");
  }
}
function saveIronmanReason(val) {
  if (!S.active || !ironmanPrompt) return;
  const reason = (typeof val === "string" ? val : (drafts.ironmanReason || "")).trim().slice(0, 300);
  const { deathId, ruleId } = ironmanPrompt;
  updActive(a => ({
    ...a,
    rules: a.rules.map(r => r.id === ruleId ? { ...r, brokenReason: reason } : r),
    log: (a.log || []).map(e => e.id === deathId ? { ...e, t: reason } : e)
  }), false);
}
function undoDeathById(id) {
  if (!S.active || !id) return;
  let restoredIm = false;
  updActive(a => {
    const linked = (a.rules || []).find(r => r.broken && r.brokenDeathId === id);
    let log = (a.log || []).filter(e => e.id !== id);
    let rules = a.rules;
    if (linked) {
      restoredIm = true;
      rules = a.rules.map(r => r.id === linked.id ? { ...r, broken: false, brokenAt: "", brokenBy: "", brokenReason: "", brokenDeathId: "" } : r);
      log = brokenLog({ ...a, log }, linked, false);
    }
    return { ...a, rules, log };
  }, false);
  if (ironmanPrompt && ironmanPrompt.deathId === id) {
    ironmanPrompt = null;
    drafts.ironmanReason = "";
  }
  render();
  toast(restoredIm ? "Death / reset undone and Ironman restored." : "Last death / reset undone.");
}
function undoLastDeath() {
  const ds = runDeaths(S.active);
  if (!ds.length) return;
  undoDeathById(ds[ds.length - 1].id);
}
function removeLog(id) {
  if (!S.active) return;
  const entry = (S.active.log || []).find(e => e.id === id);
  if (entry && entry.k === "death") { undoDeathById(id); return; }
  updActive(a => ({ ...a, log: (a.log || []).filter(e => e.id !== id) }));
}
function logLine(e) {
  const fill = (tpl, name) => tr(tpl).replace("{name}", name);
  if (e.k === "note") return e.t;
  if (e.k === "death") return e.t ? tr("Death / reset") + ": " + e.t : tr("Death / reset");
  if (e.k === "fate") return trFor(e.r, FATE_LINE[e.s] || "{name}").replace("{name}", e.n);
  if (e.k === "sleep") { const p = tr(PHASES[e.ph] || "?"); return fill(LOG_LINE.sleep, LANG === "pt" ? p.charAt(0).toLowerCase() + p.slice(1) : p); }
  if (e.k === "end") return (Object.hasOwn(END_LINE, e.t) ? tr(END_LINE[e.t]) : "") + (e.n ? " " + e.n : "");
  if (e.k === "start") return fill(LOG_LINE.start, e.n);
  return fill(LOG_LINE[e.k] || "{name}", tr(e.n));
}
function logWhen(e) { return [e.ph >= 0 ? tr(PHASES[e.ph]) : "", e.at].filter(Boolean).join(", "); }

/* ---------- sharing a run as a read-only page ---------- */
const VIEW_MAX = 60000;
function runSnapshot(a, end) {
  return {
    v: 1, game: a.game, start: a.start, own: ownRef(a), diff: a.diff, started: a.started,
    ended: end ? end.date : "", outcome: end ? end.outcome : "", ending: end ? end.ending : "",
    phase: tracksTime(a) ? (a.phase || 0) : -1,
    items: a.items.map(it => ({ t: it.text, k: it.kind, s: it.status, c: it.cond || "" })),
    rules: (a.rules || []).map(x => ({ t: x.text, b: !!x.broken, k: x.kind })),
    party: a.party.map(p => ({ n: p.name, r: p.ref, s: p.state, ...(p.soul ? { q: true } : {}) })),
    log: (a.log || []).map(({ id, x, ...e }) => e)
  };
}
const toB64url = bytes => { let bin = ""; bytes.forEach(b => { bin += String.fromCharCode(b); }); return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
const fromB64url = str => Uint8Array.from(atob(str.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
async function packView(obj) {
  const bytes = new TextEncoder().encode(JSON.stringify(obj));
  if (typeof CompressionStream === "function") {
    try {
      const z = new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream("deflate-raw"))).arrayBuffer());
      return "z" + toB64url(z);
    } catch (e) { /* fall through to plain */ }
  }
  return "j" + toB64url(bytes);
}
async function unpackView(code) {
  if (typeof code !== "string" || code.length > VIEW_MAX || !/^[jz][A-Za-z0-9_-]+$/.test(code)) return null;
  try {
    let bytes = fromB64url(code.slice(1));
    if (code[0] === "z") {
      if (typeof DecompressionStream !== "function") return null;
      const reader = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate-raw")).getReader();
      const chunks = []; let total = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        total += value.length;
        if (total > 2000000) { reader.cancel(); return null; } // a tiny link that inflates to megabytes is not a run
        chunks.push(value);
      }
      bytes = new Uint8Array(total);
      let o = 0; chunks.forEach(c => { bytes.set(c, o); o += c.length; });
    }
    return sanitizeSnapshot(JSON.parse(new TextDecoder().decode(bytes)));
  } catch (e) { return null; }
}
function copyText(url, msg) {
  const done = () => toast(msg);
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, () => window.prompt(tr("Copy this link:"), url));
  else window.prompt(tr("Copy this link:"), url);
}
/* notes are private by default: ask before putting them in the link */
function shareRun(snap, notes) {
  const n = (notes || "").trim();
  copyViewLink(n && confirm(tr("Include your run notes in the link? Whoever opens it will read them.")) ? { ...snap, notes: n.slice(0, 5000) } : snap);
}
async function copyViewLink(snap) {
  let code;
  try { code = await packView(snap); } catch (e) { toast("Could not build the link."); return; }
  const url = window.location.origin + window.location.pathname + "#view=" + code;
  if (url.length > VIEW_MAX) { toast("This run is too long for a link. Use Save backup instead."); return; }
  copyText(url, url.length > 8000 ? "Link copied. It is long, so some apps may cut it." : "Link copied. Whoever opens it sees this run and its journal.");
}
let viewing = null, slide = 0, viewAll = false;
async function loadHash() {
  const loc = window.location;
  if (!loc || typeof loc.hash !== "string") return;
  if (loc.hash.startsWith("#view=")) {
    const snap = await unpackView(loc.hash.slice(6));
    if (!snap) { window.history.replaceState(null, "", loc.pathname + loc.search); toast("This share link is broken or incomplete."); return; }
    viewing = snap; slide = 0; viewAll = false;
    render(); window.scrollTo(0, 0);
    return;
  }
  if (viewing) { viewing = null; render(); } // Back button out of a shared run
  loadShared();
}
function closeViewer() {
  viewing = null;
  const loc = window.location;
  window.history.replaceState(null, "", loc.pathname + loc.search);
  render(); window.scrollTo(0, 0);
}
function goSlide(i) {
  if (!viewing) return;
  slide = Math.max(0, Math.min(viewing.log.length - 1, i));
  render();
}
const FATE_TEXT = gm => Object.fromEntries(FATES[gm]);
function slideCard(v, e, i, n) {
  const ref = e.k === "fate" ? e.r : e.k === "start" ? v.own : null;
  const face = e.k === "fate" || e.k === "start" ? portrait(v.game, ref, e.n || "?", "slideface", e.s) : null;
  return h("figure", { class: "slide k-" + e.k + (e.s ? " is-" + e.s : "") },
    face,
    h("figcaption", null,
      h("div", { class: "jmeta" }, "Entry " + (i + 1) + " of " + n + (logWhen(e) ? ", " + logWhen(e) : "")),
      h("p", { class: "slidetext" }, logNode(e))));
}
function viewerView() {
  const v = viewing, d = DATA[v.game];
  const name = v.start.replace(/\s*\(.*\)$/, "") || "?";
  const done = v.items.filter(i => i.s === "done").length, failed = v.items.filter(i => i.s === "failed").length;
  const outcomeLabel = { win: "Win / ending", death: "Death", abandoned: "Abandoned" };
  const n = v.log.length, cur = Math.min(slide, Math.max(0, n - 1));
  const fates = FATE_TEXT(v.game);
  const vDeaths = v.log.filter(e => e.k === "death").length;
  return [
    h("section", { class: "sec hero", id: "viewer" },
      portrait(v.game, v.own, name, "you"),
      h("div", { class: "heroinfo" },
        h("h2", null, name + "'s run"),
        h("div", { class: "runhead" },
          h("span", { class: "pill" }, h("b", null, "Game"), d.label),
          h("span", { class: "pill" }, h("b", null, "Start"), v.start),
          h("span", { class: "pill" }, h("b", null, "Difficulty"), v.diff),
          v.started ? h("span", { class: "pill" }, h("b", null, "Started"), v.started) : null,
          v.ended ? h("span", { class: "pill" }, h("b", null, "Ended"), v.ended) : null,
          v.outcome ? h("span", { class: "pill" }, h("b", null, "Outcome"), outcomeLabel[v.outcome], v.ending ? [": ", raw(v.ending)] : null) : h("span", { class: "pill" }, h("b", null, "Status"), "In progress"),
          v.phase >= 0 ? h("span", { class: "pill" }, h("b", null, "Time"), tr(PHASES[v.phase])) : null,
          vDeaths ? h("span", { class: "pill deathpill" }, h("b", null, "Deaths / resets"), String(vDeaths)) : null),
        meta("Active challenges: " + done + " done, " + failed + " failed, " + (v.items.length - done - failed) + " open" + (v.rules.length ? ". Rules kept: " + v.rules.filter(x => !x.b).length + "/" + v.rules.length + "." : ".")),
        h("p", { class: "meta" }, "Someone shared this run with you. Nothing here changes your own planner."),
        h("div", { class: "inline" }, btn("Close and open my planner", closeViewer, "primary small", { id: "closeViewer" })))),
    h("section", { class: "sec", id: "vjournal" },
      h("div", { class: "spread" }, h("h2", null, "Journal"),
        n > 1 ? btn(viewAll ? "Show as slides" : "Show all entries", () => { viewAll = !viewAll; render(); }, "quiet small") : null),
      !n ? meta("This run has no journal entries.") :
        viewAll ? h("div", { class: "slidelist" }, v.log.map((e, i) => slideCard(v, e, i, n))) :
          h("div", { class: "slider" },
            slideCard(v, v.log[cur], cur, n),
            h("div", { class: "slidenav" },
              btn("Previous", () => goSlide(cur - 1), "small", { disabled: cur === 0 ? "disabled" : null, id: "prevSlide" }),
              h("span", { class: "meta" }, (cur + 1) + " / " + n),
              btn("Next", () => goSlide(cur + 1), "small", { disabled: cur >= n - 1 ? "disabled" : null, id: "nextSlide" })))),
    v.notes ? h("section", { class: "sec", id: "vnotes" }, h("h2", null, "Run notes"), h("p", { class: "vnotes" }, raw(v.notes))) : null,
    h("section", { class: "sec", id: "vparty" },
      h("h2", null, "Party"),
      v.party.length ? h("div", { class: "vparty" }, v.party.map(m => h("div", { class: "vtile is-" + m.s },
        portrait(v.game, m.r, m.n || "?", null, m.s),
        h("b", null, m.r ? m.n : raw(m.n)),
        h("span", { class: "meta" }, fateLabel(m.r, m.s, trFor(m.r, fates[m.s] || ""), m.q === true || (v.game === "fh2" && m.s === "moonscorched" && clearedAll({ outcome: v.outcome, results: v.items.map(i => ({ text: i.t, status: i.s })) }))))))) : meta("Nobody joined or was met.")),
    h("div", { class: "runcols" },
      h("section", { class: "sec", id: "vchallenges" },
        h("h2", null, "Active challenges"),
        v.items.length ? h("ol", { class: "vlist" }, v.items.map(i => h("li", { class: "vitem " + i.s }, h("span", { class: "rtext" }, typed({ kind: i.k, text: i.t })), i.c ? h("div", { class: "goalcond" }, i.c) : null, " ", h("span", { class: "meta" }, i.s === "done" ? "Done" : i.s === "failed" ? "Failed" : "Open")))) : meta("No active challenges.")),
      h("section", { class: "sec", id: "vrules" },
        h("h2", null, "Run rules (persistent)"),
        v.rules.length ? h("ul", { class: "vlist" }, v.rules.map(x => h("li", { class: "vitem " + (x.b ? "failed" : "done") }, h("span", { class: "rtext" }, typed({ kind: x.k, text: x.t })), " ", h("span", { class: "meta" }, x.b ? "Broken" : "Kept")))) : meta("No persistent rules.")))
  ];
}

/* ---------- run view panels ---------- */
function timePanel(a) {
  if (!tracksTime(a)) return null;
  const ph = a.phase || 0;
  return h("section", { class: "sec", id: "time" },
    h("div", { class: "spread" }, h("h2", null, "Time"), h("span", { class: "count", id: "phaseNow" }, tr(PHASES[ph]))),
    h("p", { class: "t meta" }, "Termina lasts three days of Morning, Evening and Night. Mark each sleep here and it goes in the journal. Click a phase to fix the time."),
    h("div", { class: "days" }, [1, 2, 3].map(dn => h("div", { class: "day" },
      h("span", { class: "dayname" }, "Day " + dn),
      h("div", { class: "phaserow" }, ["Morning", "Evening", "Night"].map((p, k) => {
        const i = (dn - 1) * 3 + k;
        return h("button", { type: "button", class: "phase" + (i < ph ? " past" : i === ph ? " now" : ""), "aria-pressed": String(i === ph), "aria-label": PHASES[i], onclick: () => setPhase(i) }, p);
      }))))),
    h("div", { class: "inline" },
      btn("I slept", sleepOnce, "primary small", { id: "sleepBtn", disabled: ph >= PHASES.length - 1 ? "disabled" : null }),
      meta(ph >= PHASES.length - 1 ? "Day 3 Night: every other contestant moonscorches, your party included. Pav and August die instead." : "Moves the clock to " + tr(PHASES[ph + 1]) + ".")));
}
function trackSummary(a) {
  const def = TRACK_DEF[a.game], t = sanitizeTrack(a.game, a.track);
  const chk = def.checks.filter(([k]) => t.checks[k]).length;
  return chk + "/" + def.checks.length + " " + tr("key items");
}
function trackerContent(a) {
  const def = TRACK_DEF[a.game], t = sanitizeTrack(a.game, a.track);
  const countRow = ([k, label]) => {
    const cur = t.counts[k] || 0;
    const name = label.endsWith(" sigils") ? label.slice(0, -7) : label;
    return h("div", { class: "cnt-row" + (cur ? " has" : "") },
      h("button", { type: "button", class: "cnt-sub", "aria-label": tr("Remove") + " " + tr(label), disabled: cur <= 0 ? "disabled" : null, onclick: () => bumpTrackCount(k, -1) }, raw("−")),
      h("button", { type: "button", class: "cnt-add", "aria-label": tr("Add") + " " + tr(label), onclick: () => bumpTrackCount(k, 1) },
        h("span", { class: "cnt-name" }, name),
        h("span", { class: "cnt-val" }, raw(String(cur))),
        h("span", { class: "cnt-plus", "aria-hidden": "true" }, raw("+"))));
  };
  return [
    h("div", { class: "track-sub" }, "God affinity"),
    h("div", { class: "aff-list" }, def.aff.map(([k, label, max]) => {
      const cur = t.affinity[k] || 0;
      return h("div", { class: "aff-row" + (cur ? " has" : "") },
        h("span", { class: "aff-name" }, label),
        h("div", { class: "aff-pips", role: "group", "aria-label": label }, [1, 2, 3].filter(n => n <= Math.max(max, cur)).map(n => /* a run saved with more marks keeps them */
          h("button", { type: "button", class: "mark" + (n <= cur ? " on" : "") + (n === cur ? " now" : ""), "aria-pressed": String(n === cur), "aria-label": label + " " + n, title: n === cur ? "Tap again to step back" : null, onclick: () => setTrackAff(k, cur === n ? n - 1 : n) }, raw(String(n))))));
    })),
    h("div", { class: "track-sub" }, a.game === "fh2" ? "Sigils & items" : "Circles & items"),
    h("div", { class: "cnt-list" }, def.counts.map(countRow)),
    h("div", { class: "track-sub" }, "Key progress"),
    h("div", { class: "track-checks" }, def.checks.map(([k, label]) => check(label, !!t.checks[k], v => toggleTrackCheck(k, v))))
  ];
}
function trackerSection(a) {
  return h("section", { class: "sec", id: "tracker" },
    h("div", { class: "spread" }, h("h2", null, "Tracker"), h("span", { class: "count" }, trackSummary(a))),
    h("p", { class: "t meta" }, "Tap a row to add one. Affinity shows as many marks as that god has levels: tap one to fill up to it, and tap it again to step back."),
    trackerContent(a));
}
function journalSection(a) {
  const log = a.log || [];
  return h("section", { class: "sec", id: "journal" },
    h("div", { class: "spread" }, h("h2", null, "Journal"), h("span", { class: "count" }, log.length + (log.length === 1 ? " entry" : " entries"))),
    h("p", { class: "t meta" }, "Recruits, fates, finished challenges, broken rules and sleep go in by themselves. Add your own comments too. The run link shows this journal as slides."),
    h("div", { class: "addline" }, textInput("journal", "Write what happened", addJournalNote, "Journal entry"), btn("Add", addJournalNote, null, { id: "addJournal" })),
    log.length ? h("ol", { class: "journal" }, log.slice().reverse().map(e => h("li", { class: "jentry k-" + e.k },
      h("div", { class: "jmeta" }, logWhen(e)),
      h("div", { class: "jrow" }, h("span", { class: "jtext" }, logNode(e)),
        e.k !== "start" ? btn("Remove", () => removeLog(e.id), "quiet small", { "aria-label": "Remove entry: " + logLine(e) }) : null)))) : meta("Nothing yet."));
}

/* ======================= export / import / reset ======================= */
function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = tr(msg); t.classList.add("show");
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), Math.max(2800, t.textContent.length * 60));
}
function exportJSON() {
  const payload = { app: "fear-hunger-run-planner", key: KEY, version: VERSION, exportedAt: new Date().toISOString(), data: S };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = h("a", { href: url, download: "fear-hunger-run-planner-" + today() + ".json" });
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  toast("Backup saved to a file.");
}
function importJSONText(text) {
  let p;
  try { p = JSON.parse(text); } catch (e) { toast("Restore failed: this is not a planner backup."); return false; }
  if (p && p.data && typeof p.data === "object") p = p.data;
  if (!p || typeof p !== "object" || !p.g || typeof p.g !== "object") { toast("Restore failed: this is not a planner backup."); return false; }
  if (!confirm(tr("Restore this backup? It replaces the plan, any run in progress, notes, your sections and the run history for both games."))) return false;
  const before = S;
  rolled = ""; confirmEnd = false; deathPanelOpen = false; ironmanPrompt = null; drafts.deathCause = ""; drafts.ironmanReason = ""; viewPlan = false;
  rollBack = null;
  try { S = migrate(p); render(); }
  catch (e) { S = before; render(); toast("Restore failed: this is not a planner backup."); return false; }
  save();
  toast("Backup restored.");
  return true;
}
/* ---------- share a run by link: the plan goes in the URL hash, so no server sees it ---------- */
const SHARE_MAX = 16000;
const slimItem = it => { const o = { id: it.id, kind: it.kind, text: it.text }; if (it.ref) o.ref = it.ref; if (it.action) o.action = it.action; if (it.cond) o.cond = it.cond; if (it.gen) o.gen = true; if (it.rolled) o.rolled = true; if (typeof it.userSet === "boolean") o.userSet = it.userSet; return o; };
/* links leave the descriptions out to stay short: put them back from the data */
function withDetail(gm, it) {
  if (!it || typeof it !== "object") return it;
  const d = DATA[gm], byRef = list => list.find(x => x.id === it.ref);
  let detail = "";
  if (it.kind === "rule") detail = (byRef(d.challenges) || {}).rule;
  else if (it.kind === "boss") { const b = byRef(d.bosses); detail = b && b.where + ". " + b.note; }
  else if (it.kind === "recruit") detail = (byRef(d.companions) || {}).meta;
  else if (it.kind === "objective") { const o = findObjective(gm, it.ref); detail = o && objectiveDetail(gm, o); }
  return { ...it, detail: detail || "" };
}
function shareLink() {
  const gm = game();
  const g = S.g[gm];
  const src = plan();
  const payload = { v: 1, game: gm, g: { start: g.start, diff: g.diff, ending: g.ending, bossOrder: g.bossOrder }, rules: src.rules.map(slimItem), items: src.items.map(slimItem), stash: src.stash.map(slimItem), keep: src.keep };
  const bytes = new TextEncoder().encode(JSON.stringify(payload));
  const code = toB64url(bytes);
  return window.location.origin + window.location.pathname + "#run=" + code;
}
function copyShareLink() {
  const url = shareLink();
  if (url.length > SHARE_MAX) { toast("This run is too long for a link. Use Save backup instead."); return; }
  const done = () => toast("Link copied. Whoever opens it gets this run as their plan.");
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, () => window.prompt(tr("Copy this link:"), url));
  else window.prompt(tr("Copy this link:"), url);
}
function readShared(hash) {
  const m = /^#run=([A-Za-z0-9_-]+)$/.exec(hash || "");
  if (!m || m[1].length > SHARE_MAX) return null;
  try {
    const bin = atob(m[1].replace(/-/g, "+").replace(/_/g, "/"));
    const p = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0))));
    if (!p || p.v !== 1 || !["fh1", "fh2"].includes(p.game) || !Array.isArray(p.rules) || !Array.isArray(p.items)) return null;
    return { ...p, rules: p.rules.slice(0, 100), items: p.items.slice(0, 200) }; // no real plan is near these
  } catch (e) { return null; }
}
function loadShared() {
  const loc = window.location;
  if (!loc || typeof loc.hash !== "string" || !loc.hash.startsWith("#run=")) return;
  const p = readShared(loc.hash);
  window.history.replaceState(null, "", loc.pathname + loc.search);
  if (!p) { toast("This share link is broken or incomplete."); return; }
  if (!confirm(tr("Load the shared run as your " + DATA[p.game].label + " plan? It replaces that plan. Your active run and history stay."))) return;
  const before = S;
  rollBack = null;
  try {
    const g = p.g && typeof p.g === "object" ? p.g : {};
    const keepG = S.g[p.game];
    S = { ...S, game: p.game, g: { ...S.g, [p.game]: sanitizeGS(p.game, { ...keepG, start: g.start, diff: g.diff, ending: g.ending, autoEnding: false, bossOrder: g.bossOrder }) }, plan: { ...S.plan, [p.game]: sanitizePlan({ rules: p.rules.map(it => withDetail(p.game, it)), items: p.items.map(it => withDetail(p.game, it)), keep: p.keep, stash: Array.isArray(p.stash) ? p.stash.map(it => withDetail(p.game, it)) : [], seeded: true }, p.game) } };
    S.plan[p.game] = lockRoute(p.game, pruneRules(p.game, S.plan[p.game], S.g[p.game].diff), S.g[p.game]);
    viewPlan = true; rolled = "";
    render(); save(); window.scrollTo(0, 0); // saved only once it has drawn
    toast("Shared run loaded into your plan.");
  } catch (e) { S = before; render(); toast("This share link is broken or incomplete."); }
}
function resetAll() {
  rollBack = null;
  S = migrate(null);
  for (const k of Object.keys(drafts)) delete drafts[k];
  rolled = ""; confirmEnd = false; deathPanelOpen = false; ironmanPrompt = null; drafts.deathCause = ""; drafts.ironmanReason = ""; viewPlan = false;
  save(); render();
  toast("Planner reset.");
}

/* ======================= planning view ======================= */
function secSetup() {
  const d = data(), g = gs();
  const start = d.starts.find(s => s.id === g.start) || d.starts[0];
  const diff = d.diffs.find(x => x.id === g.diff) || d.diffs[0];
  const hardName = (d.diffs.find(x => x.id === d.hardDiffId) || {}).name || "the hardest mode";
  const endingGoal = e => objectivesFor(game()).find(o => o.ending === e && !o.step && (!o.onlyStart || o.onlyStart === start.id));
  const target = g.ending === "random" ? null : endingGoal(g.ending);
  return h("section", { class: "sec", id: "setup" },
    h("h2", null, h("span", { class: "steplabel" }, "1"), "Game, start and difficulty"),
    segmented([{ value: "fh1", label: "Fear & Hunger" }, { value: "fh2", label: "Termina" }], game(), v => { S = { ...S, game: v }; rolled = ""; save(); render(); }, "gameseg"),
    h("div", { class: "field" }, h("span", null, "Starting character"),
      h("div", { class: "picker", role: "radiogroup", "aria-label": "Starting character" }, d.starts.map(s =>
        h("button", { type: "button", role: "radio", class: "facebtn" + (s.id === start.id ? " on" : ""), "aria-checked": String(s.id === start.id), title: s.role, onclick: () => changeSetup("Start: " + s.name, () => upd(x => ({ ...x, start: s.id }))) },
          portrait(game(), s.id, s.name), h("span", { class: "tname" }, s.name))))),
    h("div", { class: "grid2" },
      h("div", { class: "field" }, h("span", null, "Difficulty"), h("div", null, segmented(d.diffs.map(x => ({ value: x.id, label: x.name })), diff.id, v => changeSetup("Difficulty: " + d.diffs.find(x => x.id === v).name, () => { S.plan[S.game] = pruneRules(game(), plan(), v); upd(x => ({ ...x, diff: v, ending: openEndings(game(), v).includes(x.ending) ? x.ending : "random" })); })), meta(diff.blurb)))),
    h("div", { class: "field" }, h("span", null, "Target ending"),
      h("div", null, segmented([{ value: "random", label: "Random" }].concat(openEndings(game(), diff.id).map(e => ({ value: e, label: e, title: (endingGoal(e) || {}).title }))), g.ending, v => changeSetup("Target ending: " + (v === "random" ? "Random" : v), () => { retargetGoal(v); upd(x => ({ ...x, ending: v, autoEnding: false })); }), "", g.autoEnding))),
    (BLOCKED_ENDINGS[game()][diff.id] || []).length ? meta("Not reachable on " + diff.name + ": Ending " + BLOCKED_ENDINGS[game()][diff.id].join(", ") + ".") : null,
    target ? meta(target.title, ". ", objectiveDetail(game(), target)) : meta("Random: the roll picks an ending that fits the difficulty and the rules."),
    label("Roll a run"),
    h("div", { class: "grid2" },
      h("div", null,
        h("div", { class: "row" }, check("Avoid the last two starts I logged", g.avoidRecent, v => upd(x => ({ ...x, avoidRecent: v })), { sw: true })),
        h("div", { class: "row" }, check("Let the roll pick the difficulty too", g.rollDiff, v => upd(x => ({ ...x, rollDiff: v })), { sw: true })),
        g.rollDiff ? h("div", { class: "row" }, check("Allow " + hardName + " in the roll", g.rollHard, v => upd(x => ({ ...x, rollHard: v })), { sw: true })) : null),
      h("div", null,
        h("div", { style: "margin-bottom:6px" }, meta("House rules to roll")),
        segmented(["0", "1", "2", "3"].map(v => ({ value: v, label: v })), g.nChall, v => upd(x => ({ ...x, nChall: v }))),
        h("div", { id: "intensityRow", style: "margin-top:12px" },
          h("div", { style: "margin-bottom:6px" }, meta("Roll intensity")),
          segmented(
            [{ value: "light", label: "Light" }, { value: "standard", label: "Standard" }, { value: "heavy", label: "Heavy" }],
            g.intensity || "standard",
            v => upd(x => ({ ...x, intensity: v }))
          ),
          meta(INTENSITY_HINT[INTENSITY_RANGE[g.intensity] ? g.intensity : "standard"])))),
    h("div", { class: "inline" }, btn("⟳ Roll a run", doRoll, "primary"), undoRollBtn()),
    rolled ? meta("Rolled: " + rolled + ". The rolled house rules are in Run rules (persistent) below, and the active challenges were randomized too.") : null,
    props([
      { label: "Game", value: d.label },
      { label: "Start", value: start.name + " (" + start.role + ")" },
      { label: "Difficulty", value: diff.name },
      { label: "Run rules (persistent)", value: plan().rules.length ? plan().rules.flatMap((r, i) => [i ? ", " : null, typed(r)]) : "None" },
      { label: "Active challenges", value: String(plan().items.length) }
    ]));
}
function typeSelect(typeKey) {
  const sel = h("select", { "aria-label": "Type of custom entry", "data-type": typeKey },
    h("option", { value: "active" }, "Active challenge"),
    h("option", { value: "persistent" }, "Persistent rule"));
  sel.value = drafts[typeKey] === "persistent" ? "persistent" : "active";
  sel.addEventListener("change", () => { drafts[typeKey] = sel.value; });
  return sel;
}

/* ---------- boss action + conflict UI ---------- */
function actionSelect(it, onChange, gm) {
  const names = { defeat: "Kill", escape: "Escape (survive, no fight)", spare: "Do not kill (no drops)" };
  const sel = h("select", { class: "actionsel", "aria-label": "Boss action: " + it.text, "data-action": it.id },
    bossActions(gm || game(), it.ref).map(a => h("option", { value: a }, names[a])));
  sel.value = it.action || "defeat";
  sel.addEventListener("change", () => onChange(it.id, sel.value));
  return sel;
}
/* class chip (from the data) and, for an unavoidable fight under Pacifist-ish, a small note */
function bossMetaLine(gm, it, refs) {
  if (it.kind !== "boss") return null;
  const info = bossInfo(gm, it.ref);
  if (!info) return null;
  return h("div", { class: "actionrow" },
    h("span", { class: "clschip cls-" + info.cls, title: "Boss class from the data: " + info.basis }, info.label),
    it.userSet ? h("span", { class: "clschip manual", title: "You set this action by hand; rules will not change it." }, "set by you") : null,
    info.cls === "required" && it.action === "defeat" && refs.includes("pacifist") ? h("span", { class: "unavoid" }, "unavoidable fight, allowed by rule") : null);
}
function warnBox(c, onFix, onKeep, onUndo) {
  if (c.dismissed) return h("div", { class: "warnkept", "data-conf": c.key }, h("span", null, "Conflict kept: " + c.text), btn("Undo", onUndo, "quiet small", { "aria-label": "Show this conflict again" }));
  return h("div", { class: "warn", role: "alert", "data-conf": c.key },
    h("span", { class: "warnmsg" }, h("b", null, "⚠ Conflict. "), c.text),
    h("span", { class: "warnbtns" },
      [c.fix, c.fix2].filter(Boolean).map(f => btn(f.label, () => onFix(f), "small fixbtn", { "data-fix": f.type })),
      btn("Keep anyway", onKeep, "quiet small keepbtn")));
}
function planConflicts() { const p = plan(); return collectConflicts(game(), gs().start, p.rules, p.items, p.keep, [], true, { diff: gs().diff, ending: gs().ending }); }
function conflictSummary() {
  const open = planConflicts().filter(c => !c.dismissed);
  const rl = planConflicts().filter(c => c.type === "rules" || c.type === "start");
  return h("div", { class: "confsum", id: "conflictSummary" },
    h("div", { class: "confcount" + (open.length ? " has" : "") }, open.length ? "⚠ " + open.length + " conflict" + (open.length === 1 ? "" : "s") + " in this plan" : "✓ No conflicts between your rules and challenges"),
    open.length ? meta("You can still start the run; conflicts are only warnings.") : null,
    rl.map(c => warnBox(c, f => planFix(c, f), () => planKeep(c.key, true), () => planKeep(c.key, false))));
}
/* "Bosses you won't fight": shown inside the card of a rule that forbids optional fights. In a run each boss has a "Fought it" button. */
function wontFightBlock(gm, r, inRun) {
  if (r.kind !== "rule") return null;
  const list = wontFight(gm, r.ref);
  if (!list.length) return null;
  return h("div", { class: "wontfight", "data-wontfight": r.id },
    h("div", { class: "label" }, "Bosses you won't fight"),
    h("ul", { class: "wflist" }, list.map(b => {
      const base = bossBase(gm, b.id);
      const was = r.broken && r.brokenBy === base;
      return h("li", { "data-boss": b.id, class: was ? "fought" : "" },
        h("span", null, base),
        inRun ? (was ? h("span", { class: "foughttag" }, "fought it") : (r.broken ? null : btn("Fought it", () => foughtIt(r.id, base), "small quiet", { "aria-label": "Fought it: " + base + " (breaks " + r.text + ")" }))) : null);
    })),
    meta("Optional bosses are not challenges while this rule is on" + (inRun ? "; if you end up fighting one, press Fought it to mark the rule Broken." : ".") + " Required bosses stay as Defeat challenges."));
}
/* Rules an Ending S cannot live with are locked while that ending can still happen. */
const S_NEEDS = { darce: ["nobooks", "nomagic"], enki: ["nomagic", "noaccess"] };
const sNeeds = (rule, gm, start, diff, ending) => gm === "fh1" && (S_NEEDS[start] || []).includes(rule) && diff === "hard" && (ending === "S" || ending === "random");
/* Why a rule is locked in the picker: the target ending, or an Ending S that Random can still pick, is impossible with it. */
function ruleLock(ref) {
  const g = gs(), random = g.ending === "random", ending = random && sNeeds(ref, game(), g.start, g.diff, g.ending) ? "S" : g.ending;
  const why = banReason(game(), "rule", ref, { diff: g.diff, start: g.start, ending });
  return why ? [random ? "Ending S, which Random can still pick, is impossible with this rule:" : "Ending " + ending + " is impossible with this rule:", " ", why] : null;
}
function secRules() {
  const d = data();
  const rules = plan().rules;
  const dk = "plan:" + game(), tk = "type:" + game();
  let input;
  const add = () => addCustom(dk, tk);
  input = textInput(dk, "Type your own rule or challenge and press Add", add, "Add your own rule or challenge");
  return h("section", { class: "sec", id: "rules" },
    h("h2", null, h("span", { class: "steplabel" }, "2"), "Run rules (persistent)"),
    h("p", { class: "t" }, "Conditions that stay on for the whole run, like No companions or No magic. They have no order. Tick house rules to add them; rolled house rules are added automatically. The colored label beside each rule is its weight in the roll intensity."),
    d.challenges.filter(c => (!c.legacy || planHasRule(c.id)) && !banReason(game(), "rule", c.id, { diff: gs().diff }) && !(c.id === "nomarriage" && planToS())).map(c => {
      const on = planHasRule(c.id), lock = on ? null : ruleLock(c.id); // a rule already on can always be taken off
      return h("div", { class: "row chall" + (lock ? " locked" : "") },
        check(c.name, on, v => toggleRule(c, v), { sw: true, tier: ruleTier(game(), c.id), disabled: !!lock }),
        meta(c.rule),
        lock ? h("div", { class: "meta lockwhy" }, lock) : null);
    }),
    label("Your run rules (" + rules.length + ")"),
    rules.length ? h("ul", { class: "rulelist" }, rulesForDisplay(rules).map(r => h("li", { class: "ruleitem", "data-rule": r.id },
      h("div", null, h("span", { class: "tag " + (r.kind === "rule" ? "rule" : "custom") }, r.kind === "rule" ? "house rule" : "custom rule"), h("span", { class: "ptext" }, typed(r)), r.kind === "rule" ? tierTag(ruleTier(game(), r.ref)) : null, r.detail ? meta(r.detail) : null, wontFightBlock(game(), r, false)),
      h("div", { class: "bossctl" },
        r.kind !== "rule" ? btn("Make active", () => movePlanRule(r.id), "quiet small", { "aria-label": "Make active: " + r.text, title: "Move to active challenges" }) : null,
        btn("Remove", () => removePlanRule(r.id), "quiet small", { "aria-label": "Remove " + r.text }))))) : meta("No run rules yet."),
    h("label", { class: "field" }, h("span", null, "Add your own rule or challenge"),
      h("div", { class: "addline" }, input, typeSelect(tk), btn("Add", add, null, { id: "addCustomBtn" }))),
    meta("Choose Persistent rule for a condition that lasts the whole run, or Active challenge for an objective you complete in order."));
}
/* The objective picker, by kind. Recruits come from the companion list. */
const OBJ_GROUPS = [["Endings", o => !!o.ending], ["Items and feats", o => !o.ending && !o.verb], ["Save someone", o => o.verb === "save"], ["Kill a moonscorched contestant", o => o.verb === "kill"], ["Sacrifice to Gro-goroth", o => o.verb === "sac"], ["Marriage", o => o.verb === "marry"], ["Recruit", () => false]];
function secChallenges() {
  const d = data(), g = gs();
  const items = plan().items;
  const gk = "goal:" + game();
  let ginput;
  const addGoal = () => addPlanText(gk, "goal");
  ginput = textInput(gk, "e.g. Beat a boss, reach an ending", addGoal, "Add an active challenge or goal");
  const refs = activeRuleRefs(plan().rules);
  const pacOn = forbidsOptional(refs);
  const cfs = planConflicts();
  const unfit = (kind, ref) => banReason(game(), kind, ref, { diff: g.diff, start: g.start, ending: g.ending });
  const listed = items.filter(it => !soulOf(it));
  const rows = listed.map((it, idx) => {
    const row = h("div", { class: "planitem", "data-plan": it.id },
      h("div", { class: "spread" },
        h("div", { style: "display:flex;gap:6px;align-items:flex-start;min-width:0" },
          h("span", { class: "handle", title: "Drag to reorder", "aria-hidden": "true" }, "⠿"),
          h("span", { class: "pnum" }, (idx + 1) + "."),
          h("div", { class: "pbody" }, h("span", { class: "tag " + it.kind }, it.kind), h("span", { class: "ptext" }, typed(it)), it.cond ? h("div", { class: "goalcond" }, it.cond) : null, it.detail ? meta(it.detail) : null,
            isRoute(it) ? h("div", { class: "required" }, "Required for " + FH1_NAMES[g.start] + "'s Ending S. It cannot be removed.") : null,
            it.kind === "boss" && it.action ? h("div", { class: "actionrow" }, h("label", { class: "actlbl" }, "Action ", actionSelect(it, setPlanAction))) : null,
            bossMetaLine(game(), it, refs),
            cfs.filter(c => c.itemId === it.id).map(c => warnBox(c, f => planFix(c, f), () => planKeep(c.key, true), () => planKeep(c.key, false))))),
        h("div", { class: "bossctl" },
          btn("▲ Up", () => movePlanItem(it.id, -1), "quiet small", { disabled: idx === 0, "aria-label": "Move " + it.text + " up" }),
          btn("▼ Down", () => movePlanItem(it.id, 1), "quiet small", { disabled: idx === listed.length - 1, "aria-label": "Move " + it.text + " down" }),
          it.kind !== "boss" && !isRoute(it) ? btn("Make persistent", () => movePlanItemToRules(it.id), "quiet small", { "aria-label": "Make persistent: " + it.text, title: "Move to run rules" }) : null,
          isRoute(it) ? null : btn("Remove", () => removePlanItem(it.id), "quiet small", { "aria-label": "Remove " + it.text }))));
    makeDraggable(row, "plan", it.id, dropPlanItem);
    return row;
  });
  return h("section", { class: "sec", id: "challenges" },
    h("h2", null, h("span", { class: "steplabel" }, "3"), "Active challenges"),
    h("p", { class: "t" }, "Things you complete during the run, like killing a boss or reaching an ending. Put them in the order you want to tackle them: drag by the handle or use Up/Down."),
    soulBoard(items, false, () => updPlan(p => ({ ...p, items: drawSoulChallenges(p.items, activeRuleRefs(p.rules)) }))),
    items.length ? rows : meta("No active challenges yet. Add a goal, a boss goal, or your own challenge in step 2."),
    h("label", { class: "field" }, h("span", null, "Add a goal"), h("div", { class: "addline" }, ginput, btn("Add", addGoal))),
    label("Boss goals (" + d.label + ")"),
    meta("Each boss goal has an action. Kill works for any boss. Do not kill (no drops) is for optional bosses, and Escape replaces it for the ones you can outrun."),
    pacOn ? meta("With Pacifist-ish on, optional bosses are not challenges: they are in the rule's \"Bosses you won't fight\" list.") : null,
    h("div", { class: "chips" }, g.bossOrder.map(id => d.bosses.find(b => b.id === id)).filter(Boolean).map(b => {
      const on = planHas("boss", b.id);
      const viaRule = pacOn && isOptionalBoss(game(), b.id), why = unfit("boss", b.id);
      return btn((on ? "✓ " : "+ ") + (viaRule ? "Escape " : "") + bossBase(game(), b.id), () => toggleBossGoal(b, !on), "small" + (on ? " primary" : why ? " unfit" : ""), { "aria-pressed": String(on), "data-boss": b.id, title: why ? "Does not fit this plan: " + why : viaRule ? "Optional boss: already in the Pacifist-ish list. This adds an Escape challenge." : "" });
    })),
    label("Objectives (" + d.label + ")"),
    meta(pacOn ? "★ marks goals that fit Pacifist-ish: no fight needed." : null, pacOn ? " " : null, "Dashed goals do not fit the current difficulty, character or ending. Hover one, or add it, to see why."),
    h("div", { id: "objChips" }, OBJ_GROUPS.map(([title, test]) => {
      const list = objectivesFor(game()).filter(o => test(o) && !o.legacy && !o.step && (!o.onlyStart || o.onlyStart === g.start) && !(o.verb === "marry" && planToS()));
      const chips = title === "Recruit" ? d.companions.filter(c => !CONTESTANTS.includes(c.id)).map(c => {
        const on = planHas("recruit", c.id), why = !on && unfit("recruit", c.id), sug = pacOn && !on && !why;
        return btn((on ? "✓ " : sug ? "★ " : "+ ") + "Recruit " + recruitName(c), () => toggleRecruit(c, !on), "small" + (on ? " primary" : why ? " unfit" : sug ? " suggested" : ""), { "aria-pressed": String(on), "data-recruit": c.id, title: why ? "Does not fit this plan: " + why : null, "aria-label": "Recruit goal: " + recruitName(c) });
      }) : list.map(o => {
        const on = planHas("objective", o.id), why = !on && unfit("objective", o.id), sug = pacOn && !o.combat && !on && !why;
        return btn((on ? "✓ " : sug ? "★ " : "+ ") + o.title, () => toggleObjective(o, !on), "small" + (on ? " primary" : why ? " unfit" : sug ? " suggested" : ""), { "aria-pressed": String(on), "data-obj": o.id, title: why ? "Does not fit this plan: " + why : "Source: " + o.where + (o.combat ? ". The data says this route needs kills: " + o.combat : "") });
      });
      return chips.length ? [h("div", { class: "chiphead" }, title), h("div", { class: "chips" }, chips)] : null;
    })),
    h("div", { class: "inline" }, btn("⇄ Shuffle challenges", shuffleChallenges, "small", { id: "shuffleBtn", title: "Randomize the active challenges; your own challenges and boss goals you set by hand stay" }),
      undoRollBtn(),
      btn("Add all bosses that fit", addBossesInPriorityOrder, "small", { title: "Adds, in the order above, every boss that fits this difficulty, target ending and rules" }),
      items.length ? btn("Clear active challenges", () => { if (confirm(tr("Clear the active challenges for " + d.label + "?"))) updPlan(p => ({ ...p, items: [] })); }, "quiet small") : null));
}
function secStart() {
  const d = data(), g = gs();
  const locked = !!S.active;
  const nr = plan().rules.length, ni = plan().items.length;
  return h("section", { class: "sec", id: "order" },
    h("h2", null, h("span", { class: "steplabel" }, "4"), "Start the run"),
    notes("run", "Plan notes for this run (saved to history when the run ends)", "Plan, route, ideas"),
    conflictSummary(),
    h("div", { class: "row", id: "randStartRow" }, check("Randomize active challenges on start", g.randStart === true, v => upd(x => ({ ...x, randStart: v })), { sw: true })),
    meta("Off: the run starts with exactly what is on screen. On: Start Run first draws a new set that fits the difficulty, target ending and rules. The roll intensity in step 1 sets how many; with Ending S it is the whole route plus 1 to 3 extras. Your own challenges stay."),
    h("div", { class: "startbar" },
      btn("▶ Start Run", startRun, "primary big", { disabled: locked, id: "startRunBtn" }),
      btn("Copy plan link", copyShareLink, null, { id: "shareBtn" }),
      meta(locked ? "A run is already in progress." : "Locks this plan into the active-run view: " + d.label + ", " + (d.starts.find(s => s.id === g.start) || d.starts[0]).name + ", " + (d.diffs.find(x => x.id === g.diff) || d.diffs[0]).name + ", " + nr + " persistent rule" + (nr === 1 ? "" : "s") + ", " + ni + " active challenge" + (ni === 1 ? "" : "s") + ".")));
}

/* ---------- reference content (secondary, collapsible) ---------- */
function refBlock(id, title, count, body) {
  const key = "ref:" + id;
  return h("details", { class: "ref", id, open: !!drafts[key], ontoggle: function (e) { drafts[key] = e.target.open; } },
    h("summary", null, title, count ? h("span", { class: "count" }, count) : null),
    h("div", { class: "refbody" }, body));
}
function refStart() {
  const d = data(), g = gs();
  const start = d.starts.find(s => s.id === g.start) || d.starts[0];
  return refBlock("start", "Start: " + start.name, start.role, [
    props([
      { label: "Soul", value: start.soul },
      { label: "Gear and stats", value: start.gear },
      { label: "Limits", value: start.limits },
      { label: "If you skip the intro", value: start.skipGain },
      { label: "Intro picks and notes", value: start.picks }
    ]),
    notes("start-perm", "Permanent notes about " + start.name + " (kept across runs)", "Builds that worked, mistakes to avoid"),
    h("details", { class: "glance", open: !!drafts["glance:" + game()], ontoggle: function (e) { drafts["glance:" + game()] = e.target.open; } },
      h("summary", null, "All starts at a glance"),
      h("div", { class: "tablewrap" }, h("table", null,
        h("thead", null, h("tr", null, ["Start", "Role", "Soul", "Skipped intro gives"].map(c => h("th", null, c)))),
        h("tbody", null, d.starts.map(s => {
          const skip = tr(s.skipGain).replace(/^(?:Skipping(?: the history)? gives (?:a |an )?|Pular(?: a história)? dá (?:um |uma )?)/i, "");
          return h("tr", null, [s.name, s.role, s.soul, raw(skip.charAt(0).toUpperCase() + skip.slice(1))].map(c => h("td", null, c)));
        })))))
  ]);
}
const WIKI_DIFF = {
  fh1: "https://fearandhunger.wiki.gg/wiki/Difficulty_Settings_F%26H1",
  fh2: "https://fearandhunger.wiki.gg/wiki/Difficulty_Settings_F%26H2"
};
function refDiff() {
  const d = data(), g = gs();
  const diff = d.diffs.find(x => x.id === g.diff) || d.diffs[0];
  return refBlock("difficulty", "Difficulty: " + diff.name, null, [
    h("p", { class: "t" }, diff.blurb),
    diff.mods && diff.mods.length ? h("ul", { class: "refmods" }, diff.mods.map(m => h("li", null, m))) : null,
    h("div", { class: "inline", style: "margin-top:10px" },
      h("a", { class: "btn small", href: WIKI_DIFF[game()], target: "_blank", rel: "noopener noreferrer" }, "Open difficulty guide on wiki"))
  ]);
}
const histFilter = { game: "all", start: "all", diff: "all", outcome: "all", q: "" };
const histStartName = x => ((x && x.start) || "").replace(/\s*\(.*\)$/, "").trim();
function histSearchBlob(x) {
  const parts = [
    x.date, x.start, x.diff, x.ending, x.note,
    DATA[x.game] ? DATA[x.game].label : x.game
  ];
  if (Array.isArray(x.party)) parts.push(...x.party);
  if (Array.isArray(x.rules)) x.rules.forEach(r => parts.push(r && r.text, r && r.text ? tr(r.text) : ""));
  if (Array.isArray(x.results)) x.results.forEach(r => parts.push(r && r.text, r && r.text ? tr(r.text) : ""));
  else if (Array.isArray(x.challenges)) parts.push(...x.challenges);
  return parts.filter(Boolean).join("\n").toLowerCase();
}
function histMatches(x, f) {
  if (f.game !== "all" && x.game !== f.game) return false;
  if (f.start !== "all" && histStartName(x) !== f.start) return false;
  if (f.diff !== "all" && (x.diff || "") !== f.diff) return false;
  if (f.outcome !== "all" && (x.outcome || "") !== f.outcome) return false;
  const q = (f.q || "").trim().toLowerCase();
  if (q && !histSearchBlob(x).includes(q)) return false;
  return true;
}
function historyStats(list) {
  let wins = 0, deaths = 0, abandoned = 0, chDone = 0, chTotal = 0, rKept = 0, rTotal = 0;
  const counts = {};
  for (const x of list) {
    if (x.outcome === "win") wins++;
    else if (x.outcome === "death") deaths++;
    else if (x.outcome === "abandoned") abandoned++;
    if (Array.isArray(x.results)) {
      for (const r of x.results) { chTotal++; if (r && r.status === "done") chDone++; }
    }
    if (Array.isArray(x.rules)) {
      for (const r of x.rules) { rTotal++; if (r && !r.broken) rKept++; }
    }
    const name = histStartName(x);
    if (name) counts[name] = (counts[name] || 0) + 1;
  }
  let topStart = "", topCount = 0;
  for (const k of Object.keys(counts)) {
    if (counts[k] > topCount) { topStart = k; topCount = counts[k]; }
  }
  const known = wins + deaths + abandoned;
  return {
    total: list.length,
    wins, deaths, abandoned,
    winPct: known ? Math.round(wins / known * 100) : null,
    chDone, chTotal, chPct: chTotal ? Math.round(chDone / chTotal * 100) : null,
    rKept, rTotal, rPct: rTotal ? Math.round(rKept / rTotal * 100) : null,
    topStart, topCount
  };
}
function histStartRef(x) {
  if (x && x.snap && x.snap.own) return x.snap.own;
  const d = x && DATA[x.game];
  if (!d) return null;
  const base = histStartName(x);
  const hit = d.starts.find(s => x.start === s.name + " (" + s.role + ")" || base === s.name);
  return hit ? hit.id : null;
}
const HIST_ICONS = {
  search: '<circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/>',
  link: '<path d="M6.5 9.5a3.5 3.5 0 0 0 5 0l2-2a3.5 3.5 0 0 0-5-5l-1 1"/><path d="M9.5 6.5a3.5 3.5 0 0 0-5 0l-2 2a3.5 3.5 0 0 0 5 5l1-1"/>',
  card: '<rect x="1.75" y="2.75" width="12.5" height="10.5" rx="1.2"/><path d="M1.75 6.25h12.5M5 9.5h3.5"/>',
  win: '<path d="M3 8.5 6.5 12 13 4.5"/>',
  death: '<path d="M4 4l8 8M12 4l-8 8"/>',
  abandoned: '<path d="M3.5 8h9"/>',
  chevron: '<path d="M4 6l4 4 4-4"/>'
};
function histSvg(kind) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = DOC.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 16 16");
  svg.setAttribute("width", "14");
  svg.setAttribute("height", "14");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.6");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("class", "hist-ico");
  svg.innerHTML = HIST_ICONS[kind] || "";
  return svg;
}
function partyChipClass(rawParty) {
  const m = /\(([^()]+)\)$/.exec(rawParty || "");
  if (!m) return "is-with";
  const f = m[1].toLowerCase();
  if (f === "died" || f === "sacrificed" || f === "moonscorched") return "is-lost";
  if (f === "married") return "is-married";
  return "is-away";
}
function histChallengesBlock(x, openAll) {
  if (Array.isArray(x.results)) {
    if (!x.results.length) return h("span", { class: "meta" }, "No active challenges.");
    const stText = r => r.status === "done" ? "Done" : r.status === "failed" ? "Failed" : "Open";
    const renderItem = (r, idx) => h("li", { class: "hist-ch-item is-" + (r.status || "open") },
      h("span", { class: "hist-ch-num" }, (idx + 1) + "."),
      h("span", { class: "hist-ch-text" }, typed(r)),
      h("span", { class: "hist-ch-tag is-" + (r.status || "open") },
        r.action ? [h("span", { class: "hist-ch-act" }, r.action), " · "] : null,
        stText(r)));
    if (x.results.length <= 5 || openAll) {
      return h("ol", { class: "hist-ch-list" }, x.results.map((r, i) => renderItem(r, i)));
    }
    return [
      h("ol", { class: "hist-ch-list" }, x.results.slice(0, 4).map((r, i) => renderItem(r, i))),
      h("details", { class: "h-more" },
        h("summary", null, histSvg("chevron"), h("span", null, tr("Show all") + " (" + x.results.length + ")")),
        h("ol", { class: "hist-ch-list", start: "5" }, x.results.slice(4).map((r, i) => renderItem(r, i + 4))))
    ];
  }
  if (x.rules) return h("span", { class: "meta" }, "No active challenges.");
  return Array.isArray(x.challenges) && x.challenges.length > 0 ? h("p", { class: "meta" }, x.challenges.join(", ")) : h("span", { class: "meta" }, "No active challenges.");
}
function historyList(rows) {
  const list = rows || S.history;
  const outcomeLabel = { win: "Win / ending", death: "Death", abandoned: "Abandoned" };
  const openAll = histFilter.q.trim() !== "";
  return h("div", { class: "hist-list" }, list.slice().reverse().map(x => {
    const base = histStartName(x);
    const ref = histStartRef(x);
    const gm = DATA[x.game] ? x.game : "fh2";
    const gameLabel = DATA[x.game] ? DATA[x.game].label : (x.game || "—");
    const chTot = Array.isArray(x.results) ? x.results.length : 0;
    const chDone = chTot ? x.results.filter(r => r.status === "done").length : 0;
    const chFail = chTot ? x.results.filter(r => r.status === "failed").length : 0;
    const rKept = Array.isArray(x.rules) ? x.rules.filter(r => !r.broken).length : 0;
    const rTot = Array.isArray(x.rules) ? x.rules.length : 0;
    const rulesNode = x.rules ? (rTot
      ? h("ul", { class: "hist-rule-list" }, x.rules.map(r =>
        h("li", { class: "hist-rule-item " + (r.broken ? "is-broken" : "is-kept") },
          h("span", { class: "hist-rule-text" }, typed(r)),
          h("span", { class: "hist-rule-state " + (r.broken ? "is-broken" : "is-kept") },
            r.broken
              ? ["Broken", r.brokenAt ? " · " + r.brokenAt : "", r.brokenBy ? [" · ", tr("fought"), " ", r.brokenBy] : r.brokenReason ? [" · ", raw(r.brokenReason)] : ""]
              : "Kept"))))
      : h("span", { class: "meta" }, "None")) : h("span", { class: "meta" }, "—");
    const partyNode = x.party ? (x.party.length
      ? h("div", { class: "hist-party" }, x.party.map((p, i) => histKilled(x, i)
        ? h("span", { class: "hist-party-chip is-lost" }, p, " · ", "I killed them")
        : h("span", { class: "hist-party-chip " + partyChipClass(p) }, p)))
      : h("span", { class: "meta" }, "Nobody.")) : h("span", { class: "meta" }, "—");
    const metaParts = [h("span", { class: "hist-game" }, gameLabel)];
    if (x.diff) metaParts.push(h("span", { class: "hist-sep", "aria-hidden": "true" }, "·"), h("span", { class: "hist-diff" }, x.diff));
    if (x.date) metaParts.push(h("span", { class: "hist-sep", "aria-hidden": "true" }, "·"), h("span", { class: "hist-date" }, x.date));
    const xDeaths = histDeathCount(x);
    if (xDeaths > 0) metaParts.push(h("span", { class: "hist-sep", "aria-hidden": "true" }, "·"), h("span", { class: "hist-deaths" }, raw(xDeaths + " " + tr(xDeaths === 1 ? "death / reset" : "deaths / resets"))));
    return h("article", { class: "hist-entry" + (x.outcome ? " is-" + x.outcome : ""), "data-hist": x.id },
      h("header", { class: "hist-entry-head" },
        h("div", { class: "hist-id" },
          portrait(gm, ref, base || "?", "hist-face"),
          h("div", { class: "hist-id-info" },
            h("div", { class: "hist-start-name" }, x.start || "—"),
            h("div", { class: "hist-meta-line" }, metaParts))),
        h("div", { class: "hist-head-right" },
          x.outcome && outcomeLabel[x.outcome]
            ? h("span", { class: "hist-outcome is-" + x.outcome },
              histSvg(x.outcome),
              h("span", null, outcomeLabel[x.outcome], x.ending ? [": ", h("strong", null, raw(x.ending))] : null))
            : null,
          h("div", { class: "hist-actions" },
            x.snap ? btn([histSvg("link"), "Copy run link"], () => shareRun(x.snap, x.note), "small hist-act-btn") : null,
            btn([histSvg("card"), "Save card (PNG)"], () => openRunCard(x), "small hist-act-btn"),
            btn("Delete", () => { if (confirm(tr("Delete this run from the history? This cannot be undone."))) { syncLatest(); S.history = S.history.filter(y => y.id !== x.id); save(); render(); toast("Run deleted."); } }, "quiet small", { "aria-label": "Delete run: " + x.start + (x.date ? ", " + x.date : "") })))),
      h("div", { class: "hist-details" },
        h("div", { class: "hist-panel h-active" },
          h("div", { class: "hist-panel-head" },
            h("h3", { class: "hist-lbl" }, "Active challenges"),
            chTot ? h("div", { class: "hist-tally-wrap" },
              h("span", { class: "hist-tally" + (chDone === chTot ? " is-done" : "") }, chDone + "/" + chTot + " " + tr("done")),
              h("span", { class: "hist-bar", "aria-hidden": "true" },
                chDone ? h("span", { class: "d", style: "width:" + (chDone / chTot * 100) + "%" }) : null,
                chFail ? h("span", { class: "f", style: "width:" + (chFail / chTot * 100) + "%" }) : null)) : null),
          histChallengesBlock(x, openAll)),
        h("div", { class: "hist-side" },
          h("div", { class: "hist-panel h-rules" },
            h("div", { class: "hist-panel-head" },
              h("h3", { class: "hist-lbl" }, "Run rules (persistent)"),
              rTot ? h("span", { class: "hist-tally " + (rKept === rTot ? "is-done" : "is-broken") }, "Kept " + rKept + "/" + rTot) : null),
            rulesNode),
          h("div", { class: "hist-panel h-party" },
            h("div", { class: "hist-panel-head" },
              h("h3", { class: "hist-lbl" }, "Party"),
              x.party && x.party.length ? h("span", { class: "hist-tally" }, String(x.party.length)) : null),
            partyNode),
          x.note ? h("div", { class: "hist-panel h-note" },
            h("div", { class: "hist-panel-head" }, h("h3", { class: "hist-lbl" }, "Notes")),
            h("div", { class: "h-note-body" }, raw(x.note))) : null)));
  }));
}
function secHistory() {
  if (S.history.length === 0) return null;
  const byGame = histFilter.game === "all" ? S.history : S.history.filter(x => x.game === histFilter.game);
  const starts = Array.from(new Set(byGame.map(histStartName).filter(Boolean))).sort((a, b) => a.localeCompare(b));
  const diffs = Array.from(new Set(byGame.map(x => x.diff).filter(Boolean))).sort((a, b) => a.localeCompare(b));
  if (histFilter.start !== "all" && !starts.includes(histFilter.start)) histFilter.start = "all";
  if (histFilter.diff !== "all" && !diffs.includes(histFilter.diff)) histFilter.diff = "all";
  const rows = S.history.filter(x => histMatches(x, histFilter));
  const st = historyStats(rows);
  const hasFilter = histFilter.game !== "all" || histFilter.start !== "all" || histFilter.diff !== "all" || histFilter.outcome !== "all" || histFilter.q.trim() !== "";
  const clearFilters = () => {
    histFilter.game = "all"; histFilter.start = "all"; histFilter.diff = "all"; histFilter.outcome = "all"; histFilter.q = "";
    render();
  };
  const outcomeSummary = [
    st.wins ? st.wins + " " + tr(st.wins === 1 ? "win" : "wins") : "",
    st.deaths ? st.deaths + " " + tr(st.deaths === 1 ? "death" : "deaths") : "",
    st.abandoned ? st.abandoned + " " + (LANG === "pt" ? (st.abandoned === 1 ? "abandonada" : "abandonadas") : "abandoned") : ""
  ].filter(Boolean).join(" · ") || "—";
  const statCard = (lbl, val, sub, pct) => h("div", { class: "hist-stat" },
    h("div", { class: "hist-stat-lbl" }, lbl),
    h("div", { class: "hist-stat-val" }, raw(String(val))),
    sub ? h("div", { class: "hist-stat-sub" }, raw(sub)) : null,
    pct !== null && pct !== undefined
      ? h("div", { class: "hist-stat-bar", "aria-hidden": "true" }, h("span", { class: "hist-stat-fill", style: "width:" + pct + "%" }))
      : null);
  const statsBar = h("div", { class: "hist-stats" },
    statCard("Win rate", st.winPct !== null ? st.winPct + "%" : "—", st.total + " " + tr(st.total === 1 ? "run" : "runs") + (outcomeSummary !== "—" ? " · " + outcomeSummary : ""), st.winPct),
    statCard("Challenges done", st.chTotal ? st.chDone + "/" + st.chTotal : "—", st.chPct !== null ? st.chPct + "%" : "", st.chPct),
    statCard("Rules kept", st.rTotal ? st.rKept + "/" + st.rTotal : "—", st.rPct !== null ? st.rPct + "%" : "", st.rPct),
    statCard("Most played", st.topStart || "—", st.topCount ? st.topCount + " " + tr(st.topCount === 1 ? "run" : "runs") : "", null));

  const mkSel = (id, label, val, opts, onChange) => {
    const sel = h("select", { id, "aria-label": label }, opts.map(([v, t]) => h("option", { value: v, selected: val === v ? true : null }, t)));
    sel.value = val;
    sel.addEventListener("change", () => { onChange(sel.value); render(); });
    return sel;
  };
  const searchInp = h("input", {
    type: "search", id: "histSearch",
    placeholder: "Search notes, rules, challenges...", "aria-label": "Search notes, rules, challenges..."
  });
  searchInp.value = histFilter.q;
  searchInp.addEventListener("input", () => { histFilter.q = searchInp.value; render(); });
  const toolbar = h("div", { class: "hist-toolbar" },
    h("div", { class: "hist-search-row" },
      h("div", { class: "hist-search-wrap" }, histSvg("search"), searchInp),
      hasFilter ? btn("Clear filters", clearFilters, "small hist-clear-filters") : null),
    h("div", { class: "hist-filters" },
      mkSel("histGame", "Game", histFilter.game, [["all", "All games"], ["fh1", DATA.fh1.label], ["fh2", DATA.fh2.label]], v => { histFilter.game = v; }),
      mkSel("histStart", "Start", histFilter.start, [["all", "All characters"], ...starts.map(s => [s, raw(s)])], v => { histFilter.start = v; }),
      mkSel("histDiff", "Difficulty", histFilter.diff, [["all", "All difficulties"], ...diffs.map(d => [d, raw(d)])], v => { histFilter.diff = v; }),
      mkSel("histOutcome", "Outcome", histFilter.outcome, [["all", "All outcomes"], ["win", "Win / ending"], ["death", "Death"], ["abandoned", "Abandoned"]], v => { histFilter.outcome = v; })));
  const countText = hasFilter
    ? rows.length + " " + tr("of") + " " + S.history.length + " " + tr(S.history.length === 1 ? "run" : "runs")
    : S.history.length + " " + tr(S.history.length === 1 ? "run" : "runs");

  return h("section", { class: "sec", id: "history" },
    h("div", { class: "hist-head" },
      h("h2", null, "Run history"),
      h("span", { class: "hist-count" }, countText)),
    statsBar,
    toolbar,
    rows.length
      ? historyList(rows)
      : h("div", { class: "hist-empty", role: "status" },
        h("p", { class: "meta" }, "No runs match these filters."),
        hasFilter ? btn("Clear filters", clearFilters, "small") : null),
    h("div", { class: "hist-foot" },
      btn("Clear history", () => { if (confirm(tr("Clear the run history?"))) { S = { ...S, history: [] }; save(); render(); } }, "quiet small")));
}
function footerSources() {
  return h("footer", { class: "src" },
    h("div", null, "Sources"),
    h("ul", null, SOURCES.map(u => h("li", null, h("a", { href: u, target: "_blank", rel: "noopener noreferrer" }, u)))));
}

const TOC_PLAN = [["1. Game, start and difficulty", "setup"], ["2. Run rules (persistent)", "rules"], ["3. Active challenges", "challenges"], ["4. Start the run", "order"]];
const TOC_REF = [["Start", "start"], ["Difficulty", "difficulty"]];

function planningView() {
  const a = S.active;
  return [
    a ? h("div", { class: "runbanner" }, h("span", null, "A run is in progress: " + DATA[a.game].label + ", " + a.start + ", " + a.diff + "."), btn("Back to active run", () => { viewPlan = false; render(); window.scrollTo(0, 0); }, "primary")) : null,
    secSetup(), secRules(), secChallenges(), secStart(),
    h("h3", { class: "refhead" }, "Reference (" + data().label + ")"),
    refStart(), refDiff(),
    secHistory(),
    null
  ];
}

/* ======================= active run view ======================= */
/* Saved while typing, without redrawing, so a click right after typing is not swallowed. */
function nameField(entry, type) {
  const input = h("input", { type: "text", class: "allyname", maxlength: "24", "aria-label": "Name of " + type, placeholder: "Give it a name", "data-draft": "ally:" + entry.id });
  input.value = entry.name;
  input.addEventListener("input", () => {
    const name = input.value.trim() || type;
    updActive(x => ({ ...x, party: x.party.map(p => p.id === entry.id ? { ...p, name } : p) }), false);
    const label = document.querySelector("#tile-" + CSS.escape(entry.id) + " .tname"); // no redraw here, so the tile is updated by hand
    if (label) label.textContent = name;
  });
  return h("div", null, input, meta(type));
}
function validFatesFor(a, person, cur, joined) {
  const diffId = (DATA[a.game].diffs.find(x => x.name === a.diff) || {}).id;
  const partners = PARTNERS[ownRef(a)] || [];
  const recruited = joined !== false;
  return FATES[a.game].filter(([f]) => {
    if (!person.joins && ["with", "left", "sacrificed", "married"].includes(f)) return false;
    /* Post-recruitment fates only appear once a recruitable companion has actually joined the party */
    if (person.joins && !recruited && ["left", "train", "bop", "sacrificed", "married"].includes(f) && cur !== f) return false;
    if (diffId === "maso" && ["train", "bop"].includes(f) && cur !== f) return false;
    /* August, Pav and summoned allies have no moonscorched form */
    if (f === "moonscorched" && person.ref && !MOON_FORMS[person.ref]) return false;
    if (f === "met") return cur === "met"; // no longer offered; only kept for runs saved with it
    if (f === "train" && ["caligura", "august"].includes(person.ref)) return false;
    if (f === "bop" && ["caligura", "august", "pav"].includes(person.ref)) return false;
    if (f === "sacrificed" && a.game === "fh1") return !person.ref || SACRIFICEABLE.includes(person.ref);
    if (f === "married") return !a.items.some(i => /^endS_/.test(i.ref || "")) && (!person.ref || partners.includes(person.ref));
    return true;
  });
}
const defaultFateFor = (r, diffId) => r.joins ? "with" : (diffId === "maso" ? (["august", "pav"].includes(r.ref) ? "dead" : "moonscorched") : r.ref === "caligura" ? "moonscorched" : r.ref === "august" ? "dead" : "train"); // neither waits at the train: Caligura turns (Monster), August has no form so he only dies
/* Everyone outside the party, grouped for the run screen. Empty groups are left out. */
const PARTY_BANDS = {
  fh1: [["left", "Left behind", "", ["left"]], ["ritual", "Ritual circle", "", ["sacrificed", "married"]], ["dead", "Dead", "dead", ["dead"]]],
  fh2: [["away", "Alive, not with you", "", ["train", "bop", "met"]], ["moonscorched", "Moonscorched", "moon", ["moonscorched"]], ["dead", "Dead", "dead", ["dead", "sacrificed"]]]
};
/* A taken soul means they are dead. The state stays moonscorched so the card keeps the transformed art. */
const slain = p => p.state === "moonscorched" && p.soul === true;
const fateClass = p => "is-" + p.state + (slain(p) ? " is-slain" : "");
function partyBands(game, party) {
  return PARTY_BANDS[game]
    .map(([key, title, tone, states]) => ({ key, title, tone, people: party.filter(p => states.includes(slain(p) ? "dead" : p.state)) }))
    .filter(b => b.people.length);
}
/* Termina: available for tracked contestants who are away (1-click kill -> dead + soul), moonscorched, or dead */
function soulBtn(a, person, entry) {
  const diffId = (DATA[a.game].diffs.find(x => x.name === a.diff) || {}).id;
  if (a.game !== "fh2" || !TERMINA_SOULS[person.ref] || person.ref === ownRef(a) || !SOUL_BTN_STATES.includes(entry.state) || soulImpossible(person.ref, diffId)) return null;
  const got = entry.soul === true;
  return btn(got ? "I killed them ✓" : "I killed them", () => toggleSoul(entry), "small fate soulbtn" + (got ? " on" : ""), { "aria-pressed": String(got), title: soulName(person.ref) });
}
/* Jump from a Termina soul chip directly to that contestant's card or action menu. */
function focusSoulPerson(ref) {
  const a = S.active;
  if (!a) return;
  const entry = a.party.find(p => p.ref === ref);
  if (entry) {
    openRest = null;
    openMember = entry.state === "with" ? null : entry.id;
    render();
    const el = document.querySelector(entry.state === "with" ? '[data-party="' + CSS.escape(entry.id) + '"]' : "#tile-" + CSS.escape(entry.id));
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  } else {
    openMember = null;
    openRest = ref;
    render();
    const el = document.querySelector('#party .restpanel, #party [data-rest-tile="' + CSS.escape(ref) + '"]');
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}
/* Who in Termina has given their soul so far. Pav and August are crossed out in Masochist, where they start dead. */
function soulList(a, diffId) {
  const got = soulsGot(a), own = ownRef(a);
  return h("div", { class: "soullist" },
    h("h3", null, tr("Souls") + " (" + got.length + " " + tr("of") + " " + Object.keys(TERMINA_SOULS).length + ")"),
    meta("Kill them yourself, in their moonscorched form or before they turn, and mark it on their card. Your own start already counts. A doppelgänger gives nothing."),
    h("div", { class: "soulchips" }, Object.keys(TERMINA_SOULS).map(ref => {
      const isOwn = ref === own, none = soulImpossible(ref, diffId), has = got.includes(ref);
      const person = PEOPLE.find(p => p[0] === ref);
      const pname = person ? person[1] : "August";
      const tone = soulTone(ref);
      const art = h("span", { class: "soulart" + (tone === "pale" ? " pale" : "") },
        h("img", { class: tone, src: assetUrl(soulFile(ref)), alt: "", loading: DOC === document ? "lazy" : null }));
      const inner = [
        has ? h("span", { class: "soulmark", "aria-hidden": "true" }, raw("✓")) : null,
        art,
        h("span", { class: "soultxt" },
          h("span", { class: "soulname" }, raw(TERMINA_SOULS[ref])),
          h("small", null, raw(pname)))
      ];
      if (!isOwn && !none) {
        return h("button", {
          type: "button",
          class: "soulchip" + (has ? " got" : ""),
          "data-soul": ref,
          title: tr("Open {name}").replace("{name}", pname),
          "aria-label": TERMINA_SOULS[ref] + " (" + pname + ")" + (has ? " ✓" : ""),
          onclick: () => focusSoulPerson(ref)
        }, inner);
      }
      return h("span", {
        class: "soulchip" + (has ? " got" : "") + (isOwn ? " own" : "") + (none ? " none" : ""),
        "data-soul": ref,
        title: none ? "Not possible in this mode: they start dead and cannot be fought." : isOwn ? "Your starting soul" : null
      }, inner);
    })));
}
function personCard(a, person, entry, cfs, warn) {
  const goals = a.items.filter(it => (it.kind === "objective" && (findObjective(a.game, it.ref) || {}).person === person.ref) || (it.kind === "recruit" && it.ref === person.ref));
  const fates = validFatesFor(a, person, entry.state, entry.joined);
  return h("article", { class: "person " + fateClass(entry), "data-party": entry.id },
    portrait(a.game, person.ref, person.name, null, entry.state),
    h("div", { class: "pinfo" },
      SUMMON_ALLY.includes(person.ref) ? nameField(entry, person.name) : h("h4", null, person.ref ? person.name : raw(person.name)),
      goals.map(g => h("div", { class: "goalnote " + g.status }, "Goal: " + g.text)),
      h("div", { class: "fates", role: "group", "aria-label": "Where is " + person.name },
        fates.map(([v, label]) => btn(v === "with" && entry.joined === false ? "Recruited" : trFor(person.ref, label), () => setFate(entry, v), "small fate" + (entry.state === v ? " on" : ""), { "aria-pressed": String(entry.state === v) })),
        soulBtn(a, person, entry),
        btn("Clear", () => setFate(entry, null), "quiet small", { "aria-label": "Clear " + person.name })),
      cfs.filter(c => c.memberId === entry.id).map(warn)));
}
function restCard(a, r, diffId) {
  const goals = a.items.filter(it => (it.kind === "objective" && (findObjective(a.game, it.ref) || {}).person === r.ref) || (it.kind === "recruit" && it.ref === r.ref));
  const fates = validFatesFor(a, r, null, false);
  const canKill = a.game === "fh2" && !!TERMINA_SOULS[r.ref] && r.ref !== ownRef(a) && !soulImpossible(r.ref, diffId);
  return h("article", { class: "person", "data-rest": r.ref },
    portrait(a.game, r.ref, r.name),
    h("div", { class: "pinfo" },
      h("h4", null, r.name),
      r.barred ? meta(r.barred) : null,
      goals.map(g => h("div", { class: "goalnote " + g.status }, "Goal: " + g.text)),
      h("div", { class: "fates", role: "group", "aria-label": "Mark " + r.name },
        fates.map(([v, label]) => btn(v === "with" ? "Recruited" : trFor(r.ref, label), () => setFate(r, v), "small fate")),
        canKill ? btn("I killed them", () => setFate(r, "dead", { soul: true }), "small fate soulbtn", { title: soulName(r.ref) }) : null)));
}
function rosterBoard(a, cfs, warn) {
  const own = ownRef(a);
  const diffId = (DATA[a.game].diffs.find(x => x.name === a.diff) || {}).id;
  const roster = rosterFor(a.game, own).map(r => banReason(a.game, "recruit", r.ref, { diff: diffId }) ? { ...r, joins: false, barred: banReason(a.game, "recruit", r.ref, { diff: diffId }) } : r);
  const personOf = e => roster.find(r => r.ref === e.ref) || { ref: e.ref, name: e.name, joins: true };
  const party = a.party.filter(p => !p.ref || p.ref !== own);
  const card = e => personCard(a, personOf(e), e, cfs, warn);
  const withYou = party.filter(p => p.state === "with");
  const slots = withYou.map(card);
  while (slots.length < MAX_COMPANIONS) slots.push(h("div", { class: "slot" }, "Empty slot"));
  const tile = (e, title) => {
    const person = personOf(e), open = openMember === e.id;
    const flagged = cfs.some(c => c.memberId === e.id && !c.dismissed);
    const where = (FATES[a.game].find(([f]) => f === e.state) || [])[1];
    return h("button", { type: "button", class: "ptile " + fateClass(e), id: "tile-" + e.id, "data-tile": e.id, "aria-expanded": String(open), onclick: () => { openMember = open ? null : e.id; openRest = null; render(); } },
      portrait(a.game, person.ref, person.name, null, e.state),
      h("span", { class: "tname" }, person.ref && !SUMMON_ALLY.includes(person.ref) ? person.name : raw(e.name)),
      where !== title ? h("span", { class: "pwhere" }, trFor(person.ref, where)) : null, // the heading already says it
      flagged ? h("span", { class: "pflag" }, "⚠ Conflict") : null);
  };
  const band = b => {
    const open = b.people.find(p => p.id === openMember);
    return h("div", { class: "pband " + b.tone },
      h("h3", null, tr(b.title) + " (" + b.people.length + ")"),
      h("div", { class: "ptiles" }, b.people.map(p => tile(p, b.title))),
      open ? h("div", { class: "fatepanel" }, card(open)) : null);
  };
  const rest = roster.filter(r => SUMMON_ALLY.includes(r.ref) || !party.some(p => p.ref === r.ref));
  const openR = rest.find(r => r.ref === openRest) || null;
  let pinput;
  const addP = () => { const v = pinput.value.trim(); if (!v) return; drafts.party = ""; addParty(v, null); };
  pinput = textInput("party", "Someone else's name", addP, "Companion name");
  return h("section", { class: "sec", id: "party" },
    h("div", { class: "spread" }, h("h2", null, "Party"), h("span", { class: "count" }, withYou.length + " of " + MAX_COMPANIONS + " with you")),
    h("div", { class: "slots" }, slots),
    partyBands(a.game, party).map(band),
    a.game === "fh2" ? soulList(a, diffId) : null,
    h("h3", { class: "resthead" }, "Not met yet"),
    h("p", { class: "meta" }, a.game === "fh1" ? (diffId === "hard" ? "Click a face to mark what happened. Hard Mode only lets the Ghoul and Skeleton join." : "Click a face to choose what happened.") : (diffId === "maso" ? "Everyone is moonscorched or dead in this mode: click a face to mark it." : "Click a face to recruit or mark what happened.")),
    h("div", { class: "rest" }, rest.map(r => {
      const open = openRest === r.ref;
      return h("div", { class: "tile" },
        h("button", { type: "button", class: "facebtn" + (open ? " on" : ""), title: r.barred || r.title, "aria-label": (r.joins ? "Recruit " : "Mark ") + r.name, "aria-expanded": String(open), "data-rest-tile": r.ref, onclick: () => { openRest = open ? null : r.ref; openMember = null; render(); } },
          portrait(a.game, r.ref, r.name), h("span", { class: "tname" }, r.name)));
    })),
    openR ? h("div", { class: "fatepanel restpanel" }, restCard(a, openR, diffId)) : null,
    h("div", { class: "addline" }, pinput, btn("Add", addP, null, { id: "addPartyBtn" })));
}
function deathPanel(a, mini) {
  if (ironmanPrompt && (a.log || []).some(e => e.id === ironmanPrompt.deathId)) {
    const inp = h("input", {
      type: "text",
      placeholder: "Reason for breaking Ironman (optional)",
      "aria-label": "Reason for breaking Ironman (optional)",
      "data-note": mini ? "mini-im-reason" : "im-reason"
    });
    inp.value = drafts.ironmanReason || "";
    const syncChips = () => {
      const cur = inp.value.trim();
      chipBtns.forEach(([label, b]) => b.classList.toggle("on", cur === label));
    };
    inp.addEventListener("input", () => {
      drafts.ironmanReason = inp.value;
      saveIronmanReason(inp.value);
      syncChips();
    });
    const chipBtns = DEATH_CAUSES.map(c => {
      const label = tr(c);
      const b = btn(c, () => {
        inp.value = inp.value.trim() === label ? "" : label;
        drafts.ironmanReason = inp.value;
        saveIronmanReason(inp.value);
        syncChips();
        inp.focus();
      }, "small deathchip" + (inp.value.trim() === label ? " on" : ""));
      return [label, b];
    });
    return h("div", { class: "deathbox ironman-prompt", role: "region", "aria-label": "Ironman broken. Run lost?" },
      h("p", { class: "deathprompt-q" }, "Ironman broken. Run lost?"),
      h("div", { class: "chips deathchips" }, chipBtns.map(x => x[1])),
      h("div", { class: "addline" }, inp),
      h("div", { class: "inline" },
        btn("Yes, end run (Death)", () => { saveIronmanReason(inp.value); endRun("death"); }, "danger" + (mini ? " small" : ""), { id: mini ? "miniImEndBtn" : "imEndBtn" }),
        btn("No, keep playing", () => { saveIronmanReason(inp.value); closeDeathPanel(); }, mini ? "small" : null, { id: mini ? "miniImKeepBtn" : "imKeepBtn" }),
        btn("Undo death / reset", () => undoDeathById(ironmanPrompt.deathId), "quiet" + (mini ? " small" : ""), { id: mini ? "miniImUndoBtn" : "imUndoBtn" })));
  }
  if (!deathPanelOpen) return null;
  const im = activeIronman(a);
  const inp = h("input", {
    type: "text",
    placeholder: im ? "How did you die / reset? Reason for breaking Ironman" : "How did you die or why reset? (optional)",
    "aria-label": im ? "How did you die / reset? Reason for breaking Ironman" : "How did you die or why reset? (optional)",
    "data-note": mini ? "mini-death" : "death-cause"
  });
  inp.value = drafts.deathCause || "";
  const syncChips = () => {
    const cur = inp.value.trim();
    chipBtns.forEach(([label, b]) => b.classList.toggle("on", cur === label));
  };
  inp.addEventListener("input", () => { drafts.deathCause = inp.value; syncChips(); });
  inp.addEventListener("keydown", e => {
    if (e.key === "Enter") { e.preventDefault(); logDeath(inp.value); }
    else if (e.key === "Escape") { e.preventDefault(); closeDeathPanel(); }
  });
  const chipBtns = DEATH_CAUSES.map(c => {
    const label = tr(c);
    const b = btn(c, () => {
      inp.value = inp.value.trim() === label ? "" : label;
      drafts.deathCause = inp.value;
      syncChips();
      inp.focus();
    }, "small deathchip" + (inp.value.trim() === label ? " on" : ""));
    return [label, b];
  });
  return h("div", { class: "deathbox", role: "region", "aria-label": "Log death / reset" },
    im ? h("p", { class: "deathwarn" }, "Ironman is active — logging a death / reset will mark it Broken.") : null,
    h("div", { class: "chips deathchips" }, chipBtns.map(x => x[1])),
    h("div", { class: "addline" },
      inp,
      btn("Log death / reset", () => logDeath(inp.value), "danger" + (mini ? " small" : ""), { id: mini ? "miniConfirmDeathBtn" : "confirmDeathBtn" }),
      btn("Cancel", closeDeathPanel, "quiet" + (mini ? " small" : ""), { id: mini ? "miniCancelDeathBtn" : "cancelDeathBtn" })));
}
function activeView() {
  const a = S.active;
  const d = DATA[a.game];
  const rules = a.rules || [];
  const broken = rules.filter(r => r.broken).length;
  const done = a.items.filter(i => i.status === "done").length;
  const failed = a.items.filter(i => i.status === "failed").length;
  /* Souls have their own board, so the list is numbered without them and "current" is the same one the mini window shows. */
  const cur = currentRunItem(a), listed = a.items.filter(i => !soulOf(i));
  const total = a.items.length;
  const refs = activeRuleRefs(rules);
  const mode = { diff: (d.diffs.find(x => x.name === a.diff) || {}).id, ending: a.ending || "random" };
  const cfs = collectConflicts(a.game, ownRef(a), rules, a.items, a.keep || [], a.party, true, mode);
  const openCf = cfs.filter(c => !c.dismissed).length;
  const warn = c => warnBox(c, f => runFix(c, f), () => runKeep(c.key, true), () => runKeep(c.key, false));
  const rows = listed.map((it, idx) => {
    const row = h("div", { class: "runitem" + (it.status !== "open" ? " " + it.status : "") + (it === cur ? " current" : ""), "data-run": it.id },
      h("span", { class: "pnum" }, (idx + 1) + "."),
      h("div", null,
        h("span", { class: "tag " + it.kind }, it.kind),
        h("span", { class: "rtext" }, typed(it)),
        h("span", { class: "curtag" }, "current"),
        it.cond ? h("div", { class: "goalcond" }, it.cond) : null,
        it.detail ? meta(it.detail) : null,
        isRoute(it) ? h("div", { class: "required" }, "Required for " + a.start.replace(/\s*\(.*\)$/, "") + "'s Ending S.") : null,
        it.kind === "boss" && it.action ? h("div", { class: "actionrow" }, h("label", { class: "actlbl" }, "Action ", actionSelect(it, setRunAction, S.active.game))) : null,
        bossMetaLine(a.game, it, refs),
        cfs.filter(c => c.itemId === it.id).map(warn)),
      h("div", { class: "statusbtns" },
        btn("✓ Done", () => setStatus(it.id, "done"), "small" + (it.status === "done" ? " on-done" : ""), { "aria-pressed": String(it.status === "done"), "aria-label": "Done: " + it.text }),
        btn("✗ Failed", () => setStatus(it.id, "failed"), "small" + (it.status === "failed" ? " on-failed" : ""), { "aria-pressed": String(it.status === "failed"), "aria-label": "Failed: " + it.text }),
        moveBtns(it, false)));
    return row;
  });
  const ta = h("textarea", { placeholder: "Reminders: where you are, what to do next", "aria-label": "Run notes", "data-note": "active-notes" });
  ta.value = a.notes;
  ta.addEventListener("input", () => { const v = ta.value; updActive(x => ({ ...x, notes: v }), false); });
  let endingInput = null;
  if (confirmEnd) {
    endingInput = textInput("ending", "Ending reached (optional), e.g. Ending A", null, "Ending reached");
  }
  const own = ownRef(a);
  const ownName = a.start.replace(/\s*\(.*\)$/, "");
  const ownFile = own && PORTRAIT_FILES[a.game][own];
  const deaths = runDeaths(a);
  const lastDeath = deaths.length ? deaths[deaths.length - 1] : null;
  const sections = [
    h("section", { class: "sec hero", id: "active" },
      portrait(a.game, own, ownName || "?", "you"),
      h("div", { class: "heroinfo" },
      h("h2", null, "Playing as " + ownName),
      h("div", { class: "runhead" },
        h("span", { class: "pill" }, h("b", null, "Game"), d.label),
        h("span", { class: "pill" }, h("b", null, "Start"), a.start),
        h("span", { class: "pill" }, h("b", null, "Difficulty"), a.diff),
        a.started ? h("span", { class: "pill" }, h("b", null, "Started"), a.started) : null,
        rules.length ? h("span", { class: "pill rulespill", id: "rulesKeptPill" }, h("b", null, "Rules kept"), (rules.length - broken) + "/" + rules.length) : null,
        deaths.length ? h("span", { class: "pill deathpill", id: "deathsPill" }, h("b", null, "Deaths / resets"), String(deaths.length)) : null,
        openCf ? h("span", { class: "pill confpill", id: "conflictsPill" }, h("b", null, "Conflicts"), String(openCf)) : null),
      h("div", { class: "progress", title: done + " done, " + failed + " failed, " + (total - done - failed) + " open" },
        h("div", { class: "d", style: "width:" + (total ? (done / total * 100) : 0) + "%" }),
        h("div", { class: "f", style: "width:" + (total ? (failed / total * 100) : 0) + "%" })),
      meta(total ? "Active challenges: " + done + " done, " + failed + " failed, " + (total - done - failed) + " open" + (cur ? "." : ". All challenges resolved.") : "No active challenges were planned for this run.", cur ? [" ", h("b", null, tr("Current") + (soulOf(cur) ? "" : " " + (listed.indexOf(cur) + 1)) + ": "), typed(cur)] : null),
      h("div", { class: "inline" },
        btn(deaths.length ? "+ Death / reset (" + deaths.length + ")" : "+ Death / reset", () => deathPanelOpen ? closeDeathPanel() : openDeathPanel(), "small danger", { id: "deathBtn", "aria-expanded": String(deathPanelOpen || !!ironmanPrompt) }),
        lastDeath ? btn("Undo death / reset", undoLastDeath, "quiet small", { id: "undoDeathBtn", title: lastDeath.t ? "Undo last death / reset: " + lastDeath.t : "Undo death / reset" }) : null,
        btn(isMiniOpen() ? "Close mini window" : "Mini window", toggleMiniWindow, "small", { id: "miniWinBtn", title: "Opens a compact floating window for this run (stays on top in Chrome/Edge/Brave)" }),
        btn("Copy run link", () => shareRun(runSnapshot(a), a.notes), "small", { id: "runLinkBtn" }),
        btn("View plan and reference", () => { S.game = a.game; viewPlan = true; save(); render(); window.scrollTo(0, 0); }, "quiet small")),
      deathPanel(a, false))),
    h("section", { class: "sec rulespanel", id: "runrules" },
      h("div", { class: "spread" }, h("h2", null, "Run rules (persistent)"),
        rules.length ? h("span", { class: "rulestally", id: "rulesTally" }, h("span", { class: "kept" }, "Kept " + (rules.length - broken)), h("span", { class: "broken" }, "Broken " + broken)) : null),
      h("p", { class: "t meta" }, "Always on for the whole run. If you break a rule, mark it Broken; click again to undo."),
      cfs.filter(c => c.type === "rules" || c.type === "start").map(warn),
      rules.length ? h("ul", { class: "rulelist" }, rulesForDisplay(rules).map(r => h("li", { class: "ruleitem" + (r.broken ? " isbroken" : ""), "data-runrule": r.id },
        h("div", null,
          h("span", { class: "tag " + (r.kind === "rule" ? "rule" : "custom") }, r.kind === "rule" ? "house rule" : "custom rule"),
          h("span", { class: "rtext" }, typed(r)),
          h("span", { class: "rulestate " + (r.broken ? "broken" : "kept") },
            r.broken
              ? ["Broken" + (r.brokenAt ? " at " + r.brokenAt : "") + (r.brokenBy ? " (fought " + r.brokenBy + ")" : ""), r.brokenReason ? [" (", raw(r.brokenReason), ")"] : null]
              : "On"),
          r.detail ? meta(r.detail) : null,
          wontFightBlock(a.game, r, true)),
        btn(r.broken ? "Undo broken" : "Broken", () => toggleBroken(r.id), "small" + (r.broken ? " on-failed" : ""), { "aria-pressed": String(!!r.broken), "aria-label": (r.broken ? "Undo broken: " : "Broken: ") + r.text })))) : meta("No persistent rules for this run.")),
    h("section", { class: "sec", id: "activechallenges" },
      h("h2", null, "Active challenges"),
      h("p", { class: "t meta" }, "In your order. Mark each one Done or Failed; the current one is highlighted."),
      soulBoard(a.items, true, () => updActive(x => ({ ...x, items: drawSoulChallenges(x.items, activeRuleRefs(x.rules)) }))),
      rows.length ? rows : meta("No active challenges were planned for this run.")),
    h("section", { class: "sec", id: "runnotes" },
      h("h2", null, "Run notes"),
      ta),
    h("section", { class: "sec", id: "endrun" },
      h("h2", null, "End run"),
      !confirmEnd ? h("div", { class: "inline" }, btn("End Run", () => { confirmEnd = true; render(); }, "danger", { id: "endRunBtn" }), meta("Saves the run to history with its rules, challenges, party, outcome and date.")) :
        h("div", { class: "endbox" },
          h("p", { class: "t" }, "How did the run end?"),
          h("div", { class: "addline" }, endingInput),
          h("div", { class: "inline" },
            btn("Win / ending", () => endRun("win"), "primary", { id: "outcomeWin" }),
            btn("Death", () => endRun("death"), null, { id: "outcomeDeath" }),
            btn("Abandoned", () => endRun("abandoned"), null, { id: "outcomeAbandoned" }),
            btn("Cancel", () => { confirmEnd = false; render(); }, "quiet")))),
    null
  ];
  const by = id => sections.find(x => x && x.id === id);
  return [
    by("active"),
    rosterBoard(a, cfs, warn),
    h("div", { class: "runcols" },
      h("div", null, by("activechallenges"), by("runrules")),
      h("div", { class: "side" }, timePanel(a), trackerSection(a), journalSection(a), by("runnotes"), by("endrun"))),
    sections[sections.length - 1]
  ];
}

/* ======================= mini window (Picture-in-Picture / popup / ?mini=1) ======================= */
let miniWin = null;
let pageClosing = false;
const miniIsStandalone = typeof location !== "undefined" && new URLSearchParams(location.search).get("mini") === "1";
const MINI_SEC_KEY = "fh-run-planner-mini-sec";
const MINI_SEC_DEF = { challenges: true, souls: true, rules: true, party: true, journal: true, tracker: false, notes: false };
let lastMiniSecRaw = "";
function loadMiniSec() {
  const out = { ...MINI_SEC_DEF };
  const st = getStore();
  if (!st) { lastMiniSecRaw = ""; return out; }
  try {
    const raw = st.getItem(MINI_SEC_KEY) || "";
    lastMiniSecRaw = raw;
    if (!raw) return out;
    const p = JSON.parse(raw);
    if (p && typeof p === "object") {
      for (const k of Object.keys(MINI_SEC_DEF)) if (typeof p[k] === "boolean") out[k] = p[k];
    }
  } catch (e) {}
  return out;
}
function saveMiniSec() {
  const st = getStore();
  if (!st) return;
  try {
    const raw = JSON.stringify(miniOpenSec);
    st.setItem(MINI_SEC_KEY, raw);
    lastMiniSecRaw = raw;
    notifySync("minisec");
  } catch (e) {}
}
let miniOpenSec = loadMiniSec();
let miniReorder = false;
let miniUndo = null;
let miniScrollToCur = false;
function scrollMiniToCurrent(w, d) {
  if (!miniScrollToCur) return;
  miniScrollToCur = false;
  const el = d.querySelector(".mini-row.current");
  if (!el) return;
  const smooth = !(w.matchMedia && w.matchMedia("(prefers-reduced-motion: reduce)").matches);
  try { el.scrollIntoView({ block: "nearest", behavior: smooth ? "smooth" : "auto" }); }
  catch (e) { el.scrollIntoView(false); }
}
const isMiniOpen = () => !!(miniWin && !miniWin.closed);
function closeMiniWindow() {
  if (!miniWin) return;
  const w = miniWin;
  miniWin = null;
  try { if (!w.closed) w.close(); } catch (e) {}
  render();
}
function setupMiniWindow(win) {
  miniWin = win;
  const d = win.document;
  d.documentElement.lang = document.documentElement.lang || "en";
  d.documentElement.dataset.theme = document.documentElement.dataset.theme || "dark";
  const prevDoc = DOC;
  try {
    DOC = d;
    const cssLink = document.querySelector('link[rel="stylesheet"]');
    d.head.replaceChildren(
      h("meta", { charset: "utf-8" }),
      h("meta", { name: "color-scheme", content: "light dark" }),
      h("title", null, "Fear & Hunger — " + tr("Mini window")),
      cssLink ? h("link", { rel: "stylesheet", href: cssLink.href }) : null
    );
  } finally { DOC = prevDoc; }
  d.body.className = "mini-body";
  const onGone = () => { if (!pageClosing && miniWin === win) { miniWin = null; render(); } };
  win.addEventListener("pagehide", onGone);
  win.addEventListener("unload", onGone);
  renderMini();
  render();
}
function openPopupMini() {
  const win = window.open("", "fh-run-mini", "popup=yes,width=380,height=560,resizable=yes,scrollbars=yes");
  if (!win) { toast("Pop-up blocked. Allow pop-ups for this site to open the mini window."); return; }
  setupMiniWindow(win);
}
function toggleMiniWindow() {
  if (isMiniOpen()) { closeMiniWindow(); return; }
  const pip = window.documentPictureInPicture;
  if (pip && typeof pip.requestWindow === "function") {
    pip.requestWindow({ width: 380, height: 540 }).then(setupMiniWindow, () => openPopupMini());
    return;
  }
  openPopupMini();
}
function syncNotesSilent() {
  const val = S.active ? S.active.notes : "";
  const mainEl = document.querySelector('[data-note="active-notes"]');
  if (mainEl && document.activeElement !== mainEl) mainEl.value = val;
  const d = miniIsStandalone ? document : isMiniOpen() ? miniWin.document : null;
  if (!d) return;
  const el = d.querySelector('[data-note="mini-notes"]');
  if (el && d.activeElement !== el) el.value = val;
}
function miniSec(key, title, count, body) {
  const det = h("details", { class: "mini-sec", open: miniOpenSec[key] ? true : null },
    h("summary", null, title, count ? h("span", { class: "count" }, count) : null),
    h("div", { class: "mini-sec-body" }, body));
  det.addEventListener("toggle", () => {
    if (miniOpenSec[key] === det.open) return;
    miniOpenSec[key] = det.open;
    saveMiniSec();
  });
  return det;
}
function miniView(standalone) {
  const a = S.active;
  if (!a) {
    return h("div", { class: "mini-shell" },
      h("div", { class: "mini-empty" },
        h("h2", null, "No active run"),
        h("p", { class: "meta" }, "Start a run in the main window to track it here."),
        h("div", { class: "inline", style: "justify-content:center" },
          standalone ? h("a", { class: "btn small primary", href: location.pathname }, "Open full planner")
            : btn("Close", closeMiniWindow, "small"))));
  }
  const d = DATA[a.game];
  const rules = a.rules || [];
  const broken = rules.filter(r => r.broken).length;
  const refs = activeRuleRefs(rules);
  const done = a.items.filter(i => i.status === "done").length;
  const failed = a.items.filter(i => i.status === "failed").length;
  const total = a.items.length;
  const own = ownRef(a);
  const ownName = a.start.replace(/\s*\(.*\)$/, "");
  const nonSouls = a.items.filter(it => !soulOf(it)).map((it, idx) => ({ it, idx }));
  const souls = a.items.filter(soulOf);
  const curNonSoul = nonSouls.find(x => x.it.status === "open");
  const curSoul = !curNonSoul ? souls.find(s => s.status === "open") : null;
  const curItem = curNonSoul ? curNonSoul.it : curSoul;

  const head = h("div", { class: "mini-head" },
    portrait(a.game, own, ownName || "?", "mini-you"),
    h("div", { class: "mini-head-info" },
      h("h2", null, ownName || a.start),
      h("div", { class: "mini-sub" }, d.label + " · " + a.diff + (a.ending && a.ending !== "random" ? " · " + tr("Ending " + a.ending) : "")),
      h("div", { class: "progress", title: done + " done, " + failed + " failed, " + (total - done - failed) + " open" },
        h("div", { class: "d", style: "width:" + (total ? (done / total * 100) : 0) + "%" }),
        h("div", { class: "f", style: "width:" + (total ? (failed / total * 100) : 0) + "%" })),
      h("div", { class: "mini-stats" },
        (total ? done + "/" + total + " " + tr("done") + (failed ? " · " + failed + " " + tr("failed") : "") : tr("No active challenges."))
        + (rules.length ? " · " + tr("Rules kept") + " " + (rules.length - broken) + "/" + rules.length : ""))));

  const deaths = runDeaths(a);
  const lastDeath = deaths.length ? deaths[deaths.length - 1] : null;
  const deathBar = h("div", { class: "mini-deathbar" },
    h("span", { class: "mini-deathcount" }, "Deaths / resets: " + deaths.length),
    h("div", { class: "mini-deathacts" },
      btn("+ Death / reset", () => deathPanelOpen ? closeDeathPanel() : openDeathPanel(), "small danger", { id: "miniDeathBtn", "aria-expanded": String(deathPanelOpen || !!ironmanPrompt) }),
      lastDeath ? btn("Undo", undoLastDeath, "quiet small", { id: "miniUndoDeathBtn", title: lastDeath.t ? "Undo last death / reset: " + lastDeath.t : "Undo death / reset" }) : null));
  const miniDeathBox = deathPanel(a, true);

  const ph = a.phase || 0;
  const clock = tracksTime(a) ? h("div", { class: "mini-clock" },
    h("div", { class: "spread" },
      h("span", { class: "mini-phase-now" }, h("b", null, tr("Time") + ": "), tr(PHASES[ph])),
      btn("I slept", sleepOnce, "primary small", { disabled: ph >= PHASES.length - 1 ? "disabled" : null })),
    h("div", { class: "mini-days" }, [1, 2, 3].map(dn => h("div", { class: "mini-day" },
      h("span", { class: "mini-dayname" }, "D" + dn),
      [0, 1, 2].map(k => {
        const i = (dn - 1) * 3 + k;
        return h("button", {
          type: "button",
          class: "phase" + (i < ph ? " past" : i === ph ? " now" : ""),
          title: PHASES[i], "aria-label": PHASES[i], "aria-pressed": String(i === ph),
          onclick: () => setPhase(i)
        }, raw(LANG === "pt" ? ["M", "T", "N"][k] : ["M", "E", "N"][k]));
      }))))) : null;

  const curBox = curItem ? h("div", { class: "mini-cur" },
    h("div", { class: "mini-cur-top" },
      h("span", { class: "mini-cur-lbl" }, curNonSoul ? tr("Current") + " · #" + (curNonSoul.idx + 1) : tr("Current")),
      h("span", { class: "tag " + curItem.kind }, curItem.kind)),
    h("div", { class: "mini-cur-text" }, curSoul ? soulOf(curItem)[0] : typed(curItem)),
    curSoul ? meta(soulOf(curItem)[1]) : null,
    curItem.cond ? h("div", { class: "goalcond" }, curItem.cond) : null,
    curItem.detail ? meta(curItem.detail) : null,
    curItem.kind === "boss" ? bossMetaLine(a.game, curItem, refs) : null,
    h("div", { class: "mini-cur-btns" },
      btn("✓ Done", () => setStatus(curItem.id, "done"), "small", { "aria-label": "Done: " + curItem.text }),
      btn("✗ Failed", () => setStatus(curItem.id, "failed"), "small", { "aria-label": "Failed: " + curItem.text }))) : null;

  const toggleReorder = () => {
    miniReorder = !miniReorder;
    if (miniIsStandalone) render();
    else renderMini();
  };
  const chList = nonSouls.length ? miniSec("challenges", "Challenges",
    nonSouls.filter(x => x.it.status === "done").length + "/" + nonSouls.length,
    [
      nonSouls.length > 1 ? h("div", { class: "mini-sec-tools" },
        btn(miniReorder ? "Done reordering" : "Reorder", toggleReorder, "small" + (miniReorder ? "" : " quiet"), { "aria-pressed": String(miniReorder) })) : null,
      nonSouls.map(({ it, idx }) => h("div", { class: "mini-row" + (it.status !== "open" ? " " + it.status : "") + (curItem && curItem.id === it.id ? " current" : "") },
        miniReorder ? h("div", { class: "mini-numcol" }, h("span", { class: "mini-num" }, (idx + 1) + "."), moveBtns(it, true))
          : h("span", { class: "mini-num" }, (idx + 1) + "."),
        h("div", { class: "mini-row-body" },
          h("span", { class: "tag " + it.kind }, it.kind),
          h("span", { class: "rtext" }, typed(it)),
          it.cond ? h("span", { class: "goalcond" }, it.cond) : null),
        h("div", { class: "mini-acts" },
          btn("✓", () => setStatus(it.id, "done", { fromList: true }), "small mini-act" + (it.status === "done" ? " on-done" : ""), { title: "✓ Done", "aria-pressed": String(it.status === "done"), "aria-label": "Done: " + it.text }),
          btn("✗", () => setStatus(it.id, "failed", { fromList: true }), "small mini-act" + (it.status === "failed" ? " on-failed" : ""), { title: "✗ Failed", "aria-pressed": String(it.status === "failed"), "aria-label": "Failed: " + it.text }))))
    ]) : null;

  const soulList = souls.length ? miniSec("souls", "Souls",
    souls.filter(s => s.status === "done").length + "/" + souls.length,
    souls.map((it, idx) => {
      const [sname, where] = soulOf(it);
      return h("div", { class: "mini-row" + (it.status !== "open" ? " " + it.status : "") + (curItem && curItem.id === it.id ? " current" : "") },
        h("span", { class: "mini-num" }, (idx + 1) + "."),
        h("div", { class: "mini-row-body" },
          h("span", { class: "rtext" }, sname),
          h("span", { class: "where meta" }, where),
          it.cond ? h("span", { class: "goalcond" }, it.cond) : null),
        h("div", { class: "mini-acts" },
          btn("✓", () => setStatus(it.id, "done", { fromList: true }), "small mini-act" + (it.status === "done" ? " on-done" : ""), { title: "✓ Got it", "aria-pressed": String(it.status === "done"), "aria-label": "Got it: " + sname }),
          btn("✗", () => setStatus(it.id, "failed", { fromList: true }), "small mini-act" + (it.status === "failed" ? " on-failed" : ""), { title: "✗ Failed", "aria-pressed": String(it.status === "failed"), "aria-label": "Failed: " + sname })));
    })) : null;

  const ruleList = rules.length ? miniSec("rules", "Rules",
    (rules.length - broken) + "/" + rules.length,
    rulesForDisplay(rules).map(r => h("div", { class: "mini-rule" + (r.broken ? " isbroken" : "") },
      h("div", null,
        h("span", { class: "rtext" }, typed(r)),
        h("span", { class: "rulestate " + (r.broken ? "broken" : "kept") }, r.broken ? "Broken" : "On")),
      btn(r.broken ? "Undo" : "Broken", () => toggleBroken(r.id), "small" + (r.broken ? " on-failed" : ""), { "aria-pressed": String(!!r.broken), "aria-label": (r.broken ? "Undo broken: " : "Broken: ") + r.text })))) : null;

  const diffId = (d.diffs.find(x => x.name === a.diff) || {}).id;
  const roster = rosterFor(a.game, own).map(r => banReason(a.game, "recruit", r.ref, { diff: diffId }) ? { ...r, joins: false, barred: banReason(a.game, "recruit", r.ref, { diff: diffId }) } : r);
  const personOf = e => roster.find(r => r.ref === e.ref) || { ref: e.ref, name: e.name, joins: true };
  const party = a.party.filter(p => !p.ref || p.ref !== own);
  const withYou = party.filter(p => p.state === "with");
  const others = party.filter(p => p.state !== "with");
  const rest = roster.filter(r => SUMMON_ALLY.includes(r.ref) || !party.some(p => p.ref === r.ref));
  const miniMember = entry => {
    const person = personOf(entry);
    const goals = a.items.filter(it => (it.kind === "objective" && (findObjective(a.game, it.ref) || {}).person === person.ref) || (it.kind === "recruit" && it.ref === person.ref));
    const sel = h("select", { class: "mini-fatesel", "aria-label": "Where is " + person.name },
      validFatesFor(a, person, entry.state, entry.joined).map(([v, label]) => h("option", { value: v, selected: entry.state === v ? true : null }, raw(v === "with" && entry.joined === false ? tr("Recruited") : trFor(person.ref, label)))),
      h("option", { value: "__clear" }, "Clear"));
    sel.value = entry.state;
    sel.addEventListener("change", () => setFate(entry, sel.value === "__clear" ? null : sel.value));
    const soul = soulBtn(a, person, entry);
    return h("div", { class: "mini-person " + fateClass(entry) },
      portrait(a.game, person.ref, person.name, null, entry.state),
      h("div", { class: "mini-person-info" },
        h("span", { class: "mini-person-name" }, person.ref ? person.name : raw(person.name)),
        goals.map(g => h("span", { class: "mini-person-goal " + g.status }, g.text))),
      soul ? h("div", { class: "mini-person-acts" }, sel, soul) : sel);
  };
  const moonShortcuts = a.game === "fh2" ? rest.filter(r => MOON_FORMS[r.ref] && defaultFateFor(r, diffId) !== "moonscorched") : [];
  const deadShortcuts = rest.filter(r => defaultFateFor(r, diffId) !== "dead");
  const restOpts = rest.map(r => h("option", { value: r.ref, disabled: (a.game === "fh1" && r.barred) || defaultFateFor(r, diffId) === null ? "disabled" : null }, r.name));
  const addSel = rest.length ? h("select", { class: "mini-addsel", "aria-label": "Add / mark person..." },
    h("option", { value: "" }, "Add / mark person..."),
    (moonShortcuts.length || deadShortcuts.length) ? [
      h("optgroup", { label: tr("Add / mark") }, restOpts),
      moonShortcuts.length ? h("optgroup", { label: tr("Mark as moonscorched") }, moonShortcuts.map(r => h("option", { value: r.ref + ":moonscorched" }, r.name))) : null,
      deadShortcuts.length ? h("optgroup", { label: tr("Mark as dead") }, deadShortcuts.map(r => h("option", { value: r.ref + ":dead" }, r.name))) : null
    ] : restOpts) : null;
  if (addSel) {
    addSel.addEventListener("change", () => {
      const [ref, fate] = addSel.value.split(":");
      const r = rest.find(x => x.ref === ref);
      addSel.value = "";
      if (r) setFate(r, fate || defaultFateFor(r, diffId));
    });
  }
  const partySec = miniSec("party", "Party", withYou.length + "/" + MAX_COMPANIONS,
    h("div", { class: "mini-party-list" },
      withYou.length ? withYou.map(miniMember) : meta("No companions yet."),
      others.length ? [h("div", { class: "meta", style: "margin-top:4px" }, "Elsewhere / lost"), others.map(miniMember)] : null,
      a.game === "fh2" ? h("div", { class: "meta mini-souls-count" }, tr("Souls") + ": " + soulsGot(a).length + " " + tr("of") + " " + Object.keys(TERMINA_SOULS).length) : null,
      addSel));

  const jInput = h("input", { type: "text", placeholder: "Write what happened", "aria-label": "Journal entry", "data-note": "mini-journal" });
  jInput.value = drafts.miniJournal || "";
  jInput.addEventListener("input", () => { drafts.miniJournal = jInput.value; });
  const submitMiniJournal = () => {
    const v = jInput.value.trim();
    if (!v) return;
    drafts.miniJournal = "";
    addJournalNote(v);
  };
  jInput.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); submitMiniJournal(); } });
  const recentLog = (a.log || []).slice(-5).reverse();
  const journalSec = miniSec("journal", "Journal", (a.log || []).length + ((a.log || []).length === 1 ? " entry" : " entries"),
    h("div", null,
      h("div", { class: "mini-jadd" }, jInput, btn("Add", submitMiniJournal, "small")),
      recentLog.length ? h("ol", { class: "mini-jlist" }, recentLog.map(e => h("li", { class: "mini-jitem k-" + e.k },
        h("div", { class: "jmeta" }, logWhen(e)),
        h("div", { class: "jtext" }, logNode(e))))) : meta("Nothing yet.")));

  const trackerSec = miniSec("tracker", "Tracker", trackSummary(a), trackerContent(a));

  const noteTa = h("textarea", { class: "mini-notes", placeholder: "Reminders: where you are, what to do next", "aria-label": "Run notes", "data-note": "mini-notes" });
  noteTa.value = a.notes;
  noteTa.addEventListener("input", () => { const v = noteTa.value; updActive(x => ({ ...x, notes: v }), false); });
  const notesSec = miniSec("notes", "Notes", "", noteTa);

  const undoBar = miniUndo && a.items.some(x => x.id === miniUndo.id) ? h("div", { class: "mini-toast", role: "status" },
    h("span", { class: "mini-toast-msg" },
      tr(miniUndo.next === "done" ? "Marked done" : miniUndo.next === "failed" ? "Marked failed" : "Reopened") + ": ",
      h("b", null, raw(miniUndo.label))),
    btn("Undo", undoMiniStatus, "small")) : null;

  return h("div", { class: "mini-shell" }, head, deathBar, miniDeathBox, clock, curBox, chList, soulList, ruleList, partySec, journalSec, trackerSec, notesSec, undoBar);
}
function renderMini() {
  if (!isMiniOpen()) return;
  const w = miniWin, d = w.document;
  const sy = w.scrollY || 0;
  const active = d.activeElement;
  const noteKey = active && active.dataset && active.dataset.note;
  const selStart = noteKey ? active.selectionStart : null, selEnd = noteKey ? active.selectionEnd : null;
  const spot = noteKey ? null : focusSpot(active);
  try {
    DOC = d;
    d.body.replaceChildren(miniView(false));
  } finally { DOC = document; }
  if (noteKey) {
    const el = d.querySelector('[data-note="' + CSS.escape(noteKey) + '"]');
    if (el) { el.focus(); try { if (selStart !== null && selEnd !== null) el.setSelectionRange(selStart, selEnd); } catch (e) {} }
  }
  restoreFocus(d, spot);
  try { w.scrollTo(0, sy); } catch (e) {}
  scrollMiniToCurrent(w, d);
}

/* ======================= PNG run summary card ======================= */
function loadCardImg(src) {
  return new Promise(resolve => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}
/* Cut text to fit maxW, ending in an ellipsis; the card draws player-typed text, which can be any length. */
function ellipsize(ctx, text, maxW) {
  let s = String(text || "");
  while (s.length > 1 && ctx.measureText(s + "…").width > maxW) s = s.slice(0, -1);
  return s.trimEnd() + "…";
}
function fitText(ctx, text, maxW) {
  const s = String(text || "");
  return ctx.measureText(s).width <= maxW ? s : ellipsize(ctx, s, maxW);
}
/* Keep the first n wrapped lines; when something was cut, say so with an ellipsis on the last one. */
function clampLines(ctx, lines, n, maxW) {
  if (lines.length <= n) return lines;
  const kept = lines.slice(0, n);
  kept[n - 1] = ellipsize(ctx, kept[n - 1], maxW);
  return kept;
}
/* Split a single word that is wider than maxW (a pasted URL, say) into pieces that fit. */
function breakWord(ctx, word, maxW) {
  const out = [];
  let cur = "";
  for (const ch of word) {
    if (cur && ctx.measureText(cur + ch).width > maxW) { out.push(cur); cur = ch; }
    else cur += ch;
  }
  if (cur) out.push(cur);
  return out;
}
function wrapLines(ctx, text, maxW) {
  const words = String(text || "").split(/\s+/).filter(Boolean)
    .flatMap(w => ctx.measureText(w).width > maxW ? breakWord(ctx, w, maxW) : [w]);
  if (!words.length) return [];
  const lines = [];
  let line = words[0];
  for (let i = 1; i < words.length; i++) {
    const test = line + " " + words[i];
    if (ctx.measureText(test).width <= maxW) line = test;
    else { lines.push(line); line = words[i]; }
  }
  lines.push(line);
  return lines;
}
function drawCoverImage(ctx, img, x, y, w, hBox, pos) {
  const ir = img.naturalWidth / img.naturalHeight, br = w / hBox;
  let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight;
  if (ir > br) { sw = sh * br; sx = (img.naturalWidth - sw) * 0.5; }
  else {
    sh = sw / br;
    // Same rule as the page's object-position: the last word is the vertical one, and the default is "top".
    const v = String(pos || "top").trim().split(/\s+/).pop();
    const py = v === "center" ? 0.5 : v === "bottom" ? 1 : /^\d+(\.\d+)?%$/.test(v) ? Math.min(1, parseFloat(v) / 100) : 0;
    sy = (img.naturalHeight - sh) * py;
  }
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, hBox);
}
const soulFile = ref => "fear-hunger-portraits/Soul_" + (ref === "august" ? "Tortured" : TERMINA_SOULS[ref]) + ".png"; // the wiki files August's Tormented soul as Tortured
/* Endings B and C need every other contestant dead, so a finished one means the moonscorched in the party were killed.
   That covers runs saved before souls were tracked. */
const clearedAll = entry => entry.outcome === "win" && (entry.results || []).some(r => r.status === "done" && /^Reach Ending [BC]\b/.test(r.text));
/* some soul art is nearly black or very faint: dark ones sit on a light square, the Blank ring is brightened */
const soulTone = ref => ["marcoh", "henryk", "caligura"].includes(ref) ? "pale" : ref === "daan" ? "faint" : "";
/* "Moonscorched · I killed them": what a finished run says about someone the player killed */
const fateLabel = (ref, state, fate, killed) => !killed ? fate : state === "dead" ? tr("I killed them") : fate + " · " + tr("I killed them");
/* history rows keep the party as text, so the kill comes from the snapshot, which lists the same people in the same order */
function histKilled(x, i) {
  const m = x.snap && x.snap.party[i];
  return !!m && (m.q === true || (x.game === "fh2" && m.s === "moonscorched" && clearedAll(x)));
}
const PARTY_MAX = 16, FACE = 44, ROW = 54, SOUL_COLS = 3;
const monsterForm = (gm, m) => gm === "fh2" && m.state === "moonscorched" ? MOON_FORMS[m.ref] : null;
/* same framing as the page's monster portrait, drawn into a square */
function drawMonster(ctx, img, x, y, size, form) {
  const [fx, fy, z] = MOON_FACE[form] || [50, 10, 1.5];
  const w = z * size, hBox = w * img.naturalHeight / img.naturalWidth;
  ctx.save();
  ctx.beginPath(); ctx.rect(x, y, size, size); ctx.clip();
  ctx.drawImage(img, x + (0.5 - fx / 100 * z) * size, y + (z > 2 ? 0.45 : 0.28) * size - fy / 100 * hBox, w, hBox);
  ctx.restore();
}
/* Returns true once the card is on the canvas, false if a newer draw replaced this one. */
async function drawRunCard(canvas, entry, theme) {
  const drawId = canvas._drawId = (canvas._drawId || 0) + 1;
  if (document.fonts && document.fonts.load) {
    // fonts.ready alone skips faces nothing on the page has used yet, so ask for each one the card draws.
    try {
      await Promise.all([
        '18px "EB Garamond"', '600 18px "EB Garamond"', 'italic 16px "EB Garamond"',
        '400 38px "IM Fell English"'
      ].map(f => document.fonts.load(f)));
      await document.fonts.ready;
    } catch (e) {}
  }
  const pal = theme === "light"
    ? { paper: "#efe8da", paper2: "#e7dfcd", field: "#f7f2e7", ink: "#1f1a15", ink2: "#564c41", ink3: "#665b50", rule: "#b8ac98", rule2: "#8f8371", red: "#9b2a1e", done: "#2f5b3b" }
    : { paper: "#15120f", paper2: "#1d1915", field: "#0f0d0b", ink: "#e9e0cf", ink2: "#b3a794", ink3: "#948877", rule: "#463d34", rule2: "#62564a", red: "#d4474a", done: "#93bf95" };
  const W = 1000, PAD = 42, COL_GAP = 36, LEFT_W = 540, RIGHT_W = W - PAD * 2 - LEFT_W - COL_GAP;
  const ctx = canvas.getContext("2d");
  const gm = entry.game === "fh1" ? "fh1" : "fh2";
  const own = (entry.snap && entry.snap.own) || ownRef({ game: gm, start: entry.start });
  const ownName = entry.start.replace(/\s*\(.*\)$/, "");
  const heroFile = own && PORTRAIT_FILES[gm][own];
  const partyList = entry.snap && entry.snap.party
    ? entry.snap.party.map(m => ({ name: m.n, ref: m.r, state: m.s, soul: m.q === true }))
    : (entry.party || []).map(p => ({ name: p, ref: null, state: "" }));
  const cleared = gm === "fh2" && clearedAll(entry);
  partyList.forEach(m => { if (cleared && m.state === "moonscorched") m.soul = true; });
  const souls = gm !== "fh2" ? [] : Object.keys(TERMINA_SOULS).filter(ref => ref === own || partyList.some(m => m.ref === ref && m.soul));
  const soulImgs = await Promise.all(souls.map(ref => loadCardImg(soulFile(ref))));
  const [heroImg, ...partyImgs] = await Promise.all([
    heroFile ? loadCardImg(portraitPath(heroFile)) : Promise.resolve(null),
    ...partyList.slice(0, PARTY_MAX).map(m => {
      if (monsterForm(gm, m)) return loadCardImg("fear-hunger-portraits/" + monsterForm(gm, m) + "_moonscorched.png");
      const f = m.ref && PORTRAIT_FILES[gm][m.ref];
      return f ? loadCardImg(portraitPath(f)) : Promise.resolve(null);
    })
  ]);
  if (canvas._drawId !== drawId) return false;

  const allRules = entry.rules || [];
  const rules = allRules.slice(0, 8);
  const items = entry.results || (entry.challenges || []).map(t => ({ text: t, kind: "custom", status: "open" }));
  const shownItems = items.slice(0, 12);
  const shownParty = partyList.slice(0, PARTY_MAX);
  const textOf = it => it.kind === "custom" || it.kind === "goal" ? it.text : tr(it.text); // what the player typed stays as typed
  const MORE_H = 26;
  ctx.font = '18px "EB Garamond", Georgia, serif';
  const ruleLayouts = rules.map(r => ({ r, lines: clampLines(ctx, wrapLines(ctx, textOf(r), LEFT_W - 28), 2, LEFT_W - 28) }));
  const itemLayouts = shownItems.map(it => ({ it, lines: clampLines(ctx, wrapLines(ctx, textOf(it), LEFT_W - 28), 2, LEFT_W - 28) }));
  ctx.font = 'italic 17px "EB Garamond", Georgia, serif';
  const noteLines = entry.note ? clampLines(ctx, wrapLines(ctx, entry.note, RIGHT_W), 6, RIGHT_W) : [];

  const leftH = 38 + (ruleLayouts.length ? ruleLayouts.reduce((s, x) => s + x.lines.length * 22 + 8, 18) : 34)
    + (allRules.length > rules.length ? MORE_H : 0)
    + 44 + (itemLayouts.length ? itemLayouts.reduce((s, x) => s + x.lines.length * 22 + 8, 10) : 34)
    + (items.length > shownItems.length ? MORE_H : 0)
    + (souls.length ? 54 + Math.ceil(souls.length / SOUL_COLS) * ROW : 0);
  const rightH = 38 + (shownParty.length ? shownParty.length * ROW + 16 : 36)
    + (partyList.length > shownParty.length ? MORE_H : 0)
    + (noteLines.length ? 54 + noteLines.length * 22 : 0);
  const H = Math.max(560, 290 + Math.max(leftH, rightH) + 54);
  canvas.width = W;
  canvas.height = H;

  // Paper & engraved double frame
  ctx.fillStyle = pal.paper;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = pal.rule2;
  ctx.lineWidth = 2;
  ctx.strokeRect(14, 14, W - 28, H - 28);
  ctx.strokeStyle = pal.rule;
  ctx.lineWidth = 1;
  ctx.strokeRect(21, 21, W - 42, H - 42);

  // Top caption
  ctx.fillStyle = pal.ink3;
  ctx.font = 'italic 16px "EB Garamond", Georgia, serif';
  const dateTxt = entry.started && entry.started !== entry.date ? entry.started + " → " + entry.date : (entry.date || "");
  ctx.fillText((LANG === "pt" ? "FEAR & HUNGER · REGISTRO DE RUN" : "FEAR & HUNGER · RUN RECORD") + (dateTxt ? " · " + dateTxt : ""), PAD, 56);

  const outMap = { win: [tr("Victory"), pal.done], death: [tr("Death"), pal.red], abandoned: [tr("Abandoned"), pal.ink2] };
  const [outTxt, outCol] = outMap[entry.outcome] || [tr("In progress"), pal.ink2];
  ctx.font = '600 18px "EB Garamond", Georgia, serif';
  const badge = fitText(ctx, outTxt + (entry.ending ? " — " + entry.ending : ""), 360); // keeps clear of the caption on the left
  const bw = ctx.measureText(badge).width + 24;
  ctx.strokeStyle = outCol;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(W - PAD - bw, 35, bw, 28);
  ctx.fillStyle = outCol;
  ctx.fillText(badge, W - PAD - bw + 12, 55);

  // Header divider
  ctx.strokeStyle = pal.rule2;
  ctx.beginPath(); ctx.moveTo(PAD, 74); ctx.lineTo(W - PAD, 74); ctx.stroke();

  // Hero portrait & title
  const px = PAD, py = 92, pw = 112, ph = 142;
  ctx.fillStyle = pal.paper2;
  ctx.fillRect(px, py, pw, ph);
  if (heroImg) drawCoverImage(ctx, heroImg, px, py, pw, ph, FACE_POSITION[own]);
  else {
    ctx.fillStyle = pal.ink3;
    ctx.font = '44px "IM Fell English", Georgia, serif';
    ctx.fillText(ownName.charAt(0) || "?", px + 40, py + 84);
  }
  ctx.strokeStyle = pal.ink;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(px, py, pw, ph);
  ctx.strokeStyle = pal.rule2;
  ctx.lineWidth = 1;
  ctx.strokeRect(px - 4, py - 4, pw + 8, ph + 8);

  const hx = px + pw + 26;
  ctx.fillStyle = pal.ink;
  ctx.font = '400 38px "IM Fell English", Georgia, serif';
  ctx.fillText(fitText(ctx, ownName || entry.start, W - PAD - hx), hx, 128);
  ctx.fillStyle = pal.ink2;
  ctx.font = '19px "EB Garamond", Georgia, serif';
  ctx.fillText(fitText(ctx, DATA[gm].label + " · " + entry.diff + (entry.start !== ownName ? " · " + tr(entry.start) : ""), W - PAD - hx), hx, 158);

  // Progress bar
  const doneN = items.filter(i => i.status === "done").length;
  const failN = items.filter(i => i.status === "failed").length;
  const totN = items.length;
  const barW = W - PAD - hx;
  ctx.fillStyle = pal.paper2;
  ctx.fillRect(hx, 178, barW, 10);
  if (totN) {
    ctx.fillStyle = pal.done;
    ctx.fillRect(hx, 178, barW * (doneN / totN), 10);
    ctx.fillStyle = pal.red;
    ctx.fillRect(hx + barW * (doneN / totN), 178, barW * (failN / totN), 10);
  }
  ctx.strokeStyle = pal.rule;
  ctx.strokeRect(hx, 178, barW, 10);

  const keptN = (entry.rules || []).filter(r => !r.broken).length;
  const deathN = histDeathCount(entry);
  const stats = [
    totN ? doneN + "/" + totN + " " + tr("done") + (failN ? ", " + failN + " " + tr("failed") : "") : tr("No active challenges."),
    entry.rules && entry.rules.length ? tr("Rules kept") + ": " + keptN + "/" + entry.rules.length : "",
    deathN ? deathN + " " + tr(deathN === 1 ? "death / reset" : "deaths / resets") : ""
  ].filter(Boolean).join("   ·   ");
  ctx.fillStyle = pal.ink2;
  ctx.font = '17px "EB Garamond", Georgia, serif';
  ctx.fillText(fitText(ctx, stats, W - PAD - hx), hx, 214);
  if (entry.track) {
    const def = TRACK_DEF[gm], t = sanitizeTrack(gm, entry.track);
    const bits = [].concat(
      def.aff.filter(([k]) => t.affinity[k] > 0).map(([k, l]) => tr(l) + " " + t.affinity[k]),
      def.counts.filter(([k]) => t.counts[k] > 0).map(([k, l]) => tr(l) + " " + t.counts[k]),
      def.checks.filter(([k]) => t.checks[k]).map(([, l]) => tr(l)));
    if (bits.length) {
      ctx.fillStyle = pal.ink3;
      ctx.font = 'italic 16px "EB Garamond", Georgia, serif';
      ctx.fillText(fitText(ctx, bits.join(" · "), W - PAD - hx), hx, 238);
    }
  }

  // Double rule before columns
  ctx.strokeStyle = pal.rule2;
  ctx.beginPath(); ctx.moveTo(PAD, 254); ctx.lineTo(W - PAD, 254); ctx.stroke();
  ctx.strokeStyle = pal.rule;
  ctx.beginPath(); ctx.moveTo(PAD, 258); ctx.lineTo(W - PAD, 258); ctx.stroke();

  // Left column: Rules + Challenges
  let ly = 290;
  ctx.fillStyle = pal.red;
  ctx.font = '400 22px "IM Fell English", Georgia, serif';
  ctx.fillText(tr("Rules"), PAD, ly);
  ly += 24;
  ctx.font = '18px "EB Garamond", Georgia, serif';
  if (!ruleLayouts.length) {
    ctx.fillStyle = pal.ink3;
    ctx.fillText(tr("No persistent rules."), PAD, ly);
    ly += 28;
  } else {
    ruleLayouts.forEach(({ r, lines }) => {
      ctx.fillStyle = r.broken ? pal.red : pal.done;
      ctx.fillText(r.broken ? "✗" : "✓", PAD, ly);
      ctx.fillStyle = r.broken ? pal.red : pal.ink;
      lines.forEach((ln, idx) => { ctx.fillText(ln, PAD + 22, ly + idx * 22); });
      ly += lines.length * 22 + 8;
    });
    if (allRules.length > rules.length) {
      ctx.fillStyle = pal.ink3;
      ctx.fillText("+" + (allRules.length - rules.length) + "…", PAD + 22, ly);
      ly += MORE_H;
    }
  }

  ly += 14;
  ctx.fillStyle = pal.red;
  ctx.font = '400 22px "IM Fell English", Georgia, serif';
  ctx.fillText(tr("Challenges"), PAD, ly);
  ly += 24;
  ctx.font = '18px "EB Garamond", Georgia, serif';
  if (!itemLayouts.length) {
    ctx.fillStyle = pal.ink3;
    ctx.fillText(tr("No active challenges."), PAD, ly);
  } else {
    itemLayouts.forEach(({ it, lines }) => {
      const sym = it.status === "done" ? "✓" : it.status === "failed" ? "✗" : "○";
      ctx.fillStyle = it.status === "done" ? pal.done : it.status === "failed" ? pal.red : pal.ink3;
      ctx.fillText(sym, PAD, ly);
      ctx.fillStyle = it.status === "open" ? pal.ink : pal.ink2;
      lines.forEach((ln, idx) => { ctx.fillText(ln, PAD + 22, ly + idx * 22); });
      ly += lines.length * 22 + 8;
    });
    if (items.length > shownItems.length) {
      ctx.fillStyle = pal.ink3;
      ctx.fillText("+" + (items.length - shownItems.length) + "…", PAD + 22, ly);
    }
  }

  if (souls.length) {
    ly += (items.length > shownItems.length ? MORE_H : 0) + 30;
    ctx.fillStyle = pal.red;
    ctx.font = '400 22px "IM Fell English", Georgia, serif';
    ctx.fillText(tr("Souls") + " (" + souls.length + ")", PAD, ly);
    ly += 16;
    souls.forEach((ref, idx) => {
      const colW = LEFT_W / SOUL_COLS, x = PAD + (idx % SOUL_COLS) * colW, y = ly + Math.floor(idx / SOUL_COLS) * ROW;
      const im = soulImgs[idx], tone = soulTone(ref);
      ctx.fillStyle = tone === "pale" ? "#d8d0c0" : "#1d1a17";
      ctx.fillRect(x, y, FACE, FACE);
      if (im) {
        const crop = im.naturalWidth * 0.14; // the art has a wide empty margin
        ctx.save();
        if (tone === "faint") ctx.filter = "brightness(2.4)";
        ctx.drawImage(im, crop, crop, im.naturalWidth - crop * 2, im.naturalHeight - crop * 2, x, y, FACE, FACE);
        ctx.restore();
      }
      ctx.fillStyle = pal.ink;
      ctx.font = '17px "EB Garamond", Georgia, serif';
      ctx.fillText(fitText(ctx, TERMINA_SOULS[ref], colW - FACE - 14), x + FACE + 9, y + 28);
    });
  }

  // Right column: Party + Notes
  const rx = PAD + LEFT_W + COL_GAP;
  let ry = 290;
  ctx.fillStyle = pal.red;
  ctx.font = '400 22px "IM Fell English", Georgia, serif';
  ctx.fillText(tr("Party"), rx, ry);
  ry += 18;
  if (!partyList.length) {
    ry += 12;
    ctx.fillStyle = pal.ink3;
    ctx.font = '18px "EB Garamond", Georgia, serif';
    ctx.fillText(tr("Nobody."), rx, ry);
    ry += 28;
  } else {
    shownParty.forEach((m, idx) => {
      const im = partyImgs[idx];
      ctx.fillStyle = pal.paper2;
      ctx.fillRect(rx, ry, FACE, FACE);
      const form = monsterForm(gm, m);
      if (im && form) drawMonster(ctx, im, rx, ry, FACE, form);
      else if (im) drawCoverImage(ctx, im, rx, ry, FACE, FACE, FACE_POSITION[m.ref]);
      else {
        ctx.fillStyle = pal.ink3;
        ctx.font = '20px "IM Fell English", Georgia, serif';
        ctx.fillText((m.name || "?").charAt(0), rx + 15, ry + 29);
      }
      const killed = m.state === "dead" || m.soul;
      ctx.strokeStyle = killed ? pal.red : pal.rule2;
      ctx.strokeRect(rx, ry, FACE, FACE);
      if (killed) {
        ctx.save();
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(rx + 2, ry + 2); ctx.lineTo(rx + FACE - 2, ry + FACE - 2); ctx.moveTo(rx + FACE - 2, ry + 2); ctx.lineTo(rx + 2, ry + FACE - 2); ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = killed ? pal.ink3 : pal.ink;
      ctx.font = '600 17px "EB Garamond", Georgia, serif';
      const fate = m.state ? trFor(m.ref, (FATES[gm].find(f => f[0] === m.state) || [, ""])[1] || "") : "";
      const fateTxt = fateLabel(m.ref, m.state, fate, m.soul);
      ctx.fillText(fitText(ctx, m.name, RIGHT_W - FACE - 10), rx + FACE + 10, ry + 19);
      if (fateTxt) {
        ctx.fillStyle = killed || m.state === "sacrificed" ? pal.red : pal.ink3;
        ctx.font = 'italic 15px "EB Garamond", Georgia, serif';
        ctx.fillText(fitText(ctx, fateTxt, RIGHT_W - FACE - 10), rx + FACE + 10, ry + 37);
      }
      ry += ROW;
    });
    if (partyList.length > shownParty.length) {
      ctx.fillStyle = pal.ink3;
      ctx.font = '18px "EB Garamond", Georgia, serif';
      ctx.fillText("+" + (partyList.length - shownParty.length) + "…", rx + 44, ry + 8);
      ry += MORE_H;
    }
  }

  if (noteLines.length) {
    ry += 30;
    ctx.fillStyle = pal.red;
    ctx.font = '400 22px "IM Fell English", Georgia, serif';
    ctx.fillText(tr("Notes"), rx, ry);
    ry += 24;
    ctx.fillStyle = pal.ink2;
    ctx.font = 'italic 17px "EB Garamond", Georgia, serif';
    noteLines.forEach((ln, idx) => ctx.fillText(ln, rx, ry + idx * 22));
  }

  // Footer
  ctx.strokeStyle = pal.rule;
  ctx.beginPath(); ctx.moveTo(PAD, H - 46); ctx.lineTo(W - PAD, H - 46); ctx.stroke();
  ctx.fillStyle = pal.ink3;
  ctx.font = '14px "EB Garamond", Georgia, serif';
  ctx.fillText("arthurr-cesar.github.io/fear-hunger-run-planner · Portraits © Miro Haverinen", PAD, H - 27);
  return true;
}
function openRunCard(entry) {
  let theme = document.documentElement.dataset.theme === "light" ? "light" : "dark";
  const canvas = h("canvas", { width: "1000", height: "560" });
  // Drawing waits on fonts and portraits, so Download stays off until the newest draw has landed.
  const redraw = () => {
    dlBtn.disabled = true;
    drawRunCard(canvas, entry, theme).then(ok => { if (ok) dlBtn.disabled = false; });
  };
  const themeBtn = btn(theme === "dark" ? "Light card" : "Dark card", () => {
    theme = theme === "dark" ? "light" : "dark";
    themeBtn.textContent = tr(theme === "dark" ? "Light card" : "Dark card");
    redraw();
  }, "small");
  const dlBtn = btn("Download PNG", () => {
    canvas.toBlob(blob => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const slug = (entry.start || "run").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      const a = h("a", { href: url, download: "fh-" + slug + "-" + (entry.date || today()) + ".png" });
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      toast("Card downloaded.");
    }, "image/png");
  }, "primary");
  const close = () => { dlg.close(); dlg.remove(); };
  const dlg = h("dialog", { class: "setupdlg carddlg", "aria-labelledby": "cardDlgTitle" },
    h("h2", { id: "cardDlgTitle" }, "Run summary card"),
    h("div", { class: "cardwrap" }, canvas),
    h("div", { class: "inline" }, dlBtn, themeBtn, btn("Close", close, "quiet")));
  dlg.addEventListener("cancel", e => { e.preventDefault(); close(); });
  document.body.appendChild(dlg);
  dlg.showModal();
  redraw();
}

/* ======================= render ======================= */
/* Every render rebuilds the page, which would throw keyboard users back to the top. Controls without an id are found
   again by section and label; if the control is gone (a removed row), focus goes to the one that took its place. */
const FOCUSABLE = "button,input,select,summary,a[href]";
const focusLabel = el => el.tagName + "|" + (el.dataset.value || el.getAttribute("aria-label") || (el.closest("label") || el).textContent || "").replace(/^[✓+★] /, "");
function focusSpot(el) {
  if (!el || !el.matches || !el.matches(FOCUSABLE)) return null;
  const box = el.closest("section[id],details[id]");
  const list = Array.from((box || el.ownerDocument.body).querySelectorAll(FOCUSABLE)), label = focusLabel(el);
  return { box: box ? box.id : null, label, nth: list.filter(x => focusLabel(x) === label).indexOf(el), at: list.indexOf(el) };
}
function restoreFocus(d, spot) {
  if (!spot) return;
  const box = spot.box ? d.getElementById(spot.box) : d.body;
  if (!box) return;
  const list = Array.from(box.querySelectorAll(FOCUSABLE)), same = list.filter(x => focusLabel(x) === spot.label);
  const el = same[spot.nth] || same[same.length - 1] || (spot.box ? list[Math.min(spot.at, list.length - 1)] : null);
  if (el) el.focus({ preventScroll: true });
}
function render() {
  const active = document.activeElement;
  const focusKey = active && active.dataset ? (active.dataset.draft ? ["draft", active.dataset.draft] : active.dataset.note ? ["note", active.dataset.note] : active.id ? ["id", active.id] : null) : null;
  const selStart = active && active.selectionStart, selEnd = active && active.selectionEnd;
  const app = document.getElementById("app");
  const spot = !focusKey && app.contains(active) ? focusSpot(active) : null;
  if (miniIsStandalone) {
    const sy = window.scrollY || 0;
    document.body.classList.add("mini-body", "mini-standalone");
    document.getElementById("toc").hidden = true;
    app.replaceChildren(miniView(true));
    document.body.dataset.game = S.active ? S.active.game : game();
    document.body.dataset.view = S.active ? "active" : "plan";
    if (focusKey && focusKey[0] === "note") {
      const el = document.querySelector('[data-note="' + CSS.escape(focusKey[1]) + '"]');
      if (el) { el.focus(); try { if (selStart !== null && selEnd !== null) el.setSelectionRange(selStart, selEnd); } catch (e) {} }
    }
    restoreFocus(document, spot);
    updateStoreMsg();
    try { window.scrollTo(0, sy); } catch (e) {}
    scrollMiniToCurrent(window, document);
    return;
  }
  if (viewing) {
    app.replaceChildren(...viewerView().filter(Boolean));
    document.querySelector(".layout").classList.add("norail");
    document.getElementById("toc").hidden = true;
    document.body.dataset.view = "viewer";
    updateStoreMsg();
    renderMini();
    return;
  }
  const showActive = !!S.active && !viewPlan;
  app.replaceChildren(...(showActive ? activeView() : planningView()).filter(Boolean));
  const layout = document.querySelector(".layout");
  const toc = document.getElementById("toc");
  layout.classList.toggle("norail", showActive);
  toc.hidden = showActive;
  if (!showActive) {
    toc.replaceChildren(...[h("div", { class: "toctitle" }, "Plan"), TOC_PLAN.map(([t, id]) => h("a", { href: "#" + id }, t)),
      h("div", { class: "toctitle", style: "padding-top:10px" }, "Reference"), TOC_REF.map(([t, id]) => h("a", { href: "#" + id, onclick: () => { const el = document.getElementById(id); if (el && el.tagName === "DETAILS") { el.open = true; drafts["ref:" + id] = true; } } }, t)),
      S.history.length ? h("a", { href: "#history" }, "Run history") : null].flat(Infinity).filter(Boolean));
  }
  document.body.dataset.game = game();
  document.body.dataset.view = showActive ? "active" : "plan";
  if (focusKey) {
    const q = focusKey[0] === "draft" ? '[data-draft="' + CSS.escape(focusKey[1]) + '"]' : focusKey[0] === "note" ? '[data-note="' + CSS.escape(focusKey[1]) + '"]' : "#" + CSS.escape(focusKey[1]);
    const el = document.querySelector(q);
    if (el) { el.focus(focusKey[0] === "id" ? { preventScroll: true } : undefined); try { if (selStart !== null && selStart !== undefined) el.setSelectionRange(selStart, selEnd); } catch (e) {} }
  }
  restoreFocus(document, spot);
  updateStoreMsg();
  renderMini();
}

document.getElementById("langBtn").addEventListener("click", toggleLang);
document.getElementById("bugLink").addEventListener("click", reportDialog);
applyHeader();
applyTheme();
loadHash();
window.addEventListener("hashchange", loadHash);
document.addEventListener("keydown", e => {
  if (!viewing || viewAll || e.altKey || e.ctrlKey || e.metaKey) return;
  const t = e.target && e.target.tagName;
  if (t === "INPUT" || t === "TEXTAREA" || t === "SELECT") return;
  if (e.key === "ArrowRight") goSlide(slide + 1);
  else if (e.key === "ArrowLeft") goSlide(slide - 1);
});
if (document.getElementById("themeBtn")) document.getElementById("themeBtn").addEventListener("click", toggleTheme);
document.getElementById("exportBtn").addEventListener("click", exportJSON);
document.getElementById("importBtn").addEventListener("click", () => document.getElementById("importFile").click());
document.getElementById("importFile").addEventListener("change", e => {
  const f = e.target.files && e.target.files[0];
  if (!f) return;
  if (f.size > 2000000) { toast("Restore failed: this is not a planner backup."); e.target.value = ""; return; }
  const r = new FileReader();
  r.onload = () => importJSONText(String(r.result));
  r.onerror = () => toast("Restore failed: could not read the file.");
  r.readAsText(f);
  e.target.value = "";
});
document.getElementById("resetBtn").addEventListener("click", () => {
  if (confirm(tr("Reset the planner? This erases the plan, any run in progress, all ticks, notes, your sections and the run history for both games. Save a backup first if you want to keep it."))) resetAll();
});
window.addEventListener("pagehide", () => { pageClosing = true; });
function syncFromExternal(kind) {
  const st = getStore();
  if (!st) return;
  if (!kind || kind === "lang") {
    let saved = null;
    try { saved = st.getItem(LANG_KEY); } catch (e) {}
    if ((saved === "pt" || saved === "en") && saved !== LANG) {
      LANG = saved;
      applyHeader(); applyTheme();
      if (!viewing) render();
    }
  }
  if (!kind || kind === "theme") {
    let t = null;
    try { t = st.getItem(THEME_KEY); } catch (e) {}
    if (!t || t !== document.documentElement.dataset.theme) applyTheme();
  }
  if (!kind || kind === "minisec") {
    let raw = "";
    try { raw = st.getItem(MINI_SEC_KEY) || ""; } catch (e) {}
    if (raw !== lastMiniSecRaw) {
      miniOpenSec = loadMiniSec();
      if (!viewing) { if (miniIsStandalone) render(); else renderMini(); }
    }
  }
  if (!kind || kind === "state") {
    let raw = "";
    try { raw = st.getItem(KEY) || ""; } catch (e) {}
    if (raw !== lastSavedRaw) {
      clearMiniUndo();
      S = loadV2();
      if (!S.active) { confirmEnd = false; deathPanelOpen = false; ironmanPrompt = null; }
      if (!viewing) render();
    }
  }
}
if (syncChannel) syncChannel.addEventListener("message", e => syncFromExternal(typeof e.data === "string" ? e.data : null));
window.addEventListener("storage", e => {
  if (e.key === LANG_KEY) syncFromExternal("lang");
  else if (e.key === THEME_KEY) syncFromExternal("theme");
  else if (e.key === MINI_SEC_KEY) syncFromExternal("minisec");
  else if (e.key === KEY || e.key === null) syncFromExternal(e.key === null ? null : "state");
});
window.addEventListener("focus", () => syncFromExternal(null));
document.addEventListener("visibilitychange", () => { if (!document.hidden) syncFromExternal(null); });
render();



