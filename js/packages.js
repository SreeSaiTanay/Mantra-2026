'use strict';


const packageData = {
  goa: {
    title: 'Goa Beach Escape',
    img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=760&q=80',
    imgAlt: 'Scenic Goa beaches',
    duration: '4 Nights / 5 Days',
    price: '₹15,999',
    type: 'Domestic',
    rating: '4.8 ★',
    people: '2+ People',
    itinerary: [
      'Day 1: Arrive in Goa — Check-in, Baga Beach evening',
      'Day 2: North Goa — Anjuna, Calangute, Fort Aguada & Chapora Fort',
      'Day 3: Water Sports — Parasailing, Jet Ski, Banana Boat',
      'Day 4: South Goa — Colva Beach, Panjim Old Town, Basilica of Bom Jesus',
      'Day 5: Departure — Morning leisure, flight back',
    ],
    inclusions: ['Hotel accommodation (3-star)', 'Daily breakfast', 'Airport transfers', 'Water sports activity (Day 3)', 'Sightseeing by private cab'],
    exclusions: ['Flights', 'Lunch & Dinner', 'Personal expenses', 'Entry fees at monuments'],
  },
  kashmir: {
    title: 'Kashmir Paradise',
    img: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=760&q=80',
    imgAlt: 'Beautiful Kashmir Dal Lake',
    duration: '6 Nights / 7 Days',
    price: '₹28,999',
    type: 'Domestic',
    rating: '4.9 ★',
    people: '2+ People',
    itinerary: [
      'Day 1: Arrive Srinagar — Shikara ride on Dal Lake, Houseboat stay',
      'Day 2: Srinagar — Mughal Gardens, Shankaracharya Temple',
      'Day 3: Gulmarg — Gondola ride, snow activities',
      'Day 4: Pahalgam — Betaab Valley, Chandanwari, Aru Valley',
      'Day 5: Sonmarg — Thajiwas Glacier excursion',
      'Day 6: Srinagar — Local market shopping, Hazratbal Mosque',
      'Day 7: Departure',
    ],
    inclusions: ['Houseboat stay (2 nights)', 'Hotel (4 nights, 3-star)', 'Daily breakfast + dinner', 'Airport transfers', 'All sightseeing by cab'],
    exclusions: ['Flights', 'Gondola cable car tickets', 'Lunch', 'Personal expenses'],
  },
  kerala: {
    title: 'Kerala Backwater Bliss',
    img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=760&q=80',
    imgAlt: 'Kerala backwaters houseboat',
    duration: '5 Nights / 6 Days',
    price: '₹22,499',
    type: 'Domestic',
    rating: '4.7 ★',
    people: '2+ People',
    itinerary: [
      'Day 1: Arrive Cochin — Fort Kochi walk, Chinese Fishing Nets',
      'Day 2: Munnar — Tea Estates, Mattupetty Dam, Echo Point',
      'Day 3: Thekkady — Periyar National Park Boat Ride, Spice Plantation',
      'Day 4: Alleppey — Houseboat cruise through backwaters',
      'Day 5: Kovalam Beach — Lighthouse Beach, Ayurveda Spa',
      'Day 6: Trivandrum — Departure',
    ],
    inclusions: ['Houseboat (1 night)', 'Hotel (4 nights)', 'Daily breakfast', 'All transfers', 'Periyar boat ride'],
    exclusions: ['Flights', 'Lunch & Dinner (except houseboat)', 'Personal shopping'],
  },
  manali: {
    title: 'Manali Adventure Retreat',
    img: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=760&q=80',
    imgAlt: 'Snow covered Manali mountains',
    duration: '5 Nights / 6 Days',
    price: '₹18,999',
    type: 'Domestic',
    rating: '4.6 ★',
    people: '2+ People',
    itinerary: [
      'Day 1: Arrive Manali — Check-in, Mall Road stroll',
      'Day 2: Solang Valley — Skiing, Zorbing, Cable Car',
      'Day 3: Rohtang Pass — Snow sightseeing (permit required)',
      'Day 4: Kullu — River Rafting, Manikaran Sahib Gurudwara',
      'Day 5: Manali local sightseeing — Hadimba Temple, Vashisht Hot Springs',
      'Day 6: Departure to Chandigarh/Delhi',
    ],
    inclusions: ['Hotel 3-star (5 nights)', 'Daily breakfast', 'All transfers by cab', 'Skiing (basic session)', 'River rafting'],
    exclusions: ['Flights/train', 'Rohtang Pass permit', 'Lunch & Dinner', 'Paragliding (optional)'],
  },
  ladakh: {
    title: 'Ladakh — Land of High Passes',
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=760&q=80',
    imgAlt: 'Pangong Lake Ladakh',
    duration: '7 Nights / 8 Days',
    price: '₹35,999',
    type: 'Domestic',
    rating: '4.9 ★',
    people: '2+ People',
    itinerary: [
      'Day 1: Arrive Leh — Acclimatization rest (altitude: 3,500m)',
      'Day 2: Leh city — Shanti Stupa, Leh Palace, Leh Market',
      'Day 3: Nubra Valley — Khardung La Pass (18,380 ft), Bactrian Camel Ride',
      'Day 4: Nubra — Diskit Monastery, sand dunes',
      'Day 5: Pangong Lake — Mesmerising blue lake stay',
      'Day 6: Pangong — Return via Chang La Pass',
      'Day 7: Leh — Hemis Monastery, Magnetic Hill, Gurudwara Patthar Sahib',
      'Day 8: Departure from Leh',
    ],
    inclusions: ['Hotel/guesthouse (7 nights)', 'Daily breakfast + dinner', 'All transfers by SUV', 'Permits (Inner Line)', 'Camel safari'],
    exclusions: ['Flights to/from Leh', 'Travel insurance', 'Personal expenses', 'Oxygen cylinders'],
  },
  dubai: {
    title: 'Dubai City of Wonders',
    img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=760&q=80',
    imgAlt: 'Dubai Burj Khalifa night skyline',
    duration: '5 Nights / 6 Days',
    price: '₹59,999',
    type: 'International',
    rating: '4.8 ★',
    people: '2+ People',
    itinerary: [
      'Day 1: Arrive Dubai — Airport pickup, Hotel check-in',
      'Day 2: City Tour — Burj Khalifa At the Top, Dubai Mall, Dubai Fountain',
      'Day 3: Desert Safari — Dune bashing, Camel ride, BBQ dinner',
      'Day 4: Palm Jumeirah — Atlantis, Aquaventure Waterpark, The Pointe',
      'Day 5: Dubai Frame, Deira Gold Souk, Spice Souk, Dhow Cruise Dinner',
      'Day 6: Shopping at Mall of Emirates, Airport Departure',
    ],
    inclusions: ['4-star hotel (5 nights)', 'Daily breakfast', 'Airport transfers', 'Burj Khalifa 124th floor', 'Desert Safari', 'Dhow Cruise Dinner', 'Visa assistance'],
    exclusions: ['International flights', 'Travel insurance', 'Waterpark entry', 'Lunch'],
  },
  bali: {
    title: 'Bali Island Bliss',
    img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=760&q=80',
    imgAlt: 'Bali rice terraces and temples',
    duration: '6 Nights / 7 Days',
    price: '₹64,999',
    type: 'International',
    rating: '4.7 ★',
    people: '2+ People',
    itinerary: [
      'Day 1: Arrive Bali — Hotel check-in, Kuta Beach sunset',
      'Day 2: Ubud — Tegalalang Rice Terrace, Monkey Forest, Ubud Palace',
      'Day 3: Ubud Arts — Traditional Kecak Fire Dance performance',
      'Day 4: Tanah Lot — Sacred Sea Temple at sunset, Jimbaran Bay seafood dinner',
      'Day 5: Seminyak — Leisure beach day, boutique shopping, spa',
      'Day 6: Water Sports — Snorkelling Nusa Penida / Lembongan Island',
      'Day 7: Departure from Ngurah Rai Airport',
    ],
    inclusions: ['4-star hotel (6 nights)', 'Daily breakfast', 'All airport & inter-city transfers', 'Ubud tour', 'Tanah Lot sunset tour', 'Kecak dance tickets', 'Visa on arrival assistance'],
    exclusions: ['International flights', 'Travel insurance', 'Personal shopping', 'Lunch & Dinner'],
  },
  singapore: {
    title: 'Singapore Splendour',
    img: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=760&q=80',
    imgAlt: 'Singapore Marina Bay Sands at night',
    duration: '5 Nights / 6 Days',
    price: '₹72,999',
    type: 'International',
    rating: '4.6 ★',
    people: '2+ People',
    itinerary: [
      'Day 1: Arrive Singapore — MRT orientation, Clarke Quay evening',
      'Day 2: Sentosa Island — Universal Studios, S.E.A. Aquarium',
      'Day 3: Marina Bay — Gardens by the Bay, Cloud Forest, ArtScience Museum, Light & Water Show',
      'Day 4: City Tour — Little India, Chinatown, Orchard Road shopping',
      'Day 5: Night Safari — World\'s first night zoo, River Wonders',
      'Day 6: Departure from Changi Airport',
    ],
    inclusions: ['4-star hotel (5 nights)', 'Daily breakfast', 'Airport transfers', 'Universal Studios tickets', 'Night Safari', 'Gardens by the Bay', 'Visa support'],
    exclusions: ['International flights', 'S.E.A. Aquarium', 'Meals', 'Personal shopping'],
  },
  europe: {
    title: 'Europe Grand Tour',
    img: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=760&q=80',
    imgAlt: 'European cityscape Paris',
    duration: '10 Nights / 11 Days',
    price: '₹1,49,999',
    type: 'International',
    rating: '4.9 ★',
    people: '2+ People',
    itinerary: [
      'Days 1–2: Paris — Eiffel Tower, Louvre, Seine River Cruise, Versailles',
      'Days 3–4: Amsterdam — Canal cruise, Anne Frank House, Keukenhof Gardens',
      'Days 5–6: Switzerland — Interlaken, Jungfraujoch (Top of Europe)',
      'Days 7–8: Rome — Colosseum, Vatican City, Trevi Fountain, Piazza Navona',
      'Days 9–10: Prague — Old Town Square, Charles Bridge, Prague Castle',
      'Day 11: Departure from Prague/Frankfurt',
    ],
    inclusions: ['4-star hotels (10 nights)', 'Daily breakfast', 'Schengen Visa assistance', 'Eurail Pass', 'All inter-city travel', 'Guided city tours', 'Eiffel Tower tickets', 'Jungfraujoch tickets'],
    exclusions: ['International flights', 'Travel insurance', 'Lunch & Dinner', 'Tips for guides'],
  },
  andaman: {
    title: 'Andaman Island Paradise',
    img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=760&q=80',
    imgAlt: 'Pristine white beach in Andaman',
    duration: '5 Nights / 6 Days', price: '₹32,999', type: 'Domestic', rating: '4.8 ★', people: '2+ People',
    itinerary: [
      'Day 1: Arrive Port Blair — Cellular Jail & Sound & Light Show',
      'Day 2: Havelock Island — Radhanagar Beach (Asia\'s Best Beach)',
      'Day 3: Elephant Beach — Snorkelling, Glass Bottom Boat',
      'Day 4: Neil Island — Natural Bridge, Laxmanpur Beach',
      'Day 5: Port Blair — Corbyn\'s Cove, Anthropological Museum',
      'Day 6: Departure from Port Blair',
    ],
    inclusions: ['Hotel + resort (5 nights)', 'Daily breakfast', 'Ferry tickets (inter-island)', 'Airport transfers', 'Scuba diving (1 dive)', 'Snorkelling gear'],
    exclusions: ['Flights to/from Port Blair', 'Lunch & Dinner', 'Sea walk', 'Personal expenses'],
  },
  rajasthan: {
    title: 'Rajasthan Royal Heritage',
    img: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=760&q=80',
    imgAlt: 'Hawa Mahal Jaipur Rajasthan',
    duration: '6 Nights / 7 Days', price: '₹24,999', type: 'Domestic', rating: '4.7 ★', people: '2+ People',
    itinerary: [
      'Day 1: Arrive Jaipur — Check-in, Chokhi Dhani cultural evening',
      'Day 2: Jaipur — Amber Fort, Hawa Mahal, City Palace, Jantar Mantar',
      'Day 3: Jaipur → Jodhpur — Mehrangarh Fort, Jaswant Thada',
      'Day 4: Jodhpur → Jaisalmer — Sam Sand Dunes, Camel Safari & Desert Camp',
      'Day 5: Jaisalmer — Jaisalmer Fort, Patwon ki Haveli',
      'Day 6: Jaisalmer → Udaipur — Lake Pichola, City Palace',
      'Day 7: Udaipur departure — farewell boat ride',
    ],
    inclusions: ['Heritage hotel / resort (6 nights)', 'Daily breakfast', 'Cab transfers', 'Camel safari', 'Desert camp dinner'],
    exclusions: ['Flights/trains', 'Lunch & Dinner', 'Monument entry fees', 'Personal shopping'],
  },
  darjeeling: {
    title: 'Darjeeling Hill Station Escape',
    img: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=760&q=80',
    imgAlt: 'Darjeeling tea estates with Kanchenjunga',
    duration: '4 Nights / 5 Days', price: '₹16,999', type: 'Domestic', rating: '4.6 ★', people: '2+ People',
    itinerary: [
      'Day 1: Arrive NJP/Bagdogra — Transfer to Darjeeling (3 hrs)',
      'Day 2: Tiger Hill sunrise, Batasia Loop, Ghoom Monastery, Toy Train ride',
      'Day 3: Tea garden walk, Himalayan Mountaineering Institute, Tenzing Rock',
      'Day 4: Mirik Lake, Lepchajagat, local market shopping',
      'Day 5: Departure from NJP/Bagdogra',
    ],
    inclusions: ['Hotel (4 nights)', 'Daily breakfast', 'All transfers by cab', 'Toy Train joy ride', 'Tea estate visit'],
    exclusions: ['Flights/trains to NJP', 'Lunch & Dinner', 'Personal expenses'],
  },
  coorg: {
    title: 'Coorg Coffee & Nature Retreat',
    img: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=760&q=80',
    imgAlt: 'Lush Coorg coffee plantation hills',
    duration: '3 Nights / 4 Days', price: '₹14,999', type: 'Domestic', rating: '4.5 ★', people: '2+ People',
    itinerary: [
      'Day 1: Arrive Coorg — Check-in, coffee plantation walk',
      'Day 2: Abbey Falls, Raja\'s Seat, Omkareshwara Temple, Madikeri Fort',
      'Day 3: Nagarhole National Park jeep safari, Iruppu Falls, spice garden visit',
      'Day 4: Departure',
    ],
    inclusions: ['Plantation homestay (3 nights)', 'Daily breakfast + 1 dinner', 'Cab transfers', 'Plantation tour', 'Jeep safari (shared)'],
    exclusions: ['Flights/trains to Mysore/Bangalore', 'Lunch', 'Personal expenses'],
  },
  ooty: {
    title: 'Ooty & Kodaikanal Hill Tour',
    img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=760&q=80',
    imgAlt: 'Nilgiri hills Ooty tea gardens',
    duration: '3 Nights / 4 Days', price: '₹12,999', type: 'Domestic', rating: '4.4 ★', people: '2+ People',
    itinerary: [
      'Day 1: Arrive Ooty — Botanical Gardens, Ooty Lake boating',
      'Day 2: Doddabetta Peak, Toy Train (Mettupalayam to Ooty), tea factory visit',
      'Day 3: Drive to Kodaikanal — Coaker\'s Walk, Bryant Park, Pillar Rocks, Bear Shola Falls',
      'Day 4: Kodaikanal Lake, departure',
    ],
    inclusions: ['Hotel (3 nights)', 'Daily breakfast', 'Cab transfers', 'Toy Train ticket', 'Boat ride'],
    exclusions: ['Flights to Coimbatore/Madurai', 'Lunch & Dinner', 'Personal expenses'],
  },
  agra: {
    title: 'Golden Triangle — Delhi, Agra & Jaipur',
    img: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=760&q=80',
    imgAlt: 'Taj Mahal at sunrise Agra',
    duration: '4 Nights / 5 Days', price: '₹15,999', type: 'Domestic', rating: '4.8 ★', people: '2+ People',
    itinerary: [
      'Day 1: Arrive Delhi — India Gate, Qutub Minar, Humayun\'s Tomb',
      'Day 2: Red Fort, Jama Masjid, Chandni Chowk, drive to Agra',
      'Day 3: Taj Mahal at sunrise, Agra Fort, Itmad-ud-Daula (Baby Taj)',
      'Day 4: Drive to Jaipur — Fatehpur Sikri en route, Amber Fort',
      'Day 5: Hawa Mahal, City Palace, Jantar Mantar, departure',
    ],
    inclusions: ['3-star hotel (4 nights)', 'Daily breakfast', 'AC cab for all transfers', 'Taj Mahal ticket', 'Guided tours in each city'],
    exclusions: ['Flights', 'Lunch & Dinner', 'Entry fees for other monuments', 'Camera charges'],
  },
  maldives: {
    title: 'Maldives Luxury Escape',
    img: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=760&q=80',
    imgAlt: 'Maldives overwater villa luxury',
    duration: '5 Nights / 6 Days', price: '₹89,999', type: 'International', rating: '4.9 ★', people: '2 People',
    itinerary: [
      'Day 1: Arrive Malé — Speedboat transfer to resort',
      'Day 2: Beach & lagoon day — Private sandbank picnic',
      'Day 3: Snorkelling & Manta Ray/Shark watching tour',
      'Day 4: Dolphin watching cruise, sunset fishing',
      'Day 5: Watersports day — Windsurfing, kayaking, paddleboarding',
      'Day 6: Departure from Malé',
    ],
    inclusions: ['Overwater / beach villa (5 nights)', 'All-inclusive (breakfast + lunch + dinner)', 'Speedboat transfers', 'Snorkelling gear', 'Dolphin cruise', 'Visa on arrival'],
    exclusions: ['International flights', 'Watersports (motorised)', 'Spa treatments', 'Personal shopping'],
  },
  thailand: {
    title: 'Thailand — Bangkok & Phuket',
    img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=760&q=80',
    imgAlt: 'Thailand Phi Phi Islands',
    duration: '6 Nights / 7 Days', price: '₹55,999', type: 'International', rating: '4.7 ★', people: '2+ People',
    itinerary: [
      'Day 1: Arrive Bangkok — Khao San Road & night market',
      'Day 2: Bangkok temples — Wat Phra Kaew (Grand Palace), Wat Pho, Wat Arun, Chao Phraya river cruise',
      'Day 3: Chatuchak Weekend Market, Thai cooking class, fly to Phuket',
      'Day 4: Phi Phi Islands by speedboat — snorkelling, Maya Bay',
      'Day 5: James Bond Island, mangrove kayaking, elephant sanctuary',
      'Day 6: Patong Beach, Bangla Road nightlife',
      'Day 7: Departure from Phuket',
    ],
    inclusions: ['4-star hotel Bangkok (2N) + Phuket (4N)', 'Daily breakfast', 'Airport transfers', 'Phi Phi Islands speedboat', 'James Bond Island tour', 'Visa on arrival'],
    exclusions: ['International flights', 'Lunch & Dinner', 'Personal shopping', 'Elephant sanctuary fee'],
  },
  nepal: {
    title: 'Nepal — Kathmandu & Pokhara',
    img: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=760&q=80',
    imgAlt: 'Nepal Himalayan mountain range',
    duration: '5 Nights / 6 Days', price: '₹29,999', type: 'International', rating: '4.6 ★', people: '2+ People',
    itinerary: [
      'Day 1: Arrive Kathmandu — Pashupatinath Temple, Boudhanath Stupa',
      'Day 2: Swayambhunath (Monkey Temple), Patan Durbar Square, Thamel street shopping',
      'Day 3: Kathmandu → Pokhara — Phewa Lake boating, World Peace Pagoda',
      'Day 4: Sunrise at Sarangkot, Annapurna Base Camp view, paragliding',
      'Day 5: Day Everest mountain flight (scenic), Davis Falls, Gupteshwor Cave',
      'Day 6: Departure from Kathmandu/Pokhara',
    ],
    inclusions: ['Hotel (5 nights)', 'Daily breakfast', 'All transfers', 'Everest mountain flight', 'Paragliding', 'Visa on arrival assistance'],
    exclusions: ['International flights', 'Lunch & Dinner', 'Annapurna trekking permits', 'Personal expenses'],
  },
  srilanka: {
    title: 'Sri Lanka — Pearl of the Indian Ocean',
    img: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=760&q=80',
    imgAlt: 'Sigiriya Rock Fortress Sri Lanka',
    duration: '5 Nights / 6 Days', price: '₹42,999', type: 'International', rating: '4.6 ★', people: '2+ People',
    itinerary: [
      'Day 1: Arrive Colombo — City sightseeing, Gangaramaya Temple',
      'Day 2: Sigiriya Rock Fortress (UNESCO), Dambulla Cave Temple',
      'Day 3: Kandy — Temple of the Tooth Relic, cultural dance performance',
      'Day 4: Nuwara Eliya tea plantation tour, Horton Plains',
      'Day 5: Mirissa — Whale watching (seasonal), Galle Fort (UNESCO)',
      'Day 6: Departure from Colombo/Mattala',
    ],
    inclusions: ['Hotel (5 nights)', 'Daily breakfast', 'AC cab all transfers', 'Whale watching tour', 'Sigiriya entry', 'Visa on arrival assistance'],
    exclusions: ['International flights', 'Lunch & Dinner', 'Kandy cultural show', 'Personal shopping'],
  },
  japan: {
    title: 'Japan — Land of the Rising Sun',
    img: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=760&q=80',
    imgAlt: 'Mount Fuji Japan cherry blossoms',
    duration: '8 Nights / 9 Days', price: '₹1,29,999', type: 'International', rating: '4.9 ★', people: '2+ People',
    itinerary: [
      'Days 1–3: Tokyo — Shibuya crossing, Senso-ji Temple, Akihabara, Tokyo Skytree, Harajuku',
      'Day 4: Mt. Fuji day trip — Fuji Five Lakes, Kawaguchiko',
      'Days 5–6: Kyoto — Fushimi Inari, Arashiyama Bamboo Grove, Kinkaku-ji (Golden Pavilion), geisha district Gion',
      'Day 7: Nara — Todai-ji Temple, friendly deer park, Osaka by evening',
      'Day 8: Osaka — Dotonbori street food, Osaka Castle, Kuromon Market',
      'Day 9: Departure from Osaka (Kansai Airport)',
    ],
    inclusions: ['4-star hotel (8 nights)', 'Daily breakfast', 'JR Rail Pass (7 days)', 'Airport transfers', 'Guided tours Tokyo & Kyoto', 'Japan Visa assistance'],
    exclusions: ['International flights', 'Lunch & Dinner', 'Mt. Fuji cable car', 'Personal shopping'],
  },
};



