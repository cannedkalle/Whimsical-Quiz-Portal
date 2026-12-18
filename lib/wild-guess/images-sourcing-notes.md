# Balls in the Ballpark — image sourcing notes

Photos on the option cards (the `.wg-choice-grid` buttons) and on the
reveal sides (the `.wg-reveal-sides` articles), in the same format: a large
16/10 photo, then the label. One entry per subject id in
`lib/wild-guess/images.mjs`: 163 of 163 subjects covered, zero nulls.
Expanding the pool is data-only — add a subject to
`lib/wild-guess/subjects.mjs` and one entry here.

Where a photo loads, it replaces the emoji (the original deprecate-emoji
direction); where an image fails to load, no photo element renders and the
emoji shows as the fallback. The reveal sides carry the subject id through
`buildReveal` so they use the same manifest lookup as the choice cards.

## The bar (Kai, 2026-10-28)

"Don't over complicate it. Treat the image as an attention catcher or an
illustration." The image should loosely evoke the label and catch the eye;
it does not need to depict the subject exactly. A generic representative is
fine (any fly for midge wingbeats, any whale for blue whales, a beach for
grains of sand). Nothing was rejected for inexact species or
generic-vs-specific mismatch, and no entry was dropped over a verification
technicality.

## Sourcing

Four parallel workers, ~41 subjects each, Commons files only, filenames
taken from actual search/category results — never guessed. All 163
filenames and licenses were then verified against the Commons API
(`imageinfo` / `extmetadata`): 162 existed on first pass. The API
`LicenseShortName` wins wherever a worker's snippet differed (4 cases:
cat CC0 1.0 → CC0; sandcastle "version of choice" → CC BY-SA 4.0; people
weight CC BY → CC BY 4.0; Lake Erie "license of choice" → CC BY-SA 3.0)
and filled 22 licenses the workers had left uncertain.

## Replacements and flags

- **Cheetah running** (`speed-a-cheetah-running`): the worker's file
  ("Cheetah-GO!.jpg") does not exist on Commons. Replaced with
  "Cheetah Run.jpg" (CC BY 2.0, Mark Dumont), verified via the API.
- **Body surface** (`area-the-outer-surface-of-an-adults-body`): the
  textbook illustration is Leonardo's Vitruvian Man — a classical nude
  figure drawing, public domain. Kept deliberately; swap it if the
  portal's audience makes that the wrong call.
- **Snail** (`duration-a-snail-crossing-the-united-states`): license is
  "Copyrighted free use" per the API — a free license permitting any use,
  so it passes the test allowlist, which documents it explicitly.
- **Butterfly photos** (`duration-an-adult-butterflys-life`,
  `count-tiny-scales-on-a-butterflys-wings`): GFDL 1.2, same as the
  Outsider mosquito photo; the allowlist covers GFDL for the same reason.
- **Authors recorded as "Unknown"** (2): the oak photo
  (`duration-an-acorn-growing-into-a-full-sized-oak`) and the heart photo
  (`volume-the-blood-one-heart-pumps-in-a-day`) — the API returns no
  artist for either.
