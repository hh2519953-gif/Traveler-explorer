const placesData = [
    {
        name: "Eiffel Tower",
        image: "https://images.unsplash.com/photo-1511739097746-1598f1618342?q=80&w=2670&auto=format&fit=crop",
        location: "Paris, France",
        famousFor: "Its iconic iron lattice structure and panoramic views of Paris.",
        king: "Gustave Eiffel (as its architect)",
        description: "The Eiffel Tower is a wrought-iron lattice tower on the Champ de Mars in Paris, France. Named after the engineer Gustave Eiffel, whose company designed and built the tower, it has become a global cultural icon of France and one of the most recognizable structures in the world. It is the most-visited paid monument in the world. The tower is 330 meters tall and was constructed as the entrance to the 1889 World's Fair. It was initially criticized by some of France's leading artists and intellectuals for its design, but it has since become a symbol of both Paris and France. The tower has three levels for visitors, with restaurants on the first and second levels. The top level's upper platform is 276 meters above the ground – the highest accessible to the public in the European Union."
    },
    {
        name: "Great Wall of China",
        image: "https://images.unsplash.com/photo-1549419163-f222955f242d?q=80&w=2670&auto=format&fit=crop",
        location: "China",
        famousFor: "Its immense length and historical significance as a military fortification.",
        king: "Qin Shi Huang (as the unifier of China and initiator of the wall's construction)",
        description: "The Great Wall of China is a series of fortifications made of stone, brick, tamped earth, wood, and other materials, generally built along an east-to-west line across the historical northern borders of China to protect the Chinese states and empires against the raids and invasions of various nomadic groups of the Eurasian Steppe. Several walls were built from as early as the 7th century BC; these were later joined together and made bigger and stronger, and are now collectively referred to as the Great Wall. It is one of the most famous tourist attractions in the world, with millions of visitors each year. The wall stretches over 21,196 kilometers in its entirety."
    },
    {
        name: "Machu Picchu",
        image: "https://images.unsplash.com/photo-1526315582367-9d7e39951151?q=80&w=2670&auto=format&fit=crop",
        location: "Cusco Region, Peru",
        famousFor: "Its stunning location high in the Andes Mountains and incredible Inca architecture.",
        king: "Pachacuti (Inca emperor who likely built it)",
        description: "Machu Picchu is an Inca citadel situated on a mountain ridge 2,430 meters above sea level. It is located in the Cusco Region, Peru, in the Machupicchu District of Urubamba Province. It is one of the most well-preserved and iconic examples of Inca architecture and engineering. The site was built in the 15th century and abandoned a century later at the time of the Spanish conquest. It was 'rediscovered' by American historian Hiram Bingham in 1911. The site is a UNESCO World Heritage site and a symbol of the Inca civilization. It is composed of a complex of palaces, temples, plazas, and agricultural terraces."
    },
    {
        name: "Taj Mahal",
        image: "https://images.unsplash.com/photo-1564507580218-ec3791097e3a?q=80&w=2670&auto=format&fit=crop",
        location: "Agra, India",
        famousFor: "Its white marble mausoleum and reputation as a monument to love.",
        king: "Shah Jahan (as the emperor who built it for his wife)",
        description: "The Taj Mahal is an ivory-white marble mausoleum on the right bank of the river Yamuna in the Indian city of Agra. It was commissioned in 1631 by the Mughal emperor, Shah Jahan, to house the tomb of his favorite wife, Mumtaz Mahal. The monument is widely considered one of the most beautiful and well-preserved examples of Mughal architecture. It is a UNESCO World Heritage site and is one of the New Seven Wonders of the World. It attracts millions of visitors annually. The mausoleum is set in a vast complex that includes a mosque, a guest house, and gardens."
    },
    {
        name: "Pyramids of Giza",
        image: "https://images.unsplash.com/photo-1523425550290-b986b2451000?q=80&w=2574&auto=format&fit=crop",
        location: "Giza, Egypt",
        famousFor: "Their massive scale and historical significance as tombs for pharaohs.",
        king: "Khufu (for the Great Pyramid)",
        description: "The Pyramids of Giza are among the most famous and oldest ancient wonders of the world, located on the Giza Plateau on the outskirts of Cairo. The complex includes the Great Pyramid of Giza, the Pyramid of Khafre, and the Pyramid of Menkaure, along with their associated pyramid complexes and the Great Sphinx. The pyramids were built during the Old Kingdom of ancient Egypt to serve as tombs for the pharaohs and their consorts. The Great Pyramid of Giza is the oldest and largest of the three. It was built for Pharaoh Khufu and is the only one of the Seven Wonders of the Ancient World to remain largely intact."
    },
    {
        name: "Colosseum",
        image: "https://images.unsplash.com/photo-1620023023249-14a8449c25f5?q=80&w=2670&auto=format&fit=crop",
        location: "Rome, Italy",
        famousFor: "Its impressive amphitheater design and history of gladiator contests and public spectacles.",
        king: "Vespasian (Roman Emperor who initiated its construction)",
        description: "The Colosseum, also known as the Flavian Amphitheatre, is an elliptical amphitheater in the center of the city of Rome, Italy. It is the largest ancient amphitheater ever built and is still the largest standing amphitheater in the world today. Construction began under the emperor Vespasian in 72 AD and was completed by his successor and heir, Titus, in 80 AD. The Colosseum was used for gladiatorial contests and public spectacles such as mock sea battles, animal hunts, executions, re-enactments of famous battles, and dramas based on classical mythology. It could hold between 50,000 and 80,000 spectators."
    },
    {
        name: "Statue of Liberty",
        image: "https://images.unsplash.com/photo-1549429443-6c845b584d4b?q=80&w=2670&auto=format&fit=crop",
        location: "New York City, USA",
        famousFor: "Its representation of freedom and democracy, and welcoming visitors to the United States.",
        king: "Frederic Bartholdi (the sculptor)",
        description: "The Statue of Liberty is a colossal neoclassical sculpture on Liberty Island in New York Harbor. The copper statue was a gift from the people of France to the people of the United States. It was dedicated on October 28, 1886. The statue is a robed female figure representing Libertas, the Roman goddess of liberty, who holds a torch above her head and a tablet with the date of the U.S. Declaration of Independence in her other hand. The statue has become an iconic symbol of freedom and of the United States. It is a major tourist attraction and a UNESCO World Heritage site."
    },
    {
        name: "Christ the Redeemer",
        image: "https://images.unsplash.com/photo-1549216124-b15b5e3e2c3b?q=80&w=2670&auto=format&fit=crop",
        location: "Rio de Janeiro, Brazil",
        famousFor: "Its large Art Deco statue of Jesus Christ and panoramic views of Rio.",
        king: "Heitor da Silva Costa (the engineer)",
        description: "Christ the Redeemer is an Art Deco statue of Jesus Christ in Rio de Janeiro, Brazil. The statue is located at the peak of the 700-meter Corcovado mountain in the Tijuca Forest National Park overlooking the city. A symbol of Christianity across the world, the statue has become a cultural icon of both Rio de Janeiro and Brazil. It is one of the New Seven Wonders of the World. The statue is 30 meters tall, excluding its 8-meter pedestal. The monument was built between 1922 and 1931 and was designed by the Brazilian engineer Heitor da Silva Costa. Its face was sculpted by French sculptor Paul Landowski."
    },
    {
        name: "Stonehenge",
        image: "https://images.unsplash.com/photo-1598460599573-f94a4c1437d0?q=80&w=2574&auto=format&fit=crop",
        location: "Wiltshire, England",
        famousFor: "Its prehistoric stone circle and mysterious purpose.",
        king: "No single 'king' but likely a community effort over generations",
        description: "Stonehenge is a prehistoric monument located in Wiltshire, England, about 2 miles west of Amesbury. It consists of a ring of standing stones, with each standing stone about 13 feet high, 7 feet wide, and weighing around 25 tons. The stones are set within earthworks in the middle of the most dense complex of Neolithic and Bronze Age monuments in England. Archaeologists believe it was constructed from 3000 BC to 2000 BC. The purpose of the monument is not fully understood, but it is believed to have been a burial ground, a ceremonial site, or an astronomical observatory. It is a UNESCO World Heritage site and a famous landmark."
    },
    {
        name: "Leaning Tower of Pisa",
        image: "https://images.unsplash.com/photo-1601449839446-c22f03f56477?q=80&w=2670&auto=format&fit=crop",
        location: "Pisa, Italy",
        famousFor: "Its famous tilt and stunning Romanesque architecture.",
        king: "No single 'king', but a team of architects including Bonanno Pisano",
        description: "The Leaning Tower of Pisa is the campanile, or freestanding bell tower, of the cathedral of the Italian city of Pisa. It is known for its unintended tilt to one side. The tower's tilt began during construction in the 12th century, caused by an inadequate foundation on ground that was too soft on one side to properly support the structure's weight. The tilt increased throughout its construction and was partially corrected with modern engineering to prevent collapse. It is now a major tourist attraction and a UNESCO World Heritage site, famous for its unique appearance and history."
    },
    {
        name: "Sydney Opera House",
        image: "https://images.unsplash.com/photo-1549726284-933e46c752c0?q=80&w=2670&auto=format&fit=crop",
        location: "Sydney, Australia",
        famousFor: "Its distinctive shell-like roof and status as a performing arts venue.",
        king: "Jørn Utzon (the Danish architect)",
        description: "The Sydney Opera House is a multi-venue performing arts center in Sydney, New South Wales, Australia. Located on Bennelong Point in Sydney Harbour, it is one of the 20th century's most famous and distinctive buildings. Designed by Danish architect Jørn Utzon, it was formally opened on 20 October 1973. It is a masterpiece of modern architecture and a UNESCO World Heritage site. The building and its surroundings form an iconic Australian landmark and a major tourist attraction. It hosts a wide range of performances, including opera, ballet, theater, and music concerts."
    },
    {
        name: "Acropolis of Athens",
        image: "https://images.unsplash.com/photo-1577908953920-00d381016834?q=80&w=2670&auto=format&fit=crop",
        location: "Athens, Greece",
        famousFor: "Its ancient citadel and the iconic Parthenon temple.",
        king: "Pericles (as the statesman who oversaw its construction)",
        description: "The Acropolis of Athens is an ancient citadel located on a rocky outcrop above the city of Athens and contains the remains of several ancient buildings of great architectural and historical significance, the most famous being the Parthenon. It served as a religious center and fortress for the ancient city-state. The monuments on the Acropolis were built in the 5th century BC under the leadership of Pericles, during the Golden Age of Athens. The Parthenon, a former temple dedicated to the goddess Athena, is a masterpiece of Doric architecture. The Acropolis is a symbol of democracy and Western civilization."
    },
    {
        name: "Angkor Wat",
        image: "https://images.unsplash.com/photo-1582239478496-c146e2a22538?q=80&w=2670&auto=format&fit=crop",
        location: "Siem Reap, Cambodia",
        famousFor: "The largest religious monument in the world and its intricate carvings.",
        king: "Suryavarman II (as the Khmer king who built it)",
        description: "Angkor Wat is a temple complex in Cambodia and is the largest religious monument in the world by land area. It was originally constructed as a Hindu temple dedicated to the god Vishnu for the Khmer Empire, but was gradually transformed into a Buddhist temple toward the end of the 12th century. It was built by the Khmer King Suryavarman II in the early 12th century. The temple is admired for the grandeur and harmony of its architecture, its extensive bas-reliefs, and for the thousands of 'apsara' dances that adorn its walls. It has become a symbol of Cambodia, appearing on its national flag."
    },
    {
        name: "Petra",
        image: "https://images.unsplash.com/photo-1547700147-380d0d85a111?q=80&w=2567&auto=format&fit=crop",
        location: "Ma'an, Jordan",
        famousFor: "Its rock-cut architecture and unique water conduit system.",
        king: "The Nabataean people",
        description: "Petra, also known as the 'Rose City' due to the color of the stone from which it is carved, is a historical and archaeological city in southern Jordan. It was established around the 4th century BC by the Nabataeans. The city is famous for its rock-cut architecture and sophisticated water conduit system. The most famous structure is Al-Khazneh, or 'The Treasury,' a stunningly carved facade that is believed to have been the tomb of a Nabataean king. Petra is a UNESCO World Heritage site and is one of the New Seven Wonders of the World."
    },
    {
        name: "Chichén Itzá",
        image: "https://images.unsplash.com/photo-1588661730043-f725345a0833?q=80&w=2670&auto=format&fit=crop",
        location: "Yucatán, Mexico",
        famousFor: "The pyramid El Castillo and its role as a Mayan center.",
        king: "The Mayan civilization",
        description: "Chichén Itzá is a large pre-Columbian city built by the Maya people of the Terminal Classic period. It is one of the most famous archaeological sites in the world. The site contains a wide variety of architectural styles, but the most famous structure is the pyramid known as El Castillo, or the Temple of Kukulcan. This step pyramid is a testament to the astronomical abilities of the Maya. It is a UNESCO World Heritage site and is one of the New Seven Wonders of the World. The site served as a major focal point in the northern Maya lowlands from the Late Classic through the Terminal Classic."
    },
    {
        name: "The Roman Forum",
        image: "https://images.unsplash.com/photo-1606888636450-42861e687e74?q=80&w=2670&auto=format&fit=crop",
        location: "Rome, Italy",
        famousFor: "Its ruins of ancient government buildings and temples.",
        king: "Roman Emperors and Republic leaders",
        description: "The Roman Forum is a rectangular plaza surrounded by the ruins of several important ancient government buildings in the center of the city of Rome. It was for centuries the hub of Roman public life: the site of triumphal processions and elections; the venue for public speeches, criminal trials, and gladiatorial matches; and the core of commercial affairs. The forum is a fascinating archaeological site that offers a glimpse into the heart of the Roman Empire. Key structures include the Arch of Titus, the Temple of Saturn, and the Basilica of Maxentius."
    },
    {
        name: "Sagrada Família",
        image: "https://images.unsplash.com/photo-1595960010078-d4501a35ae8a?q=80&w=2574&auto=format&fit=crop",
        location: "Barcelona, Spain",
        famousFor: "Its unique and unfinished Modernist architecture by Antoni Gaudí.",
        king: "Antoni Gaudí (the architect)",
        description: "The Basílica de la Sagrada Família is a large unfinished Roman Catholic minor basilica in the Eixample district of Barcelona, Catalonia, Spain. Designed by Catalan architect Antoni Gaudí, its unique and complex design has made it a symbol of Barcelona. The church's construction began in 1882 and is still ongoing. It is a UNESCO World Heritage site and one of Spain's most-visited monuments. The design combines Gothic and curvilinear Art Nouveau forms, and its towering spires and intricate facades are breathtaking to behold."
    },
    {
        name: "Burj Khalifa",
        image: "https://images.unsplash.com/photo-1542106192-3c3b2e3c04e2?q=80&w=2574&auto=format&fit=crop",
        location: "Dubai, UAE",
        famousFor: "Being the world's tallest building.",
        king: "Sheikh Khalifa bin Zayed Al Nahyan (in whose honor it was named)",
        description: "The Burj Khalifa is a skyscraper in Dubai, United Arab Emirates. With a total height of 829.8 meters (2,722 ft) and a roof height of 828 meters (2,717 ft), the Burj Khalifa has been the tallest structure and building in the world since its topping out in 2009. The building was designed by Adrian Smith from Skidmore, Owings & Merrill. The tower was designed to be the centerpiece of a large-scale, mixed-use development that would include 30,000 homes, nine hotels, 3 hectares of parkland, at least 19 residential towers, the Dubai Mall, and the man-made Burj Khalifa Lake. It is a symbol of Dubai's rapid development and ambition."
    },
    {
        name: "Forbidden City",
        image: "https://images.unsplash.com/photo-1533054174068-18e0018d9ef6?q=80&w=2574&auto=format&fit=crop",
        location: "Beijing, China",
        famousFor: "Its massive scale, imperial architecture, and history as the Chinese imperial palace.",
        king: "Emperor Yongle (as the Ming emperor who built it)",
        description: "The Forbidden City is a palace complex in central Beijing, China. It served as the imperial palace and political center of the Chinese government for almost 500 years, from the Ming dynasty to the end of the Qing dynasty. The complex consists of 980 buildings and covers 180 acres. It is the world's largest palace complex and a UNESCO World Heritage site. It was constructed from 1406 to 1420. The Forbidden City is a testament to the power and splendor of the Chinese emperors. It is now a museum, attracting millions of visitors who can explore its halls, courtyards, and gardens."
    },
    {
        name: "Grand Canyon",
        image: "https://images.unsplash.com/photo-1520146030588-9d58a135a51a?q=80&w=2670&auto=format&fit=crop",
        location: "Arizona, USA",
        famousFor: "Its immense size, colorful layered rocks, and deep gorge carved by the Colorado River.",
        king: "Mother Nature",
        description: "The Grand Canyon is a steep-sided canyon carved by the Colorado River in Arizona. It is one of the most famous natural wonders in the world. It is 277 miles long, up to 18 miles wide, and over a mile deep. The canyon's immense scale and stunning geological formations, which reveal a vast history of rock layers, have captivated visitors for centuries. The Grand Canyon is a national park and a UNESCO World Heritage site, attracting over 5 million visitors each year. It is a powerful and inspiring landscape that showcases the forces of erosion and geological time."
    },
    {
        name: "Great Barrier Reef",
        image: "https://images.unsplash.com/photo-1502431623910-4ed3a74a1236?q=80&w=2670&auto=format&fit=crop",
        location: "Queensland, Australia",
        famousFor: "The world's largest coral reef system and its incredible biodiversity.",
        king: "The living coral ecosystem",
        description: "The Great Barrier Reef is the world's largest coral reef system, composed of over 2,900 individual reefs and 900 islands stretching for over 2,300 kilometers. It is located in the Coral Sea, off the coast of Queensland, Australia. The reef can be seen from outer space and is the world's biggest single structure made by living organisms. This living ecosystem is home to an incredible diversity of marine life, including 1,500 species of fish, 411 types of hard coral, and one-third of the world's soft coral. It is a UNESCO World Heritage site and a vital part of the world's marine biodiversity."
    },
    {
        name: "Mount Everest",
        image: "https://images.unsplash.com/photo-1549725801-f2f2d90a1873?q=80&w=2574&auto=format&fit=crop",
        location: "Nepal and Tibet",
        famousFor: "Being the highest mountain on Earth.",
        king: "The mountain itself",
        description: "Mount Everest is Earth's highest mountain above sea level, located in the Mahalangur Himal sub-range of the Himalayas. The international border between China and Nepal runs across its summit point. Its elevation is 8,848.86 meters (29,031.7 ft). The mountain attracts many experienced mountaineers as well as novice climbers who are willing to hire professional guides. While a challenging climb, it has been summited by thousands of people since the first successful ascent by Sir Edmund Hillary and Tenzing Norgay in 1953. The immense natural beauty and challenge of the peak have made it a legendary destination."
    },
    {
        name: "The Louvre Museum",
        image: "https://images.unsplash.com/photo-1502431623910-4ed3a74a1236?q=80&w=2670&auto=format&fit=crop",
        location: "Paris, France",
        famousFor: "Its vast collection of art, including the Mona Lisa.",
        king: "Napoleon Bonaparte (who gave it its current form)",
        description: "The Louvre Museum is the world's largest art museum and a historic monument in Paris. A central landmark of the city, it is located on the Right Bank of the Seine. It is home to some of the most famous works of art in the world, including the Mona Lisa, the Venus de Milo, and the Winged Victory of Samothrace. The museum is housed in the Louvre Palace, a former royal palace. It was established in 1793 and has been one of the most visited museums in the world, attracting millions of people each year to view its priceless collection of art and artifacts."
    },
    {
        name: "Victoria Falls",
        image: "https://images.unsplash.com/photo-1543883015-8424227926b2?q=80&w=2574&auto=format&fit=crop",
        location: "Zambia and Zimbabwe",
        famousFor: "Being the largest waterfall in the world by its sheer volume of water.",
        king: "Mother Nature",
        description: "Victoria Falls, or Mosi-oa-Tunya, is a waterfall on the Zambezi River in southern Africa, at the border between Zambia and Zimbabwe. It is often described as the largest waterfall in the world, not based on height or width, but on the combined width and height, creating the largest sheet of falling water. The falls are a part of two national parks and a UNESCO World Heritage site. The immense spray and mist rising from the falls can be seen from miles away and have earned it its local name, 'The Smoke that Thunders.' It is a spectacular natural wonder."
    },
    {
        name: "Santorini",
        image: "https://images.unsplash.com/photo-1533105079639-c5c8a4b4b2c1?q=80&w=2670&auto=format&fit=crop",
        location: "Greece",
        famousFor: "Its stunning sunsets, volcanic landscapes, and iconic white-washed buildings.",
        king: "No single 'king', but a stunning natural landscape",
        description: "Santorini is one of the Cyclades islands in the Aegean Sea. It was devastated by a volcanic eruption in the 16th century BC, forever shaping its rugged and dramatic landscape. The towns of Fira and Oia, on the western side of the island, are perched on the caldera cliffs overlooking the deep blue sea. The island's white-washed houses, colorful buildings, and blue-domed churches are famous worldwide. Santorini is a popular tourist destination for its stunning sunsets, beautiful beaches, and unique volcanic geology. It is a quintessential Greek island paradise."
    },
    {
        name: "Niagara Falls",
        image: "https://images.unsplash.com/photo-1541450257521-b12e1a396434?q=80&w=2670&auto=format&fit=crop",
        location: "USA and Canada",
        famousFor: "Its immense power and beauty, and as a major source of hydroelectric power.",
        king: "Mother Nature",
        description: "Niagara Falls is a group of three waterfalls at the southern end of Niagara Gorge, spanning the border between the province of Ontario in Canada and the state of New York in the United States. The largest of the three is Horseshoe Falls, also known as the Canadian Falls. Niagara Falls is a major tourist destination and a crucial source of hydroelectric power for both countries. The sheer volume of water cascading over the falls is awe-inspiring, and boat tours and observation decks provide a close-up view of its power."
    },
    {
        name: "Venice",
        image: "https://images.unsplash.com/photo-1526315582367-9d7e39951151?q=80&w=2670&auto=format&fit=crop",
        location: "Veneto, Italy",
        famousFor: "Its canals, gondolas, and beautiful architecture.",
        king: "The Doge of Venice (historically)",
        description: "Venice is a city in northeastern Italy, located on a group of 118 small islands separated by canals and linked by over 400 bridges. The city is famous for its waterways, which serve as its main streets, and for the traditional gondolas that glide through them. Venice is a UNESCO World Heritage site and a major tourist destination for its unique atmosphere, stunning architecture, and rich history. Key landmarks include St. Mark's Basilica, the Doge's Palace, and the Rialto Bridge. The city is a masterpiece of urban planning and a true marvel of engineering."
    },
    {
        name: "Kyoto",
        image: "https://images.unsplash.com/photo-1510414815121-665e89a5e84f?q=80&w=2574&auto=format&fit=crop",
        location: "Honshu, Japan",
        famousFor: "Its Buddhist temples, gardens, imperial palaces, Shinto shrines and traditional wooden houses.",
        king: "The Emperor of Japan (historically)",
        description: "Kyoto, a city located in the central part of the island of Honshu, Japan, served as Japan's capital and the emperor's residence from 794 to 1868. It is famous for its abundance of traditional Japanese architecture, including thousands of Buddhist temples and Shinto shrines. Its well-preserved historic districts, such as Gion, offer a glimpse into the country's ancient past. The city is also known for its stunning cherry blossoms in spring and its vibrant fall foliage. Kyoto is a UNESCO World Heritage site and a center of traditional Japanese culture, art, and religion."
    },
    {
        name: "Galapagos Islands",
        image: "https://images.unsplash.com/photo-1548545938-f99a9a3b2b8d?q=80&w=2670&auto=format&fit=crop",
        location: "Ecuador",
        famousFor: "Its unique and fearless wildlife, which inspired Charles Darwin's theory of evolution.",
        king: "The unique wildlife",
        description: "The Galápagos Islands are a volcanic archipelago in the Pacific Ocean. They are a province of Ecuador and are located about 1,000 kilometers off its coast. The islands are famous for their unique and diverse plant and animal species, many of which are endemic to the islands. The Galápagos are a natural laboratory of evolution, as they were the inspiration for Charles Darwin's theory of natural selection. Visitors can see giant tortoises, marine iguanas, flightless cormorants, and a variety of other unique species. The islands are a UNESCO World Heritage site and a protected national park."
    },
    {
        name: "Sistine Chapel",
        image: "https://images.unsplash.com/photo-1621643196903-82b52473456c?q=80&w=2670&auto=format&fit=crop",
        location: "Vatican City",
        famousFor: "Its stunning fresco ceiling painted by Michelangelo.",
        king: "The Pope (as its patron)",
        description: "The Sistine Chapel is a chapel in the Apostolic Palace, the official residence of the pope, in Vatican City. It is famous for its stunning fresco decoration, most notably the ceiling painted by Michelangelo between 1508 and 1512. The ceiling depicts nine scenes from the Book of Genesis, including the iconic 'Creation of Adam.' The chapel is also the site of the papal conclave, the process by which a new pope is selected. The artwork within the chapel is a masterpiece of Renaissance art and a testament to the talent of Michelangelo and other artists who contributed to its decoration."
    },
    {
        name: "Matterhorn",
        image: "https://images.unsplash.com/photo-1616462719602-0c935c15a770?q=80&w=2574&auto=format&fit=crop",
        location: "Switzerland and Italy",
        famousFor: "Its iconic pyramid shape and challenging alpine climbing.",
        king: "Mother Nature",
        description: "The Matterhorn is a famous mountain in the Alps, straddling the main watershed and border between Switzerland and Italy. It is a large, near-symmetrical pyramidal peak, making it a powerful symbol of the Swiss Alps and a popular subject for photographers. The Matterhorn is one of the highest peaks in the Alps and has a history of attracting climbers. Its ascent is a significant challenge for experienced mountaineers. The surrounding area is a popular tourist destination for skiing, hiking, and enjoying the breathtaking mountain scenery. It is an enduring symbol of natural beauty and adventure."
    },
    {
        name: "Mount Fuji",
        image: "https://images.unsplash.com/photo-1549725801-f2f2d90a1873?q=80&w=2574&auto=format&fit=crop",
        location: "Honshu, Japan",
        famousFor: "Its perfectly symmetrical conical shape and status as Japan's highest peak.",
        king: "Mother Nature",
        description: "Mount Fuji is the highest mountain in Japan, located on Honshu Island. It is an active stratovolcano that last erupted in 1707–1708. Its exceptionally symmetrical conical shape, which is snow-capped for about five months of the year, is a well-known symbol of Japan and is frequently depicted in art and photography. Mount Fuji is one of Japan's 'Three Holy Mountains' and has been a place of pilgrimage for centuries. It is a UNESCO World Heritage site and a popular destination for tourists and climbers who seek to reach its summit. It is a powerful symbol of Japanese culture and natural beauty."
    },
    {
        name: "Plitvice Lakes National Park",
        image: "https://images.unsplash.com/photo-1550953831-e17f4b8296a2?q=80&w=2670&auto=format&fit=crop",
        location: "Croatia",
        famousFor: "Its stunning cascade of sixteen interconnected lakes and waterfalls.",
        king: "Mother Nature",
        description: "Plitvice Lakes National Park is one of the oldest and largest national parks in Croatia. It is famous for its cascading series of 16 interconnected lakes, which are separated by natural travertine dams. The lakes are a stunning array of blue and green hues, and the waterfalls that connect them create a spectacular sight. The park is a UNESCO World Heritage site and is home to a rich diversity of flora and fauna, including bears, wolves, and rare bird species. The park is a popular destination for hikers and nature lovers who can explore its wooden walkways and trails."
    },
    {
        name: "Tikal",
        image: "https://images.unsplash.com/photo-1582239478496-c146e2a22538?q=80&w=2670&auto=format&fit=crop",
        location: "Guatemala",
        famousFor: "Its towering Mayan pyramids and status as a former powerful kingdom.",
        king: "Mayan rulers, such as Yik'in Chan K'awiil",
        description: "Tikal is the ruin of an ancient city, which was one of the largest and most powerful kingdoms of the Maya. It is located in the rainforest of northern Guatemala. The site contains the remains of a number of stone-built structures, including pyramids, palaces, and residences. The most famous structures are the towering pyramids, which were used for religious ceremonies and as tombs for the kings. Tikal is a UNESCO World Heritage site and a major archaeological site. The site offers a glimpse into the advanced civilization of the Maya and their impressive architectural and engineering skills."
    },
    {
        name: "The Blue Lagoon",
        image: "https://images.unsplash.com/photo-1564507580218-ec3791097e3a?q=80&w=2670&auto=format&fit=crop",
        location: "Grindavík, Iceland",
        famousFor: "Its geothermal spa and milky blue, mineral-rich waters.",
        king: "No single 'king', but a stunning natural landscape",
        description: "The Blue Lagoon is a geothermal spa located in a lava field near Grindavík in southwestern Iceland. The lagoon is a popular tourist destination, known for its milky-blue, mineral-rich water. The lagoon's water is a byproduct of the nearby geothermal power plant, which uses superheated water from underground to generate electricity. The water is rich in silica and sulfur, which are said to have healing properties for skin conditions. The Blue Lagoon is a unique blend of natural beauty and human engineering, offering a relaxing and rejuvenating experience in a surreal volcanic landscape."
    },
    {
        name: "The Alhambra",
        image: "https://images.unsplash.com/photo-1549429443-6c845b584d4b?q=80&w=2670&auto=format&fit=crop",
        location: "Granada, Spain",
        famousFor: "Its stunning Nasrid-era palaces, intricate Islamic art, and beautiful gardens.",
        king: "The Nasrid Dynasty",
        description: "The Alhambra is a palace and fortress complex located in Granada, Andalusia, Spain. It was originally constructed as a small fortress in 889 and was later rebuilt and converted into a royal palace by Yusuf I, Sultan of Granada. It is famous for its stunning Nasrid-era palaces, which are a masterpiece of Islamic art and architecture, with intricate carvings, stunning tilework, and beautiful courtyards. The complex also includes the Generalife gardens, which are a peaceful and serene oasis of fountains and plants. The Alhambra is a UNESCO World Heritage site and a symbol of the Moorish influence in Spain."
    },
    {
        name: "Borobudur",
        image: "https://images.unsplash.com/photo-1549216124-b15b5e3e2c3b?q=80&w=2670&auto=format&fit=crop",
        location: "Central Java, Indonesia",
        famousFor: "The world's largest Buddhist temple and its stunning stone carvings.",
        king: "The Sailendra Dynasty",
        description: "Borobudur is a 9th-century Mahayana Buddhist temple in Central Java, Indonesia. It is the world's largest Buddhist temple and one of the greatest Buddhist monuments in the world. The temple is famous for its stunning stone carvings, which depict scenes from the life of the Buddha and other Buddhist legends. The monument consists of nine stacked platforms, six square and three circular, topped by a central dome. It is a UNESCO World Heritage site and a major pilgrimage destination for Buddhists. The temple's grandeur and intricate details are a testament to the artistic and architectural skills of its builders."
    },
    {
        name: "The Amazon Rainforest",
        image: "https://images.unsplash.com/photo-1582239478496-c146e2a22538?q=80&w=2670&auto=format&fit=crop",
        location: "South America",
        famousFor: "Being the world's largest tropical rainforest and its incredible biodiversity.",
        king: "Mother Nature",
        description: "The Amazon Rainforest, also known as Amazonia, is a moist broadleaf forest that covers most of the Amazon basin in South America. It is the world's largest tropical rainforest and is home to an incredible diversity of plant and animal life. The Amazon plays a crucial role in regulating the world's climate, producing over 20% of the world's oxygen. The forest is home to millions of species of plants, animals, and insects, as well as indigenous tribes. The Amazon is a vital part of the world's ecosystem and a place of immense natural beauty and wonder."
    },
    {
        name: "The Serengeti",
        image: "https://images.unsplash.com/photo-1549725801-f2f2d90a1873?q=80&w=2574&auto=format&fit=crop",
        location: "Tanzania and Kenya",
        famousFor: "Its annual great migration of wildebeest and its vast plains teeming with wildlife.",
        king: "The wildlife",
        description: "The Serengeti ecosystem is a geographical region in Africa, spanning northern Tanzania and southwestern Kenya. It is famous for its annual great migration of millions of wildebeest, zebras, and other animals. The Serengeti is home to one of the most impressive concentrations of wildlife in the world, including lions, leopards, elephants, giraffes, and cheetahs. The vast, open plains, dotted with acacia trees, offer a classic African safari experience. The Serengeti National Park is a UNESCO World Heritage site and a vital part of the world's natural heritage."
    },
    {
        name: "The Vatican",
        image: "https://images.unsplash.com/photo-1541450257521-b12e1a396434?q=80&w=2670&auto=format&fit=crop",
        location: "Vatican City",
        famousFor: "Being the smallest country in the world and the spiritual center of the Catholic Church.",
        king: "The Pope (as its spiritual and temporal ruler)",
        description: "Vatican City is a city-state surrounded by Rome, Italy, and is the smallest state in the world by both area and population. It is the spiritual and administrative center of the Catholic Church, and the pope is its spiritual and temporal ruler. The Vatican is home to some of the world's most famous art and architecture, including St. Peter's Basilica, the Sistine Chapel, and the Vatican Museums. The city-state is a UNESCO World Heritage site and a major pilgrimage destination for Catholics and a popular tourist attraction for people of all faiths."
    },
    {
        name: "The Gobi Desert",
        image: "https://images.unsplash.com/photo-1582239478496-c146e2a22538?q=80&w=2670&auto=format&fit=crop",
        location: "China and Mongolia",
        famousFor: "Its vast, arid landscape and its history as part of the Mongol Empire.",
        king: "Genghis Khan (as the ruler who united the Gobi)",
        description: "The Gobi Desert is a large desert region in Asia. It covers parts of northern and northwestern China and southern Mongolia. The Gobi is a rain shadow desert, formed by the Himalayas blocking rain-bearing clouds from reaching the Gobi region. It is famous for its vast, arid landscape, which includes sand dunes, rocky mountains, and grasslands. The Gobi was part of the Mongol Empire and was the location of several important cities on the Silk Road. The desert is also known for its fossils of dinosaurs and other ancient animals. It is a place of unique natural beauty and historical significance."
    },
    {
        name: "Easter Island",
        image: "https://images.unsplash.com/photo-1549725801-f2f2d90a1873?q=80&w=2574&auto=format&fit=crop",
        location: "Chile",
        famousFor: "Its mysterious stone statues, or moai.",
        king: "The Rapa Nui people",
        description: "Easter Island, or Rapa Nui, is a remote volcanic island in Polynesia, a special territory of Chile. It is famous for its nearly 1,000 monumental statues, called moai, which were created by the early Rapa Nui people. The statues are believed to have been carved to honor ancestors and tribal leaders. The island's remote location and the mystery surrounding the creation and transportation of the statues have made it a fascinating subject for archaeologists and historians. Easter Island is a UNESCO World Heritage site and a testament to the ingenuity and creativity of its ancient inhabitants."
    },
    {
        name: "St. Peter's Basilica",
        image: "https://images.unsplash.com/photo-1596701831835-22442436f56c?q=80&w=2670&auto=format&fit=crop",
        location: "Vatican City",
        famousFor: "Being the largest church in the world and its Renaissance architecture.",
        king: "Pope Julius II (who commissioned its rebuilding)",
        description: "St. Peter's Basilica is a church built in the Renaissance style located in Vatican City. It is the most renowned work of Renaissance architecture and one of the two largest churches in the world. It is considered one of the holiest Catholic shrines. The basilica was designed principally by Donato Bramante, Michelangelo, Carlo Maderno and Gian Lorenzo Bernini. Its construction began in 1506 and was completed in 1626. The church is famous for its dome, which was designed by Michelangelo, and for its vast interior, which contains works by many of the most famous artists of the Renaissance."
    },
    {
        name: "Golden Gate Bridge",
        image: "https://images.unsplash.com/photo-1544474323-28f001255e2d?q=80&w=2670&auto=format&fit=crop",
        location: "San Francisco, USA",
        famousFor: "Its iconic orange color and status as an engineering marvel.",
        king: "Joseph Strauss (chief engineer)",
        description: "The Golden Gate Bridge is a suspension bridge spanning the Golden Gate, the one-mile-wide strait connecting San Francisco Bay and the Pacific Ocean. The bridge is famous for its stunning orange color and its impressive engineering. It was built between 1933 and 1937 and was the longest suspension bridge in the world when it was completed. The bridge has become a global symbol of San Francisco and the United States. It is a major tourist attraction, with millions of visitors walking or cycling across it each year to enjoy the breathtaking views of the city and the bay."
    },
    {
        name: "Iguazu Falls",
        image: "https://images.unsplash.com/photo-1546955057-08b29c0f991f?q=80&w=2574&auto=format&fit=crop",
        location: "Argentina and Brazil",
        famousFor: "The world's largest waterfall system.",
        king: "Mother Nature",
        description: "Iguazu Falls, also known as Iguazú, Iguaçu, or Iguassu, are waterfalls of the Iguazu River on the border of the Argentine province of Misiones and the Brazilian state of Paraná. The falls are the largest waterfall system in the world. They consist of a series of cataracts, with the most famous being the 'Devil's Throat,' a U-shaped chasm. The falls are a UNESCO World Heritage site and a major tourist attraction, with visitors able to view them from both the Argentine and Brazilian sides. The immense power and beauty of the falls are a testament to the forces of nature."
    },
    {
        name: "Hagia Sophia",
        image: "https://images.unsplash.com/photo-1588661730043-f725345a0833?q=80&w=2670&auto=format&fit=crop",
        location: "Istanbul, Turkey",
        famousFor: "Its massive dome and history as a former church, mosque, and museum.",
        king: "Emperor Justinian I",
        description: "Hagia Sophia is a late antique place of worship in Istanbul, Turkey. It was built in 537 AD and was the world's largest cathedral for nearly a thousand years. It was converted into a mosque in 1453 and a museum in 1935, and was converted back to a mosque in 2020. The building is a masterpiece of Byzantine architecture, with a massive dome, intricate mosaics, and beautiful calligraphy. Hagia Sophia is a UNESCO World Heritage site and a symbol of the rich history of Istanbul, which has been influenced by both Christian and Islamic cultures."
    },
    {
        name: "Louvre Museum",
        image: "https://images.unsplash.com/photo-1502431623910-4ed3a74a1236?q=80&w=2670&auto=format&fit=crop",
        location: "Paris, France",
        famousFor: "Its vast collection of art, including the Mona Lisa.",
        king: "Napoleon Bonaparte",
        description: "The Louvre Museum is the world's largest art museum and a historic monument in Paris. A central landmark of the city, it is located on the Right Bank of the Seine. It is home to some of the most famous works of art in the world, including the Mona Lisa, the Venus de Milo, and the Winged Victory of Samothrace. The museum is housed in the Louvre Palace, a former royal palace. It was established in 1793 and has been one of the most visited museums in the world, attracting millions of people each year to view its priceless collection of art and artifacts."
    },
    {
        name: "Berlin Wall",
        image: "https://images.unsplash.com/photo-1558299863-7188737e1b5b?q=80&w=2670&auto=format&fit=crop",
        location: "Berlin, Germany",
        famousFor: "Its role in dividing East and West Berlin during the Cold War.",
        king: "The German Democratic Republic (East Germany)",
        description: "The Berlin Wall was a guarded concrete barrier that physically and ideologically divided Berlin from 1961 to 1989. The wall was constructed by the German Democratic Republic (East Germany) to prevent its citizens from fleeing to West Berlin. The fall of the wall in 1989 was a momentous event that symbolized the end of the Cold War and the reunification of Germany. Today, parts of the wall remain as a memorial and a powerful symbol of freedom and unity. The East Side Gallery, a 1.3-kilometer section of the wall, is covered in murals by artists from around the world."
    },
    {
        name: "Pompeii",
        image: "https://images.unsplash.com/photo-1620023023249-14a8449c25f5?q=80&w=2670&auto=format&fit=crop",
        location: "Naples, Italy",
        famousFor: "Its remarkably preserved ruins of an ancient Roman city buried by a volcanic eruption.",
        king: "The Roman Empire",
        description: "Pompeii was a Roman town-city located near modern-day Naples, in the Campania region of Italy. Pompeii, along with Herculaneum, was buried under 4 to 6 meters of volcanic ash and pumice in the eruption of Mount Vesuvius in AD 79. The city's sudden burial meant that it was remarkably preserved, offering a unique snapshot of ancient Roman life. The archaeological site is a UNESCO World Heritage site and a major tourist attraction, with visitors able to walk through the streets, homes, and public buildings of the ancient city. It is a powerful and haunting reminder of the destructive power of nature."
    },
    {
        name: "The Great Sphinx of Giza",
        image: "https://images.unsplash.com/photo-1620023023249-14a8449c25f5?q=80&w=2670&auto=format&fit=crop",
        location: "Giza, Egypt",
        famousFor: "Its massive size and enigmatic appearance as a mythical creature.",
        king: "Pharaoh Khafre",
        description: "The Great Sphinx of Giza is a limestone statue of a reclining sphinx, a mythical creature with the body of a lion and the head of a human. It is located on the Giza Plateau on the west bank of the Nile in Giza, Egypt. The face of the Sphinx is generally believed to represent the face of the Pharaoh Khafre. The statue is a powerful symbol of ancient Egypt and a testament to the skill of its builders. The Sphinx is a major tourist attraction, with visitors able to view it from a variety of angles and to learn about its history and purpose."
    },
    {
        name: "Trevi Fountain",
        image: "https://images.unsplash.com/photo-1620023023249-14a8449c25f5?q=80&w=2670&auto=format&fit=crop",
        location: "Rome, Italy",
        famousFor: "Its Baroque design and tradition of throwing coins into it for good luck.",
        king: "Pope Clement XII (who commissioned it)",
        description: "The Trevi Fountain is a fountain in the Trevi district in Rome, Italy. It is the largest Baroque fountain in the city and one of the most famous fountains in the world. The fountain was completed in 1762 and was designed by Nicola Salvi. It is a masterpiece of Baroque art, with a stunning central statue of the sea god Oceanus. The fountain is a major tourist attraction, with visitors throwing coins into it for good luck. The tradition holds that if you throw one coin, you will return to Rome; if you throw two, you will fall in love with a Roman; and if you throw three, you will marry that Roman."
    },
    {
        name: "Neuschwanstein Castle",
        image: "https://images.unsplash.com/photo-1549726284-933e46c752c0?q=80&w=2670&auto=format&fit=crop",
        location: "Bavaria, Germany",
        famousFor: "Its fairy-tale-like design and as the inspiration for Disney's Sleeping Beauty castle.",
        king: "King Ludwig II of Bavaria",
        description: "Neuschwanstein Castle is a 19th-century Romanesque Revival palace on a rugged hill above the village of Hohenschwangau in Bavaria, Germany. The palace was commissioned by King Ludwig II of Bavaria as a retreat and in honor of Richard Wagner. The castle is famous for its fairy-tale-like design, which has made it one of the most popular tourist destinations in Germany. It is also the inspiration for Disney's Sleeping Beauty castle. The castle is a masterpiece of 19th-century architecture and a symbol of the romanticism of the era."
    },
    {
        name: "The Gherkin",
        image: "https://images.unsplash.com/photo-1549726284-933e46c752c0?q=80&w=2670&auto=format&fit=crop",
        location: "London, England",
        famousFor: "Its unique, futuristic design and as a symbol of modern London.",
        king: "Norman Foster (the architect)",
        description: "30 St Mary Axe, also known as The Gherkin, is a commercial skyscraper in London's primary financial district. It was completed in 2003 and was designed by Norman Foster. The building is famous for its unique, futuristic design, which has made it a symbol of modern London. The Gherkin is a landmark in the city's skyline and a popular subject for photographers. The building is home to a variety of businesses and is a testament to the innovation and creativity of modern architecture."
    },
    {
        name: "The Pantheon",
        image: "https://images.unsplash.com/photo-1549726284-933e46c752c0?q=80&w=2670&auto=format&fit=crop",
        location: "Rome, Italy",
        famousFor: "Its massive dome and status as one of the best-preserved ancient Roman buildings.",
        king: "Emperor Hadrian",
        description: "The Pantheon is a former Roman temple, now a church, in Rome, Italy. It was commissioned by Marcus Agrippa during the reign of Augustus and was rebuilt by the emperor Hadrian around 126 AD. The building is famous for its massive dome, which is still the world's largest unreinforced concrete dome. The Pantheon is a masterpiece of Roman engineering and one of the best-preserved ancient Roman buildings. It has been in continuous use throughout its history, and its interior is a stunning example of Roman architecture. It is a major tourist attraction and a symbol of the enduring power of the Roman Empire."
    },
    {
        name: "Big Ben",
        image: "https://images.unsplash.com/photo-1549726284-933e46c752c0?q=80&w=2670&auto=format&fit=crop",
        location: "London, England",
        famousFor: "Its famous clock tower and status as a symbol of London and the UK.",
        king: "Queen Victoria (as the monarch who reigned during its completion)",
        description: "Big Ben is the nickname for the Great Bell of the clock at the north end of the Palace of Westminster in London. The tower itself is officially known as Elizabeth Tower. The tower was completed in 1859 and is famous for its clock, which has become a symbol of London and the United Kingdom. Big Ben is a major tourist attraction, and its chimes are broadcast on BBC radio every hour. The tower's Gothic Revival architecture and its iconic status have made it one of the most recognizable landmarks in the world."
    },
    {
        name: "Shibuya Crossing",
        image: "https://images.unsplash.com/photo-1510414815121-665e89a5e84f?q=80&w=2574&auto=format&fit=crop",
        location: "Tokyo, Japan",
        famousFor: "Being the world's busiest pedestrian crossing.",
        king: "No single 'king', but a symbol of modern Tokyo",
        description: "Shibuya Crossing is a large intersection in Tokyo, Japan. It is famous for being the world's busiest pedestrian crossing, with up to 2,500 people crossing at a time during rush hour. The crossing is a major tourist attraction and a symbol of the energy and vibrancy of modern Tokyo. The area around the crossing is home to a variety of shops, restaurants, and entertainment venues, and is a popular destination for young people. Shibuya Crossing is a testament to the efficiency and organization of Japanese society."
    },
    {
        name: "The Blue Mosque",
        image: "https://images.unsplash.com/photo-1549726284-933e46c752c0?q=80&w=2670&auto=format&fit=crop",
        location: "Istanbul, Turkey",
        famousFor: "Its six minarets and stunning blue tiles.",
        king: "Sultan Ahmed I",
        description: "The Blue Mosque, or Sultan Ahmed Mosque, is an Ottoman-era historical imperial mosque located in Istanbul, Turkey. It was built from 1609 to 1616 and is famous for its six minarets and its stunning interior, which is decorated with over 20,000 handmade blue tiles. The mosque is a masterpiece of Ottoman architecture and a symbol of the city's rich history. It is an active mosque and a major tourist attraction, with visitors able to admire its beautiful design and learn about its history. The Blue Mosque is a must-see for anyone visiting Istanbul."
    },
    {
        name: "Great Smoky Mountains National Park",
        image: "https://images.unsplash.com/photo-1549725801-f2f2d90a1873?q=80&w=2574&auto=format&fit=crop",
        location: "USA",
        famousFor: "Its stunning mountain scenery and diverse plant and animal life.",
        king: "Mother Nature",
        description: "The Great Smoky Mountains National Park is a national park in the Appalachian Mountains, spanning the border of North Carolina and Tennessee. It is the most visited national park in the United States and is famous for its stunning mountain scenery, which includes rolling hills, lush forests, and cascading waterfalls. The park is a UNESCO World Heritage site and is home to a rich diversity of plant and animal life, including black bears, elk, and over 1,500 species of flowering plants. The park is a popular destination for hiking, camping, and enjoying the beauty of nature."
    }
];

const container = document.getElementById('places-container');

placesData.forEach(place => {
    const card = document.createElement('div');
    card.className = 'place-card';

    card.innerHTML = `
        <img src="${place.image}" alt="${place.name}">
        <div class="card-content">
            <h2>${place.name}</h2>
            <p><strong>Location:</strong> ${place.location}</p>
            <p><strong>Famous For:</strong> ${place.famousFor}</p>
            <p><strong>King of the Place:</strong> ${place.king}</p>
            <p>${place.description}</p>
        </div>
    `;
    container.appendChild(card);
});