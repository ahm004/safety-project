/* UNXT product data.
   - `specs`, `code`, `page` come straight from the UNXT catalogues.
   - `does`, `where`, `how` are plain-language guidance written for this site: have the client's
     safety team review them before launch. */

export const SITUATIONS = [
  { id: "traffic", name: "Directing traffic",
    risk: "Drivers need to be told early where to go, where to slow and where not to enter. A cone, post or baton is often the only warning they get.",
    lead: "Mark lanes, close bays and signal vehicles." },
  { id: "barriers", name: "Closing off and guiding people",
    risk: "Open work zones and unmanaged crowds lead to people walking where they should not. A clear boundary keeps them out, or moving in order.",
    lead: "Stop entry into an area, or keep a queue in line." },
  { id: "speed", name: "Slowing vehicles and marking roads",
    risk: "Vehicles move faster than people expect inside yards, campuses and car parks, and edges disappear at night.",
    lead: "Force a lower speed and keep road edges visible after dark." },
  { id: "corners", name: "Parking, corners and blind spots",
    risk: "Most low-speed damage and injury happens where drivers cannot see around a corner or judge how close a wall is.",
    lead: "Show what is round the corner and protect what vehicles hit." },
  { id: "screening", name: "Checking people and vehicles",
    risk: "Access points need a fast, visible check for hidden metal, items under vehicles and drivers who have been drinking.",
    lead: "Screen at gates, entrances and checkpoints." },
  { id: "loads", name: "Moving loads on site",
    risk: "Carrying heavy loads by hand is a common cause of back injuries and slips on building and industrial sites.",
    lead: "Let wheels take the weight." },
  { id: "water", name: "Near water",
    risk: "A fall into water can turn serious in minutes. Rescue equipment only helps if it is in reach and ready.",
    lead: "Keep buoyancy within reach of anyone on or beside water." },
  { id: "emergency", name: "Chemical splash and emergencies",
    risk: "A splash of chemical to the eyes or skin needs flushing straight away, in the first seconds, before anyone arrives to help.",
    lead: "Flush eyes and skin right where the splash happens." },
  { id: "hands", name: "Protecting hands",
    risk: "Hands do the work, and take the injuries: scrapes, cuts, slips on oily parts and pinched grips.",
    lead: "Match the glove to the grip and the hazard." }
];