const filterBtns = document.querySelectorAll('[data-filter]');
const packageCards= document.querySelectorAll('[data-category]');
const noResults   = document.getElementById('noResults');

filterBtns.forEach(btn => {
  btn.addEventListener('click', function() {
    // Update active button
    filterBtns.forEach(b => b.classList.remove('active'));
    this.classList.add('active');

    const filter = this.dataset.filter;
    let visibleCount = 0;

    packageCards.forEach(card => {
      const category = card.dataset.category;
      const price    = parseInt(card.dataset.price, 10);

      let show = false;
      if (filter === 'all')            show = true;
      else if (filter === 'domestic')  show = category === 'domestic';
      else if (filter === 'international') show = category === 'international';
      else if (filter === 'budget')    show = price < 25000;
      else if (filter === 'premium')   show = price >= 25000;

      if (show) {
        card.style.display = '';
        card.style.animation = 'fadeUp 0.4s ease both';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    if (noResults) {
      noResults.style.display = visibleCount === 0 ? 'block' : 'none';
    }
  });
});



const modalBackdrop = document.getElementById('packageModal');

function openModal(id) {
  const pkg = packageData[id];
  if (!pkg || !modalBackdrop) return;

  // Populate modal
  document.getElementById('modalImgSrc').src = pkg.img;
  document.getElementById('modalImgSrc').alt = pkg.imgAlt;
  document.getElementById('modalTitle').textContent = pkg.title;
  document.getElementById('modalPrice').textContent = pkg.price;

  const bookBtn = document.getElementById('modal-book-now-btn');
  if (bookBtn) bookBtn.href = `checkout.html?pkg=${id}`;

  document.getElementById('modalMeta').innerHTML = `
    <div class="modal-meta-item">
      <span class="mlabel">Duration</span>
      <span class="mvalue">${pkg.duration}</span>
    </div>
    <div class="modal-meta-item">
      <span class="mlabel">Type</span>
      <span class="mvalue">${pkg.type}</span>
    </div>
    <div class="modal-meta-item">
      <span class="mlabel">Rating</span>
      <span class="mvalue" style="color:var(--gold)">${pkg.rating}</span>
    </div>
    <div class="modal-meta-item">
      <span class="mlabel">Group Size</span>
      <span class="mvalue">${pkg.people}</span>
    </div>
  `;

  const itineraryHtml = pkg.itinerary.map(day =>
    `<li><span class="check">📅</span> ${day}</li>`
  ).join('');

  const inclusionsHtml = pkg.inclusions.map(item =>
    `<li><span class="check">✓</span> ${item}</li>`
  ).join('');

  const exclusionsHtml = pkg.exclusions.map(item =>
    `<li><span class="cross">✕</span> ${item}</li>`
  ).join('');

  document.getElementById('modalContent').innerHTML = `
    <h3 class="modal-section-title">Itinerary</h3>
    <ul class="modal-list">${itineraryHtml}</ul>
    <h3 class="modal-section-title">Inclusions</h3>
    <ul class="modal-list">${inclusionsHtml}</ul>
    <h3 class="modal-section-title">Exclusions</h3>
    <ul class="modal-list">${exclusionsHtml}</ul>
  `;

  modalBackdrop.classList.add('open');
  document.body.style.overflow = 'hidden';

  // Focus management
  setTimeout(() => {
    const closeBtn = modalBackdrop.querySelector('.modal-close-btn');
    closeBtn?.focus();
  }, 300);
}

function closeModal() {
  if (!modalBackdrop) return;
  modalBackdrop.classList.remove('open');
  document.body.style.overflow = '';
}

// Expose globally for onclick attributes
window.openModal  = openModal;
window.closeModal = closeModal;

// Close on backdrop click
modalBackdrop?.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) closeModal();
});

// Close on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// Automatically update all package card 'Book Now' buttons to point to checkout.html?pkg=id
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.package-card[data-id]').forEach(card => {
    const id = card.dataset.id;
    const bookBtn = card.querySelector('a[href="contact.html"]');
    if (bookBtn) {
      bookBtn.href = `checkout.html?pkg=${id}`;
    }
  });
});