- **Same file, several subjects** (fine — the manifest is keyed by
  subject id, and cards show one subject at a time): Webb's First Deep
  Field (stars in the observable universe; age of the universe), the
  Apollo 17 Earth photo (weight of Earth; distance around Earth), and the
  NOAA blue whale photo (all blue whales' weight; blue whale heartbeats;
  a blue whale's weight).

- duration-high-fiving-every-kid-in-your-school: File:US Navy 110804-N-DR144-456 Master Chief Petty Officer of the Navy (MCPON) Rick D. West high fives Commander, Naval Surface Force U.S. Pacific Fleet.jpg — Public domain, U.S. Navy photo by Mass Communication Specialist 2nd Class James R. Evans. Verified 2026-11-01.
- duration-ants-carrying-away-your-picnic-sandwich: File:Ants carrying food.jpg — CC0, DKDEVS. Verified 2026-11-01.
- duration-stacking-pennies-to-the-top-of-the-empire-state-building: File:Stack of pennies.jpg — CC0, Doorknob747. Verified 2026-11-01.
- duration-a-caterpillar-crawling-up-a-beanstalk-to-the-clouds: File:Caterpillar on leaf 03.jpg — CC BY-SA 4.0, Sabina Bajracharya. Verified 2026-11-01.
- duration-a-spider-spinning-a-web-over-your-whole-house: File:Spider web Luc Viatour.jpg — CC BY-SA 3.0, Luc Viatour. Verified 2026-11-01.
- duration-blowing-up-a-hot-air-balloon-with-your-lungs: File:Cappadocia Balloon Inflating Wikimedia Commons.JPG — CC BY-SA 3.0, Benh LIEU SONG (Flickr). Verified 2026-11-01.
- duration-an-ice-hotel-melting-in-spring: File:Icehotel entrance.jpg — CC BY-SA 2.5, Markus Bernet. Verified 2026-11-01.
- duration-reading-all-seven-harry-potter-books-out-loud: File:Stack of Books for decor.jpg — CC BY-SA 4.0, mycurrency.com. Verified 2026-11-01.
- duration-counting-to-one-million-out-loud: File:Child calculating with fingers.jpg — CC BY-SA 4.0, Jeuwre. Verified 2026-11-01.
- duration-a-termite-eating-a-pencil: File:Coptotermes formosanus shiraki USGov k8204-7.jpg — Public domain, Photo by Scott Bauer. Verified 2026-11-01.
- duration-a-sloth-walking-a-marathon: File:Bradypus.jpg — Public domain, Stefan Laube (Tauchgurke). Verified 2026-11-01.
- duration-mowing-all-of-central-park-alone: File:Sheep Meadow Central Park NYC 2007 001.jpg — Public domain, Gryffindor. Verified 2026-11-01.
- duration-a-penguin-waddling-all-the-way-around-antarctica: File:Aptenodytes forsteri -Snow Hill Island, Antarctica -adults and juvenile-8.jpg — CC BY 2.0, Ian Duffy from UK. Verified 2026-11-01.
- duration-grass-swallowing-a-parked-car: File:Abandoned cars overgrown with plants in a natural setting.jpg — CC BY 2.0, Shixart1985. Verified 2026-11-01.
- duration-a-robot-vacuum-cleaning-all-of-heathrow-airport: File:Roomba original.jpg — CC BY 4.0, Larry D. Moore. Verified 2026-11-01.
- duration-walking-to-the-moon: File:Full moon partially obscured by atmosphere.jpg — Public domain, NASA. Verified 2026-11-01.
- duration-a-message-in-a-bottle-drifting-across-the-pacific: File:Message in a bottle - geograph.org.uk - 1095870.jpg — CC BY-SA 2.0, Ashley Dace. Verified 2026-11-01.
- duration-growing-a-beard-down-to-your-toes: File:Sarwan Singh - Longest Beard World Records 2014 in India.JPG — CC BY-SA 3.0, Paavans. Verified 2026-11-01.
- duration-painting-the-white-house-with-an-art-brush: File:North Façade White House.JPG — Public domain, Nishkid64. Verified 2026-11-01.
- duration-a-mail-carrier-delivering-to-every-house-in-america: File:CAMPBELL, MRS. PARMLEE. WOMAN MAIL CARRIER. DELIVERING MAIL TO MRS. NELLIE McGRATH LCCN2016868589.jpg — Public domain, Harris & Ewing, photographer. Verified 2026-11-01.
- duration-building-the-great-pyramid-brick-by-brick-all-by-yourself: File:Great Pyramid of Giza.jpg — CC BY-SA 3.0, kallerna. Verified 2026-11-01.
- duration-a-beaver-building-the-hoover-dam: File:American Beaver.jpg — CC BY-SA 2.0, Steve from Washington, DC, USA. Verified 2026-11-01.
- duration-a-dog-digging-a-tunnel-to-china: File:Dog (Flatcoated retriever) digging a hole on the beach.jpg — CC BY-SA 4.0, Hondenfun.nl. Verified 2026-11-01.
- duration-a-lumberjack-chopping-down-the-whole-black-forest-alone: File:Madera Sugar Pine Company fellers undercut 1911.jpg — Public domain, Madera Sugar Pine Company. Verified 2026-11-01.
- duration-a-dripping-faucet-filling-an-olympic-pool: File:Dripping Tap.jpg — CC BY-SA 4.0, Ramani Marimuthu. Verified 2026-11-01.
- duration-carving-mount-rushmore-with-a-chisel: File:Mount Rushmore2.jpg — Public domain, Rise Studio, Rapid City, S. Dak. Copyright not renewed. Verified 2026-11-01.
- duration-knitting-a-scarf-for-planet-earth: File:Knitting needles and yarn (Unsplash).jpg — CC0, Olliss fomaolea. Verified 2026-11-01.
- duration-a-slime-mold-eating-a-banana-peel: File:Slime mold stemonitis fusca.jpg — CC BY-SA 3.0, Farnishk. Verified 2026-11-01.

- count-mcdonalds-restaurants-worldwide: File:World's Largest Entertainment McDonald's - exterior.jpg — CC0, Mx. Granger. Verified 2026-11-01.
- count-leaves-on-an-oak-tree: File:New oak leaves with female flowers.jpg — CC0, W.carter. Verified 2026-11-01.
- count-termites-in-a-tall-mound: File:Litchfield National Park (AU), Magnetic Termite Mounds -- 2019 -- 3721.jpg — CC BY-SA 4.0, Dietmar Rabich. Verified 2026-11-01.
- count-microbes-in-earths-oceans: File:Emiliania huxleyi coccolithophore (PLoS).png — CC BY 2.5, Alison R. Taylor (University of North Carolina Wilmington Microscopy Facility). Verified 2026-11-01.
- count-taste-buds-on-one-tongue: File:Tongue and taste buds.jpg (replaced mouth-interior photo 2026-11-01; new image centers on the tongue) — CC BY-SA 3.0, Saurabh R. Patil. Verified 2026-11-01.
- count-needles-on-a-pine-tree: File:Pine needles close-up (Unsplash).jpg (replaced PDF scan 2026-11-01) — CC0, Roman Kraft. Verified 2026-11-01.

## Energy category (2026-12-17)

- energy-a-blue-whale-swimming: https://commons.wikimedia.org/wiki/File:Blow_of_a_blue_whale_in_the_Arctic_sea.jpg — CC BY-SA 4.0, AWeith. Verified 2026-12-17.
- energy-a-ceiling-fan-spinning-all-night: https://commons.wikimedia.org/wiki/File:Ceiling_Fan_Mid-Spin.jpg — CC BY-SA 4.0, Noah Wulf. Verified 2026-12-17.
- energy-a-child-on-a-swing-at-the-top-of-the-arc: https://commons.wikimedia.org/wiki/File:Giant_multi-child_swing_-_geograph.org.uk_-_6843085.jpg — CC BY-SA 2.0, Oliver Dixon. Verified 2026-12-17.
- energy-a-glow-stick-glowing-all-night: https://commons.wikimedia.org/wiki/File:Glow_stick_solution.jpg — CC BY-SA 4.0, Myesd. Verified 2026-12-17.
- energy-a-hand-warmer-warming-your-hands: https://commons.wikimedia.org/wiki/File:Modern_Hand_Warmer_%28FindID_860567%29.jpg — CC BY 2.0, North Lincolnshire Museum, Martin Foreman, 2017-08-10 16:45:06. Verified 2026-12-17.
- energy-a-leaf-absorbing-sunlight-for-a-day: https://commons.wikimedia.org/wiki/File:Green_leaf_with_sunlight.jpg — CC0, Joselodos. Verified 2026-12-17.
- energy-a-lighthouse-shining-all-night: https://commons.wikimedia.org/wiki/File:2009_01_01_-_Barnegat_Light_-_Barnegat_Lighthouse_%283167678882%29.jpg — CC BY-SA 2.0, thisisbossi. Verified 2026-12-17.
- energy-a-match-burning-all-the-way-down: https://commons.wikimedia.org/wiki/File:A_match_burning_out.jpg — CC BY-SA 4.0, Krigore. Verified 2026-12-17.
- energy-a-swimmer-crossing-the-english-channel: https://commons.wikimedia.org/wiki/File:Arnaud_Chassery_2022.jpg — CC BY-SA 4.0, MageEusébius. Verified 2026-12-17.
- energy-a-water-heater-heating-a-shower: https://commons.wikimedia.org/wiki/File:Shower_head_for_bath_tube.jpg — CC BY-SA 4.0, EzekielFokam. Verified 2026-12-17.
- energy-a-wind-turbine-generating-power-on-a-windy-day: https://commons.wikimedia.org/wiki/File:Wind_turbines_along_North_Middle_Road,_Essex_County,_Ontario,_2025-06-29.jpg — CC BY-SA 4.0, Crisco 1492. Verified 2026-12-17.
- energy-air-conditioning-cooling-a-house-on-a-hot-day: https://commons.wikimedia.org/wiki/File:LG_AIR_CONDITIONER_OUTDOOR_UNIT,_Panasonic_AIR_CONDITIONER_OUTDOOR_UNIT,_National_(Panasonic)_AIR_CONDITIONER_OUTDOOR_UNIT_&_DAIKIN_AIR_CONDITIONER_OUTDOOR_UNIT.jpg — CC BY-SA 4.0, Dinkun Chen. Verified 2026-12-17.
- energy-an-ai-drawing-one-picture: https://commons.wikimedia.org/wiki/File:2016.03_-_Amsterdam_photo_of_urban_sprayed_street_art_-_I_Robot_in_wall-painting;_a_geotagged_free_urban_picture,_in_the_public_domain_Commons;_Dutch_photography,_Fons_Heijnsbroek,_The_Netherlands_(25937263686).jpg — CC0, Fons Heijnsbroek from Amsterdam, Netherlands. Verified 2026-12-17.
- energy-boiling-a-bottle-of-water: https://commons.wikimedia.org/wiki/File:2023_Czajnik_elektryczny_N'OVEEN.jpg — CC BY-SA 4.0, Jacek Halicki. Verified 2026-12-17.
- energy-burning-a-full-tank-of-gasoline: https://commons.wikimedia.org/wiki/File:Fueling_Car.jpg — CC BY-SA 4.0, Santeri Viinamäki. Verified 2026-12-17.
- energy-charging-an-electric-car-to-full: https://commons.wikimedia.org/wiki/File:Cologne_Germany_Electric-Car-Charging-Point-at-TUV-Rheinland-02.jpg — CC BY-SA 3.0, CEphoto, Uwe Aranas. Verified 2026-12-17.
- energy-desalinating-a-bathtub-of-seawater: https://commons.wikimedia.org/wiki/File:North_west_view_of_Victorian_Desalination_Plant_from_public_car_park.jpg — CC BY-SA 4.0, JoelCarterRamadge. Verified 2026-12-17.
- energy-energy-you-gain-from-eating-a-banana: https://commons.wikimedia.org/wiki/File:Cavendish_banana_from_Maracaibo.jpg — CC BY-SA 3.0, Wilfredo Rodríguez (Wilfredor). Verified 2026-12-17.
- energy-evaporating-a-swimming-pool: https://commons.wikimedia.org/wiki/File:Forfar_Swimming_Pool_-_geograph.org.uk_-_1271414.jpg — CC BY-SA 2.0, Anne Burgess. Verified 2026-12-17.
- energy-melting-a-mountain-sized-iceberg: https://commons.wikimedia.org/wiki/File:Oceans_Melting_Greenland_(35028283611).jpg — Public domain, NASA Earth RIght Now. Verified 2026-12-17.
- energy-mount-st-helens-erupting: https://commons.wikimedia.org/wiki/File:MSH80_eruption_mount_st_helens_05-18-80-dramatic-edit.jpg — Public domain, Austin Post. Verified 2026-12-17.
- energy-niagara-falls-flowing-for-a-day: https://commons.wikimedia.org/wiki/File:Niagara_watervallen_canada.jpg — CC BY-SA 3.0, Quistnix. Verified 2026-12-17.
- energy-one-dishwasher-cycle: https://commons.wikimedia.org/wiki/File:Dishwasher_open_for_loading.jpg — Copyrighted free use, Carlos Paes. Verified 2026-12-17.
- energy-one-lightning-bolt: https://commons.wikimedia.org/wiki/File:First_Bolt_of_Lightning_02.jpg — CC BY-SA 4.0, Grice, William b.. Verified 2026-12-17.
- energy-one-mri-examination: https://commons.wikimedia.org/wiki/File:MRI-Philips.JPG — CC BY 3.0, Jan Ainali. Verified 2026-12-17.
- energy-running-a-marathon: https://commons.wikimedia.org/wiki/File:Human_running_gait_-_terminal_swing_to_heel_strike_(runner_with_Asics_Metaspeed_Edge_Paris_-_2024_Ljubljana_Marathon).jpg — CC BY-SA 4.0, Petar Milošević. Verified 2026-12-17.
- energy-stadium-floodlights-for-a-night-game: https://commons.wikimedia.org/wiki/File:Eirias_Stadium_floodlights_-_geograph-5066971-by-Jaggery.jpg — CC BY-SA 2.0, Jaggery. Verified 2026-12-17.
- energy-sunlight-hitting-earth-for-one-day: https://commons.wikimedia.org/wiki/File:AS09-23-3588_-_Apollo_9_-_Apollo_9_Mission_image_-_Earth_Observation_-_sunlight_on_the_Ocean_-_NARA_-_16674424.jpg — Public domain, Unknown authorUnknown author or not provided. Verified 2026-12-17.
- energy-the-space-station-flying-around-earth: https://commons.wikimedia.org/wiki/File:STS-135_final_flyaround_of_ISS_1.jpg — Public domain, NASA. Verified 2026-12-17.
- energy-training-gpt-3: https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg — CC BY-SA 3.0, BalticServers.com. Verified 2026-12-17.
- energy-using-up-one-aa-battery: https://commons.wikimedia.org/wiki/File:AA_VARTA_battery-side_PNr°0782.jpg — CC BY-SA 4.0, D-Kuru. Verified 2026-12-17.
- energy-your-brain-thinking-for-a-day: https://commons.wikimedia.org/wiki/File:Computed_tomography_of_human_brain_-_large.png — CC0, Department of Radiology, Uppsala University Hospital. Uploaded by Mikael Häggström.. Verified 2026-12-17.

## Energy expansion (2026-12-17, rounds 9-17)

- energy-a-3d-printer-printing-a-toy: File:3D printing calibration – 3D printer belt tension and backlash.png — paulo@kiefe.com, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:3D_printing_calibration_%E2%80%93_3D_printer_belt_tension_and_backlash.png
- energy-a-bear-hibernating-all-winter: File:Grizzly Bear (Ursus arctos ssp.).jpg — Gregory "Slobirdr" Smith, CC BY-SA 2.0, https://commons.wikimedia.org/wiki/File:Grizzly_Bear_%28Ursus_arctos_ssp.%29.jpg
- energy-a-camera-flash-firing: File:The built in flash of a SLR camera, Pentax MZ-30, firing 1.jpg — W.carter, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:The_built_in_flash_of_a_SLR_camera%2C_Pentax_MZ-30%2C_firing_1.jpg
- energy-a-child-bouncing-on-a-trampoline: File:Frühling im Park auf Schloss Rheda 16.jpg — Maxbentheim, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Fr%C3%BChling_im_Park_auf_Schloss_Rheda_16.jpg
- energy-a-christmas-tree-lit-for-the-whole-holiday: File:Christmas tree sxc hu.jpg — Lotus Head from Johannesburg, Gauteng, South Africa, CC BY-SA 3.0, https://commons.wikimedia.org/wiki/File:Christmas_tree_sxc_hu.jpg
- energy-a-crane-lifting-a-shipping-container: File:Am Kamerunkai, Container crane, WPAhoi, Hamburg (P1080281).jpg — Matti Blume, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Am_Kamerunkai%2C_Container_crane%2C_WPAhoi%2C_Hamburg_%28P1080281%29.jpg
- energy-a-freight-train-braking-to-a-stop: File:Pacific National freight train Virginia, SA.jpg — Tomoyn, CC BY 4.0, https://commons.wikimedia.org/wiki/File:Pacific_National_freight_train_Virginia%2C_SA.jpg
- energy-a-jumbo-jet-taking-off: File:AirBridgeCargo Boeing 747-8F takeoff at SVO.jpg — Parasini, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:AirBridgeCargo_Boeing_747-8F_takeoff_at_SVO.jpg
- energy-a-microwave-heating-a-bowl-of-soup: File:Microwave Oven.jpg — Srini297, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Microwave_Oven.jpg
- energy-a-professional-baseball-pitch: File:Winona State baseball pitcher Mike Wasilik 2014.jpg — EricEnfermero, CC BY-SA 3.0, https://commons.wikimedia.org/wiki/File:Winona_State_baseball_pitcher_Mike_Wasilik_2014.jpg
- energy-a-professional-soccer-shot: File:Algérie - Arménie - 20140531 - Yacine Brahimi (Alg) face à Taron Voskanyan (Arm).jpg — Clément Bucco-Lechat, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Alg%C3%A9rie_-_Arm%C3%A9nie_-_20140531_-_Yacine_Brahimi_%28Alg%29_face_%C3%A0_Taron_Voskanyan_%28Arm%29.jpg
- energy-a-refrigerator-running-for-a-day: File:Open refrigerator with food at night.jpg — W.carter, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Open_refrigerator_with_food_at_night.jpg
- energy-a-robot-vacuum-cleaning-a-house: File:Roomba original.jpg — Larry D. Moore, CC BY 4.0, https://commons.wikimedia.org/wiki/File:Roomba_original.jpg
- energy-a-solar-farm-generating-power-on-a-sunny-day: File:Solar panels at Cowdown Solar Farm - geograph.org.uk - 7426019.jpg — Oscar Taylor, CC BY-SA 2.0, https://commons.wikimedia.org/wiki/File:Solar_panels_at_Cowdown_Solar_Farm_-_geograph.org.uk_-_7426019.jpg
- energy-a-sumo-wrestler-charging: File:Sumo wrestlers 2010-01-14.jpg — davidgsteadman, Public domain, https://commons.wikimedia.org/wiki/File:Sumo_wrestlers_2010-01-14.jpg
- energy-a-weightlifter-lifting-a-barbell-overhead: File:Rio 2016 - Weightlifting men's 69 kg (29049391600).jpg — Sander van Ginkel, CC BY-SA 2.0, https://commons.wikimedia.org/wiki/File:Rio_2016_-_Weightlifting_men%27s_69_kg_%2829049391600%29.jpg
- energy-an-electric-eel-giving-one-shock: File:Electric-eel.jpg — Steven G. Johnson, CC BY-SA 3.0, https://commons.wikimedia.org/wiki/File:Electric-eel.jpg
- energy-charging-a-phone-to-full: File:Mobile phone charger plug - Siemens - 2004.jpg — Tobias ToMar Maier, CC BY-SA 3.0, https://commons.wikimedia.org/wiki/File:Mobile_phone_charger_plug_-_Siemens_-_2004.jpg
- energy-heat-removed-freezing-a-tray-of-ice-cubes: File:Ice cube tray.jpg — Unknown, CC BY-SA 3.0, https://commons.wikimedia.org/wiki/File:Ice_cube_tray.jpg
- energy-heat-removed-freezing-an-ice-rink: File:Earl Armstrong Arena Rink 02.jpg — Ross Dunn, CC BY-SA 2.0, https://commons.wikimedia.org/wiki/File:Earl_Armstrong_Arena_Rink_02.jpg
- energy-making-the-steel-for-one-car: File:Steelworkers at the Vicasa Steel Mill pour molten steel from the smelter.jpg — SP5 Logan McMinn, Public domain, https://commons.wikimedia.org/wiki/File:Steelworkers_at_the_Vicasa_Steel_Mill_pour_molten_steel_from_the_smelter.jpg
- energy-shoveling-a-driveway: File:Snow blower on the driveway of Astor Terrace during the Jan 25 2026 snowstorm, Yorkville, Upper East Side, Manhattan.jpg — Deans Charbal, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Snow_blower_on_the_driveway_of_Astor_Terrace_during_the_Jan_25_2026_snowstorm%2C_Yorkville%2C_Upper_East_Side%2C_Manhattan.jpg
- energy-sleeping-through-the-night: File:Sleeping-girl.jpg — rachel CALAMUSA at the Wayback Machine, CC BY-SA 2.0, https://commons.wikimedia.org/wiki/File:Sleeping-girl.jpg
