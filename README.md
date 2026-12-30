# Sam's Camp Kit Planner

A single-page camping kit planner: open `index.html` in any browser (phone or desktop). No install or internet needed, and your data is saved in the browser.

## 🏕️ Trip (home screen)
The app now opens on your **next night out**:
- **Sky banner:** the card's picture follows the season and the real time of day where you're heading (12 scenes: spring, summer, autumn and winter at dawn, dusk and night). During the day it shows tonight's dusk. If the forecast for your trip date is rough (thunder, snow, gales, heavy rain, fog or heat) the picture switches to that weather and the caption says so.
- **Pictures throughout:** verdict icons, kit category icons (Kit, Classes, Pack), travel-mode icon in Getting there, a trip-type banner on Before you leave, icons on spot tags and on the morning-log "how warm were you" buttons, and pictures for no place picked, no backup and no signal.
- **Go / Go carefully / Not like this:** a verdict for the chosen date, loadout and place, with the reasons and **one fix** you can apply in a tap (pack the missing item, swap to the warmer bag, switch loadout, or fetch the forecast).
- **Cold-bag warning:** says plainly when your sleeping bag's limit is above tonight's low, and which of your bags is the right one.
- **Hypothermia signs and when to bail** appear whenever the forecast is colder than your kit.
- **Quick actions:** Start trip (asks for a back-by time and sends your plan), Tell someone, Night mode, I'm home, Morning log, My spots.
- **Alerts:** past your back-by time, kit that went away wet (dry it in 2–3 days), borrowed kit to give back, items needing repair, low gas, low power bank, no recent backup.
- **🚆 Getting there:** how you're travelling, travel time, walk-in distance, last train/bus back and first one home, and where you parked or locked the bike. Gives a **leave-by time** so you arrive about 45 minutes before sunset to scout. The details go into your check-in message.
- **✅ Before you leave:** bright kit to cover (from colours), red-light check, forecast, check-in sent, phone and power bank charged, gas, shelter dry and complete, water, smell-proof food, rubbish bag, a way home, plus extras for the trip type (solo stealth, with a mate, shakedown, woodland hammock, winter, canal).
- **👥 Going with a mate:** tick the shared kit they carry, and their share comes off your pack weight everywhere.
- **🔋 Kit condition:** power bank charge, gas left, when each shelter was last re-proofed, and wet/dried.
- **🛒 Shopping list:** wishlist items, missing essentials and things you wished you'd brought, with Decathlon / Mountain Warehouse / Go Outdoors links. Copy it as a list.
- **💾 Saved setups:** a loadout plus trip type you can reuse in one tap.
- **🔎 Search** across kit, loadouts, trips and spots.

## 🗺️ My spots
- **Pins** for places you've camped or scouted (tap the map, or use GPS when you're there), with stars, tags (hidden, flat, water near, signal, dog walkers, livestock, permission, sheltered), when people come by, and notes.
- **🔥 marks spots where you were seen.** The morning log sets it automatically, so you know to rest them.
- **Use for next trip** sets the forecast place. There are also directions and a search for 💧 water, toilets, pubs and cafés within 1.5 km.
- **⬇️ Save map offline** caches the map around a spot for no-signal use. Your nights show as 🌙 on the same map.

## 🌙 Night mode
- **Black and red screen:** big clock, first light countdown, and a **vibrate alarm 30 minutes before first light**. It keeps the screen awake, but set your phone's own alarm too.
- **📍 Where am I:** your **OS grid reference** and coordinates, worked out on the phone with no signal, ready for 999.
- **Buttons:** 👍 I'm OK message, 🥶 cold signs, 🔋 battery tips for the night's temperature, 🚪 bail plan (last train, where you left the bike).

## 📝 Morning-after log
- **About 30 seconds:** how warm you were, whether anyone bothered you, the actual low, 👍/👎 for your key kit, what got packed wet, what you wished you'd brought (added to the loadout for next time) and which spot.
- **Feeds** your warmth calibration, drying reminders, the spot's history, and **Trips → Your nights out**: nights this year, coldest night, km walked in, most-used loadout, pack weight over time, best and worst kit, and a map of every night.

## Other
- **Kit editor** has a **Borrowed from** field (it reminds you to give it back).
- **Data → 📤 Share backup file** sends it to Google Drive, email or WhatsApp-to-self. The home screen reminds you if you haven't backed up in 2 weeks.
- **Offline map tiles** are now actually cached (up to about 1,500).
- **Pitch Dark** has moved off the tab bar. It's at the bottom of the Trip screen.

## What it does

