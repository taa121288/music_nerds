// Music Nerds data. Built from the group's email threads, 2020-2025.
const PEOPLE={"taylor": {"name": "Taylor Anderson", "short": "Taylor", "color": "#b5562a"}, "earl": {"name": "Earl Frost-Parsons", "short": "Earl", "color": "#3f8a2f"}, "huston": {"name": "Huston Parkhurst", "short": "Huston", "color": "#9a7608"}, "brian": {"name": "Brian McMahon", "short": "Brian", "color": "#b0407a"}, "tyler": {"name": "Tyler Valeska", "short": "Tyler", "color": "#6b4fb0"}, "clint": {"name": "Clint Roney", "short": "Clint", "color": "#557a33"}, "paul": {"name": "Paul Soud", "short": "Paul", "color": "#1d8571"}, "danny": {"name": "Danny McMahon", "short": "Danny", "color": "#8a6a32"}, "robert": {"name": "Robert Robinson", "short": "Robert", "color": "#2d6f9e"}};
const BLURBS={
"taylor": "If Bon Iver released a grocery list, Taylor would rank it. The undisputed ringleader of this whole operation, and also its most prolific oversharer — 24 albums in 2024 alone, with apologies for not including more. His taste sprawls from Kendrick to bluegrass to what he unironically calls \"woods fairy music.\" Keeps a turntable spinning, a Martin guitar fantasy going, and an open invitation for anyone named Jason Isbell to ruin him emotionally. Will find a way to bring up Goose. You've been warned.",
"robert": "Showed up in 2025 with a ranked list that skips number 8 entirely and the most unhinged reference points in the archive — Clippy, Myst, StarCraft, and Princess Zelda all made the liner notes. Finds beauty in frat-boy performance art and sad country songs written in the multiverse. His wife thinks Geese sounds like church camp music, and he included that detail anyway. Pairs Prince with post-punk, Devo with divorce, and has never once been accused of playing it safe.",
"earl": "The guy who actually goes to the shows. His lists double as a Denver venue guide — Gothic Theatre, Mission Ballroom, Globe Hall, repeat. Gravitates toward women who can scream and men who can cry, preferably on the same album. Has picked Nilüfer Yanya twice and seen her live three times, which at this point is less a preference and more a commitment. Will die on the \"justice for 3D Country\" hill. Shares so many picks with Taylor that they might actually be the same person wearing different hats.",
"huston": "Starts every email admitting he didn't listen to anything all year, then drops a list that swings from Pusha T to Zach Top without blinking. Self-proclaimed inventor of the genre \"Gay Country.\" Once picked an album because he loves Italian food. Listens to Kendrick at his desk surrounded by white people doing math, and that's a direct quote. Will recommend you a fantasy novel if you let him. His wife controls roughly 15% of his list and he wants you to tell her he loved Bad Bunny. He did not ask us to fact-check that.",
"tyler": "Alphabetizes his lists, never ranks them, and has probably read the Wikipedia page for every album he picks. The group's resident \"I was into them before they were cool\" energy, except he's usually right. Pulls from jazz, ambient, post-punk, and experimental corners nobody else is touching — Floating Points, Vijay Iyer, black midi — and casually drops a David Foster Wallace reference next to a Charli xcx pick. Somehow makes it all feel cohesive. The most refined palate in the room and he knows it.",
"paul": "Nashville radio host energy in the best possible way. His lists read like you accidentally tuned into the coolest station on earth at 2 AM — krautrock into Saharan rock into Japanese psych into ambient folk into someone named Fuubutsushi. Consistently picks albums that make everyone else Google the artist name. Got Taylor a secret Jack White pressing from Third Man Records, which is genuinely one of the most thoughtful things in this entire archive. The highest percentage of \"wait, who?\" picks every single year.",
"brian": "The emotional range of a Spotify algorithm that actually works. PinkPantheress is \"cool witch music,\" Floating Points is for sleeping, Sufjan is for sobbing, and somewhere in between there's Jockstrap and R.A.P. Ferreira. Numbers his rankings with the energy of someone who spent real time on the order. Comfortable calling an album his favorite Big Thief record in a group where that's a fighting-words statement. Sent some of the most interesting lists in the archive four years running, 2020 through 2023, then let the silence speak for itself.",
"clint": "The steady hand. While everyone else is chasing the weird and the loud, Clint is over here picking Phoebe Bridgers number one, Andy Shauf number two, and making it feel like the most obvious thing in the world. Favors songwriters who know when to stop — clean production, tight arrangements, nothing wasted. Put Stephen Malkmus at number six and Kacey Musgraves on the same list, which is a range flex he'd never brag about. The kind of taste that ages really well.",
"danny": "The porch guy. Fleet Foxes, Fruit Bats, Kevin Morby, Sturgill — if it sounds like it was recorded near a creek with a whiskey in hand, Danny's already on his second listen. Contributed in the early pandemic years and kept the whole archive's roots planted in actual soil while everyone else was discovering PinkPantheress. Somebody had to hold down the Americana wing of this thing, and Danny did it with zero pretension and excellent taste."
};
const GENRES={"IR": ["Indie & alt rock", "#111111"], "FS": ["Folk & singer-songwriter", "#c9a227"], "CA": ["Country & Americana", "#b5562a"], "HH": ["Hip-hop", "#e8261c"], "PJ": ["Psych, kraut & jam", "#2d6f9e"], "PO": ["Pop & art pop", "#d17aa6"], "RB": ["R&B & soul", "#7a3e9d"], "PP": ["Punk & post-punk", "#8a8a8a"], "EA": ["Electronic & ambient", "#1d8571"], "JZ": ["Jazz", "#e3c9a0"]};
// album key 'Artist|||Album' -> [cover file, genre]
const ALBUMS={
"Phoebe Bridgers|||Punisher": [
"phoebe-bridgers-punisher.jpg",
"FS"
],
"Fiona Apple|||Fetch the Bolt Cutters": [
"fiona-apple-fetch-the-bolt-cutters.jpg",
"PO"
],
"Adrianne Lenker|||songs": [
"adrianne-lenker-songs.jpg",
"FS"
],
"Moses Sumney|||græ": [
"moses-sumney-gr.jpg",
"RB"
],
"HAIM|||Women in Music Pt. III": [
"haim-women-in-music-pt-iii.jpg",
"PO"
],
"Lianne La Havas|||Lianne La Havas": [
"lianne-la-havas-lianne-la-havas.jpg",
"RB"
],
"Fleet Foxes|||Shore": [
"fleet-foxes-shore.jpg",
"FS"
],
"SAULT|||Untitled (Black Is)": [
"sault-untitled-black-is.jpg",
"RB"
],
"Field Medic|||Floral Prince": [
"field-medic-floral-prince.jpg",
"FS"
],
"illuminati hotties|||FREE I.H: This Is Not the One You've Been Waiting For": [
"illuminati-hotties-free-i-h-this-is-not-the-one-you-ve-been-waiting-fo.jpg",
"IR"
],
"Sufjan Stevens|||The Ascension": [
"sufjan-stevens-the-ascension.jpg",
"EA"
],
"Andy Shauf|||The Neon Skyline": [
"andy-shauf-the-neon-skyline.jpg",
"FS"
],
"The Strokes|||The New Abnormal": [
"the-strokes-the-new-abnormal.jpg",
"IR"
],
"Perfume Genius|||Set My Heart on Fire Immediately": [
"perfume-genius-set-my-heart-on-fire-immediately.jpg",
"PO"
],
"Stephen Malkmus|||Traditional Techniques": [
"stephen-malkmus-traditional-techniques.jpg",
"FS"
],
"Daniel Romano|||How Ill Thy World Is Ordered": [
"daniel-romano-how-ill-thy-world-is-ordered.jpg",
"CA"
],
"Run the Jewels|||RTJ4": [
"run-the-jewels-rtj4.jpg",
"HH"
],
"Waxahatchee|||Saint Cloud": [
"waxahatchee-saint-cloud.jpg",
"CA"
],
"Luke Schneider|||Altar of Harmony": [
"luke-schneider-altar-of-harmony.jpg",
"EA"
],
"Fruit Bats|||The Glory of Fruit Bats": [
"fruit-bats-the-glory-of-fruit-bats.jpg",
"FS"
],
"Kevin Morby|||Sundowner": [
"kevin-morby-sundowner.jpg",
"FS"
],
"Sturgill Simpson|||Cuttin' Grass Vol. 1": [
"sturgill-simpson-cuttin-grass-vol-1.jpg",
"CA"
],
"Sylvan Esso|||Free Love": [
"sylvan-esso-free-love.jpg",
"PO"
],
"Cut Worms|||Nobody Lives Here Anymore": [
"cut-worms-nobody-lives-here-anymore.jpg",
"IR"
],
"Bully|||SUGAREGG": [
"bully-sugaregg.jpg",
"IR"
],
"Widowspeak|||Plum": [
"widowspeak-plum.jpg",
"IR"
],
"Matt Berninger|||Serpentine Prison": [
"matt-berninger-serpentine-prison.jpg",
"FS"
],
"Futurebirds|||Teamwork": [
"futurebirds-teamwork.jpg",
"IR"
],
"Freddie Gibbs|||Alfredo": [
"freddie-gibbs-alfredo.jpg",
"HH"
],
"Orville Peck|||Show Pony": [
"orville-peck-show-pony.jpg",
"CA"
],
"Fruit Bats|||The Pet Parade": [
"fruit-bats-the-pet-parade.jpg",
"FS"
],
"Bob Dylan|||Rough and Rowdy Ways": [
"bob-dylan-rough-and-rowdy-ways.jpg",
"FS"
],
"Trace Mountains|||Lost in the Country": [
"trace-mountains-lost-in-the-country.jpg",
"IR"
],
"Hamilton Leithauser|||The Loves of Your Life": [
"hamilton-leithauser-the-loves-of-your-life.jpg",
"IR"
],
"Destroyer|||Have We Met": [
"destroyer-have-we-met.jpg",
"IR"
],
"Jeff Rosenstock|||NO DREAM": [
"jeff-rosenstock-no-dream.jpg",
"PP"
],
"Jeff Parker|||Suite for Max Brown": [
"jeff-parker-suite-for-max-brown.jpg",
"JZ"
],
"Floating Points / Pharoah Sanders / LSO|||Promises": [
"floating-points-pharoah-sanders-lso-promises.jpg",
"JZ"
],
"Jazmine Sullivan|||Heaux Tales": [
"jazmine-sullivan-heaux-tales.jpg",
"RB"
],
"Jon Hopkins|||Music for Psychedelic Therapy": [
"jon-hopkins-music-for-psychedelic-therapy.jpg",
"EA"
],
"Julius Eastman / wild Up|||Julius Eastman, Vol. 1: Femenine": [
"julius-eastman-wild-up-julius-eastman-vol-1-femenine.jpg",
"EA"
],
"PinkPantheress|||to hell with it": [
"pinkpantheress-to-hell-with-it.jpg",
"PO"
],
"Helado Negro|||Far In": [
"helado-negro-far-in.jpg",
"PO"
],
"Nala Sinephro|||Space 1.8": [
"nala-sinephro-space-1-8.jpg",
"JZ"
],
"Andy Shauf|||Wilds": [
"andy-shauf-wilds.jpg",
"FS"
],
"Sufjan Stevens & Angelo De Augustine|||A Beginner's Mind": [
"sufjan-stevens-angelo-de-augustine-a-beginner-s-mind.jpg",
"FS"
],
"Japanese Breakfast|||Jubilee": [
"japanese-breakfast-jubilee.jpg",
"IR"
],
"Field Medic|||Plunge Deep Golden Knife": [
"field-medic-plunge-deep-golden-knife.jpg",
"FS"
],
"Snail Mail|||Valentine": [
"snail-mail-valentine.jpg",
"IR"
],
"The War on Drugs|||I Don't Live Here Anymore": [
"the-war-on-drugs-i-don-t-live-here-anymore.jpg",
"IR"
],
"Tex Crick|||Live In... New York City": [
"tex-crick-live-in-new-york-city.jpg",
"FS"
],
"Cory Hanson|||Pale Horse Rider": [
"cory-hanson-pale-horse-rider.jpg",
"FS"
],
"Parquet Courts|||Sympathy for Life": [
"parquet-courts-sympathy-for-life.jpg",
"PP"
],
"Sam Evian|||Time to Melt": [
"sam-evian-time-to-melt.jpg",
"IR"
],
"Natalie Bergman|||Mercy": [
"natalie-bergman-mercy.jpg",
"FS"
],
"Kacey Musgraves|||star-crossed": [
"kacey-musgraves-star-crossed.jpg",
"CA"
],
"Aaron Frazer|||Introducing...": [
"aaron-frazer-introducing.jpg",
"RB"
],
"The Black Keys|||Delta Kream": [
"the-black-keys-delta-kream.jpg",
"IR"
],
"Sierra Ferrell|||Long Time Coming": [
"sierra-ferrell-long-time-coming.jpg",
"CA"
],
"Shannon and the Clams|||Year of the Spider": [
"shannon-and-the-clams-year-of-the-spider.jpg",
"IR"
],
"Billy Strings|||Renewal": [
"billy-strings-renewal.jpg",
"CA"
],
"Pokey LaFarge|||In the Blossom of their Shade": [
"pokey-lafarge-in-the-blossom-of-their-shade.jpg",
"CA"
],
"Fleet Foxes|||A Very Lonely Solstice": [
"fleet-foxes-a-very-lonely-solstice.jpg",
"FS"
],
"Houndmouth|||Good For You": [
"houndmouth-good-for-you.jpg",
"CA"
],
"Andrew Bird & Jimbo Mathus|||These 13": [
"andrew-bird-jimbo-mathus-these-13.jpg",
"CA"
],
"Benny Sings|||Beat Tape II": [
"benny-sings-beat-tape-ii.jpg",
"RB"
],
"Iceage|||Seek Shelter": [
"iceage-seek-shelter.jpg",
"PP"
],
"Wolf Alice|||Blue Weekend": [
"wolf-alice-blue-weekend.jpg",
"IR"
],
"The Marías|||CINEMA": [
"the-marias-cinema.jpg",
"PO"
],
"Hovvdy|||True Love": [
"hovvdy-true-love.jpg",
"IR"
],
"Lana Del Rey|||Chemtrails Over the Country Club": [
"lana-del-rey-chemtrails-over-the-country-club.jpg",
"PO"
],
"Goat Girl|||On All Fours": [
"goat-girl-on-all-fours.jpg",
"PP"
],
"Chika|||Once Upon a Time": [
"chika-once-upon-a-time.jpg",
"HH"
],
"Julien Baker|||Little Oblivions": [
"julien-baker-little-oblivions.jpg",
"IR"
],
"Fruit Bats|||Siamese Dream": [
"fruit-bats-siamese-dream.jpg",
"FS"
],
"Big Red Machine|||How Long Do You Think It's Gonna Last?": [
"big-red-machine-how-long-do-you-think-it-s-gonna-last.jpg",
"FS"
],
"Duckwrth|||SG8": [
"duckwrth-sg8.jpg",
"HH"
],
"Goose|||Shenanigans Nite Club": [
"goose-shenanigans-nite-club.jpg",
"PJ"
],
"Trace Mountains|||HOUSE OF CONFUSION": [
"trace-mountains-house-of-confusion.jpg",
"IR"
],
"Vijay Iyer / Linda May Han Oh / Tyshawn Sorey|||Uneasy": [
"vijay-iyer-linda-may-han-oh-tyshawn-sorey-uneasy.jpg",
"JZ"
],
"The Weather Station|||Ignorance": [
"the-weather-station-ignorance.jpg",
"FS"
],
"Low|||HEY WHAT": [
"low-hey-what.jpg",
"EA"
],
"Vince Staples|||Vince Staples": [
"vince-staples-vince-staples.jpg",
"HH"
],
"Squid|||Bright Green Field": [
"squid-bright-green-field.jpg",
"PP"
],
"Spirit of the Beehive|||ENTERTAINMENT, DEATH": [
"spirit-of-the-beehive-entertainment-death.jpg",
"IR"
],
"Yaya Bey|||Remember your North Star": [
"yaya-bey-remember-your-north-star.jpg",
"RB"
],
"Big Thief|||Dragon New Warm Mountain I Believe In You": [
"big-thief-dragon-new-warm-mountain-i-believe-in-you.jpg",
"IR"
],
"Alex G|||God Save the Animals": [
"alex-g-god-save-the-animals.jpg",
"IR"
],
"Sudan Archives|||Natural Brown Prom Queen": [
"sudan-archives-natural-brown-prom-queen.jpg",
"RB"
],
"SASAMI|||Squeeze": [
"sasami-squeeze.jpg",
"IR"
],
"R.A.P. Ferreira|||5 to the Eye with Stars": [
"r-a-p-ferreira-5-to-the-eye-with-stars.jpg",
"HH"
],
"Nilüfer Yanya|||Painless": [
"nilufer-yanya-painless.jpg",
"IR"
],
"Ari Lennox|||Age/Sex/Location": [
"ari-lennox-age-sex-location.jpg",
"RB"
],
"Aldous Harding|||Warm Chris": [
"aldous-harding-warm-chris.jpg",
"FS"
],
"Florist|||Florist": [
"florist-florist.jpg",
"FS"
],
"Black Country, New Road|||Ants From Up There": [
"black-country-new-road-ants-from-up-there.jpg",
"IR"
],
"Jockstrap|||I Love You Jennifer B": [
"jockstrap-i-love-you-jennifer-b.jpg",
"PO"
],
"Angel Olsen|||Big Time": [
"angel-olsen-big-time.jpg",
"IR"
],
"Steve Lacy|||Gemini Rights": [
"steve-lacy-gemini-rights.jpg",
"RB"
],
"OHYUNG|||imagine naked!": [
"ohyung-imagine-naked.jpg",
"EA"
],
"Field Medic|||grow your hair long if you're wanting to see something that you can change": [
"field-medic-grow-your-hair-long-if-you-re-wanting-to-see-something-tha.jpg",
"FS"
],
"Shygirl|||Nymph": [
"shygirl-nymph.jpg",
"EA"
],
"Dehd|||Blue Skies": [
"dehd-blue-skies.jpg",
"IR"
],
"Kurt Vile|||(watch my moves)": [
"kurt-vile-watch-my-moves.jpg",
"IR"
],
"MJ Lenderman|||Boat Songs": [
"mj-lenderman-boat-songs.jpg",
"IR"
],
"Alvvays|||Blue Rev": [
"alvvays-blue-rev.jpg",
"IR"
],
"Izaak Opatz|||Extra Medium": [
"izaak-opatz-extra-medium.jpg",
"FS"
],
"Kendrick Lamar|||Mr. Morale & The Big Steppers": [
"kendrick-lamar-mr-morale-the-big-steppers.jpg",
"HH"
],
"Cate Le Bon|||Pompeii": [
"cate-le-bon-pompeii.jpg",
"PO"
],
"Andrew Bird|||Inside Problems": [
"andrew-bird-inside-problems.jpg",
"FS"
],
"S.G. Goodman|||Teeth Marks": [
"s-g-goodman-teeth-marks.jpg",
"CA"
],
"Michael Rault|||Michael Rault": [
"michael-rault-michael-rault.jpg",
"IR"
],
"Sean Thompson's Weird Ears|||Sean Thompson's Weird Ears": [
"sean-thompson-s-weird-ears-sean-thompson-s-weird-ears.jpg",
"IR"
],
"Tim Heidecker|||High School": [
"tim-heidecker-high-school.jpg",
"IR"
],
"Yeah Yeah Yeahs|||Cool It Down": [
"yeah-yeah-yeahs-cool-it-down.jpg",
"IR"
],
"Arctic Monkeys|||The Car": [
"arctic-monkeys-the-car.jpg",
"IR"
],
"Wet Leg|||Wet Leg": [
"wet-leg-wet-leg.jpg",
"PP"
],
"Special Interest|||Endure": [
"special-interest-endure.jpg",
"PP"
],
"The Smile|||A Light for Attracting Attention": [
"the-smile-a-light-for-attracting-attention.jpg",
"IR"
],
"Kevin Morby|||This Is A Photograph": [
"kevin-morby-this-is-a-photograph.jpg",
"FS"
],
"Ty Segall|||Hello, Hi": [
"ty-segall-hello-hi.jpg",
"IR"
],
"Djo|||DECIDE": [
"djo-decide.jpg",
"PO"
],
"Amber Mark|||Three Dimensions Deep": [
"amber-mark-three-dimensions-deep.jpg",
"RB"
],
"Orville Peck|||Bronco": [
"orville-peck-bronco.jpg",
"CA"
],
"Pusha T|||It's Almost Dry": [
"pusha-t-it-s-almost-dry.jpg",
"HH"
],
"Megan Thee Stallion|||Traumazine": [
"megan-thee-stallion-traumazine.jpg",
"HH"
],
"Joshua Hedley|||Neon Blue": [
"joshua-hedley-neon-blue.jpg",
"CA"
],
"JID|||The Forever Story": [
"jid-the-forever-story.jpg",
"HH"
],
"Tobe Nwigwe|||moMINTS": [
"tobe-nwigwe-momints.jpg",
"HH"
],
"Freddie Gibbs|||$oul $old $eparately": [
"freddie-gibbs-oul-old-eparately.jpg",
"HH"
],
"The Beths|||Expert in a Dying Field": [
"the-beths-expert-in-a-dying-field.jpg",
"IR"
],
"Lost Dog Street Band|||Glory": [
"lost-dog-street-band-glory.jpg",
"CA"
],
"Ian Noe|||River Fools & Mountain Saints": [
"ian-noe-river-fools-mountain-saints.jpg",
"CA"
],
"Benjamin Tod|||Songs I Swore I'd Never Sing": [
"benjamin-tod-songs-i-swore-i-d-never-sing.jpg",
"CA"
],
"Kikagaku Moyo|||Kumoyo Island": [
"kikagaku-moyo-kumoyo-island.jpg",
"PJ"
],
"Minami Deutsch|||Fortune Goodies": [
"minami-deutsch-fortune-goodies.jpg",
"PJ"
],
"Wand|||Spiders in the Rain": [
"wand-spiders-in-the-rain.jpg",
"PJ"
],
"Elkhorn|||Distances": [
"elkhorn-distances.jpg",
"PJ"
],
"Spiritualized|||Everything was Beautiful": [
"spiritualized-everything-was-beautiful.jpg",
"PJ"
],
"Matthew J. Rolin|||Passing": [
"matthew-j-rolin-passing.jpg",
"FS"
],
"Laurel Premo|||Golden Loam": [
"laurel-premo-golden-loam.jpg",
"FS"
],
"Dhidalah|||Sensoria": [
"dhidalah-sensoria.jpg",
"PJ"
],
"Hatchie|||Giving the World Away": [
"hatchie-giving-the-world-away.jpg",
"PO"
],
"Phil Cook|||All These Years": [
"phil-cook-all-these-years.jpg",
"FS"
],
"Goose|||Dripfield": [
"goose-dripfield.jpg",
"PJ"
],
"Spoon|||Lucifer on the Sofa": [
"spoon-lucifer-on-the-sofa.jpg",
"IR"
],
"Orebolo|||Volume I": [
"orebolo-volume-i.jpg",
"PJ"
],
"Destroyer|||Labyrinthitis": [
"destroyer-labyrinthitis.jpg",
"IR"
],
"Earl Sweatshirt|||Sick!": [
"earl-sweatshirt-sick.jpg",
"HH"
],
"Alabaster DePlume|||GOLD – Go Forward in the Courage of Your Love": [
"alabaster-deplume-gold-go-forward-in-the-courage-of-your-love.jpg",
"JZ"
],
"black midi|||Hellfire": [
"black-midi-hellfire.jpg",
"PP"
],
"Oso Oso|||Sore Thumb": [
"oso-oso-sore-thumb.jpg",
"IR"
],
"Jeff Parker|||Forfolks": [
"jeff-parker-forfolks.jpg",
"JZ"
],
"Kaitlyn Aurelia Smith & Emile Mosseri|||I Could Be Your Dog / I Could Be Your Moon": [
"kaitlyn-aurelia-smith-emile-mosseri-i-could-be-your-dog-i-could-be-you.jpg",
"EA"
],
"Sufjan Stevens|||Javelin": [
"sufjan-stevens-javelin.jpg",
"FS"
],
"Bully|||Lucky for You": [
"bully-lucky-for-you.jpg",
"IR"
],
"André 3000|||New Blue Sun": [
"andre-3000-new-blue-sun.jpg",
"JZ"
],
"Youth Lagoon|||Heaven Is a Junkyard": [
"youth-lagoon-heaven-is-a-junkyard.jpg",
"IR"
],
"Water From Your Eyes|||Everyone's Crushed": [
"water-from-your-eyes-everyone-s-crushed.jpg",
"PP"
],
"Arlo Parks|||My Soft Machine": [
"arlo-parks-my-soft-machine.jpg",
"PO"
],
"Mitski|||The Land Is Inhospitable and So Are We": [
"mitski-the-land-is-inhospitable-and-so-are-we.jpg",
"IR"
],
"Olivia Rodrigo|||GUTS": [
"olivia-rodrigo-guts.jpg",
"PO"
],
"Janelle Monáe|||The Age of Pleasure": [
"janelle-monae-the-age-of-pleasure.jpg",
"RB"
],
"Noname|||Sundial": [
"noname-sundial.jpg",
"HH"
],
"Paramore|||This is Why": [
"paramore-this-is-why.jpg",
"IR"
],
"yeule|||softscars": [
"yeule-softscars.jpg",
"EA"
],
"Indigo De Souza|||All of This Will End": [
"indigo-de-souza-all-of-this-will-end.jpg",
"IR"
],
"Wednesday|||Rat Saw God": [
"wednesday-rat-saw-god.jpg",
"IR"
],
"Ratboys|||The Window": [
"ratboys-the-window.jpg",
"IR"
],
"Jamila Woods|||Water Made Us": [
"jamila-woods-water-made-us.jpg",
"RB"
],
"Queens of the Stone Age|||In Times New Roman...": [
"queens-of-the-stone-age-in-times-new-roman.jpg",
"IR"
],
"Lana Del Rey|||Did you know that there's a tunnel under Ocean Blvd": [
"lana-del-rey-did-you-know-that-there-s-a-tunnel-under-ocean-blvd.jpg",
"PO"
],
"Cory Hanson|||Western Cum": [
"cory-hanson-western-cum.jpg",
"IR"
],
"The Kills|||God Games": [
"the-kills-god-games.jpg",
"IR"
],
"Beach Fossils|||Bunny": [
"beach-fossils-bunny.jpg",
"IR"
],
"Lewis Capaldi|||Broken by Desire to Be Heavenly Sent": [
"lewis-capaldi-broken-by-desire-to-be-heavenly-sent.jpg",
"PO"
],
"Nas|||King's Disease III": [
"nas-king-s-disease-iii.jpg",
"HH"
],
"Cut Worms|||Cut Worms": [
"cut-worms-cut-worms.jpg",
"IR"
],
"Blondshell|||Blondshell": [
"blondshell-blondshell.jpg",
"IR"
],
"King Gizzard & The Lizard Wizard|||PetroDragonic Apocalypse": [
"king-gizzard-the-lizard-wizard-petrodragonic-apocalypse.jpg",
"PJ"
],
"Lydia Loveless|||Nothing's Gonna Stand In My Way Again": [
"lydia-loveless-nothing-s-gonna-stand-in-my-way-again.jpg",
"CA"
],
"Stephen Wilson Jr.|||søn of dad": [
"stephen-wilson-jr-sn-of-dad.jpg",
"CA"
],
"William Tyler|||Secret Stratosphere": [
"william-tyler-secret-stratosphere.jpg",
"PJ"
],
"Geese|||3D Country": [
"geese-3d-country.jpg",
"PJ"
],
"Danny Paul Grody|||Arc of Day": [
"danny-paul-grody-arc-of-day.jpg",
"FS"
],
"Hayden Pedigo|||The Happiest Times I Ever Ignored": [
"hayden-pedigo-the-happiest-times-i-ever-ignored.jpg",
"FS"
],
"Rose City Band|||Garden Party": [
"rose-city-band-garden-party.jpg",
"PJ"
],
"Maya Ongaku|||Approach to Anima": [
"maya-ongaku-approach-to-anima.jpg",
"PJ"
],
"Bobby Lee|||Endless Skyways": [
"bobby-lee-endless-skyways.jpg",
"FS"
],
"Frankie and the Witch Fingers|||Data Doom": [
"frankie-and-the-witch-fingers-data-doom.jpg",
"PJ"
],
"Andy Shauf|||Norm": [
"andy-shauf-norm.jpg",
"FS"
],
"Dean Johnson|||Nothing For Me, Please": [
"dean-johnson-nothing-for-me-please.jpg",
"FS"
],
"Joanna Sternberg|||I've Got Me": [
"joanna-sternberg-i-ve-got-me.jpg",
"FS"
],
"Mac DeMarco|||Five Easy Hot Dogs": [
"mac-demarco-five-easy-hot-dogs.jpg",
"IR"
],
"MJ Lenderman|||And the Wind (Live and Loose!)": [
"mj-lenderman-and-the-wind-live-and-loose.jpg",
"IR"
],
"Slow Pulp|||Yard": [
"slow-pulp-yard.jpg",
"IR"
],
"Nilüfer Yanya|||My Method Actor": [
"nilufer-yanya-my-method-actor.jpg",
"IR"
],
"MJ Lenderman|||Manning Fireworks": [
"mj-lenderman-manning-fireworks.jpg",
"IR"
],
"Waxahatchee|||Tigers Blood": [
"waxahatchee-tigers-blood.jpg",
"CA"
],
"IDLES|||TANGK": [
"idles-tangk.jpg",
"PP"
],
"Mannequin Pussy|||I Got Heaven": [
"mannequin-pussy-i-got-heaven.jpg",
"PP"
],
"Good Looks|||Lived Here For A While": [
"good-looks-lived-here-for-a-while.jpg",
"CA"
],
"Fontaines D.C.|||Romance": [
"fontaines-d-c-romance.jpg",
"PP"
],
"Porridge Radio|||Clouds in the Sky They Will Always Be There for Me": [
"porridge-radio-clouds-in-the-sky-they-will-always-be-there-for-me.jpg",
"IR"
],
"Jack White|||No Name": [
"jack-white-no-name.jpg",
"IR"
],
"Jason Isbell|||Weathervanes": [
"jason-isbell-weathervanes.jpg",
"CA"
],
"Good Morning|||Good Morning Seven": [
"good-morning-good-morning-seven.jpg",
"IR"
],
"Good Morning|||The Accident": [
"good-morning-the-accident.jpg",
"IR"
],
"Tyler, The Creator|||Chromakopia": [
"tyler-the-creator-chromakopia.jpg",
"HH"
],
"Kendrick Lamar|||GNX": [
"kendrick-lamar-gnx.jpg",
"HH"
],
"Orville Peck|||Stampede": [
"orville-peck-stampede.jpg",
"CA"
],
"John Moreland|||Visitor": [
"john-moreland-visitor.jpg",
"FS"
],
"Beyoncé|||Cowboy Carter": [
"beyonce-cowboy-carter.jpg",
"CA"
],
"Johnny Blue Skies|||Passage Du Desir": [
"johnny-blue-skies-passage-du-desir.jpg",
"CA"
],
"Charley Crockett|||$10 Cowboy": [
"charley-crockett-10-cowboy.jpg",
"CA"
],
"Molly Tuttle|||Into The Wild": [
"molly-tuttle-into-the-wild.jpg",
"CA"
],
"Zach Top|||Cold Beer & Country Music": [
"zach-top-cold-beer-country-music.jpg",
"CA"
],
"Gillian Welch|||Woodland": [
"gillian-welch-woodland.jpg",
"FS"
],
"Ducks Ltd.|||Harm's Way": [
"ducks-ltd-harm-s-way.jpg",
"IR"
],
"Jessica Pratt|||Here in the Pitch": [
"jessica-pratt-here-in-the-pitch.jpg",
"FS"
],
"Fuubutsushi|||Meridians": [
"fuubutsushi-meridians.jpg",
"JZ"
],
"Wand|||Vertigo": [
"wand-vertigo.jpg",
"PJ"
],
"Cassini|||The Cassini Promise": [
"cassini-the-cassini-promise.jpg",
"PJ"
],
"Somesurprises|||Perseids": [
"somesurprises-perseids.jpg",
"PJ"
],
"Winged Wheel|||Big Hotel": [
"winged-wheel-big-hotel.jpg",
"PJ"
],
"Rosali|||Bite Down": [
"rosali-bite-down.jpg",
"IR"
],
"Color Green|||Fool's Parade": [
"color-green-fool-s-parade.jpg",
"PJ"
],
"The Bures Band|||Fool Circle": [
"the-bures-band-fool-circle.jpg",
"IR"
],
"Bon Iver|||SABLE": [
"bon-iver-sable.jpg",
"FS"
],
"Vampire Weekend|||Only God Was Above Us": [
"vampire-weekend-only-god-was-above-us.jpg",
"IR"
],
"BigXThaPlug|||TAKE CARE": [
"bigxthaplug-take-care.jpg",
"HH"
],
"Billy Strings|||Highway Prayers": [
"billy-strings-highway-prayers.jpg",
"CA"
],
"The Decemberists|||As it Ever Was, So It Will Be Again": [
"the-decemberists-as-it-ever-was-so-it-will-be-again.jpg",
"FS"
],
"Dehd|||Poetry": [
"dehd-poetry.jpg",
"IR"
],
"Father John Misty|||Mahashmashana": [
"father-john-misty-mahashmashana.jpg",
"FS"
],
"Sierra Ferrell|||Trail of Flowers": [
"sierra-ferrell-trail-of-flowers.jpg",
"CA"
],
"Futurebirds|||Easy Company": [
"futurebirds-easy-company.jpg",
"IR"
],
"Haley Heynderickx|||Seed of a Seed": [
"haley-heynderickx-seed-of-a-seed.jpg",
"FS"
],
"Hurray For the Riff Raff|||The Past Is Still Alive": [
"hurray-for-the-riff-raff-the-past-is-still-alive.jpg",
"FS"
],
"Adrianne Lenker|||Bright Future": [
"adrianne-lenker-bright-future.jpg",
"FS"
],
"Kacey Musgraves|||Deeper Well": [
"kacey-musgraves-deeper-well.jpg",
"CA"
],
"Orebolo|||The Chateau": [
"orebolo-the-chateau.jpg",
"FS"
],
"Nala Sinephro|||Endlessness": [
"nala-sinephro-endlessness.jpg",
"JZ"
],
"The Smile|||Cutouts": [
"the-smile-cutouts.jpg",
"IR"
],
"Charli xcx|||Brat and it's completely different but also still brat": [
"charli-xcx-brat-and-it-s-completely-different-but-also-still-brat.jpg",
"PO"
],
"Jeff Parker|||The Way out of Easy": [
"jeff-parker-the-way-out-of-easy.jpg",
"JZ"
],
"Mount Eerie|||Night Palace": [
"mount-eerie-night-palace.jpg",
"FS"
],
"Wednesday|||Bleeds": [
"wednesday-bleeds.jpg",
"IR"
],
"Blondshell|||If You Asked For A Picture": [
"blondshell-if-you-asked-for-a-picture.jpg",
"IR"
],
"Water From Your Eyes|||It's a Beautiful Place": [
"water-from-your-eyes-it-s-a-beautiful-place.jpg",
"IR"
],
"Samia|||Bloodless": [
"samia-bloodless.jpg",
"FS"
],
"Indigo De Souza|||Precipice": [
"indigo-de-souza-precipice.jpg",
"IR"
],
"Jason Isbell|||Foxes in the Snow": [
"jason-isbell-foxes-in-the-snow.jpg",
"FS"
],
"Greg Freeman|||Burnover": [
"greg-freeman-burnover.jpg",
"IR"
],
"Viagra Boys|||viagr aboys": [
"viagra-boys-viagr-aboys.jpg",
"PP"
],
"The Beths|||Straight Line Was A Lie": [
"the-beths-straight-line-was-a-lie.jpg",
"IR"
],
"Geese|||Getting Killed": [
"geese-getting-killed.jpg",
"IR"
],
"twen|||Fate Euphoric": [
"twen-fate-euphoric.jpg",
"IR"
],
"Clipse|||Let God Sort Em Out": [
"clipse-let-god-sort-em-out.jpg",
"HH"
],
"Tyler, The Creator|||DON'T TAP THE GLASS": [
"tyler-the-creator-don-t-tap-the-glass.jpg",
"HH"
],
"Saba & No ID|||From the Private Collection of Saba and No ID": [
"saba-no-id-from-the-private-collection-of-saba-and-no-id.jpg",
"HH"
],
"Bad Bunny|||DeBÍ TiRAR MáS FOToS": [
"bad-bunny-debi-tirar-mas-fotos.jpg",
"PO"
],
"Zach Top|||Ain't In It For My Health": [
"zach-top-ain-t-in-it-for-my-health.jpg",
"CA"
],
"Joshua Hedley|||All Hat": [
"joshua-hedley-all-hat.jpg",
"CA"
],
"Julien Baker / TORRES|||Send a Prayer My Way": [
"julien-baker-torres-send-a-prayer-my-way.jpg",
"CA"
],
"Nourished by Time|||The Passionate Ones": [
"nourished-by-time-the-passionate-ones.jpg",
"RB"
],
"Oklou|||Choke Enough": [
"oklou-choke-enough.jpg",
"PO"
],
"Teethe|||Magic of the Sale": [
"teethe-magic-of-the-sale.jpg",
"IR"
],
"Alex G|||Headlights": [
"alex-g-headlights.jpg",
"IR"
],
"Ela Minus|||DÍA": [
"ela-minus-dia.jpg",
"EA"
],
"Panda Bear|||Sinister Grift": [
"panda-bear-sinister-grift.jpg",
"IR"
],
"Oneohtrix Point Never|||Tranquilizer": [
"oneohtrix-point-never-tranquilizer.jpg",
"EA"
],
"They Are Gutting a Body of Water|||LOTTO": [
"they-are-gutting-a-body-of-water-lotto.jpg",
"IR"
],
"Shallowater|||God's Gonna Give You a Million Dollars": [
"shallowater-god-s-gonna-give-you-a-million-dollars.jpg",
"IR"
],
"goon|||Dream 3": [
"goon-dream-3.jpg",
"IR"
],
"Getdown Services|||Primordial Slot Machine": [
"getdown-services-primordial-slot-machine.jpg",
"EA"
],
"Bon Iver|||Sable Fable": [
"bon-iver-sable-fable.jpg",
"FS"
],
"Cameron Winter|||Heavy Metal": [
"cameron-winter-heavy-metal.jpg",
"FS"
],
"Dean Johnson|||I Hope We Can Still Be Friends": [
"dean-johnson-i-hope-we-can-still-be-friends.jpg",
"FS"
],
"Dijon|||Baby": [
"dijon-baby.jpg",
"RB"
],
"Goose|||Chain Yer Dragon": [
"goose-chain-yer-dragon.jpg",
"PJ"
],
"Saya Gray|||SAYA": [
"saya-gray-saya.jpg",
"PO"
],
"Sharp Pins|||Radio DDR": [
"sharp-pins-radio-ddr.jpg",
"IR"
],
"This Is Lorelei|||Holo Boy": [
"this-is-lorelei-holo-boy.jpg",
"IR"
],
"Sharp Pins|||Balloon Balloon Balloon": [
"sharp-pins-balloon-balloon-balloon.jpg",
"IR"
]
};
const PICKS=[
{"y": 2020, "p": "brian", "a": "Phoebe Bridgers", "l": "Punisher", "r": 1},
{"y": 2020, "p": "brian", "a": "Fiona Apple", "l": "Fetch the Bolt Cutters", "r": 2},
{"y": 2020, "p": "brian", "a": "Adrianne Lenker", "l": "songs", "r": 3},
{"y": 2020, "p": "brian", "a": "Moses Sumney", "l": "græ", "r": 4},
{"y": 2020, "p": "brian", "a": "HAIM", "l": "Women in Music Pt. III", "r": 5},
{"y": 2020, "p": "brian", "a": "Lianne La Havas", "l": "Lianne La Havas", "r": 6},
{"y": 2020, "p": "brian", "a": "Fleet Foxes", "l": "Shore", "r": 7},
{"y": 2020, "p": "brian", "a": "SAULT", "l": "Untitled (Black Is)", "r": 8},
{"y": 2020, "p": "brian", "a": "Field Medic", "l": "Floral Prince", "r": 9},
{"y": 2020, "p": "brian", "a": "illuminati hotties", "l": "FREE I.H: This Is Not the One You've Been Waiting For", "r": 10},
{"y": 2020, "p": "brian", "a": "Sufjan Stevens", "l": "The Ascension", "r": 11},
{"y": 2020, "p": "clint", "a": "Phoebe Bridgers", "l": "Punisher", "r": 1},
{"y": 2020, "p": "clint", "a": "Andy Shauf", "l": "The Neon Skyline", "r": 2},
{"y": 2020, "p": "clint", "a": "The Strokes", "l": "The New Abnormal", "r": 3},
{"y": 2020, "p": "clint", "a": "Fiona Apple", "l": "Fetch the Bolt Cutters", "r": 4},
{"y": 2020, "p": "clint", "a": "Perfume Genius", "l": "Set My Heart on Fire Immediately", "r": 5},
{"y": 2020, "p": "clint", "a": "Stephen Malkmus", "l": "Traditional Techniques", "r": 6},
{"y": 2020, "p": "clint", "a": "Daniel Romano", "l": "How Ill Thy World Is Ordered", "r": 7, "tr": ["Amaretto and Coke"]},
{"y": 2020, "p": "clint", "a": "Run the Jewels", "l": "RTJ4", "r": 8},
{"y": 2020, "p": "clint", "a": "Waxahatchee", "l": "Saint Cloud", "r": 9},
{"y": 2020, "p": "clint", "a": "Luke Schneider", "l": "Altar of Harmony", "r": 10},
{"y": 2020, "p": "danny", "a": "Fleet Foxes", "l": "Shore"},
{"y": 2020, "p": "danny", "a": "Fruit Bats", "l": "The Glory of Fruit Bats"},
{"y": 2020, "p": "danny", "a": "Kevin Morby", "l": "Sundowner"},
{"y": 2020, "p": "danny", "a": "Sturgill Simpson", "l": "Cuttin' Grass Vol. 1"},
{"y": 2020, "p": "danny", "a": "Sylvan Esso", "l": "Free Love"},
{"y": 2020, "p": "earl", "a": "Fleet Foxes", "l": "Shore", "r": 1, "n": "Hands down AOTY", "tr": ["Sunblind", "Can I Believe You", "A Long Way Past the Past", "Featherweight", "Shore"]},
{"y": 2020, "p": "earl", "a": "Cut Worms", "l": "Nobody Lives Here Anymore", "r": 2, "tr": ["Last Words to a Refugee", "Veteran's Day", "Castle in the Clouds"]},
{"y": 2020, "p": "earl", "a": "The Strokes", "l": "The New Abnormal", "r": 3, "tr": ["The Adults Are Talking", "At the Door", "Eternal Summer", "Why Are Sundays So Depressing"]},
{"y": 2020, "p": "earl", "a": "HAIM", "l": "Women in Music Pt. III", "r": 4, "tr": ["3 AM", "Leaning on You", "Gasoline", "I've Been Down", "Hallelujah"]},
{"y": 2020, "p": "earl", "a": "Waxahatchee", "l": "Saint Cloud", "r": 5, "tr": ["Ruby Falls", "Fire", "Lilacs"]},
{"y": 2020, "p": "earl", "a": "Kevin Morby", "l": "Sundowner", "r": 6, "tr": ["Provisions", "Sundowner", "Campfire", "Valley"]},
{"y": 2020, "p": "earl", "a": "Bully", "l": "SUGAREGG", "r": 7, "tr": ["Hours and Hours", "Come Down", "Let You", "Where to Start"]},
{"y": 2020, "p": "earl", "a": "Widowspeak", "l": "Plum", "r": 8, "tr": ["The Good Ones", "Plum", "Even True Love"]},
{"y": 2020, "p": "earl", "a": "Run the Jewels", "l": "RTJ4", "r": 9, "tr": ["a few words for the firing squad (radiation)", "pulling the pin", "JU$T"]},
{"y": 2020, "p": "earl", "a": "Matt Berninger", "l": "Serpentine Prison", "r": 10, "tr": ["Loved So Little", "Silver Springs", "Serpentine Prison", "One More Second"]},
{"y": 2020, "p": "huston", "a": "Waxahatchee", "l": "Saint Cloud", "n": "Listened 1000 times"},
{"y": 2020, "p": "huston", "a": "Futurebirds", "l": "Teamwork"},
{"y": 2020, "p": "huston", "a": "Run the Jewels", "l": "RTJ4", "n": "If you don't like RTJ4, fuck you"},
{"y": 2020, "p": "huston", "a": "Andy Shauf", "l": "The Neon Skyline", "n": "That Judy is a real bitch"},
{"y": 2020, "p": "huston", "a": "Freddie Gibbs", "l": "Alfredo", "n": "Started because I love Italian food"},
{"y": 2020, "p": "huston", "a": "Bully", "l": "SUGAREGG"},
{"y": 2020, "p": "huston", "a": "Orville Peck", "l": "Show Pony"},
{"y": 2020, "p": "huston", "a": "Daniel Romano", "l": "How Ill Thy World Is Ordered"},
{"y": 2020, "p": "huston", "a": "Fruit Bats", "l": "The Pet Parade"},
{"y": 2020, "p": "taylor", "a": "Fiona Apple", "l": "Fetch the Bolt Cutters", "r": 1, "n": "Pitchfork 10. A modern Bob Dylan", "tr": ["Relay", "I Want You to Love Me"]},
{"y": 2020, "p": "taylor", "a": "Adrianne Lenker", "l": "songs", "r": 2, "n": "Every song is gorgeous", "tr": ["zombie girl", "dragon eyes", "half return"]},
{"y": 2020, "p": "taylor", "a": "Bob Dylan", "l": "Rough and Rowdy Ways", "r": 3, "tr": ["Murder Most Foul", "Goodbye Jimmy Reed", "False Prophet", "I Contain Multitudes", "My Own Version of You"]},
{"y": 2020, "p": "taylor", "a": "Fleet Foxes", "l": "Shore", "r": 4, "tr": ["Can I Believe You", "Featherweight", "Sunblind"]},
{"y": 2020, "p": "taylor", "a": "Andy Shauf", "l": "The Neon Skyline", "r": 5, "n": "And fuck you Judy", "tr": ["The Moon", "Try Again", "Clove Cigarette", "Things I Do"]},
{"y": 2020, "p": "taylor", "a": "Perfume Genius", "l": "Set My Heart on Fire Immediately", "r": 6, "tr": ["Whole Life", "Describe", "Without You", "Jason", "On the Floor"]},
{"y": 2020, "p": "taylor", "a": "The Strokes", "l": "The New Abnormal", "r": 7, "tr": ["The Adults Are Talking", "Bad Decisions"]},
{"y": 2020, "p": "taylor", "a": "Waxahatchee", "l": "Saint Cloud", "r": 8, "tr": ["Lilacs", "Hell"]},
{"y": 2020, "p": "taylor", "a": "Run the Jewels", "l": "RTJ4", "r": 9, "tr": ["ooh la la", "out of sight"]},
{"y": 2020, "p": "taylor", "a": "Trace Mountains", "l": "Lost in the Country", "r": 10, "tr": ["Me and May", "Lost in the Country"]},
{"y": 2020, "p": "tyler", "a": "Moses Sumney", "l": "græ"},
{"y": 2020, "p": "tyler", "a": "Fiona Apple", "l": "Fetch the Bolt Cutters"},
{"y": 2020, "p": "tyler", "a": "Waxahatchee", "l": "Saint Cloud", "n": "If ranking, 1 or 2"},
{"y": 2020, "p": "tyler", "a": "Hamilton Leithauser", "l": "The Loves of Your Life"},
{"y": 2020, "p": "tyler", "a": "Fleet Foxes", "l": "Shore", "n": "Probably AOTY"},
{"y": 2020, "p": "tyler", "a": "Destroyer", "l": "Have We Met", "tr": ["Crimson Tide"]},
{"y": 2020, "p": "tyler", "a": "Jeff Rosenstock", "l": "NO DREAM"},
{"y": 2020, "p": "tyler", "a": "HAIM", "l": "Women in Music Pt. III", "tr": ["3 AM"]},
{"y": 2020, "p": "tyler", "a": "Bob Dylan", "l": "Rough and Rowdy Ways"},
{"y": 2020, "p": "tyler", "a": "Jeff Parker", "l": "Suite for Max Brown"},
{"y": 2021, "p": "brian", "a": "Floating Points / Pharoah Sanders / LSO", "l": "Promises", "r": 1, "n": "Cool jazz, many nights to sleep"},
{"y": 2021, "p": "brian", "a": "Jazmine Sullivan", "l": "Heaux Tales", "r": 2},
{"y": 2021, "p": "brian", "a": "Jon Hopkins", "l": "Music for Psychedelic Therapy", "r": 3},
{"y": 2021, "p": "brian", "a": "Julius Eastman / wild Up", "l": "Julius Eastman, Vol. 1: Femenine", "r": 4},
{"y": 2021, "p": "brian", "a": "PinkPantheress", "l": "to hell with it", "r": 5, "n": "Cool witch music"},
{"y": 2021, "p": "brian", "a": "Helado Negro", "l": "Far In", "r": 6},
{"y": 2021, "p": "brian", "a": "Nala Sinephro", "l": "Space 1.8", "r": 7},
{"y": 2021, "p": "brian", "a": "Andy Shauf", "l": "Wilds", "r": 8},
{"y": 2021, "p": "brian", "a": "Sufjan Stevens & Angelo De Augustine", "l": "A Beginner's Mind", "r": 9},
{"y": 2021, "p": "brian", "a": "Japanese Breakfast", "l": "Jubilee", "r": 10},
{"y": 2021, "p": "brian", "a": "Field Medic", "l": "Plunge Deep Golden Knife", "r": 11},
{"y": 2021, "p": "brian", "a": "Snail Mail", "l": "Valentine", "r": 12},
{"y": 2021, "p": "brian", "a": "The War on Drugs", "l": "I Don't Live Here Anymore", "r": 13},
{"y": 2021, "p": "clint", "a": "The War on Drugs", "l": "I Don't Live Here Anymore"},
{"y": 2021, "p": "clint", "a": "Tex Crick", "l": "Live In... New York City"},
{"y": 2021, "p": "clint", "a": "Sufjan Stevens & Angelo De Augustine", "l": "A Beginner's Mind"},
{"y": 2021, "p": "clint", "a": "Andy Shauf", "l": "Wilds"},
{"y": 2021, "p": "clint", "a": "Cory Hanson", "l": "Pale Horse Rider"},
{"y": 2021, "p": "clint", "a": "Parquet Courts", "l": "Sympathy for Life"},
{"y": 2021, "p": "clint", "a": "Sam Evian", "l": "Time to Melt"},
{"y": 2021, "p": "clint", "a": "Natalie Bergman", "l": "Mercy"},
{"y": 2021, "p": "clint", "a": "Kacey Musgraves", "l": "star-crossed"},
{"y": 2021, "p": "danny", "a": "Aaron Frazer", "l": "Introducing..."},
{"y": 2021, "p": "danny", "a": "The Black Keys", "l": "Delta Kream"},
{"y": 2021, "p": "danny", "a": "Sierra Ferrell", "l": "Long Time Coming"},
{"y": 2021, "p": "danny", "a": "Shannon and the Clams", "l": "Year of the Spider", "tr": ["I Need You Bad"]},
{"y": 2021, "p": "danny", "a": "Billy Strings", "l": "Renewal"},
{"y": 2021, "p": "danny", "a": "Pokey LaFarge", "l": "In the Blossom of their Shade"},
{"y": 2021, "p": "danny", "a": "Fleet Foxes", "l": "A Very Lonely Solstice"},
{"y": 2021, "p": "danny", "a": "Houndmouth", "l": "Good For You"},
{"y": 2021, "p": "danny", "a": "Andrew Bird & Jimbo Mathus", "l": "These 13"},
{"y": 2021, "p": "danny", "a": "Benny Sings", "l": "Beat Tape II"},
{"y": 2021, "p": "earl", "a": "Iceage", "l": "Seek Shelter"},
{"y": 2021, "p": "earl", "a": "Wolf Alice", "l": "Blue Weekend"},
{"y": 2021, "p": "earl", "a": "The Marías", "l": "CINEMA"},
{"y": 2021, "p": "earl", "a": "Hovvdy", "l": "True Love"},
{"y": 2021, "p": "earl", "a": "Snail Mail", "l": "Valentine", "tr": ["Ben Franklin"]},
{"y": 2021, "p": "earl", "a": "Lana Del Rey", "l": "Chemtrails Over the Country Club"},
{"y": 2021, "p": "earl", "a": "Cory Hanson", "l": "Pale Horse Rider"},
{"y": 2021, "p": "earl", "a": "Parquet Courts", "l": "Sympathy for Life"},
{"y": 2021, "p": "earl", "a": "Goat Girl", "l": "On All Fours"},
{"y": 2021, "p": "earl", "a": "Sufjan Stevens & Angelo De Augustine", "l": "A Beginner's Mind"},
{"y": 2021, "p": "huston", "a": "Chika", "l": "Once Upon a Time", "n": "Alabama rapper. SLAPS"},
{"y": 2021, "p": "huston", "a": "Julien Baker", "l": "Little Oblivions"},
{"y": 2021, "p": "huston", "a": "Fruit Bats", "l": "Siamese Dream"},
{"y": 2021, "p": "huston", "a": "Sierra Ferrell", "l": "Long Time Coming"},
{"y": 2021, "p": "huston", "a": "Big Red Machine", "l": "How Long Do You Think It's Gonna Last?", "n": "Came for T-Swift. Stayed for T-Swift"},
{"y": 2021, "p": "huston", "a": "Andy Shauf", "l": "Wilds"},
{"y": 2021, "p": "huston", "a": "Duckwrth", "l": "SG8"},
{"y": 2021, "p": "huston", "a": "Billy Strings", "l": "Renewal"},
{"y": 2021, "p": "taylor", "a": "Big Red Machine", "l": "How Long Do You Think It's Gonna Last?"},
{"y": 2021, "p": "taylor", "a": "Billy Strings", "l": "Renewal", "n": "Most listened to album of the year", "tr": ["Heart of America", "Know It All", "Secrets", "This Old World", "Show Me the Door"]},
{"y": 2021, "p": "taylor", "a": "Sierra Ferrell", "l": "Long Time Coming", "tr": ["Bells of Every Chapel", "Jeremiah", "In Dreams"]},
{"y": 2021, "p": "taylor", "a": "Goose", "l": "Shenanigans Nite Club", "tr": ["So Ready", "Flodown", "Madhuvan"]},
{"y": 2021, "p": "taylor", "a": "Cory Hanson", "l": "Pale Horse Rider", "n": "May be my favorite. I hear Thom Yorke"},
{"y": 2021, "p": "taylor", "a": "Andy Shauf", "l": "Wilds"},
{"y": 2021, "p": "taylor", "a": "Snail Mail", "l": "Valentine"},
{"y": 2021, "p": "taylor", "a": "Tex Crick", "l": "Live In... New York City"},
{"y": 2021, "p": "taylor", "a": "Trace Mountains", "l": "HOUSE OF CONFUSION", "tr": ["IF YOU DO"]},
{"y": 2021, "p": "taylor", "a": "The War on Drugs", "l": "I Don't Live Here Anymore"},
{"y": 2021, "p": "tyler", "a": "Vijay Iyer / Linda May Han Oh / Tyshawn Sorey", "l": "Uneasy"},
{"y": 2021, "p": "tyler", "a": "Floating Points / Pharoah Sanders / LSO", "l": "Promises"},
{"y": 2021, "p": "tyler", "a": "The Weather Station", "l": "Ignorance"},
{"y": 2021, "p": "tyler", "a": "Low", "l": "HEY WHAT"},
{"y": 2021, "p": "tyler", "a": "Nala Sinephro", "l": "Space 1.8"},
{"y": 2021, "p": "tyler", "a": "Vince Staples", "l": "Vince Staples"},
{"y": 2021, "p": "tyler", "a": "Japanese Breakfast", "l": "Jubilee"},
{"y": 2021, "p": "tyler", "a": "Squid", "l": "Bright Green Field"},
{"y": 2021, "p": "tyler", "a": "Spirit of the Beehive", "l": "ENTERTAINMENT, DEATH"},
{"y": 2022, "p": "brian", "a": "Yaya Bey", "l": "Remember your North Star", "tr": ["libation"]},
{"y": 2022, "p": "brian", "a": "Big Thief", "l": "Dragon New Warm Mountain I Believe In You", "n": "Epic kaleidoscope. Favorite Big Thief", "tr": ["Change", "No Reason", "Dragon New Warm Mountain I Believe in You", "Sparrow", "Love Love Love", "The Only Place"]},
{"y": 2022, "p": "brian", "a": "Alex G", "l": "God Save the Animals", "tr": ["Ain't It Easy", "Miracles"]},
{"y": 2022, "p": "brian", "a": "Sudan Archives", "l": "Natural Brown Prom Queen", "tr": ["Home Maker", "Is This Real? (Freestyle)", "Ciara", "OMG BRITT", "Freakalizer", "Milk Me"]},
{"y": 2022, "p": "brian", "a": "SASAMI", "l": "Squeeze"},
{"y": 2022, "p": "brian", "a": "R.A.P. Ferreira", "l": "5 to the Eye with Stars"},
{"y": 2022, "p": "brian", "a": "Nilüfer Yanya", "l": "Painless", "n": "Heartbreaking lyrics", "tr": ["L/R", "midnight sun"]},
{"y": 2022, "p": "brian", "a": "Ari Lennox", "l": "Age/Sex/Location", "tr": ["Hoodie"]},
{"y": 2022, "p": "brian", "a": "Aldous Harding", "l": "Warm Chris"},
{"y": 2022, "p": "brian", "a": "Florist", "l": "Florist"},
{"y": 2022, "p": "brian", "a": "Black Country, New Road", "l": "Ants From Up There", "tr": ["The Place Where He Inserted the Blade"]},
{"y": 2022, "p": "brian", "a": "Jockstrap", "l": "I Love You Jennifer B"},
{"y": 2022, "p": "brian", "a": "Angel Olsen", "l": "Big Time"},
{"y": 2022, "p": "brian", "a": "Steve Lacy", "l": "Gemini Rights"},
{"y": 2022, "p": "brian", "a": "OHYUNG", "l": "imagine naked!"},
{"y": 2022, "p": "brian", "a": "Field Medic", "l": "grow your hair long if you're wanting to see something that you can change"},
{"y": 2022, "p": "brian", "a": "Shygirl", "l": "Nymph"},
{"y": 2022, "p": "clint", "a": "Dehd", "l": "Blue Skies"},
{"y": 2022, "p": "clint", "a": "Aldous Harding", "l": "Warm Chris"},
{"y": 2022, "p": "clint", "a": "Big Thief", "l": "Dragon New Warm Mountain I Believe In You"},
{"y": 2022, "p": "clint", "a": "Kurt Vile", "l": "(watch my moves)"},
{"y": 2022, "p": "clint", "a": "MJ Lenderman", "l": "Boat Songs"},
{"y": 2022, "p": "clint", "a": "Alvvays", "l": "Blue Rev"},
{"y": 2022, "p": "clint", "a": "Izaak Opatz", "l": "Extra Medium"},
{"y": 2022, "p": "clint", "a": "Kendrick Lamar", "l": "Mr. Morale & The Big Steppers"},
{"y": 2022, "p": "clint", "a": "Cate Le Bon", "l": "Pompeii"},
{"y": 2022, "p": "clint", "a": "Andrew Bird", "l": "Inside Problems"},
{"y": 2022, "p": "clint", "a": "S.G. Goodman", "l": "Teeth Marks"},
{"y": 2022, "p": "clint", "a": "Michael Rault", "l": "Michael Rault"},
{"y": 2022, "p": "clint", "a": "Sean Thompson's Weird Ears", "l": "Sean Thompson's Weird Ears"},
{"y": 2022, "p": "clint", "a": "Tim Heidecker", "l": "High School"},
{"y": 2022, "p": "earl", "a": "Nilüfer Yanya", "l": "Painless"},
{"y": 2022, "p": "earl", "a": "Angel Olsen", "l": "Big Time"},
{"y": 2022, "p": "earl", "a": "Yeah Yeah Yeahs", "l": "Cool It Down"},
{"y": 2022, "p": "earl", "a": "Alvvays", "l": "Blue Rev"},
{"y": 2022, "p": "earl", "a": "Arctic Monkeys", "l": "The Car"},
{"y": 2022, "p": "earl", "a": "Wet Leg", "l": "Wet Leg"},
{"y": 2022, "p": "earl", "a": "Special Interest", "l": "Endure"},
{"y": 2022, "p": "earl", "a": "The Smile", "l": "A Light for Attracting Attention"},
{"y": 2022, "p": "earl", "a": "Kevin Morby", "l": "This Is A Photograph"},
{"y": 2022, "p": "earl", "a": "Ty Segall", "l": "Hello, Hi"},
{"y": 2022, "p": "earl", "a": "Kendrick Lamar", "l": "Mr. Morale & The Big Steppers"},
{"y": 2022, "p": "earl", "a": "MJ Lenderman", "l": "Boat Songs"},
{"y": 2022, "p": "earl", "a": "Big Thief", "l": "Dragon New Warm Mountain I Believe In You"},
{"y": 2022, "p": "earl", "a": "Djo", "l": "DECIDE"},
{"y": 2022, "p": "earl", "a": "Amber Mark", "l": "Three Dimensions Deep"},
{"y": 2022, "p": "huston", "a": "Orville Peck", "l": "Bronco", "r": 1},
{"y": 2022, "p": "huston", "a": "Pusha T", "l": "It's Almost Dry", "r": 2},
{"y": 2022, "p": "huston", "a": "Megan Thee Stallion", "l": "Traumazine", "r": 3},
{"y": 2022, "p": "huston", "a": "Joshua Hedley", "l": "Neon Blue", "r": 4},
{"y": 2022, "p": "huston", "a": "JID", "l": "The Forever Story", "r": 5},
{"y": 2022, "p": "huston", "a": "Tobe Nwigwe", "l": "moMINTS", "r": 6},
{"y": 2022, "p": "huston", "a": "Freddie Gibbs", "l": "$oul $old $eparately", "r": 7},
{"y": 2022, "p": "huston", "a": "The Beths", "l": "Expert in a Dying Field", "r": 8},
{"y": 2022, "p": "huston", "a": "Wet Leg", "l": "Wet Leg", "r": 9},
{"y": 2022, "p": "huston", "a": "Lost Dog Street Band", "l": "Glory", "r": 10},
{"y": 2022, "p": "huston", "a": "Ian Noe", "l": "River Fools & Mountain Saints", "r": 11},
{"y": 2022, "p": "huston", "a": "Nilüfer Yanya", "l": "Painless", "r": 12},
{"y": 2022, "p": "huston", "a": "Benjamin Tod", "l": "Songs I Swore I'd Never Sing", "r": 13},
{"y": 2022, "p": "paul", "a": "Alvvays", "l": "Blue Rev"},
{"y": 2022, "p": "paul", "a": "Angel Olsen", "l": "Big Time"},
{"y": 2022, "p": "paul", "a": "Kikagaku Moyo", "l": "Kumoyo Island"},
{"y": 2022, "p": "paul", "a": "Minami Deutsch", "l": "Fortune Goodies"},
{"y": 2022, "p": "paul", "a": "Wand", "l": "Spiders in the Rain"},
{"y": 2022, "p": "paul", "a": "Elkhorn", "l": "Distances"},
{"y": 2022, "p": "paul", "a": "Spiritualized", "l": "Everything was Beautiful"},
{"y": 2022, "p": "paul", "a": "Matthew J. Rolin", "l": "Passing"},
{"y": 2022, "p": "paul", "a": "Laurel Premo", "l": "Golden Loam"},
{"y": 2022, "p": "paul", "a": "Dhidalah", "l": "Sensoria"},
{"y": 2022, "p": "paul", "a": "Hatchie", "l": "Giving the World Away"},
{"y": 2022, "p": "paul", "a": "Phil Cook", "l": "All These Years"},
{"y": 2022, "p": "taylor", "a": "Big Thief", "l": "Dragon New Warm Mountain I Believe In You", "n": "A masterpiece. Change is one of the best songs ever", "tr": ["Change"]},
{"y": 2022, "p": "taylor", "a": "Alvvays", "l": "Blue Rev"},
{"y": 2022, "p": "taylor", "a": "Dehd", "l": "Blue Skies"},
{"y": 2022, "p": "taylor", "a": "Orville Peck", "l": "Bronco"},
{"y": 2022, "p": "taylor", "a": "Goose", "l": "Dripfield", "n": "Favorite live act"},
{"y": 2022, "p": "taylor", "a": "The Beths", "l": "Expert in a Dying Field"},
{"y": 2022, "p": "taylor", "a": "Florist", "l": "Florist"},
{"y": 2022, "p": "taylor", "a": "Andrew Bird", "l": "Inside Problems"},
{"y": 2022, "p": "taylor", "a": "The Smile", "l": "A Light for Attracting Attention"},
{"y": 2022, "p": "taylor", "a": "Spoon", "l": "Lucifer on the Sofa"},
{"y": 2022, "p": "taylor", "a": "Kendrick Lamar", "l": "Mr. Morale & The Big Steppers"},
{"y": 2022, "p": "taylor", "a": "Nilüfer Yanya", "l": "Painless"},
{"y": 2022, "p": "taylor", "a": "Kevin Morby", "l": "This Is A Photograph"},
{"y": 2022, "p": "taylor", "a": "Wet Leg", "l": "Wet Leg"},
{"y": 2022, "p": "taylor", "a": "Orebolo", "l": "Volume I"},
{"y": 2022, "p": "tyler", "a": "Destroyer", "l": "Labyrinthitis"},
{"y": 2022, "p": "tyler", "a": "The Smile", "l": "A Light for Attracting Attention"},
{"y": 2022, "p": "tyler", "a": "Alex G", "l": "God Save the Animals"},
{"y": 2022, "p": "tyler", "a": "Black Country, New Road", "l": "Ants From Up There"},
{"y": 2022, "p": "tyler", "a": "Kendrick Lamar", "l": "Mr. Morale & The Big Steppers"},
{"y": 2022, "p": "tyler", "a": "Earl Sweatshirt", "l": "Sick!"},
{"y": 2022, "p": "tyler", "a": "Alabaster DePlume", "l": "GOLD – Go Forward in the Courage of Your Love"},
{"y": 2022, "p": "tyler", "a": "Kurt Vile", "l": "(watch my moves)"},
{"y": 2022, "p": "tyler", "a": "MJ Lenderman", "l": "Boat Songs"},
{"y": 2022, "p": "tyler", "a": "Cate Le Bon", "l": "Pompeii"},
{"y": 2022, "p": "tyler", "a": "black midi", "l": "Hellfire"},
{"y": 2022, "p": "tyler", "a": "Alvvays", "l": "Blue Rev"},
{"y": 2022, "p": "tyler", "a": "Oso Oso", "l": "Sore Thumb"},
{"y": 2022, "p": "tyler", "a": "Jeff Parker", "l": "Forfolks"},
{"y": 2022, "p": "tyler", "a": "Kaitlyn Aurelia Smith & Emile Mosseri", "l": "I Could Be Your Dog / I Could Be Your Moon"},
{"y": 2023, "p": "brian", "a": "Sufjan Stevens", "l": "Javelin", "r": 1, "n": "All time fav Sufjan songs", "tr": ["Will Anybody Ever Love Me?", "Goodbye Evergreen", "Shit Talk", "So You Are Tired", "There's a World"]},
{"y": 2023, "p": "brian", "a": "Bully", "l": "Lucky for You", "r": 2},
{"y": 2023, "p": "brian", "a": "André 3000", "l": "New Blue Sun", "r": 3},
{"y": 2023, "p": "brian", "a": "Youth Lagoon", "l": "Heaven Is a Junkyard", "r": 4},
{"y": 2023, "p": "brian", "a": "Water From Your Eyes", "l": "Everyone's Crushed", "r": 5, "n": "Makes me feel cooler"},
{"y": 2023, "p": "brian", "a": "Arlo Parks", "l": "My Soft Machine"},
{"y": 2023, "p": "brian", "a": "Mitski", "l": "The Land Is Inhospitable and So Are We"},
{"y": 2023, "p": "brian", "a": "Olivia Rodrigo", "l": "GUTS"},
{"y": 2023, "p": "brian", "a": "Janelle Monáe", "l": "The Age of Pleasure"},
{"y": 2023, "p": "brian", "a": "Noname", "l": "Sundial"},
{"y": 2023, "p": "brian", "a": "Paramore", "l": "This is Why"},
{"y": 2023, "p": "brian", "a": "yeule", "l": "softscars"},
{"y": 2023, "p": "earl", "a": "Indigo De Souza", "l": "All of This Will End"},
{"y": 2023, "p": "earl", "a": "Wednesday", "l": "Rat Saw God"},
{"y": 2023, "p": "earl", "a": "Ratboys", "l": "The Window"},
{"y": 2023, "p": "earl", "a": "Bully", "l": "Lucky for You"},
{"y": 2023, "p": "earl", "a": "Jamila Woods", "l": "Water Made Us"},
{"y": 2023, "p": "earl", "a": "Queens of the Stone Age", "l": "In Times New Roman..."},
{"y": 2023, "p": "earl", "a": "Lana Del Rey", "l": "Did you know that there's a tunnel under Ocean Blvd", "tr": ["Candy Necklace (feat. Jon Batiste)"]},
{"y": 2023, "p": "earl", "a": "Cory Hanson", "l": "Western Cum"},
{"y": 2023, "p": "earl", "a": "The Kills", "l": "God Games"},
{"y": 2023, "p": "earl", "a": "Beach Fossils", "l": "Bunny"},
{"y": 2023, "p": "huston", "a": "Lewis Capaldi", "l": "Broken by Desire to Be Heavenly Sent"},
{"y": 2023, "p": "huston", "a": "Bully", "l": "Lucky for You"},
{"y": 2023, "p": "huston", "a": "Nas", "l": "King's Disease III"},
{"y": 2023, "p": "huston", "a": "Cut Worms", "l": "Cut Worms"},
{"y": 2023, "p": "huston", "a": "Blondshell", "l": "Blondshell", "n": "Listened to this the most"},
{"y": 2023, "p": "huston", "a": "King Gizzard & The Lizard Wizard", "l": "PetroDragonic Apocalypse"},
{"y": 2023, "p": "huston", "a": "Lydia Loveless", "l": "Nothing's Gonna Stand In My Way Again"},
{"y": 2023, "p": "huston", "a": "Stephen Wilson Jr.", "l": "søn of dad"},
{"y": 2023, "p": "paul", "a": "Ratboys", "l": "The Window", "tr": ["Black Earth, WI"]},
{"y": 2023, "p": "paul", "a": "Cory Hanson", "l": "Western Cum", "tr": ["Housefly"]},
{"y": 2023, "p": "paul", "a": "William Tyler", "l": "Secret Stratosphere", "tr": ["We Can't Go Home Again"]},
{"y": 2023, "p": "paul", "a": "Geese", "l": "3D Country", "n": "Punk, country, lounge. Indescribable"},
{"y": 2023, "p": "paul", "a": "Danny Paul Grody", "l": "Arc of Day"},
{"y": 2023, "p": "paul", "a": "Hayden Pedigo", "l": "The Happiest Times I Ever Ignored"},
{"y": 2023, "p": "paul", "a": "Rose City Band", "l": "Garden Party", "tr": ["Moonlight Highway"]},
{"y": 2023, "p": "paul", "a": "Maya Ongaku", "l": "Approach to Anima"},
{"y": 2023, "p": "paul", "a": "Bobby Lee", "l": "Endless Skyways", "tr": ["The H.R. Manager's Beautiful Daughter"]},
{"y": 2023, "p": "paul", "a": "Frankie and the Witch Fingers", "l": "Data Doom", "tr": ["Empire", "Sister System", "Mild Davis"]},
{"y": 2023, "p": "taylor", "a": "André 3000", "l": "New Blue Sun", "n": "Jazz with flutes. What a pivot"},
{"y": 2023, "p": "taylor", "a": "Andy Shauf", "l": "Norm", "n": "Most listened to. Concept album, genius"},
{"y": 2023, "p": "taylor", "a": "Cut Worms", "l": "Cut Worms"},
{"y": 2023, "p": "taylor", "a": "Dean Johnson", "l": "Nothing For Me, Please", "tr": ["Acting School", "Faraway Skies"]},
{"y": 2023, "p": "taylor", "a": "Joanna Sternberg", "l": "I've Got Me"},
{"y": 2023, "p": "taylor", "a": "Mac DeMarco", "l": "Five Easy Hot Dogs"},
{"y": 2023, "p": "taylor", "a": "MJ Lenderman", "l": "And the Wind (Live and Loose!)"},
{"y": 2023, "p": "taylor", "a": "Slow Pulp", "l": "Yard"},
{"y": 2023, "p": "taylor", "a": "Sufjan Stevens", "l": "Javelin", "n": "Probably AOTY"},
{"y": 2023, "p": "taylor", "a": "Wednesday", "l": "Rat Saw God", "n": "Best body of work all year", "tr": ["Chosen to Deserve"]},
{"y": 2024, "p": "earl", "a": "Nilüfer Yanya", "l": "My Method Actor", "tr": ["Keep On Dancing", "Call It Love", "Wingspan"]},
{"y": 2024, "p": "earl", "a": "MJ Lenderman", "l": "Manning Fireworks", "tr": ["Wristwatch", "Rip Torn"]},
{"y": 2024, "p": "earl", "a": "Waxahatchee", "l": "Tigers Blood", "tr": ["3 Sisters", "Right Back to It", "Crowbar"]},
{"y": 2024, "p": "earl", "a": "IDLES", "l": "TANGK", "tr": ["Grace", "Dancer"]},
{"y": 2024, "p": "earl", "a": "Mannequin Pussy", "l": "I Got Heaven", "tr": ["Loud Bark", "Sometimes"]},
{"y": 2024, "p": "earl", "a": "Good Looks", "l": "Lived Here For A While", "tr": ["If It's Gone", "Self-Destructor"]},
{"y": 2024, "p": "earl", "a": "Fontaines D.C.", "l": "Romance", "tr": ["Favourite", "Bug"]},
{"y": 2024, "p": "earl", "a": "Porridge Radio", "l": "Clouds in the Sky They Will Always Be There for Me", "tr": ["God of Everything Else", "Sick of the Blues"]},
{"y": 2024, "p": "earl", "a": "Jack White", "l": "No Name", "tr": ["Old Scratch Blues", "It's Rough on Rats (If You're Asking)"]},
{"y": 2024, "p": "earl", "a": "Jason Isbell", "l": "Weathervanes", "tr": ["Cast Iron Skillet", "When We Were Close"]},
{"y": 2024, "p": "earl", "a": "Good Morning", "l": "Good Morning Seven", "tr": ["Soft Rock Band"]},
{"y": 2024, "p": "earl", "a": "Good Morning", "l": "The Accident", "tr": ["Excalibur"]},
{"y": 2024, "p": "huston", "a": "Tyler, The Creator", "l": "Chromakopia", "tr": ["Noid", "Sticky"]},
{"y": 2024, "p": "huston", "a": "Kendrick Lamar", "l": "GNX", "tr": ["reincarnated", "tv off"]},
{"y": 2024, "p": "huston", "a": "Orville Peck", "l": "Stampede", "tr": ["Miénteme (with Bu Cuarón)", "The Hurtin' Kind (with Midland)"]},
{"y": 2024, "p": "huston", "a": "John Moreland", "l": "Visitor", "tr": ["Gentle Violence", "The More You Say, the Less It Means"]},
{"y": 2024, "p": "huston", "a": "Beyoncé", "l": "Cowboy Carter", "n": "This album fuks", "tr": ["II MOST WANTED (feat. Miley Cyrus)", "YA YA"]},
{"y": 2024, "p": "huston", "a": "Johnny Blue Skies", "l": "Passage Du Desir", "tr": ["Jupiter's Faerie", "Mint Tea"]},
{"y": 2024, "p": "huston", "a": "Charley Crockett", "l": "$10 Cowboy", "tr": ["Hard Luck & Circumstances", "Ain't Done Losing Yet"]},
{"y": 2024, "p": "huston", "a": "Molly Tuttle", "l": "Into The Wild", "tr": ["Into the Wild", "White Rabbit"]},
{"y": 2024, "p": "huston", "a": "Zach Top", "l": "Cold Beer & Country Music", "tr": ["Sounds Like the Radio", "Bad Luck"]},
{"y": 2024, "p": "huston", "a": "Gillian Welch", "l": "Woodland", "tr": ["Empty Trainload of Sky", "North Country"]},
{"y": 2024, "p": "paul", "a": "Jack White", "l": "No Name", "tr": ["Archbishop Harold Holmes", "Underground"]},
{"y": 2024, "p": "paul", "a": "Ducks Ltd.", "l": "Harm's Way", "tr": ["On Our Way to the Rave", "Cathedral City", "Heavy Bag"]},
{"y": 2024, "p": "paul", "a": "Jessica Pratt", "l": "Here in the Pitch", "tr": ["The Last Year", "Life Is"]},
{"y": 2024, "p": "paul", "a": "Fuubutsushi", "l": "Meridians", "tr": ["Nora Nora", "New Flora"]},
{"y": 2024, "p": "paul", "a": "Wand", "l": "Vertigo", "tr": ["High Time", "Smile"]},
{"y": 2024, "p": "paul", "a": "Cassini", "l": "The Cassini Promise", "tr": ["Statesboro Day", "Useful Histories"]},
{"y": 2024, "p": "paul", "a": "Somesurprises", "l": "Perseids", "tr": ["Be Reasonable", "Perseids"]},
{"y": 2024, "p": "paul", "a": "Winged Wheel", "l": "Big Hotel", "tr": ["Demonstrably False", "Grief in the Garden"]},
{"y": 2024, "p": "paul", "a": "Rosali", "l": "Bite Down", "tr": ["Rewind", "May It Be on Offer"]},
{"y": 2024, "p": "paul", "a": "Color Green", "l": "Fool's Parade", "tr": ["Four Leaf Clover", "Hazel Eyes"]},
{"y": 2024, "p": "paul", "a": "The Bures Band", "l": "Fool Circle", "tr": ["The Pilot", "On Time"]},
{"y": 2024, "p": "taylor", "a": "Bon Iver", "l": "SABLE", "f": true, "tr": ["S P E Y S I D E", "AWARDS SEASON"]},
{"y": 2024, "p": "taylor", "a": "Kendrick Lamar", "l": "GNX", "f": true, "tr": ["tv off", "squabble up"]},
{"y": 2024, "p": "taylor", "a": "Vampire Weekend", "l": "Only God Was Above Us", "f": true, "tr": ["Capricorn", "Mary Boone"]},
{"y": 2024, "p": "taylor", "a": "Jack White", "l": "No Name", "f": true, "tr": ["Old Scratch Blues", "Archbishop Harold Holmes"]},
{"y": 2024, "p": "taylor", "a": "Waxahatchee", "l": "Tigers Blood", "f": true, "tr": ["Right Back to It", "Burns Out at Midnight"]},
{"y": 2024, "p": "taylor", "a": "BigXThaPlug", "l": "TAKE CARE", "tr": ["Back On My BS", "Mmhmm"]},
{"y": 2024, "p": "taylor", "a": "Billy Strings", "l": "Highway Prayers", "tr": ["Leanin' on a Travelin' Song", "Cabin Song", "Richard Petty"]},
{"y": 2024, "p": "taylor", "a": "The Decemberists", "l": "As it Ever Was, So It Will Be Again", "tr": ["All I Want Is You", "Burial Ground", "Long White Veil"]},
{"y": 2024, "p": "taylor", "a": "Dehd", "l": "Poetry", "tr": ["Mood Ring", "Dog Days", "Light On"]},
{"y": 2024, "p": "taylor", "a": "Ducks Ltd.", "l": "Harm's Way", "tr": ["A Girl Running", "Train Full of Gasoline", "Hollowed Out"]},
{"y": 2024, "p": "taylor", "a": "Father John Misty", "l": "Mahashmashana", "tr": ["She Cleans Up", "I Guess Time Just Makes Fools of Us All"]},
{"y": 2024, "p": "taylor", "a": "Sierra Ferrell", "l": "Trail of Flowers", "tr": ["American Dreaming", "Dollar Bill Bar", "I Rosemary"]},
{"y": 2024, "p": "taylor", "a": "Futurebirds", "l": "Easy Company", "tr": ["Movin' On", "Colorados", "Bloom"]},
{"y": 2024, "p": "taylor", "a": "Haley Heynderickx", "l": "Seed of a Seed", "tr": ["Seed of a Seed", "Sorry Fahey"]},
{"y": 2024, "p": "taylor", "a": "Hurray For the Riff Raff", "l": "The Past Is Still Alive", "tr": ["Alibi", "Buffalo", "Colossus of Roads"]},
{"y": 2024, "p": "taylor", "a": "Jason Isbell", "l": "Weathervanes", "tr": ["Cast Iron Skillet", "Strawberry Woman"]},
{"y": 2024, "p": "taylor", "a": "Johnny Blue Skies", "l": "Passage Du Desir", "tr": ["Who I Am", "Mint Tea"]},
{"y": 2024, "p": "taylor", "a": "Adrianne Lenker", "l": "Bright Future", "tr": ["Sadness as a Gift", "Free Treasure", "Ruined"]},
{"y": 2024, "p": "taylor", "a": "MJ Lenderman", "l": "Manning Fireworks", "tr": ["Joker Lips", "You Don't Know the Shape I'm In", "Wristwatch"]},
{"y": 2024, "p": "taylor", "a": "Kacey Musgraves", "l": "Deeper Well", "tr": ["Deeper Well", "The Architect"]},
{"y": 2024, "p": "taylor", "a": "Orebolo", "l": "The Chateau", "tr": ["Rockdale", "Amongster", "Tumble"]},
{"y": 2024, "p": "taylor", "a": "Jessica Pratt", "l": "Here in the Pitch", "tr": ["Life Is", "Better Hate", "Get Your Head Out"]},
{"y": 2024, "p": "taylor", "a": "Nala Sinephro", "l": "Endlessness", "tr": ["Continuum 3"]},
{"y": 2024, "p": "taylor", "a": "The Smile", "l": "Cutouts", "tr": ["Zero Sum", "Eyes & Mouth"]},
{"y": 2024, "p": "tyler", "a": "Charli xcx", "l": "Brat and it's completely different but also still brat", "tr": ["Girl, so confusing (feat. Lorde)", "Mean girls (feat. Julian Casablancas)"]},
{"y": 2024, "p": "tyler", "a": "Father John Misty", "l": "Mahashmashana", "tr": ["Mahashmashana", "I Guess Time Just Makes Fools of Us All"]},
{"y": 2024, "p": "tyler", "a": "Jeff Parker", "l": "The Way out of Easy", "tr": ["Freakadelic", "Late Autumn"]},
{"y": 2024, "p": "tyler", "a": "MJ Lenderman", "l": "Manning Fireworks", "tr": ["She's Leaving You", "Wristwatch"]},
{"y": 2024, "p": "tyler", "a": "Mount Eerie", "l": "Night Palace", "tr": ["Empty Paper Towel Roll", "I Saw Another Bird / I Spoke with a Fish"]},
{"y": 2024, "p": "tyler", "a": "Vampire Weekend", "l": "Only God Was Above Us", "tr": ["Classical", "Capricorn"]},
{"y": 2025, "p": "earl", "a": "Wednesday", "l": "Bleeds", "tr": ["Townies", "Wound Up Here", "Bitter Everyday"]},
{"y": 2025, "p": "earl", "a": "Blondshell", "l": "If You Asked For A Picture", "tr": ["Thumbtack", "T&A", "What's Fair"]},
{"y": 2025, "p": "earl", "a": "Water From Your Eyes", "l": "It's a Beautiful Place", "tr": ["Nights in Armor", "Blood on the Dollar", "Life Signs"]},
{"y": 2025, "p": "earl", "a": "Samia", "l": "Bloodless", "tr": ["Fair Game", "Bovine Excision", "Sacred"]},
{"y": 2025, "p": "earl", "a": "Indigo De Souza", "l": "Precipice", "tr": ["Clean It Up", "Heartbreaker", "Be Like the Water"]},
{"y": 2025, "p": "earl", "a": "Jason Isbell", "l": "Foxes in the Snow", "tr": ["Crimson and Clay", "Ride to Robert's", "Foxes in the Snow"]},
{"y": 2025, "p": "earl", "a": "Greg Freeman", "l": "Burnover", "tr": ["Curtain", "Point and Shoot", "Gone (Can Mean a Lot of Things)"]},
{"y": 2025, "p": "earl", "a": "Viagra Boys", "l": "viagr aboys", "tr": ["Pyramid of Health", "Medicine for Horses", "The Bog Body"]},
{"y": 2025, "p": "earl", "a": "The Beths", "l": "Straight Line Was A Lie", "tr": ["Mosquitos", "Take", "Mother, Pray for Me"]},
{"y": 2025, "p": "earl", "a": "Geese", "l": "Getting Killed", "tr": ["Cobra", "Taxes", "Trinidad"]},
{"y": 2025, "p": "earl", "a": "twen", "l": "Fate Euphoric", "tr": ["Godlike", "Tumbleweed", "Allnighter"]},
{"y": 2025, "p": "huston", "a": "Clipse", "l": "Let God Sort Em Out", "tr": ["The Birds Don't Sing", "Chains & Whips", "P.O.V."]},
{"y": 2025, "p": "huston", "a": "Tyler, The Creator", "l": "DON'T TAP THE GLASS", "tr": ["Sugar On My Tongue", "Ring Ring Ring", "Don't Tap the Glass / Tweakin'"]},
{"y": 2025, "p": "huston", "a": "Kendrick Lamar", "l": "GNX", "tr": ["tv off", "peekaboo"]},
{"y": 2025, "p": "huston", "a": "Jason Isbell", "l": "Foxes in the Snow", "tr": ["Gravelweed", "Crimson and Clay", "Eileen"]},
{"y": 2025, "p": "huston", "a": "Saba & No ID", "l": "From the Private Collection of Saba and No ID", "tr": ["Every Painting Has a Price", "Woes of the World", "How to Impress God"]},
{"y": 2025, "p": "huston", "a": "Bad Bunny", "l": "DeBÍ TiRAR MáS FOToS", "tr": ["BAILE INoLVIDABLE", "WELTiTA", "DtMF"]},
{"y": 2025, "p": "huston", "a": "Zach Top", "l": "Ain't In It For My Health", "tr": ["South of Sanity", "When You See Me", "Lovin' the Wrong Things", "Me & Billy"]},
{"y": 2025, "p": "huston", "a": "Joshua Hedley", "l": "All Hat"},
{"y": 2025, "p": "huston", "a": "Julien Baker / TORRES", "l": "Send a Prayer My Way", "tr": ["Sugar in the Tank", "Bottom of a Bottle", "Tuesday"]},
{"y": 2025, "p": "robert", "a": "Nourished by Time", "l": "The Passionate Ones", "r": 1, "tr": ["Max Potential"]},
{"y": 2025, "p": "robert", "a": "Geese", "l": "Getting Killed", "r": 2, "tr": ["Au Pays du Cocaine"]},
{"y": 2025, "p": "robert", "a": "Oklou", "l": "Choke Enough", "r": 3, "tr": ["Blade Bird"]},
{"y": 2025, "p": "robert", "a": "Teethe", "l": "Magic of the Sale", "r": 4, "tr": ["Anywhere"]},
{"y": 2025, "p": "robert", "a": "Alex G", "l": "Headlights", "r": 5, "tr": ["Afterlife"]},
{"y": 2025, "p": "robert", "a": "Viagra Boys", "l": "viagr aboys", "r": 6, "tr": ["You N33d Me"]},
{"y": 2025, "p": "robert", "a": "Ela Minus", "l": "DÍA", "r": 7, "tr": ["QQQQ"]},
{"y": 2025, "p": "robert", "a": "Panda Bear", "l": "Sinister Grift", "r": 9, "tr": ["Ferryman"]},
{"y": 2025, "p": "robert", "a": "Oneohtrix Point Never", "l": "Tranquilizer", "r": 10, "tr": ["D.I.S."]},
{"y": 2025, "p": "robert", "a": "They Are Gutting a Body of Water", "l": "LOTTO", "r": 11, "tr": ["sour diesel"]},
{"y": 2025, "p": "robert", "a": "Shallowater", "l": "God's Gonna Give You a Million Dollars", "r": 12, "tr": ["Sadie"]},
{"y": 2025, "p": "robert", "a": "goon", "l": "Dream 3", "r": 13, "tr": ["This Morning 6 Rabbits Were Born"]},
{"y": 2025, "p": "robert", "a": "twen", "l": "Fate Euphoric", "r": 14, "tr": ["Godlike"]},
{"y": 2025, "p": "robert", "a": "Getdown Services", "l": "Primordial Slot Machine", "r": 15, "tr": ["Eat, Sleep Quiche, Repeat"]},
{"y": 2025, "p": "taylor", "a": "Bon Iver", "l": "Sable Fable", "f": true, "tr": ["S P E Y S I D E", "AWARDS SEASON", "From (feat. Mk.gee)"]},
{"y": 2025, "p": "taylor", "a": "Cameron Winter", "l": "Heavy Metal", "f": true, "tr": ["Love Takes Miles", "Nausicaa", "Try As I May"]},
{"y": 2025, "p": "taylor", "a": "Dean Johnson", "l": "I Hope We Can Still Be Friends", "f": true, "tr": ["Before You Hit the Ground", "So Much Better", "Winter Song", "A Long Goodbye"]},
{"y": 2025, "p": "taylor", "a": "Dijon", "l": "Baby", "tr": ["Yamaha", "Rewind"]},
{"y": 2025, "p": "taylor", "a": "Geese", "l": "Getting Killed", "f": true, "tr": ["Taxes", "Cobra", "Au Pays du Cocaine"]},
{"y": 2025, "p": "taylor", "a": "Goose", "l": "Chain Yer Dragon", "tr": ["Madalena", "Royal", "Jed Stone"]},
{"y": 2025, "p": "taylor", "a": "Jason Isbell", "l": "Foxes in the Snow", "tr": ["Gravelweed", "Bury Me"]},
{"y": 2025, "p": "taylor", "a": "Panda Bear", "l": "Sinister Grift", "tr": ["Praise", "Just as Well"]},
{"y": 2025, "p": "taylor", "a": "Saya Gray", "l": "SAYA", "f": true, "tr": ["PUDDLE (OF ME)", "10 WAYS (TO LOSE A CROWN)"]},
{"y": 2025, "p": "taylor", "a": "Sharp Pins", "l": "Radio DDR", "tr": ["Every Time I Hear", "I Don't Have the Heart", "(I Wanna) Be Your Girl"]},
{"y": 2025, "p": "taylor", "a": "This Is Lorelei", "l": "Holo Boy", "tr": ["But You Just Woke Me Up", "I Can't Fall", "Name the Band"]},
{"y": 2025, "p": "taylor", "a": "Tyler, The Creator", "l": "DON'T TAP THE GLASS", "tr": ["Sugar On My Tongue", "Ring Ring Ring"]},
{"y": 2025, "p": "taylor", "a": "Wednesday", "l": "Bleeds", "tr": ["Elderberry Wine", "Townies", "The Way Love Goes"]},
{"y": 2025, "p": "taylor", "a": "Sharp Pins", "l": "Balloon Balloon Balloon"}
];
const SONGS=[
{"y": 2020, "p": "brian", "s": "Garden Song", "a": "Phoebe Bridgers", "n": "#1 song of 2020"},
{"y": 2020, "p": "brian", "s": "zombie girl", "a": "Adrianne Lenker", "n": "#2"},
{"y": 2020, "p": "brian", "s": "Murder Most Foul", "a": "Bob Dylan", "n": "#3"},
{"y": 2020, "p": "brian", "s": "talking johnny & June (your arms around me)", "a": "Field Medic", "n": "#4 (tie)"},
{"y": 2020, "p": "brian", "s": "Fetch the Bolt Cutters", "a": "Fiona Apple", "n": "#4 (tie)"},
{"y": 2020, "p": "brian", "s": "content//bedtime", "a": "illuminati hotties", "n": "#6"},
{"y": 2020, "p": "brian", "s": "The End", "a": "Phoebe Bridgers", "n": "#5"},
{"y": 2020, "p": "brian", "s": "The Message Continues", "a": "Nubya Garcia", "n": "#7"},
{"y": 2020, "p": "brian", "s": "Monsters", "a": "SAULT", "n": "#8"},
{"y": 2020, "p": "brian", "s": "Paper Thin", "a": "Lianne La Havas", "n": "#9"},
{"y": 2020, "p": "brian", "s": "Black Light", "a": "BUMPER", "n": "#10"},
{"y": 2020, "p": "taylor", "s": "The Steps", "a": "HAIM", "n": "Album with the most bangers that missed the list"},
{"y": 2020, "p": "tyler", "s": "The Ascension → America", "a": "Sufjan Stevens", "n": "Best 1-2 punch of the year"},
{"y": 2020, "p": "clint", "s": "Amaretto and Coke", "a": "Daniel Romano", "n": "#1 track of 2020"},
{"y": 2020, "p": "clint", "s": "Garden Song", "a": "Phoebe Bridgers", "n": "#2"},
{"y": 2020, "p": "clint", "s": "My Dear One", "a": "Blake Mills", "n": "#3"},
{"y": 2020, "p": "clint", "s": "Hurts to Be Alive", "a": "Whitmer Thomas", "n": "#4"},
{"y": 2020, "p": "clint", "s": "Beautiful", "a": "Rhye", "n": "#5"},
{"y": 2020, "p": "clint", "s": "needy", "a": "Molly Burch", "n": "#6"},
{"y": 2020, "p": "clint", "s": "ooh la la", "a": "Run the Jewels", "n": "#7"},
{"y": 2020, "p": "clint", "s": "On the Floor", "a": "Perfume Genius", "n": "#8"},
{"y": 2020, "p": "clint", "s": "Enfant", "a": "El Michels Affair", "n": "#9"},
{"y": 2020, "p": "clint", "s": "Loner", "a": "Dehd", "n": "#10"},
{"y": 2020, "p": "clint", "s": "cowboy like me", "a": "Taylor Swift", "n": "Taylor Swift list #1"},
{"y": 2020, "p": "clint", "s": "willow", "a": "Taylor Swift", "n": "Taylor Swift list #2"},
{"y": 2020, "p": "clint", "s": "invisible string", "a": "Taylor Swift", "n": "Taylor Swift list #3"},
{"y": 2020, "p": "clint", "s": "ivy", "a": "Taylor Swift", "n": "Taylor Swift list #4"},
{"y": 2020, "p": "clint", "s": "my tears ricochet", "a": "Taylor Swift", "n": "Taylor Swift list #5"},
{"y": 2020, "p": "clint", "s": "'tis the damn season", "a": "Taylor Swift", "n": "Taylor Swift list #6"},
{"y": 2020, "p": "clint", "s": "exile (feat. Bon Iver)", "a": "Taylor Swift", "n": "Taylor Swift list #7"},
{"y": 2020, "p": "clint", "s": "seven", "a": "Taylor Swift", "n": "Taylor Swift list #8"},
{"y": 2020, "p": "clint", "s": "gold rush", "a": "Taylor Swift", "n": "Taylor Swift list #9"},
{"y": 2020, "p": "clint", "s": "mirrorball", "a": "Taylor Swift", "n": "Taylor Swift list #10"},
{"y": 2020, "p": "earl", "s": "Sunblind", "a": "Fleet Foxes", "n": "#1 track of 2020"},
{"y": 2020, "p": "earl", "s": "Let Me Love You Like a Woman", "a": "Lana Del Rey", "n": "#2"},
{"y": 2020, "p": "earl", "s": "Ruby Falls", "a": "Waxahatchee", "n": "#3"},
{"y": 2020, "p": "earl", "s": "Cawfee", "a": "Twin Peaks", "n": "#4"},
{"y": 2020, "p": "earl", "s": "3 AM", "a": "HAIM", "n": "#5"},
{"y": 2020, "p": "earl", "s": "How to Forgive", "a": "Tennis", "n": "#6"},
{"y": 2020, "p": "earl", "s": "a few words for the firing squad (radiation)", "a": "Run the Jewels", "n": "#7"},
{"y": 2020, "p": "earl", "s": "Silver Springs (feat. Gail Ann Dorsey)", "a": "Matt Berninger", "n": "#8"},
{"y": 2020, "p": "earl", "s": "Circles", "a": "Mac Miller", "n": "#9"},
{"y": 2020, "p": "earl", "s": "Loner", "a": "Dehd", "n": "#10"},
{"y": 2020, "p": "earl", "s": "Combat", "a": "Hazel English", "n": "#11"},
{"y": 2020, "p": "earl", "s": "Colder and Closer", "a": "TOPS", "n": "#12"},
{"y": 2020, "p": "earl", "s": "Give a Little Love (feat. Sufjan Stevens)", "a": "Mina Tindle", "n": "#13"},
{"y": 2020, "p": "earl", "s": "Same Damn Luck", "a": "Nilüfer Yanya", "n": "#14"},
{"y": 2020, "p": "earl", "s": "Hours and Hours", "a": "Bully", "n": "#15"},
{"y": 2020, "p": "earl", "s": "Castle in the Clouds", "a": "Cut Worms", "n": "#16"},
{"y": 2021, "p": "taylor", "s": "IF YOU DO", "a": "Trace Mountains", "n": "Maybe song of the year"},
{"y": 2021, "p": "earl", "s": "Ben Franklin", "a": "Snail Mail", "n": "One of his favorite songs of the year"},
{"y": 2021, "p": "brian", "s": "Change", "a": "Big Thief", "n": ""},
{"y": 2021, "p": "brian", "s": "Glider", "a": "Japanese Breakfast", "n": ""},
{"y": 2021, "p": "brian", "s": "Sorry Entertainer", "a": "SASAMI", "n": ""},
{"y": 2021, "p": "brian", "s": "It's Your Own Body and Mind", "a": "Sufjan Stevens & Angelo De Augustine", "n": ""},
{"y": 2021, "p": "brian", "s": "Thot Shit", "a": "Megan Thee Stallion", "n": ""},
{"y": 2024, "p": "tyler", "s": "The Ballad of Hollis Brown", "a": "Bob Dylan & The Band", "n": "Reissue: The 1974 Live Recordings"},
{"y": 2024, "p": "tyler", "s": "The Lonesome Death of Hattie Carroll", "a": "Bob Dylan & The Band", "n": "Reissue: The 1974 Live Recordings"},
{"y": 2024, "p": "tyler", "s": "All Along the Watchtower", "a": "Bob Dylan & The Band", "n": "Reissue: The 1974 Live Recordings"},
{"y": 2024, "p": "tyler", "s": "Starman (Top of the Pops)", "a": "David Bowie", "n": "Reissue: Rock 'n' Roll Star!"},
{"y": 2024, "p": "tyler", "s": "John, I'm Only Dancing (Live at the Music Hall)", "a": "David Bowie", "n": "Reissue: Rock 'n' Roll Star!"},
{"y": 2024, "p": "tyler", "s": "Third of May / Ōdaigahara", "a": "Fleet Foxes", "n": "Live: Live on Boston Harbor"},
{"y": 2024, "p": "tyler", "s": "Mykonos", "a": "Fleet Foxes", "n": "Live: Live on Boston Harbor"},
{"y": 2024, "p": "tyler", "s": "Can't Believe It's Me", "a": "Galaxie 500", "n": "Reissue: Uncollected Noise New York '88-'90"},
{"y": 2024, "p": "tyler", "s": "Oblivious", "a": "Galaxie 500", "n": "Reissue: Uncollected Noise New York '88-'90"},
{"y": 2024, "p": "tyler", "s": "Ceremony", "a": "Galaxie 500", "n": "Reissue: Uncollected Noise New York '88-'90"},
{"y": 2024, "p": "tyler", "s": "Andalucia", "a": "John Cale", "n": "Reissue: Paris 1919"},
{"y": 2024, "p": "tyler", "s": "Paris 1919", "a": "John Cale", "n": "Reissue: Paris 1919"},
{"y": 2024, "p": "tyler", "s": "One Beer", "a": "MF DOOM", "n": "Reissue: MM..FOOD"},
{"y": 2024, "p": "tyler", "s": "Rapp Snitch Knishes", "a": "MF DOOM", "n": "Reissue: MM..FOOD"},
{"y": 2024, "p": "tyler", "s": "Shady Lane (Krossfader)", "a": "Pavement", "n": "Reissue: Cautionary Tales: Jukebox Classiques"},
{"y": 2024, "p": "tyler", "s": "The Killing Moon", "a": "Pavement", "n": "Reissue: Cautionary Tales: Jukebox Classiques"},
{"y": 2024, "p": "tyler", "s": "The Wrong Way", "a": "TV on the Radio", "n": "Reissue: Desperate Youth, Blood Thirsty Babes"},
{"y": 2024, "p": "tyler", "s": "Staring at the Sun", "a": "TV on the Radio", "n": "Reissue: Desperate Youth, Blood Thirsty Babes"},
{"y": 2024, "p": "tyler", "s": "New Health Rock", "a": "TV on the Radio", "n": "Reissue: Desperate Youth, Blood Thirsty Babes"},
{"y": 2024, "p": "tyler", "s": "My Name Is Jonas (Live on BBC)", "a": "Weezer", "n": "Reissue: Weezer (Blue Album)"},
{"y": 2024, "p": "tyler", "s": "Buddy Holly (Acoustic, Live on Greater London Radio)", "a": "Weezer", "n": "Reissue: Weezer (Blue Album)"},
{"y": 2024, "p": "tyler", "s": "We Blame Chicago (2024 Remaster)", "a": "90 Day Men", "n": ""},
{"y": 2024, "p": "tyler", "s": "S P E Y S I D E", "a": "Bon Iver", "n": ""},
{"y": 2024, "p": "tyler", "s": "A Case of You (11/27/1975 Bangor)", "a": "Joni Mitchell", "n": ""},
{"y": 2024, "p": "tyler", "s": "Marquee Moon (12/4/92 NYC)", "a": "Television", "n": ""},
{"y": 2024, "p": "tyler", "s": "Handshake Drugs (11/13/03 NYC)", "a": "Wilco", "n": ""},
{"y": 2024, "p": "taylor", "s": "Mary Boone", "a": "Vampire Weekend", "n": "Song of the year contender"},
{"y": 2024, "p": "taylor", "s": "euphoria", "a": "Kendrick Lamar", "n": "Song of the year contender"},
{"y": 2024, "p": "taylor", "s": "Not Like Us", "a": "Kendrick Lamar", "n": "Song of the year contender"},
{"y": 2024, "p": "taylor", "s": "Right Back to It", "a": "Waxahatchee & MJ Lenderman", "n": "Song of the year contender"},
{"y": 2024, "p": "earl", "s": "Casual", "a": "Chappell Roan", "n": "Fall 2023 album he found in 2024: The Rise and Fall of a Midwest Princess"},
{"y": 2024, "p": "earl", "s": "Pink Pony Club", "a": "Chappell Roan", "n": "Same album"},
{"y": 2025, "p": "robert", "s": "Buschtaxi", "a": "DJ Koze", "n": ""},
{"y": 2025, "p": "robert", "s": "malibU", "a": "rusowski", "n": ""},
{"y": 2025, "p": "robert", "s": "The Yips", "a": "Petey USA", "n": ""},
{"y": 2025, "p": "robert", "s": "Delete Ya", "a": "Djo", "n": ""},
{"y": 2025, "p": "robert", "s": "132 Techno", "a": "Kelly Lee Owens", "n": ""},
{"y": 2025, "p": "robert", "s": "Magazine", "a": "Mandy, Indiana", "n": ""},
{"y": 2025, "p": "robert", "s": "Flash", "a": "2hollis", "n": ""},
{"y": 2025, "p": "robert", "s": "Pick It Up", "a": "John Maus", "n": ""},
{"y": 2025, "p": "robert", "s": "Starlight", "a": "Danny L Harle ft. PinkPantheress", "n": ""},
{"y": 2025, "p": "robert", "s": "Brutalga Square", "a": "DJ Koze", "n": ""},
{"y": 2025, "p": "robert", "s": "Harvest Sky (Danny L Harle Crow Mix)", "a": "Oklou", "n": ""},
{"y": 2025, "p": "robert", "s": "Nightmail [London 14.09.2019]", "a": "Aphex Twin", "n": ""},
{"y": 2025, "p": "robert", "s": "Pinky Girl", "a": "Ratbag", "n": ""},
{"y": 2025, "p": "robert", "s": "Doom Culture", "a": "Two Shell", "n": ""},
{"y": 2025, "p": "robert", "s": "Fuck My Computer", "a": "Ninajirachi", "n": ""},
{"y": 2025, "p": "robert", "s": "The Coward Forgets His Nightmare", "a": "Chanel Beads", "n": ""},
{"y": 2025, "p": "robert", "s": "Better Off Alone", "a": "Alice Deejay", "n": "Trance comes around"},
{"y": 2025, "p": "robert", "s": "L'Amour Toujours", "a": "Gigi D'Agostino", "n": "Trance comes around"},
{"y": 2025, "p": "robert", "s": "Steal My Sunshine", "a": "LEN", "n": "World's top one-hit wonder"},
{"y": 2025, "p": "robert", "s": "Rollin' with the Flow", "a": "Charlie Rich", "n": "Country songs (that my wife may or may not have made me turn off)"},
{"y": 2025, "p": "robert", "s": "Amarillo Highway (For Dave Hickey)", "a": "Terry Allen", "n": "Country songs (that my wife may or may not have made me turn off)"},
{"y": 2025, "p": "robert", "s": "Stay a Little Longer", "a": "Bob Wills & His Texas Playboys", "n": "Country songs (that my wife may or may not have made me turn off)"},
{"y": 2025, "p": "robert", "s": "The Great Speckled Bird", "a": "Marty Stuart", "n": "Country songs (that my wife may or may not have made me turn off)"},
{"y": 2025, "p": "robert", "s": "Ozan Koukle", "a": "Lafayette Afro Rock Band", "n": "Best algorithmic recommendation"},
{"y": 2025, "p": "robert", "s": "It's All Over Now, Baby Blue", "a": "Them", "n": "Best Dylan cover"},
{"y": 2025, "p": "robert", "s": "Duquesne Whistle", "a": "Bob Dylan", "n": "Best Dylan song about death"},
{"y": 2025, "p": "robert", "s": "Meet De Boys on the Battlefront", "a": "The Wild Tchoupitoulas", "n": "All on a Mardi Gras day"},
{"y": 2025, "p": "robert", "s": "Jock-A-Mo", "a": "Sugar Boy Crawford", "n": "All on a Mardi Gras day"},
{"y": 2025, "p": "robert", "s": "Do You Know What It Means to Miss New Orleans?", "a": "Louis Armstrong", "n": "All on a Mardi Gras day"},
{"y": 2025, "p": "robert", "s": "Carnival Proclamation", "a": "Lord Melody", "n": "50s Caribbean politics, but calypso"},
{"y": 2025, "p": "robert", "s": "Short Little Shorts", "a": "Mighty Sparrow", "n": "50s Caribbean politics, but calypso"},
{"y": 2025, "p": "robert", "s": "Jump for Joy", "a": "Duke Ellington Orchestra", "n": "If you got to ask, you ain't got it"},
{"y": 2025, "p": "robert", "s": "Ain't Misbehavin'", "a": "Fats Waller", "n": "If you got to ask, you ain't got it"},
{"y": 2025, "p": "robert", "s": "You're Still the One", "a": "Shania Twain", "n": "Covered by a Junkanoo band at his wedding"},
{"y": 2025, "p": "taylor", "s": "Dancing in the Club", "a": "MJ Lenderman", "n": "Song of the year"},
{"y": 2025, "p": "taylor", "s": "Bird on a Swing", "a": "Cory Hanson", "n": ""},
{"y": 2025, "p": "huston", "s": "Not Like Us", "a": "Kendrick Lamar", "n": "Listed with GNX: \"just pretend it was on the album\""}
];
const SHOWS=[
{"y": 2021, "p": "earl", "v": "Death Cab for Cutie & Perfume Genius, Red Rocks"},
{"y": 2021, "p": "earl", "v": "Bully, Mercy Lounge"},
{"y": 2021, "p": "earl", "v": "Band of Horses, Mission Ballroom"},
{"y": 2021, "p": "earl", "v": "Wilco & Sleater-Kinney, Ascend Amphitheater"},
{"y": 2021, "p": "earl", "v": "Wolf Alice, Bluebird Theater"},
{"y": 2021, "p": "earl", "v": "CHVRCHES, Mission Ballroom"},
{"y": 2021, "p": "earl", "v": "Orville Peck & Yola, Red Rocks"},
{"y": 2021, "p": "earl", "v": "Hamilton Leithauser & Kevin Morby, Gothic Theatre"},
{"y": 2021, "p": "earl", "v": "Harry Styles, Ball Arena"},
{"y": 2021, "p": "earl", "v": "Watchhouse, The Milk Carton Kids & Bonny Light Horseman, Red Rocks"},
{"y": 2022, "p": "brian", "v": "black midi"},
{"y": 2022, "p": "brian", "v": "La Femme"},
{"y": 2022, "p": "brian", "v": "Sudan Archives"},
{"y": 2022, "p": "brian", "v": "Angel Olsen"},
{"y": 2022, "p": "brian", "v": "Courtney Barnett"},
{"y": 2022, "p": "brian", "v": "Jigsaw Youth"},
{"y": 2022, "p": "brian", "v": "Jockstrap"},
{"y": 2022, "p": "brian", "v": "Big Thief"},
{"y": 2022, "p": "brian", "v": "Alex G"},
{"y": 2022, "p": "taylor", "v": "Bob Dylan, Ryman Auditorium (sat by Jack White)"},
{"y": 2022, "p": "taylor", "v": "Jack White"},
{"y": 2022, "p": "earl", "v": "Kendrick Lamar, Ball Arena"},
{"y": 2022, "p": "earl", "v": "Ty Segall, Ogden Theatre"},
{"y": 2022, "p": "earl", "v": "The Smile, Mission Ballroom"},
{"y": 2022, "p": "earl", "v": "Bully, Underground Music Showcase"},
{"y": 2022, "p": "earl", "v": "Nilüfer Yanya, Fox Theatre"},
{"y": 2022, "p": "earl", "v": "Big Thief, Mission Ballroom"},
{"y": 2022, "p": "earl", "v": "The Brook & The Bluff, Fox Theatre"},
{"y": 2022, "p": "earl", "v": "The National w/ Lucy Dacus, Red Rocks"},
{"y": 2022, "p": "earl", "v": "The War on Drugs, Mission Ballroom"},
{"y": 2022, "p": "earl", "v": "Spoon, Mission Ballroom"},
{"y": 2022, "p": "earl", "v": "The Wild Hearts Tour (Angel Olsen, Sharon Van Etten, Julien Baker), Mission Ballroom"},
{"y": 2022, "p": "earl", "v": "Wolf Alice, Ogden Theatre"},
{"y": 2022, "p": "earl", "v": "Waxahatchee, Ogden Theatre"},
{"y": 2022, "p": "earl", "v": "Fruit Bats w/ Liam Kazar, Bluebird Theater"},
{"y": 2022, "p": "paul", "v": "Spiritualized, The Caverns"},
{"y": 2022, "p": "paul", "v": "William Tyler Band, The Blue Room"},
{"y": 2022, "p": "paul", "v": "Wand, The Blue Room"},
{"y": 2022, "p": "paul", "v": "Parquet Courts / Mdou Moctar, Cannery Ballroom"},
{"y": 2022, "p": "paul", "v": "Alvvays, Marathon Music Works"},
{"y": 2022, "p": "paul", "v": "Daniel Romano, The Blue Room"},
{"y": 2022, "p": "paul", "v": "My Morning Jacket, Ascend Amphitheater"},
{"y": 2022, "p": "paul", "v": "Godspeed You! Black Emperor, The Caverns"},
{"y": 2022, "p": "paul", "v": "Jack White, Ascend Amphitheater"},
{"y": 2022, "p": "paul", "v": "The War on Drugs, Ryman Auditorium"},
{"y": 2022, "p": "paul", "v": "Tedeschi Trucks Band, Ryman Auditorium"},
{"y": 2022, "p": "paul", "v": "Kikagaku Moyo, The Royale Boston"},
{"y": 2023, "p": "earl", "v": "The Roots, Mission Ballroom"},
{"y": 2023, "p": "earl", "v": "Caroline Polachek, Alex G & Indigo De Souza, Mission Ballroom"},
{"y": 2023, "p": "earl", "v": "Sierra Ferrell, Ogden Theatre"},
{"y": 2023, "p": "earl", "v": "Ratboys, Globe Hall"},
{"y": 2023, "p": "earl", "v": "Queens of the Stone Age, Fiddler's Green"},
{"y": 2023, "p": "earl", "v": "Yeah Yeah Yeahs w/ Perfume Genius, Red Rocks"},
{"y": 2023, "p": "earl", "v": "Jamila Woods, Underground Music Showcase"},
{"y": 2023, "p": "earl", "v": "The Strokes w/ Weyes Blood, Red Rocks"},
{"y": 2023, "p": "earl", "v": "Arctic Monkeys w/ Fontaines D.C., Red Rocks"},
{"y": 2023, "p": "earl", "v": "Santigold, Denver Botanic Gardens"},
{"y": 2023, "p": "earl", "v": "Wednesday, Larimer Lounge"},
{"y": 2023, "p": "paul", "v": "Bob Weir, Ryman Auditorium"},
{"y": 2023, "p": "paul", "v": "Wilco, Ryman Auditorium"},
{"y": 2023, "p": "paul", "v": "Mdou Moctar, New Orleans Jazz Fest"},
{"y": 2023, "p": "paul", "v": "Robert Plant + Alison Krauss, New Orleans Jazz Fest"},
{"y": 2023, "p": "paul", "v": "Etran de L'Aïr, The Blue Room"},
{"y": 2023, "p": "paul", "v": "The Strokes + Weyes Blood, Red Rocks"},
{"y": 2023, "p": "paul", "v": "Angel Olsen, Brooklyn Bowl Nashville"},
{"y": 2023, "p": "paul", "v": "Yo La Tengo, Basement East"},
{"y": 2023, "p": "paul", "v": "Joseph Allred, Vinyl Tap"},
{"y": 2023, "p": "paul", "v": "Jacuzzi Boys, Soft Junk"},
{"y": 2023, "p": "brian", "v": "yeule w/ SASAMI, Fine Line"},
{"y": 2023, "p": "brian", "v": "Gel, 7th St Entry"},
{"y": 2023, "p": "brian", "v": "Kari Faux, 7th St Entry"},
{"y": 2023, "p": "brian", "v": "Yeah Yeah Yeahs, The Armory"},
{"y": 2023, "p": "brian", "v": "Bully, First Avenue"},
{"y": 2023, "p": "brian", "v": "Yaya Bey"},
{"y": 2023, "p": "brian", "v": "Big Thief, Radio City"},
{"y": 2023, "p": "brian", "v": "Fleet Foxes, First Avenue"},
{"y": 2023, "p": "brian", "v": "Black Country, New Road, First Avenue"},
{"y": 2023, "p": "huston", "v": "Earl's wedding"},
{"y": 2024, "p": "huston", "v": "Orville Peck's Stampede, Ascend Amphitheater"},
{"y": 2024, "p": "huston", "v": "Dave Attell, TPAC (comedy)"},
{"y": 2024, "p": "earl", "v": "IDLES, Mission Ballroom"},
{"y": 2024, "p": "earl", "v": "Waxahatchee w/ Good Morning, Mission Ballroom (with Taylor)"},
{"y": 2024, "p": "earl", "v": "Alvvays w/ The Beths, Mission Ballroom"},
{"y": 2024, "p": "earl", "v": "The Kills, Summit Music Hall"},
{"y": 2024, "p": "earl", "v": "U2, Sphere"},
{"y": 2024, "p": "earl", "v": "Wednesday, Gothic Theatre"},
{"y": 2024, "p": "earl", "v": "Fontaines D.C., Gothic Theatre"},
{"y": 2024, "p": "earl", "v": "Hurray for the Riff Raff, Larimer Lounge"},
{"y": 2024, "p": "earl", "v": "Sam Evian w/ Hannah Cohen, Globe Hall"},
{"y": 2024, "p": "earl", "v": "Mannequin Pussy, Aggie Theatre"},
{"y": 2024, "p": "earl", "v": "Nilüfer Yanya, Meow Wolf (with Taylor)"},
{"y": 2024, "p": "earl", "v": "Ratboys, The Blue Room (with Paul)"},
{"y": 2024, "p": "paul", "v": "Dead & Company, Sphere"},
{"y": 2024, "p": "paul", "v": "Ratboys, The Blue Room (with Earl)"},
{"y": 2024, "p": "paul", "v": "OSEES, Exit/In"},
{"y": 2024, "p": "paul", "v": "Jack White, Basement East"},
{"y": 2024, "p": "paul", "v": "Alvvays, Mercury Ballroom"},
{"y": 2024, "p": "paul", "v": "Wand, Saturn (Birmingham)"},
{"y": 2024, "p": "paul", "v": "Waxahatchee, Ryman Auditorium"},
{"y": 2025, "p": "earl", "v": "Wednesday w/ Friendship, Gothic Theatre"},
{"y": 2025, "p": "earl", "v": "Fontaines D.C., Mission Ballroom"},
{"y": 2025, "p": "earl", "v": "Samia, Gothic Theatre"},
{"y": 2025, "p": "earl", "v": "Viagra Boys w/ The Black Lips, Mission Ballroom"},
{"y": 2025, "p": "earl", "v": "Modest Mouse, Dillon Amphitheater"},
{"y": 2025, "p": "earl", "v": "Good Looks, Globe Hall"},
{"y": 2025, "p": "earl", "v": "Blondshell, Gothic Theatre"},
{"y": 2025, "p": "earl", "v": "Geese, Gothic Theatre"},
{"y": 2025, "p": "earl", "v": "Water From Your Eyes, Globe Hall"},
{"y": 2025, "p": "earl", "v": "MJ Lenderman w/ Wild Pink, Aggie Theatre & Bluebird Theater"},
{"y": 2025, "p": "earl", "v": "Wand, Marquis Theater"},
{"y": 2025, "p": "earl", "v": "The Beths, Ogden Theatre"},
{"y": 2025, "p": "earl", "v": "Paul McCartney, Coors Field"},
{"y": 2025, "p": "earl", "v": "Metallica, Empower Field"}
];
