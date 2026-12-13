// datadestinations.js
const destinations = [
    {
        "name": "Kathmandu Durbar Square",
        "region": "Kathmandu, Bagmati",
        "type": "Cultural",
        "duration": "3-5 days",
        "description": "The historical heart of Nepal, featuring intricate Malla-era architecture, vibrant street markets, and incredible temples.",
        "highlights": [
            "Ancient Palaces",
            "Kumari Ghar",
            "Wood Carvings"
        ],
        "difficulty": "Easy",
        "respectPoints": 100,
        "aiTags": [
            "culture",
            "history",
            "temples"
        ],
        "history": "A living museum standing at the crossroads of ancient trans-Himalayan trade routes. It was famously the royal square of the Malla kings who built breathtaking pagoda-style architecture spanning from the 12th to the 18th centuries.",
        "localFood": "Don't miss authentic Newari cuisine like Bara (spiced lentil patties), Chhoyela (marinated grilled meat), and sweet Yomari dumplings.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/f/fd/Basantapurpalace.JPG",
        "id": 1
    },
    {
        "name": "Pokhara Lakeside",
        "region": "Kaski, Gandaki",
        "type": "Relaxation",
        "duration": "3-5 days",
        "description": "The tourist capital of Nepal offering unparalleled panoramic views of the Annapurna massif reflecting in the tranquil Phewa Lake.",
        "highlights": [
            "Phewa Lake",
            "World Peace Pagoda",
            "Boating"
        ],
        "difficulty": "Easy",
        "respectPoints": 80,
        "aiTags": [
            "relaxation",
            "nature",
            "lakes"
        ],
        "history": "Originally an important hub on the historical trade route between India and Tibet. Today, it stands as the central launching pad for mountaineers attempting the Annapurna Circuit.",
        "localFood": "Relish freshly caught fish from Phewa Lake fried in local spices, or grab classic, hearty Dal Bhat sets in the thriving Lakeside district.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/b/b7/Phewa_lake%2C_Pokhara.jpg",
        "id": 2
    },
    {
        "name": "Lumbini Sacred Garden",
        "region": "Rupandehi, Lumbini",
        "type": "Spiritual",
        "duration": "3 days",
        "description": "The sacred birthplace of Lord Buddha, featuring serene monastic zones built by Buddhist nations from all over the world.",
        "highlights": [
            "Maya Devi Temple",
            "Ashoka Pillar",
            "Monasteries"
        ],
        "difficulty": "Easy",
        "respectPoints": 250,
        "aiTags": [
            "spiritual",
            "history",
            "culture",
            "monasteries"
        ],
        "history": "Recognized as the exact birthplace of Siddhartha Gautama (Lord Buddha) in 623 BCE. Emperor Ashoka famously erected an inscribed sandstone pillar here in 249 BCE to commemorate the site.",
        "localFood": "Enjoy simple, pure vegetarian monastery meals or classic Terai-style flatbreads and vegetable curries in the surrounding villages.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/1/18/BRP_Lumbini_Mayadevi_temple.jpg",
        "id": 3
    },
    {
        "name": "Chitwan National Park",
        "region": "Chitwan, Bagmati",
        "type": "Adventure",
        "duration": "3-5 days",
        "description": "A lush, dense jungle renowned for its diverse wildlife and thrilling safari excursions searching for rare mammals.",
        "highlights": [
            "Jungle Safaris",
            "Elephant Breeding Centre",
            "Tharu Culture"
        ],
        "difficulty": "Easy",
        "respectPoints": 120,
        "aiTags": [
            "nature",
            "adventure",
            "wildlife"
        ],
        "history": "Established in 1973 as Nepal's first national park before achieving UNESCO World Heritage status in 1984. It successfully preserved the highly endangered One-horned Rhinoceros from local extinction.",
        "localFood": "Experience indigenous Tharu dishes like Ghonghi (mud water snails) and Taas (spicy fried mutton), typically enjoyed with local rice wine.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/8/82/Chitwan_swamp.jpg",
        "id": 4
    },
    {
        "name": "Everest Base Camp",
        "region": "Solukhumbu, Koshi",
        "type": "Adventure",
        "duration": "14 days",
        "description": "The ultimate trekking achievement, walking in the footsteps of legends to the foot of the world's highest peak.",
        "highlights": [
            "Khumbu Glacier",
            "Sherpa Culture",
            "Views of Mount Everest"
        ],
        "difficulty": "Challenging",
        "respectPoints": 200,
        "aiTags": [
            "adventure",
            "hiking",
            "mountains",
            "nature"
        ],
        "history": "Made famous by the 1953 expedition of Sir Edmund Hillary and Tenzing Norgay. The trail passes through Tengboche and follows the massive Khumbu glacier up to 5,364 meters.",
        "localFood": "Warm up with traditional Tibetan Butter Tea (Suja), hearty Yak cheese Thukpa, and Sherpa stew (Syakpa).",
        "image": "https://picsum.photos/seed/Everest Base Camp/1000/500",
        "id": 5
    },
    {
        "name": "Annapurna Base Camp",
        "region": "Kaski, Gandaki",
        "type": "Adventure",
        "duration": "7 days",
        "description": "A spectacular trek directly into the heart of the Annapurna Sanctuary, surrounded by a 360-degree amphitheater of peaks.",
        "highlights": [
            "Machapuchare Base Camp",
            "Hot Springs",
            "Glacial Basin"
        ],
        "difficulty": "Moderate",
        "respectPoints": 150,
        "aiTags": [
            "adventure",
            "hiking",
            "mountains",
            "nature"
        ],
        "history": "The Sanctuary was believed to be the home of deities linked to Hinduism and Buddhism. It wasn't until 1956 that explorers properly mapped the gorge leading into this hidden alpine basin.",
        "localFood": "Enjoy incredible Gurung bread, fresh mountain spinach, and the absolute staple: Dal Bhat power 24 hour!",
        "image": "https://upload.wikimedia.org/wikipedia/commons/6/62/Machapuchre-wow.jpg",
        "id": 6
    },
    {
        "name": "Swayambhunath Stupa",
        "region": "Kathmandu, Bagmati",
        "type": "Spiritual",
        "duration": "3 days",
        "description": "Also known as the Monkey Temple, this ancient architectural marvel sits atop a hill overlooking the entire Kathmandu Valley.",
        "highlights": [
            "Golden Spire",
            "Panoramic Views",
            "Holy Monkeys"
        ],
        "difficulty": "Easy",
        "respectPoints": 150,
        "aiTags": [
            "spiritual",
            "history",
            "culture",
            "monasteries"
        ],
        "history": "Legend states the valley was originally a vast lake, and a lotus flower radiated from the water's center. When Manjushri drained the lake, the lotus settled on the hill and transformed into this incredible stupa over 2,000 years ago.",
        "localFood": "Savor local Tibetan street foods like Laphing (cold spicy noodles) and Momos from the vendors surrounding the hill base.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/f/fe/Swayambhunath_2018.jpg",
        "id": 7
    },
    {
        "name": "Rara Lake",
        "region": "Mugu, Karnali",
        "type": "Relaxation",
        "duration": "7 days",
        "description": "Nepal's largest and most pristine alpine lake nested perfectly in the remote, serene western mountains.",
        "highlights": [
            "Crystal clear waters",
            "Pine forests",
            "Snow-capped peaks"
        ],
        "difficulty": "Moderate",
        "respectPoints": 200,
        "aiTags": [
            "nature",
            "relaxation",
            "lakes",
            "hiking"
        ],
        "history": "Located within the Rara National Park, formed perfectly at 2,990 meters altitude. It is largely untouched by dense urbanization, preserving endemic species of snow trout and stunning alpine flora.",
        "localFood": "Relish local organic meals consisting of Jumli Marshi (a unique red rice grown at high altitudes), pairing incredibly well with local beans and organic curries.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/a/ae/Rara_lake%2C_Mugu.jpg",
        "id": 8
    },
    {
        "name": "Upper Mustang",
        "region": "Mustang, Gandaki",
        "type": "Cultural",
        "duration": "14 days",
        "description": "The forbidden kingdom offering stark, colorful high desert landscapes and immaculately preserved Tibetan culture.",
        "highlights": [
            "Lo Manthang",
            "Ancient monasteries",
            "Sky Caves"
        ],
        "difficulty": "Moderate",
        "respectPoints": 250,
        "aiTags": [
            "culture",
            "history",
            "mountains",
            "hiking",
            "monasteries"
        ],
        "history": "A pristine high-altitude region formally known as the Kingdom of Lo. It was heavily restricted to outsiders until 1992, allowing it to fiercely preserve traditional Tibetan Buddhist customs intact.",
        "localFood": "Savor warming Himalayan diets including Tibetan bread, Yak cheese, Butter Tea (Suja), and hearty thukpa noodle soups.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/2/28/Flag_of_Mustang.svg",
        "id": 9
    },
    {
        "name": "Muktinath Temple",
        "region": "Mustang, Gandaki",
        "type": "Spiritual",
        "duration": "7 days",
        "description": "A highly sacred pilgrimage site for both Hindus and Buddhists, resting at the foot of the Thorong La pass.",
        "highlights": [
            "108 Waterspouts",
            "Eternal Flame",
            "Himalayan Backdrop"
        ],
        "difficulty": "Challenging",
        "respectPoints": 250,
        "aiTags": [
            "spiritual",
            "mountains",
            "history",
            "temples"
        ],
        "history": "Hindus believe it is a place of salvation (Muktikshetra) where Lord Vishnu attained salvation. Buddhists call it Chumig Gyatsa, place of the 108 waterspouts, connecting it directly to Padmasambhava.",
        "localFood": "Given the high altitude, locals rely on hearty Thakali meals, seabuckthorn juice, and spiced apple crumbles sourced from Marpha village orchards below.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/6/69/The_Muktinath_Temple.jpg",
        "id": 10
    },
    {
        "name": "Janakpur Dham",
        "region": "Dhanusha, Madhesh",
        "type": "Cultural",
        "duration": "3 days",
        "description": "The center of Mithila culture and a massive pilgrimage site famous for the breathtaking Janaki Mandir.",
        "highlights": [
            "Janaki Mandir",
            "Mithila Art",
            "Sacred Ponds"
        ],
        "difficulty": "Easy",
        "respectPoints": 150,
        "aiTags": [
            "culture",
            "history",
            "spiritual",
            "temples"
        ],
        "history": "Believed to be the capital of the ancient Mithila Kingdom. According to the epic Ramayana, this is exactly where Lord Rama married Goddess Sita after breaking Shiva's bow.",
        "localFood": "Delight in rich Terai sweets like Pedha and Jalebi, alongside traditional Mithila Thalis heavily featuring deep-fried breads, curds, and spiced vegetables.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/1/16/Janki_Mandir_alt_version.jpg",
        "id": 11
    },
    {
        "name": "Bardia National Park",
        "region": "Bardiya, Lumbini",
        "type": "Adventure",
        "duration": "3-5 days",
        "description": "The largest and most undisturbed national park in Nepal's Terai region, offering the highest chances of spotting Royal Bengal Tigers.",
        "highlights": [
            "Tiger Tracking",
            "Karnali River Rafting",
            "Wild Elephants"
        ],
        "difficulty": "Easy",
        "respectPoints": 120,
        "aiTags": [
            "nature",
            "adventure",
            "wildlife",
            "safari"
        ],
        "history": "Originally established as a Royal Hunting Reserve in 1968, it was expanded and granted National Park status in 1988 to preserve the incredible biodiversity of the Karnali river basin.",
        "localFood": "Relish massive river fish caught fresh from the Karnali, cooked in fiery local spices and served with soft beaten rice.",
        "image": "https://picsum.photos/seed/Bardia National Park/1000/500",
        "id": 12
    }
];

const experiences = [
  {
    id: 1,
    name: "Thakali Cooking Class",
    type: "Culinary",
    duration: "3 hours",
    description: "Learn to cook traditional Thakali meals",
    respectPoints: 50
  }
];

// Make data available globally
window.destinationsData = { destinations, experiences };