export const PRODUCTS = [
/* ---------- Directing traffic ---------- */
{ id:"tc750", sit:"traffic", cat:"Road Safety", page:3, code:"UNXT TC750", name:"Traffic Cone 750 mm", img:"tc750",
  does:"A light, high-visibility cone that marks a lane, a closure or a boundary.",
  specs:[["Material","Polyvinyl chloride (PVC)"],["Height","750 mm"],["Weight","1.2 kg"],["Base","285 mm"],["Options","With or without rubber base"]],
  where:["Road works and lane closures","Car parks and loading bays","Event entrances and crowd routes"],
  how:["Set the cone on a clean, flat surface with the base fully down.","Space cones evenly, and closer together at bends and where a closure starts.","Keep the white reflective band clean and facing oncoming traffic.","Stack and store upright. Replace a cone that is cracked or whose band is peeling."] },

{ id:"tc750m", sit:"traffic", cat:"Road Safety", page:3, code:"UNXT TC750 M", name:"Traffic Cone, Molded Base", img:"tc750m",
  does:"A heavier cone with a wide molded base that stays put in wind and passing traffic.",
  specs:[["Height","750 mm"],["Weight","3.25 kg"],["Base","380 mm square"],["Note","Wind-tested for stability"]],
  where:["Highways and open roads with wind","Long-running closures","Bridges and flyovers"],
  how:["Place on a flat surface, square to the traffic lane.","Use fewer, heavier cones where wind would tip a light cone.","Lift by the base with both hands, not by the tip.","Check the reflective band at the start of every shift."] },

{ id:"tc750r", sit:"traffic", cat:"Road Safety", page:3, code:"UNXT TC750 R", name:"Traffic Cone, Rubber Base", img:"tc750r",
  does:"A flexible cone with a rubber base. It grips smooth ground and survives being clipped.",
  specs:[["Height","750 mm"],["Weight","2 kg"],["Base","Rubber"],["Finish","Abrasion-resistant"]],
  where:["Industrial yards and warehouses","Airports, ports and depots","Roads where vehicles may brush the cone"],
  how:["Set on smooth, dry ground so the rubber base can grip.","Place where vehicles may touch it. The body flexes and springs back.","Wipe off oil and dirt from the base and the band.","Replace if the rubber is torn or the body stays bent."] },

{ id:"cmp01", sit:"traffic", cat:"Road Safety", page:4, code:"UX-CMP01", name:"Cone Message Plate", img:"cmp01",
  does:"A plate that fits on a cone so the cone can carry a short message.",
  specs:[["Material","ABS plastic"],["Profile","Rectangular"],["Mounting","Easy fit on a cone"],["Text","Custom text available"]],
  where:["Site entrances and checkpoints","Reserved parking bays","Short hazard notices at a work zone"],
  how:["Fit the plate onto the cone top until it is secure.","Face the text toward the people who need to read it.","Keep the message short, so a driver reads it at a glance.","Order custom text when you need a message other than the standard wording."] },

{ id:"ccc01", sit:"traffic", cat:"Road Safety", page:4, code:"UX-CCC01", name:"Cone Connecting Chain", img:"ccc01",
  does:"A red and white chain that links cones into a continuous visual barrier.",
  specs:[["Material","Polyethylene"],["Link thickness","4 mm or 8 mm"],["Colour","Red and white"],["Connectors","Modular, for joining lengths"]],
  where:["Pedestrian zones beside traffic","Edges of excavations and open work","Event and crowd areas"],
  how:["Place cones at an even distance.","Hook the chain over each cone top, leaving a little slack.","Join lengths with the connectors.","Treat the chain as a warning line only. For a physical barrier, use a barrier from the Closing off range."] },

{ id:"tbl01", sit:"traffic", cat:"Batons & Delineators", page:6, code:"UX-TBL01", name:"Traffic Baton Light", img:"tbl01",
  does:"An LED baton that signals stop and go, day or night.",
  specs:[["Material","Polycarbonate"],["Length","54 cm"],["Light","LED"],["Functions","Red blink or steady, green mode"],["Power","D batteries"]],
  where:["Traffic control at road works","Parking and gate marshals","Night shifts and events"],
  how:["Switch on and choose red (steady or blink) or green.","Hold it at arm's length where drivers can see it.","Use a clear, steady movement so signals are not confused.","Replace the batteries as soon as the light dims."] },

{ id:"tbl02", sit:"traffic", cat:"Batons & Delineators", page:6, code:"UX-TBL02", name:"Rechargeable Traffic Baton", img:"tbl02",
  does:"The same signalling baton, with a charger so there are no spare batteries to buy.",
  specs:[["Material","Polycarbonate"],["Length","54 cm"],["Light","LED"],["Functions","Red blink or steady, green mode"],["Power","Rechargeable, with charger"]],
  where:["Teams that signal every day","Security and parking staff","Roads, yards and event sites"],
  how:["Charge fully before the start of each shift.","Switch on and choose red or green.","Hold at arm's length and signal clearly.","Put it back on the charger at the end of the shift."] },

{ id:"tbl03", sit:"traffic", cat:"Batons & Delineators", page:6, code:"UX-TBL03", name:"Small Baton with Magnet", img:"tbl03",
  does:"A short LED baton whose magnet lets it stick to a metal surface, so both hands stay free.",
  specs:[["Length","28 cm"],["Light","LED, red and green"],["Feature","Magnetic"],["Use","Compact operations"]],
  where:["Security guards at gates","Vehicle marshalling in tight spaces","Breakdown and roadside signalling"],
  how:["Switch on and pick red or green.","Hold it up to signal, or stick it to a metal vehicle body.","Keep the magnetic end clear of metal filings and dirt.","Store it where it will not be crushed."] },

{ id:"fsp01", sit:"traffic", cat:"Posts & Bollards", page:7, code:"UX-FSP01", name:"PU Flexible Spring Post", img:"fsp01",
  does:"A flexible post that bends when a vehicle hits it and returns upright.",
  specs:[["Material","Polyurethane"],["Height","750 mm"],["Diameter","75 mm"],["Base","Fitted base"],["Recovery","High bend recovery"]],
  where:["Lane dividers and junction islands","Parking bay edges and entrances","Cycle and pedestrian lanes"],
  how:["Mark out the line where the posts will stand.","Fix the base to a clean, dry surface.","Space the posts evenly along the line.","Expect the post to bend on impact, and check the base after any hit."] },

{ id:"psp01", sit:"traffic", cat:"Posts & Bollards", page:7, code:"UX-PSP01", name:"Plastic Spring Post", img:"psp01",
  does:"A tall PVC post with reflective bands that stays standing after vehicle contact.",
  specs:[["Material","PVC"],["Height","750 mm"],["Reflective","Bands for high visibility"],["Recovery","Resilient to vehicle contact"]],
  where:["Road dividers","Gate approaches","Car park lanes"],
  how:["Mark the line and fix the base.","Set posts at even spacing so drivers read them as one line.","Keep the reflective bands clean.","Replace a post whose spring is split."] },

/* ---------- Closing off and guiding people ---------- */
{ id:"scb01", sit:"barriers", cat:"Barriers", page:5, code:"UX-SCB01", name:"Stainless Steel Scissor Barrier", img:"scb01",
  does:"A fixed-foot stainless steel barrier that opens like a concertina to close off an area.",
  specs:[["Material","Premium stainless steel"],["Height","1.2 m"],["Expands to","2.5 m"],["Design","Wheel-less, stationary, for stability"]],
  where:["Restricted zones","Maintenance and shutdown areas","Building and event entrances"],
  how:["Carry the barrier to the spot and open it to the length you need.","Check that all feet are flat on the ground.","Link several barriers end to end for longer lines.","Fold it shut and store it upright."] },

{ id:"peb02", sit:"barriers", cat:"Barriers", page:5, code:"UX-PEB02", name:"Plastic Expandable Barrier", img:"peb02",
  does:"A light plastic barrier you can stretch to a wide span and weigh down for wind.",
  specs:[["Material","Durable PE"],["Height","960 mm"],["Expands","240 mm to 2500 mm"],["Base","Water or sand fillable"]],
  where:["Roadside works","Pedestrian diversions","Events and crowd control"],
  how:["Unfold to the span you need.","Fill the base with water or sand so wind cannot push it over.","Place so the bright side faces approaching people.","Empty the base before moving or storing it."] },

{ id:"frpbw03", sit:"barriers", cat:"Barriers", page:5, code:"UX-FRP-BW-03", name:"FRP Barrier with Wheels", img:"frpbw03",
  does:"A strong FRP barrier on wheels that rolls into place and opens fast.",
  specs:[["Material","High-grade FRP"],["Height","1.2 m"],["Open length","2.5 m"],["Mobility","Nylon wheels at the base"]],
  where:["Construction sites","Plants where barriers move often","Temporary closures and shutdowns"],
  how:["Roll the barrier into position on its wheels.","Open it to full length.","Check that it stands steady before you walk away.","Close it and roll it back to storage."] },

{ id:"qm01", sit:"barriers", cat:"Queue Management", page:12, code:"UX-QM01-03", name:"Queue Manager", img:"qm01",
  does:"Stainless posts with a retractable belt that make an orderly queue.",
  specs:[["Pole","SS202, 1 m high, 63 mm diameter"],["Base","Weighted"],["Belt","Retractable, up to 2 m"],["Colours","Red and blue"]],
  where:["Banks, hospitals and clinics","Airports and stations","Counters, tills and ticket desks"],
  how:["Stand the posts where the queue should run.","Pull the belt across and clip it to the next post.","Retract the belt when the space is free again.","Wipe the stainless steel clean on a regular schedule."] },

{ id:"wmqm01", sit:"barriers", cat:"Queue Management", page:12, code:"UX-WMQM01", name:"Wall Mounted Queue Manager", img:"wmqm01",
  does:"A belt unit that fixes to a wall, so nothing stands in the walkway.",
  specs:[["Body","SS202"],["Mechanism","Belt"],["Mounting","Wall fixture"],["Belt colour","Customised"]],
  where:["Narrow corridors","Shop and office entrances","Counters and service points"],
  how:["Fix the unit to the wall at a height where the belt is easy to see.","Pull the belt across to a post or opposite wall fitting.","Clip it, and retract it after use.","Choose the belt colour to match your site."] },

{ id:"vqm01", sit:"barriers", cat:"Queue Management", page:12, code:"UX-VQM01", name:"VIP Queue Manager", img:"vqm01",
  does:"A polished stainless stanchion with velvet rope, for guest areas.",
  specs:[["Material","Premium stainless steel"],["Finish","Polished"],["Base","Heavy, weighted"],["Rope","Velvet"]],
  where:["Red carpet and entrances","Hotels and lobbies","VIP enclosures"],
  how:["Stand the posts where the enclosure starts and ends.","Hang the rope between the hooks.","Leave a clear gap where guests should enter.","Polish off fingerprints before an event."] },

/* ---------- Slowing vehicles and marking roads ---------- */
{ id:"psb050", sit:"speed", cat:"Speed Breakers & Rumble Strips", page:8, code:"UNXT PSB050 A/B", name:"Plastic Speed Breaker 50 mm", img:"psb050",
  does:"Modular plastic humps that make drivers slow down.",
  specs:[["Material","Blow-molded ABS plastic"],["Module size","500 x 350 x 50 mm"],["Colour","Yellow and black"]],
  where:["School and campus roads","Factory and warehouse yards","Gates and car park entrances"],
  how:["Lay the modules side by side across the full width of the lane.","Fix each module firmly to the road surface.","Keep the yellow and black bands clean so the hump is visible.","Put a warning sign before the hump."] },

{ id:"rsb050", sit:"speed", cat:"Speed Breakers & Rumble Strips", page:8, code:"UNXT RSB050 A-E", name:"Rubber Speed Breaker 50 mm", img:"rsb050",
  does:"Heavy rubber humps in end and middle pieces that you join to suit the road width.",
  specs:[["Material","Special-grade rubber"],["Module size","500 x 350 x 50 mm"],["Colour","Yellow and black, reflective"],["Range","Modules A to E"]],
  where:["Residential and society roads","Parking lots and ramps","Industrial sites"],
  how:["Pick end and middle modules to match the road width.","Join them across the lane and fix each piece down.","Check the fixings every few months.","Keep the reflective surface clean."] },

{ id:"cb", sit:"speed", cat:"Speed Breakers & Rumble Strips", page:8, code:"UNXT CB A-E", name:"Cable Protector", img:"cb",
  does:"A ramp with channels that holds cables in place so no one trips and vehicles do not crush them.",
  specs:[["Size","500 x 350 x 50 mm"],["Channels","2, 3, 4, 5 or 6"]],
  where:["Events and exhibitions","Building and road works","Workshops and temporary power runs"],
  how:["Lay the cables straight in the channels.","Close the cover so no cable is pinched.","Place the protector across the path, and join modules for wider paths.","Check the rating for the vehicles that will cross it."] },

{ id:"prs01", sit:"speed", cat:"Parking & Protection", page:11, code:"UX-PRS01–03", name:"Plastic Road Stud", img:"prs01",
  does:"A reflective stud that glows in headlights and marks lanes and edges at night.",
  specs:[["Method","Injection molded"],["Size","100 x 90 x 19 mm, or larger"],["Reflectors","Dual prism"],["Fixing","Mounting holes"]],
  where:["Lane lines and road edges","Curves and bridges","Car parks and driveways"],
  how:["Mark the line where the studs will go.","Fix each stud at even spacing with the mounting holes.","Face the reflector toward oncoming drivers.","Clean off dust and mud now and then."] },

{ id:"srs01", sit:"speed", cat:"Parking & Protection", page:11, code:"UX-SRS 01", name:"Solar Road Stud", img:"srs01",
  does:"A flashing LED stud powered by the sun, bright enough to mark the road in the dark.",
  specs:[["Light","High-brightness LED, flashing"],["Protection","IP68"],["Body","Reflective aluminium"],["Power","Solar"]],
  where:["Dark rural roads and curves","Pedestrian crossings","Tunnels, bridges and highway edges"],
  how:["Choose a spot that gets direct sunlight in the day.","Fix the stud flush with the road surface.","Space the studs evenly along the line.","Wipe the solar panel clean so it can charge."] },

{ id:"rt01", sit:"speed", cat:"Retro Tape", page:13, code:"UX-RT01/02/03", name:"Reflective Tape", img:"rt01",
  does:"A bright tape that makes trucks, trailers and barriers easier to see in low light.",
  specs:[["Material","Durable PET"],["Use","Truck and trailer visibility"],["Colours","White, red and yellow"]],
  where:["Sides and rear of trucks and trailers","Barriers and poles","Machinery and gates"],
  how:["Clean and dry the surface.","Peel back the liner and press the tape down firmly.","Run the tape in a continuous line along the length of the vehicle.","Replace sections that peel or fade."] },

/* ---------- Parking, corners and blind spots ---------- */
{ id:"cm", sit:"corners", cat:"Mirrors", page:9, code:"UX-CM45/60/80/100", name:"Convex Mirror", img:"cm",
  does:"A wide mirror that shows traffic and people coming from round a blind corner.",
  specs:[["Back","ABS"],["Lens","Unbreakable acrylic convex"],["Sizes","45, 60, 80 and 100 cm"],["Mounting","Wall or pole"]],
  where:["Blind corners in car parks","Factory gates and warehouse aisles","Driveways and exits"],
  how:["Stand at the blind spot and decide which approach you cannot see.","Mount the mirror where it shows that approach, and tilt it to match.","Mount it clear of trees and signs.","Remember that things look smaller and further away than they are. Slow down."] },

{ id:"dm", sit:"corners", cat:"Mirrors", page:9, code:"UX-DM30/45/60/80/90", name:"Dome Mirror", img:"dm",
  does:"A dome that gives a wide view of an aisle or junction from above.",
  specs:[["Material","High-impact, unbreakable acrylic"],["Sizes","30, 45, 60, 80 and 90 cm"],["View","Wide angle"]],
  where:["Shop and warehouse aisle crossings","Hospital corridors","Indoor corners and ceilings"],
  how:["Choose the junction where people or trolleys meet unseen.","Hang the dome from the ceiling above the crossing.","Pick a larger size when people must see it from further away.","Wipe the surface clean so the view stays clear."] },

{ id:"ws01", sit:"corners", cat:"Parking & Protection", page:10, code:"UX-WS01-06", name:"Wheel Stopper", img:"ws01",
  does:"A low block that tells a driver where to stop, so the car stays off the wall or the pedestrian.",
  specs:[["Material","Rubber or HDPE"],["Sizes","500 x 160 x 125 mm up to 1650 x 150 x 100 mm"],["Finish","Reflective stripes, anti-skid"]],
  where:["Parking bays","Garages and loading docks","Fronts of walls and fences"],
  how:["Mark the stop position at the front of the bay.","Place the stopper across the bay.","Fix it down so it does not slide.","Keep the reflective stripes clean and visible."] },

{ id:"wg01", sit:"corners", cat:"Parking & Protection", page:10, code:"UX-WG01", name:"Wall Guard", img:"wg01",
  does:"A rubber strip that takes the knocks so walls and vehicles do not.",
  specs:[["Material","EPDM rubber"],["Size","1000 x 200 x 10 mm"],["Resistance","High ablation"],["Fitting","Pre-drilled for easy fitting"]],
  where:["Car park walls","Loading bays","Corridors where trolleys pass"],
  how:["Measure the height at which vehicles or trolleys hit.","Fix the guard to the wall through the drilled holes.","Fit strips side by side to cover a longer wall.","Replace a strip that has split."] },

{ id:"cgv", sit:"corners", cat:"Parking & Protection", page:10, code:"UX-CGV 080/100/120", name:"Corner Guard, V Shape", img:"cgv",
  does:"A yellow and black guard that wraps a sharp outer corner.",
  specs:[["Material","PVC"],["Profile","V"],["Lengths","800, 1000 and 1200 mm"],["Finish","Yellow and black, reflective banded"]],
  where:["Pillars and column corners","Wall corners at turning points","Ramps and loading bays"],
  how:["Choose a length that covers bumper height.","Fit it over the outer corner.","Fix it with the method recommended for your wall.","Keep the bands clean so the corner stays visible."] },

{ id:"cgu", sit:"corners", cat:"Parking & Protection", page:11, code:"UX-CGU 080/100/120", name:"Corner Guard, U Shaped", img:"cgu",
  does:"A U-profile guard that cushions rounded columns and corners.",
  specs:[["Material","Polyurethane"],["Profile","U"],["Lengths","800, 1000 and 1200 mm"],["Mounting","Vertical strip"]],
  where:["Rounded pillars","Garage and parking corners","Warehouse columns"],
  how:["Choose the length to cover the area that is hit.","Fit the U-profile around the corner.","Fix along the vertical mounting strip.","Check regularly that the guard has not worked loose."] },

/* ---------- Checking people and vehicles ---------- */
{ id:"uvim01", sit:"screening", cat:"Mirrors", page:9, code:"UX-UVIM-01", name:"Under Vehicle Inspection Mirror", img:"uvim01",
  does:"A long-handled mirror with a light, to see underneath a vehicle without kneeling.",
  specs:[["Material","Aluminium alloy and EVA rod"],["Length","1160 mm"],["Light","LED flashlight"],["Net weight","1.25 kg"]],
  where:["Gates and checkpoints","Parking lots","Secure sites"],
  how:["Switch on the LED light.","Slide the mirror under the vehicle and look at the mirror from a standing position.","Sweep along the whole length of the vehicle.","Report anything unusual using your site procedure."] },

{ id:"md0025", sit:"screening", cat:"Handheld Detectors", page:15, code:"UX-MD-0025", name:"SuperScan Hand Held Metal Detector", img:"md0025",
  does:"A portable wand that alarms when it passes close to metal.",
  specs:[["Type","Portable handheld metal detector"],["Build","Durable design"],["Use","Security inspections"]],
  where:["Airports and stations","Exam venues and concerts","Exhibitions and docks"],
  how:["Switch on, away from metal objects.","Pass the wand close to the person, without touching, in a slow, steady sweep.","When it alarms, hold still to find the exact spot.","Follow your site procedure for what to do next."] },

{ id:"md0050", sit:"screening", cat:"Handheld Detectors", page:15, code:"UX-MD-0050", name:"High Sensitivity Hand Held Metal Detector", img:"md0050",
  does:"A light wand with a wide scanning range and a vibration alarm.",
  specs:[["Type","Handheld metal detector"],["Detection","Fast and accurate, wide scanning range"],["Alarm","Vibration"],["Weight","Lightweight and portable"]],
  where:["Entrances and security desks","Events and venues","Any screening point where a quiet alarm helps"],
  how:["Switch on, away from metal.","Sweep slowly close to the person.","Use the vibration alarm in noisy places.","Hold still on the alarm to locate the item."] },

{ id:"ad001", sit:"screening", cat:"Handheld Detectors", page:15, code:"UX-AD-001", name:"Portable Breathing Alcohol Detector", img:"ad001",
  does:"A compact breath tester with a digital display.",
  specs:[["Display","Digital LCD"],["Response","Rapid"],["Design","Compact"],["Use","Workplace, driver and personal screening"]],
  where:["Before a driver or operator starts a shift","Fleet depots and gates","Personal use"],
  how:["Switch on and wait until the display says it is ready.","Ask the person to wait a few minutes after food, drink or smoking.","Have them blow steadily into the mouthpiece.","Read the display and record the result."] },

{ id:"ad002", sit:"screening", cat:"Handheld Detectors", page:16, code:"UX-AD-002", name:"Portable High Precision Alcohol Detector", img:"ad002",
  does:"A professional breath tester with an advanced sensor and a backlit display.",
  specs:[["Sensor","Advanced sensor technology"],["Display","Backlit digital"],["Response","Rapid"],["Use","Professional workplace and driver screening"]],
  where:["Mines, plants and sites with strict rules","Transport and fleet operations","Gate and shift-start checks"],
  how:["Switch on and let the sensor get ready.","Give a clean mouthpiece to each person.","Have them blow steadily until the device finishes.","Read the backlit display and record the result."] },

/* ---------- Moving loads on site ---------- */
{ id:"wb2000", sit:"loads", cat:"Construction", page:14, code:"UX-WB-2000", name:"Wheel Barrow, Single Wheel", img:"wb2000",
  does:"A black, anti-rust barrow for moving loads up to 150 kg by hand.",
  specs:[["Capacity","Up to 150 kg"],["Tray","1.1 mm, anti-rust"],["Handles","32 x 1.5 mm"],["Wheel","14 x 4 inch, solid"]],
  where:["Building sites","Gardens and farms","Moving sand, bricks and cement"],
  how:["Load heavy items close to the wheel and keep the load below the rim.","Bend your knees and lift with your legs.","Push rather than pull, and look where you are going.","Tip forward to unload, then rinse the tray."] },

{ id:"wb2090", sit:"loads", cat:"Construction", page:14, code:"UX-WB-2090", name:"Wheel Barrow, Double Wheel", img:"wb2090",
  does:"A steadier double-wheel barrow for loads up to 200 kg.",
  specs:[["Capacity","Up to 200 kg"],["Tray","1.1 mm, anti-rust"],["Handles","32 x 1.5 mm"],["Wheels","14 x 4 inch, solid"]],
  where:["Larger building sites","Rough or uneven ground","Heavier materials"],
  how:["Load evenly across the tray.","Lift with your legs and keep your back straight.","Use the two wheels for stability on rough ground.","Do not go over the 200 kg load."] },

{ id:"fh001", sit:"loads", cat:"Construction", page:14, code:"UX-FH-001", name:"Flatbed Handcart", img:"fh001",
  does:"A four-wheel platform trolley for moving heavy loads across flat ground.",
  specs:[["Type","Industrial-grade four-wheel platform trolley"],["Use","Efficient transport of heavy loads"]],
  where:["Warehouses and stockrooms","Loading docks","Shops and offices"],
  how:["Place the load evenly in the centre of the platform.","Keep the load low enough to see over.","Push the trolley rather than pulling it.","Check the weight rating before you load."] },

/* ---------- Near water ---------- */
{ id:"lb01", sit:"water", cat:"Marine Safety", page:13, code:"UX-LB01", name:"Life Buoy Ring", img:"lb01",
  does:"A buoyant ring thrown to a person in the water so they can hold on until help arrives.",
  specs:[["Shell","Polyethylene crust, hard PU inner"],["Outer diameter","720 mm"],["Inner diameter","440 mm"],["Weight","4.5 kg"]],
  where:["Pool sides and jetties","Boats, docks and ships","Reservoirs and ponds"],
  how:["Keep the ring where it can be reached at once and is not locked away.","Shout for help, then throw the ring so it lands beyond the person.","Tell them to hold on, and pull them in using the line.","Check the ring and line after every use."] },

{ id:"lj01", sit:"water", cat:"Marine Safety", page:13, code:"UX-LJ01", name:"Life Jacket", img:"lj01",
  does:"A jacket with foam inside that keeps a person afloat.",
  specs:[["Inner","Terylene / PE foam"],["Outer","Marine fabric"],["Fit","Adjustable"],["Buoyancy",">10.5 kg"]],
  where:["Boats and ferries","Dock and jetty work","Water sports and rescue"],
  how:["Put the jacket on before you step onto the boat or dock.","Close every buckle and pull the straps snug.","Lift the jacket at the shoulders. It should not ride up past your ears.","Rinse, dry and check the straps after use."] },

/* ---------- Chemical splash and emergencies ---------- */
{ id:"eses001", sit:"emergency", cat:"Showers & Eyewashers", page:16, code:"UX-ESES-001", name:"Stainless Steel Eyewash Station and Emergency Shower", img:"eses001",
  does:"A shower and eyewash in one stainless steel unit for rapid decontamination.",
  specs:[["Material","Stainless steel"],["Activation","Dual"],["Build","Corrosion-resistant"],["Use","Rapid decontamination in hazardous workplaces"]],
  where:["Chemical stores and plants","Laboratories","Workshops with acids or caustics"],
  how:["Keep the way to the unit clear of boxes and locked doors.","Pull the handle or press the pedal to start the flow.","Hold the eyes open and flush for a full 15 minutes.","Get medical help, and run the unit on a regular schedule to check it works."] },

{ id:"pes002", sit:"emergency", cat:"Showers & Eyewashers", page:17, code:"UX-PES-002", name:"Portable Eyewash Station", img:"pes002",
  does:"A gravity-fed eyewash you can place anywhere, with no plumbing.",
  specs:[["Type","Portable, gravity-operated"],["Reservoir","34 L"],["Flush","Continuous 15 minutes"]],
  where:["Remote work sites","Workshops without mains water","Vehicles and temporary areas"],
  how:["Place it near the hazard, where it can be reached at once.","Push the lever to start the flow.","Hold the eyes open and flush for the full 15 minutes.","Refill and check after each use."] },

{ id:"ves003", sit:"emergency", cat:"Showers & Eyewashers", page:17, code:"UX-VES-003", name:"Vertical Eyewash Station", img:"ves003",
  does:"A stainless steel fountain with a foot pedal, so both hands are free to hold the eyes open.",
  specs:[["Material","Stainless steel eye and face wash fountain"],["Flow","High"],["Operation","Hands-free foot pedal"]],
  where:["Laboratories","Factories and chemical stores","Workshops with plumbed water"],
  how:["Step on the pedal to start the water.","Lean over the bowl so both eyes are in the flow.","Use your hands to hold the eyelids open.","Flush for 15 minutes and get medical help."] },

/* ---------- Protecting hands ---------- */
{ id:"u3pro", sit:"hands", cat:"Safety Gloves", page:3, code:"UNXT U3 Pro", name:"UNXT U3 Pro", img:"u3pro", glove:true,
  does:"A nitrile-coated glove with a good grip for oily parts.",
  specs:[["Material","Nitrile"],["Coating colour","Black"],["Lining","Polyester"],["Grip","Yes"],["Cuff","Knit wrist"],["Thickness","13 gauge"],["Size","M and L"]],
  meter:{abrasion:4,cut:1,tear:2,puncture:1},
  where:["Warehousing","Assembly","Fabrication","Handling oily parts"],
  how:["Choose a size that fits snugly with no loose fingertips.","Check for holes or worn coating before use.","Keep away from rotating machinery that could catch the glove.","Replace when the coating is worn through."],
  accent:"#2B45C8" },

{ id:"gripnxt", sit:"hands", cat:"Safety Gloves", page:4, code:"UNXT Grip NXT", name:"UNXT Grip NXT", img:"gripnxt", glove:true,
  does:"A latex-coated glove with a crinkled palm that holds firmly.",
  specs:[["Material","Latex"],["Coating colour","Black"],["Lining","Polyester"],["Grip","Yes"],["Cuff","Beaded overlock cuff"],["Thickness","13 gauge"],["Size","M and L"]],
  meter:{abrasion:2,cut:1,tear:3,puncture:1},
  where:["Vehicle maintenance","Material handling","General assembly","Sanitation services"],
  how:["Choose a size that fits snugly.","Check for holes before use.","Use for gripping and carrying, not for cutting tasks.","Replace when the coating is worn."],
  accent:"#B07339" },

{ id:"unitepro", sit:"hands", cat:"Safety Gloves", page:5, code:"UNXT Unite Pro", name:"UNXT Unite Pro", img:"unitepro", glove:true,
  does:"A nitrile glove with a top abrasion rating and the highest blade-cut level of the four.",
  specs:[["Material","Nitrile"],["Coating colour","Black"],["Lining","Polyester"],["Cuff","Knit wrist"],["Thickness","13 gauge"],["Size","M and L"]],
  meter:{abrasion:4,cut:2,tear:2,puncture:1},
  where:["Warehousing","Assembly","Fabrication","Material handling"],
  how:["Choose a size that fits snugly.","Check for holes before use.","Use for general handling and light fabrication.","For sharp blades or sheet edges, choose a glove with a higher cut rating."],
  accent:"#1B1F1D" },

{ id:"pronxt", sit:"hands", cat:"Safety Gloves", page:6, code:"UNXT Pro Nxt", name:"UNXT Pro Nxt", img:"pronxt", glove:true,
  does:"A light grey nitrile glove for work that needs touch and a clean look.",
  specs:[["Material","Nitrile"],["Coating colour","Grey"],["Lining","Polyester"],["Liner gauge","13 GG"],["Cuff","Knit wrist"],["Size","M and L"]],
  meter:{abrasion:3,cut:1,tear:2,puncture:1},
  where:["Warehousing","Assembly","Landscaping and gardening","Material handling"],
  how:["Choose a size that fits snugly.","Check for holes before use.","Wash according to the maker's instructions and dry flat.","Replace when the coating cracks."],
  accent:"#5E6C70" }
];

export const GLOVE_SCALE = [
  { key:"abrasion", label:"Abrasion", max:4, plain:"Wearing against rough surfaces" },
  { key:"cut",      label:"Blade cut", max:5, plain:"A sharp blade drawn across the glove" },
  { key:"tear",     label:"Tear", max:4, plain:"Snagging and pulling" },
  { key:"puncture", label:"Puncture", max:4, plain:"Something sharp pressed through" }
];