- **🤖 Add with AI** (Kit tab): copy a ready-made prompt into ChatGPT, Claude, Gemini or any AI chat, then tell it what you own. It looks up weights, sleeping-bag temperatures and mat R-values, rates rain/wind/bug protection on the app's scales, and sorts everything into the app's categories. The prompt lists the kit already in the app, so the AI won't add duplicates and can send *updates* (e.g. a weight you've measured). Paste its reply back in; you see a preview, likely duplicates are unticked, and nothing is added until you confirm (with undo).
- **🧭 Kit check** (Plan and Classes tabs): for the current conditions it lists missing essentials (shelter, bag, mat, rucksack, head torch, first aid, water bottle, waterproofs, a lighter if your stove has no igniter, warm hat on cold nights, map & compass, water treatment, and more). It also flags packed dead weight (e.g. gas with no stove, a lantern on a stealth trip) with a one-tap **− Remove**. It separates things you own but haven't packed (**+ Pack**) from things you don't own (**+ Wishlist**, with a typical weight). When even your best kit can't handle the forecast (too cold, too wet, too windy, wrong pegs, not enough gas), it suggests what to get and why. The bottom bar shows how many essentials are missing.
- **🥷 Stealth** (Plan tab): choose how hidden you need to be (not important / some / high). The current class gets a 0–100 stealth score from shelter profile (flat bivvy → raised hammock), the colours of your shelter, rucksack and clothing (camo → bright, set per item or guessed from the name), lantern and white-only head torch use, reflective trim and stove noise. You get the biggest improvements, a score breakdown and fieldcraft tips. High stealth makes auto-suggest prefer a bivvy and muted colours and leave the lantern at home.
- **🍲 Food**: tap *Plan meals with AI* for a prompt that includes your trip length, forecast, calorie target and packed cooking kit. Paste the AI's reply back to import a day-by-day meal plan with weight, calories, protein, cooking water and utensils per meal. The plan drives food weight and gas needed, checks you've packed the utensils it needs, adds a food section to the checklist, and can copy a shopping list or export CSV. You can also add meals by hand.
- **Your own kit**: first-time visitors choose between exploring the example kit (Sam's) or starting empty. **Data → Start fresh** clears everything on that device. Auto-suggest, warnings and the fuel planner work from item types and names, so they work with anyone's gear.

- **Kit**: every item you own, sorted into categories, with quantity, weight each, seasons, rain/wind/bug ratings, R-values and research notes. Tap an item to edit it. **+ Add item** has quick-fill templates (jacket, beanie, boots…). Each item can be marked *weighed*, *worn*, *needs repair*, or put on the **wishlist** (with price and which item it replaces, so you can see the weight you'd save).
- **Classes**: **💾 Save** your loadout (suggested classes stay as drafts until you save or discard them), or use the ⋯ menu to save a copy, rename, export or delete. Build loadouts with how many of each item you take. Mark items as **Worn** so they don't count toward pack weight. It comes with three presets (Winter Tent, Stealth Bivvy, Summer Hammock).
- **Pack**: a tick-off checklist for the active class, with a progress bar. You can print it or copy it as text.
- **Plan**:
  - **Route (GPX)**: import a GPX from HiiKER (or Komoot, AllTrails…). Shows distance, climb, an elevation profile and walking time per day (Naismith, slowed for heavy packs). If the hike was split into days, each day's end becomes a camp; otherwise camps are spaced evenly and can be moved to any waypoint. After a forecast it also shows the latest start time to pitch before sunset.
  - **Live forecast** for any place, or for every camp on your route at its own height, up to 16 days ahead (Open-Meteo, no key needed). Multi-night trips are planned for the worst night, with a night-by-night table.
  - **Overnight temperature chart** for the coldest night, with your comfort and limit lines, hours below comfort, and hours of darkness.
  - **✨ Suggest a class**: builds a loadout from the forecast. It picks the shelter, matches pegs to the ground, stacks mats to the R-value needed, adds layers until you're warm enough, and works out gas. A short list explains each choice.
  - **Heat-retention stack**: bag comfort temperature, minus layers and shelter, plus penalties for too little ground R-value, wind chill, damp air, and your personal calibration. It warns when a night drops below your bag's limit, and **Cheapest warmth to add** ranks unpacked layers and mats by °C per 100 g.
  - **Rain, wind and midge protection** compared against the conditions, plus warnings and tips.
  - **Fuel & water planner**: litres to boil and grams of gas needed (adjusted for wind and cold), compared with the gas you're carrying.
- **Plan extras**: dusk and first-light times (when you need the torch, when to be packed); **💧 Water on the way** (how much you need, what each UK water source needs: taps, streams, peat pools, canals) with a search for taps, pubs and cafés along your GPX route; **🧭 Access & Leave No Trace** for where you're going (England & Wales, Dartmoor commons, Scotland); and **📤 Tell someone your plan**, a plain message with your area, map link, shelter colour, forecast and a back-by time, ready for WhatsApp or text.
- **Lent out**: mark an item as lent to someone. It stays in your kit but Suggest skips it and the warnings flag it if it's packed.
- **📋 Paste a list**: type or paste plain kit ("2x spiral pegs 30g", "foam mat R2") and the app guesses categories, weights, R-values and bag comfort, with no AI needed. Guessed ratings are labelled *est.*, and the warmth verdict warns when it relies on estimates.
- **Trips**: log each night out with the actual low and how warm you slept. The app works out whether you sleep warmer or colder than its maths and applies that offset (you can turn it off).
- **Reports**: exporting a class (Classes ⋯ menu or Data tab) now includes a full report: conditions and darkness hours; weight breakdown; the warmth stack step by step with ground insulation and the verdict explained; rain/wind/bug protection and which item provides it; stealth factors and fixes; essentials; dead weight; things worth buying; warnings; fuel, food and route. Every item gets its role and justification. There's also a readable Markdown trip report, a richer CSV, and **🤖 Ask an AI to review it**, which copies the report with a review prompt for a second opinion.
- **Data**: export the kit list, the current class or the trip log (CSV or JSON), make a full backup and import it, and install the app.

## 🌑 Pitch Dark (Play tab)

A button-based text survival game played with a real loadout from the planner. Pick a class, a scenario and a difficulty. Scenarios: *Off the Towpath* (−1°C November night by the Hurleston canals), *Storm Night* (35 mph gusts and rain, so loose pitches can fail), *Midsummer Midges* (warm, still and buggy, where you need a midge net and can overheat), *Dartmoor Commons* (legal wild camp on the open moor) or this class's own Plan conditions. Then walk in, choose a pitch, race the sunset, and get through the night hour by hour.

- **Five meters:** 🔥 warmth, ⚡ energy, 💧 dry, 🙂 morale, 👁️ suspicion. Warmth drains each hour using the planner's own warmth maths (layers you've actually put on, mats, shelter, wind, damp) against the overnight temperature. Starting suspicion comes from the class's stealth score, and energy drain from pack weight.
- **Kit matters:** choices you can't make show 🔒 and what's missing (head torch, flask, metal pegs, lighter…). Wrong pegs on frozen ground, a flask at 3am, the parka laid over the bag rather than worn inside it: it all plays out.
- **No death:** nights end with dawn, walking home (always available at night), bailing out, being moved on, calling it, or exhaustion.
- **Debrief:** grades (warmth, sleep, stealth, Leave No Trace, weight), the turning point of the night, and **Night Notes** with one-tap fixes back in the planner (+ Pack, + Wishlist). You can log the run as a practice night (shown on Trips, never used for calibration), replay the same night, or copy the story.
- Red night theme during night scenes. Progress autosaves.
- **The night (v3):** "Settle down and sleep" runs in blocks of up to four hours, broken by whatever wakes you: cold, a full bladder, a flapping corner, footsteps. Awake, you choose between real trade-offs. Layers and snacks rustle (so suspicion rises if someone's near), a torch lights you up (red light much less), sit-ups warm you but cost energy, and the flask cools through the night. Some choices come back later: skip the wee, skip dinner, or pull the bag over your head and you'll pay for it hours on. False alarms hide their outcome (❔), so you never know if it's a fox or a person. Walking pace and pack weight matter on the way in, and walking out shows how long it'll take. The ending tells you what hurt most and what held up.
- **🌑 Pitch Dark, the full game (Play tab):** a top-down survival and stealth game played with your real kit. Pick a location (Off the Towpath, Storm Hill, Midsummer River, Dartmoor Commons, or anywhere on the real map), a loadout and a difficulty.
  - **The world** is a 400 m square, either generated or built from real OpenStreetMap data around the spot you tap: fields with hedgerows and gates, woods, canals and rivers, paths, roads, farms and houses, all with real height. Trees change with the season, and moored boats and houses light up after dark.
  - **Play:** tap to walk, 🤫 sneak, use your 🔦 torch (white, or red if your kit has it), and ⛺ pitch where you stand. The pitch preview rates the spot (Hidden, Shelter, Ground, Dry) and lets you turn the door away from the wind. Your kit drawer has layers to wear, food, water, flask, wee, dry socks, phone forecast and charging, filtering at the water's edge, plus camp jobs: stash food, hide bright kit, rig a poncho or tarp awning, vent, cook, boil for the flask.
  - **Survival:** your body runs on the planner's own warmth model, using the layers you're actually wearing, your shelter and mats, the real temperature curve, wind at your spot and damp. You also track energy, dryness, morale, hunger, thirst, bladder and sweat. Sleep fast-forwards until something wakes you: cold, a full bladder, rain, a flapping corner, an owl, a dog, first light.
  - **Stealth:** dog walkers (whose dogs can smell you), joggers, the farmer doing his rounds, a gamekeeper with a lamp, teenagers at the bench, anglers at dawn and cars with headlights all walk real paths. Each has a sight cone (torches narrow and lengthen it) and hearing. Your noise shows as rings, and the 👁️ gem shows how visible you are. If they spot you, you talk your way out, or pack up and move on within the hour.
  - **Wildlife and moments:** tawny and barn owls, foxes after your food, badgers, roe deer at dawn (stay still), kingfishers, glow-worms (torch off), ponies and cattle, shooting stars you can tap, rarely the aurora, frost, fog and the dawn chorus. Nights get random twists: full moon, hard frost, lambing season, cattle, a gamekeeper, a pub night, a meteor shower.
  - **Morning report:** stars, grades (Warmth, Sleep, Stealth, Leave No Trace, Weight), a map of your route, the moments you saw, and Night Notes with buttons to pack missing kit into the class. A journal, 16 badges and a daily challenge (same night for everyone that day). Nights auto-save and can be resumed.
  - **Progression (v2):** every night earns XP, even bad ones. You climb 15 ranks from *Car Camper* to *Pitch Dark Legend*, unlock Storm Hill, Midsummer River and Dartmoor as you go, and earn perk points for 9 perks: Soft Step, Night Eyes, Quick Pitch, Warm Blooded, Hedge Ghost, Smooth Talker, Deep Sleeper, Naturalist and Iron Bladder. A no-torch challenge gives +30% XP.
  - **Each night:** 3 random contracts (photograph a hare, find the geocache, pitch 80+ hidden, sleep 6 hours, get through unseen, explore half the map, cook after dark, pick up litter…). Litter by paths and benches gets picked up as you walk past. There's a hidden geocache to hunt with the phone's hot/cold app, and two *perfect pitches* to discover. A 🗺 map has fog of war that clears as you explore.
  - **Wildlife photography:** a 📷 button appears when an animal is close and lit. Photos rate 1 to 3 stars (closer, better lit, standing still), and the camera shutter can spook animals at night. The album has 12 species, from fox, badger, roe deer, barn and tawny owl to hedgehog, brown hare, heron, bats, ponies, cows and kingfisher, with hints for the ones you haven't found.
  - **Stealth (v2):** 🫥 lie flat to vanish in the grass, an awareness ring fills over anyone noticing you, the screen edge pulses red, and you hear a heartbeat. *(Awareness meters and light/noise indicators are standard stealth design: Thief, Splinter Cell, Dishonored.)*
  - **Useful for real trips:** camp comfort (●○○○○) rewards a hidden, sheltered, flat, dry pitch with an awning, food stashed and a vented shelter with better sleep, like Valheim's rested bonus. The kit drawer lists 🔒 *Missing from this class* items, with buttons that add the gear you own to your real class. The morning report shows *How your kit did* (thermal margin at the coldest point) and lets you 📓 log the night as a practice trip on the Trips tab.
  - **Sound:** wind, rain, owls, barking, footsteps (crunchier in frost), pegs being hammered. The *Classic story mode* (the earlier text game) is still linked at the bottom of the Play tab.
- **v5 (after a Gemini review):** one big ▶ Play button for the next mission; **🧪 Kit test** replays the exact same night (same weather, people and twists) with another loadout and compares grades, warmth margin, sleep and weight side by side; quiet hours of sleep fast-forward ("deep sleep") until something is near; 7 new night dilemmas with real trade-offs (condensation vs draught, numb hip vs noise, wind veering into the door, footsteps in the dark, frost, a text from a mate, pack before dawn or sleep on); hikes ask "camp now or push on?" at dusk and full dark with the distance to the next waypoint; two contracts a night; XP and rank fold away under the Night Notes.
- **v6, "the night is the game":**
  - **👁 Scout lens:** tap the eye. Red shows where people on paths, roads and yards could see you, and green shows hidden pockets. It also lists who's due and when (dog walker ~17:26, farmer ~20:21…).
  - **👂 Night Ears:** sounds wake you from a direction: tawny owls, a screaming vixen, a barking muntjac, roe deer, a badger, a hedgehog, a sheep that coughs like a person, a pheasant, a barn owl. You hear it (synthesised, panned left or right), read what it sounded like, and decide what it is.
    - Real people and dogs nearby trigger it too. Guess right and you freeze: no rustle, no snoring.
    - Mistake an animal for a person and you lie rigid for 20 minutes. Mistake a person for an animal and you roll over noisily.
    - The 🔦 Look button tells you for sure, but lights you up.
    - Every sound you work out goes into a **Night Sounds** book, where you can replay it. So you learn real UK night sounds.
  - **Close-up nights:** the camera moves in on your camp after dark, with moonlight that changes with the moon's phase, stars on clear nights, your breath in the cold and Zzz while you sleep.
  - **🏕️ Camp routine:** one tap does the right jobs in order: stash food, hide bright kit, awning if wet or frosty, vent if damp, wee, sleep layers on, get in. Each job still takes time.
  - **Dawn getaway:** a countdown to the first dog walker, and a 👻 bonus for being gone before them. Packing early in the dark counts as making it to morning.
  - **Your night:** a sleep-tracker strip on the morning report, with asleep/awake blocks, your warmth line and an icon for every sound, decision, sighting and moment.
  - **Mission intro card** with Ray's brief. The pitch preview shows real scores and ✅/❌ against your mission and contract targets. Your phone vibrates on sounds and when you're spotted.
- **v7 (ideas from a Gemini brainstorm):**
  - **Chains:** problems now chain into each other across the night.
    - The **unseen neighbour**: a gate latch, then a torch sweeping the hedge, then a voice on the phone.
    - A **squall**: a guy-line pings loose. Abandon the flapping and the bullocks come to investigate.
    - A **slow puncture** in your inflatable mat: ignore it and at 3am you're lying on cold mud.
  - **Line in the sand:** at half two, if you're shaking, you choose to grit it out, warm up, or walk to the town lights. Bailing is a proper, respectable ending.
  - **Panic pack:** someone's close while you pack, so cram it (4 minutes, wet socks) or roll it neatly and risk it.
  - **🎲 Night modifiers:** Forgot the pegs, Dodgy curry, and Full moon with a clear sky. Each is worth +25 XP if you make it to morning.
  - **Deadpan summaries** on the morning report, such as "Bailed at half two… beaten by a slow puncture" or "Made it. 8.6 hours of sleep. Nemesis tonight: one loose guy-line."
- **🗺️ Real map mode:** choose *Real map* as the scenario. Scroll a real OpenStreetMap of the UK (⛰ switches to OpenTopoMap with contours), load a HiiKER GPX route or use the class's route, and tap where you'd camp. The game surveys that exact spot using OpenStreetMap data (Overpass API) and Open-Meteo elevation: woods (inside or how far to the edge), canals, rivers and streams, footpaths and tracks, roads, buildings and farms, the nearest village, pubs and water taps, height compared with the land around it, and national parks.
  - The spot decides the pitch type (woodland, field edge, by the water, high and open), how hidden you are, and which events happen: dog walkers only near paths, cars only near roads, the farmer only near farms, road noise near big roads, damp by water, wind up high. Dartmoor counts as legal.
  - The night uses the real forecast for that place and date (up to a week ahead), with real sunset, sunrise and moon phase (a full moon makes you easier to spot in the open). Offline, it uses typical weather for the month.
  - Walk distance and climbing come from the GPX up to your spot, the waypoints you pass appear in the story, and a live map card follows you along the route.
  - Map tiles you've looked at are cached for offline use (last ~600 tiles). Map data © OpenStreetMap contributors.
- **Systems (v4):** a status row tracks 🥤 water, 📱 phone battery, 🔦 torch battery, 🍫 food and ☕ flask, plus states like thirsty, hungry, sweaty, bursting, raining and "someone nearby".
  - **Water** runs down as you walk (faster when warm) and goes into cooking. Run out and you tire. Top up at taps or filter from the cut or a stream.
  - **Sweat:** walking hard in layers soaks your base layer, and once you stop it chills you. Strip off, or change into dry sleep socks and base layer.
  - **Hunger clock:** six hours without food and your body's heater runs low. Calories are heat.
  - **Batteries:** phones die fast in the cold unless they're in the bag with you, and the power bank recharges them. Torch use drains the torch, and a flat torch means no torch options.
  - **Forecast:** rain and gusts arrive at a set time. Checking your phone tells you when, so you can get ready.
  - **Camp jobs:** before bed, choose from stashing food (or a fox raids it), clearing the ground under the mat, hiding bright kit, packing spare clothes in the dry bag, planning your way out, filtering water, venting the shelter and having a wee. Each takes time while the cold and the dark come in.
  - **Kit actions at night:** drink, boil water to refill the flask (if you have a stove), use the flask as a hot water bottle, change socks, take a layer off if overheating, check the phone or charge it.
- **Feedback and record:** every choice shows its meter changes (🔥−6 ⚡+3). The debrief shows your best move. A 🏅 Record panel tracks 16 achievements, nights to dawn, and how the recurring locals (boater, farmer, dog walker, angler, ranger) feel about you. They remember you between nights.
- `tests/game_bot.py` plays hundreds of nights per loadout to check balance: on the towpath the Winter Tent always reaches dawn with sensible play, the Stealth Bivvy ~85% and the Summer Hammock never (by design). Storm and midsummer are survivable with any class played well; Dartmoor beats the hammock.

## Layout

Sections and categories fold away and remember whether you left them open. Each section header shows a one-line status (e.g. *Warmth: 2°C vs −1°C, too cold*), so you can see everything at a glance and open only what you need. In the kit check, tap any item to see what it is, why it matters and what to look for.

## Install as an app

Open **https://schitmuncher.github.io/sams-camping-app/** and tap **📲 Install** (top-right). On Android, Chrome and Edge this opens the browser's own install prompt. On iPhone, Samsung Internet and others it shows the exact taps for that browser. Once installed it runs full-screen, works offline (only the forecast needs signal), and the home-screen icon has shortcuts straight to the checklist, trip planning and your kit (long-press the icon).

## Hosting on GitHub Pages

Go to Settings → Pages → Source: *Deploy from a branch* → `main` / root. The app will then be live at `https://schitmuncher.github.io/sams-camping-app/`.

## Notes on the data

Weights and ratings were checked against retailer and manufacturer listings (November 2026). Items marked "est." in their research note have no published figure. Budget gear like the Coolzon bag and AKSOUL mat has no official EN/ISO temperature or R-value, so those numbers are estimates. Edit any item to put in your own measured values.

## Credits

## Sam's kit is built in

`seed.js` holds Sam's kit (62 items), loadouts, trips, home area and Meet-ups, taken from his phone backup of 30 Dec 2026. A fresh install, a new phone, or cleared browser storage starts from it instead of the example kit. A phone that already has data keeps its own. Old game saves and screen settings are left out. To refresh it, export a backup on the phone and replace `seed.js` with the new data.

## Meet-ups

The **👥 Meet-ups** card on the Trip tab keeps a list of places for each person you go out with, and how you get about once you're together. Each person has:
- **How you travel:** they can drive (lift from the station), no car (public transport and walking), or walking from the station, plus notes.
- **Where you meet:** stations, each with a train-search button from Nantwich (Trainline open return for mind-map stations, otherwise National Rail) and 📍 Google Maps.
- **Places:** 🥾 days out, ⛺ campsites and 🌙 wild camps (anything at £0 or called a wild camp) with hub, drive or travel time, price per night and notes. Filter by type and hub, sort by shortest drive or cheapest stay. Tap a place for Google Maps (uses the postcode when there is one), 🔎 to search it, 🎒 for kit, ⋯ to edit or delete.
- **🎒 Kit for a place:** a checklist for a day out, campsite or wild camp (switch at the top), matched against your own kit list, with a cold-month version Oct–Mar. ✓ shows which of your items covers each need, ⚠️ shows a gap (for example no stove in your active kit). It also picks your best loadout for the trip; **Use it** makes it the active loadout and opens the Pack tab.

It starts with **Orange Peel (Will)** (lift from Shrewsbury or Wellington; 9 days out and 9 overnights from Sam's Gemini chat) and **Molly** (meet in Stockport, public transport and walking; empty, ready for Gemini). **🤖 Add someone with AI** (also **➕ Add** on the Trip card) gives you a prompt to download or copy for Gemini or any AI. The AI asks you a few questions about the person (who, where you'd meet, whether they drive, what you like doing, budget), finds places, and makes a .txt file in a set format (`# Person`, Name, Travel, Meet at, Notes, then the Day Out and Overnight tables; several people per file is fine). Load the file and they're added with all their places; a person with the same name is updated instead. **Who for?** picks someone already in the list: the prompt then carries their whole current entry and an "already listed" list, so the AI only adds new places and returns the whole updated person. Loading it merges by name (same place = updated, new = added), so nothing doubles up. The per-person ⬇️ For Gemini prompt also lists what's already there. **➕ Add by hand** is still there.
- **🎡 Wheel per person:** on each person's page, spin for somewhere to go together. The result shows the place with a train button to the right meeting station, Maps, a search and 🎒 kit. ⚙️ Settings (saved per person): type (day out, any overnight, campsite, wild camp), meeting hub, max drive or travel time, max price per night (or free only), skip last 2 results, and tap places to take them off the wheel. Recent results can be cleared.
- **🥾 Walks together:** on a person's page, load GPX files (Strava, Komoot, OS Maps, AllTrails, Garmin, phone trackers; several at once is fine). Each walk shows distance (km and miles), height climbed, highest point, time, date, the route shape and a height profile, with 📍 for the start. The tab totals walks, distance, metres climbed and the highest point you've reached together. Duplicates are skipped; ⋯ renames, re-dates, moves a walk to another person or deletes it. Walks you've done are passed to Gemini in the prompts so it can suggest new ones.

**With Gemini:** in a person's page, **⬇️ For Gemini (.txt)** saves a prompt with how you travel, where you meet and the current list as two tables (Day Out, Overnight). Upload it to the Gemini camping notebook; it's asked to reply with a downloadable .txt in the same table format. **📂 Load Gemini's reply** reads the tables (from a file or pasted text, including the tables Gemini writes in chat) and replaces or adds to the list, with undo.

The code is in `people.js` (loaded after the main script in `index.html`). The people and places are saved on the phone and go into backups.

## 🚆 100 day trips (tick list)

Sam's "100 Realistic Day Trips from Nantwich" guide (data in `trips-data.js`): 68 by train (direct, via Crewe, via Stockport/Manchester, via Shrewsbury) and 32 with Orange Peel from Wellington or Shrewsbury.
- Tick each one off; the date is saved. Filter by To do / Done / ⭐ Keep list, by route, by mood (half-awake, rainy day, fungi, bivvy recce, big horizons), or search.
- Each trip has 🚆 Trainline (or National Rail), 📍 Maps, 🔎 search and 🎒 kit.
- **Wheel and dart:** the Random station wheel has a "100 day trips" source with its own settings (route, journey time, mood, skip ticked, Keep list only). Tick a trip off from the result.
- **Map:** a "100 day trips" layer on the all-places map, with ✅ for ones you've done; GPX for HiiKER.
- **Meet-ups:** Will's 32 trips are added to his places once (ones he already has aren't doubled), so they're on his wheel, dart, map and kit lists too.

## 🗺️ Map of all my places, 🎯 dart and HiiKER

- **Map of all my places** (card on the Trip tab, or 🗺️ on each person's page): mind-map stations, campsites and places, every Meet-ups place and meeting station, saved spots, and GPX walks drawn as lines. Chips turn each layer on or off. Tap a pin for Trainline/National Rail, Google Maps, things to do, 🎒 kit and 🥾 HiiKER.
- Places are found once with postcodes.io (if there's a postcode) or OpenStreetMap Nominatim, and remembered on the phone. Anything not found, or in the wrong spot, can be pinned by hand: 📌 then tap the map.
- **🎯 Dart at a map**: both wheels (Random station and each person's wheel) have a Wheel / Dart switch. The same settings decide what's on the board. Every place has an equal chance, or tick **Real dart** and it lands anywhere, with the nearest place winning (so busy areas get hit more).
- **HiiKER**: HiiKER has no links to a given spot, so:
  - 🥾 HiiKER on a pin copies its coordinates and opens hiiker.app/map. Paste them into **Go to location**.
  - ⬇️ GPX for HiiKER saves the pins on the map as waypoints, plus walks as tracks. In HiiKER: Home → upload arrow → Choose files. Waypoint-only files come in as a waypoint group.
  - Walks recorded in HiiKER: Download → Export File → GPX, then add the file to a person's Walks tab. Each person's walks can be exported back to GPX too.

## Nantwich-to-Anywhere mind map

Tap the **🧭 Nantwich-to-Anywhere** card on the Trip tab. It's Sam's NotebookLM mind map: direct and one-change rail from Nantwich, canal and footpath corridors, the local bus and £3 Go-Too zone, the campsite directory, and the gear arsenal with the 7 modular setups and stealth pitch rules. Tap a branch to open it, or use Open all and search. The Trip-tab search also finds entries in the map.

**Three views:** 🗺️ **Map** (the tree), 🚆 **Trains** and ⛺ **Campsites**. The Trip-tab card jumps straight to each and lists the trips within budget.

- **Trains:** every station with its time, open-return fare with your 26-30 Railcard, and changes, sorted cheapest, quickest or A–Z. Set the budget (default £20: green chips are within it, amber over) and the day you're going out. Tapping a station, in the list or the map, opens a Trainline search for an open return from Nantwich on that day from 09:30. Trainline's search link takes the stations, date, ticket type and traveller's age, but not the railcard, so add your saved 26-30 Railcard in Trainline if it isn't already ticked. Station ids come from Trainline's public route pages. Acton Bridge has none, so it opens Trainline's own search.
- **🎡 Random station wheel** (top of Trains, or 🎡 Random on the Trip card): spin to pick somewhere to go. The result has an open-return Trainline button, Maps, and **🔎 Things to do in …**, a Google search for the town the station serves (Liverpool for Lime Street, "Whitchurch, Shropshire" and so on). The same 🔎 search is on every station and campsite in the Map, Trains and Campsites views (campsites search the town they're in). **🧹 Clear** next to Recent spins empties the list (with undo). **⚙️ Settings** sets max fare (default £20), max journey time (default 1h 30m), changes (any, direct only, up to 1), which lines (direct from Nantwich, or via Crewe/Shrewsbury), whether stations with no fare or time saved can come up, and whether to skip your last 3 results. Tap station names to take them off the wheel or put them back; greyed ones show why the settings rule them out. The last 10 spins are kept.
- **🇬🇧 All of Great Britain** (switch at the top of the wheel): every National Rail station (2,609) in the draw instead of just the mind map. The wheel shows 20 of them, and the winner is picked fairly from the whole list. Settings: distance from Nantwich (at least / at most, straight line), rough journey time, direction (N/E/S/W), England, Wales and Scotland, skip London stations, skip last 3. The result shows distance, direction and a **rough guess** at journey time worked out from the distance. **🚆 Times & fares (National Rail)** opens a day-return search from Nantwich (out 09:30, back 17:30 on your trip day) with the real fares; add the 26-30 Railcard there. **🚫 Never land here** takes a station out for good (undo, or tap it under Settings to put it back). Mind-map stations keep their saved fares, times and Trainline link. There's no free fares feed, so the app can't show prices for all stations itself.
- **Campsites:** price per night, miles and notes, sorted cheapest, nearest or by tier. Tapping one opens it in Google Maps (with the postcode when the map has one).
- **⋯ on any entry:** open in Trainline or Maps, copy, edit, add an entry under it, or delete it (with undo).

Prices and times live in the entry text, such as "Frodsham: £12.10-£15.75 open return (26-30 Railcard), 1h 05m-2h 12m, 1-2 changes", so Gemini updates them too. The prompt asks it to keep to that format.

**Keeping it up to date with Gemini:**
1. Tap **⬇️ Download for Gemini (.txt)**. It saves `nantwich-to-anywhere-mind-map-<date>.txt` to Downloads: the instructions for Gemini at the top and the whole map underneath. On a phone, **📤 Send file** hands the same file straight to the Gemini app. (**📋 Copy text** is still there for short maps.)
2. Upload the file to your Gemini camping notebook and ask it to follow the instructions at the top. It's asked to correct and expand the map from your previous chats and plans, and to reply with just the updated list in a code block (or a .txt file) plus a short list of what changed.
3. Save or export Gemini's reply as a .txt or .md file, tap **✏️ Update → 📂 Load Gemini's reply**, check the "Reads as … entries" line and Save. Pasting works too. The app takes the list out of the code block and ignores the rest. Undo is on the toast, and **Restore original** puts the starting map back.

You can also edit the list by hand in Update (two spaces = one level deeper). The map is kept on the phone and goes into backups.

App icon and the empty-state map picture were made with Higgsfield (Nano Banana 2). The season, weather and trip-type banners, icon sets and the other empty-state pictures were made by Sam with Gemini (Nano Banana). All live in `assets/` and the root icon files; `og.jpg` is the link preview.

Game art: Kenney (www.kenney.nl), CC0: Tiny Town, Roguelike/RPG pack, RPG Urban Pack. The sprites used are packed into `assets/pd_sprites.png` and embedded in `index.html`. Map data © OpenStreetMap contributors. Weather and elevation from Open-Meteo.

Station list (assets/stations-gb.json): [davwheat/uk-railway-stations](https://github.com/davwheat/uk-railway-stations), under the Open Database License (ODbL), originally from Trainline EU's stations data.
