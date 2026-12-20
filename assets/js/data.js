// Real Gates Bar-B-Q catalog data pulled from gatesbbq.com (WooCommerce Store API) on Dec 20, 2026.
window.GATES = window.GATES || {};
(function () {
  var IMG = '/assets/images/';
  var SAUCE_18 = ['Original', 'Sweet & Mild', 'Mild', 'Extra Hot'];
  var SEASONINGS = ['Original', 'Sweet & Mild', 'Hot & Spicy', 'Salad'];
  var P = [
    { slug: '2-pack-18-oz-sauce', name: '2 Pack of 18 oz Sauce', price: 20.00, images: ['p-2pack-sauce.webp', 'p-18-original.webp', 'p-18-extrahot.webp', 'p-18-mild.webp'],
      cats: ['sauces', 'gifts'], badge: 'Shipping included', code: '2PackFreeShip', best: 1,
      tagline: 'Mix-n-match flavors. Pick 2 bottles of 18 oz Gates Bar-B-Q Sauce.',
      desc: 'Our great sauce, two 18 oz bottles, and you pick the flavors you want. Shipping is included when you use code 2PackFreeShip.',
      mix: { total: 2, groups: [{ label: '18 oz BBQ Sauce', options: SAUCE_18 }] },
      details: { Weight: '2.67 lbs', Dimensions: '9.25 x 7.25 x 3.25 in', 'Choose Flavors': 'Original, Extra Hot, Sweet & Mild, Mild' } },
    { slug: '2-pack-18-oz-sauce-seasoning', name: '2 Pack of 18 oz Sauce & Seasoning', price: 20.00, images: ['p-2pack-sauce-seasoning.webp'],
      cats: ['sauces', 'rubs', 'gifts'], badge: 'Shipping included', code: '2PackFreeShip', best: 2,
      tagline: 'Pick one 18 oz sauce and one seasoning. Any flavor.',
      desc: 'One 18 oz bottle of Gates Bar-B-Q Sauce plus one canister of Gates Seasoning. Shipping is included when you use code 2PackFreeShip.',
      mix: { total: 2, groups: [{ label: '18 oz BBQ Sauce', options: SAUCE_18 }, { label: 'Gates Seasoning', options: SEASONINGS }] },
      details: {} },
    { slug: '2-pack-seasoning', name: '2 Pack of Seasoning', price: 20.00, images: ['p-2pack-seasoning.webp'],
      cats: ['rubs', 'gifts'], badge: 'Shipping included', code: '2PackFreeShip',
      tagline: 'Mix-n-match flavors. Pick 2 canisters of Gates Seasoning.',
      desc: 'Two canisters of Gates Seasoning, and you pick the flavors. Shipping is included when you use code 2PackFreeShip.',
      mix: { total: 2, groups: [{ label: 'Gates Seasoning', options: SEASONINGS }] },
      details: { Weight: '1.17 lbs', Dimensions: '9.25 x 7.25 x 3.25 in' } },
    { slug: 'combo-pack-2-18oz-bbq-sauce-1-seasoning-flavor-of-choice-custom-select', name: 'Combo Pack: 2 x 18 oz Sauce & 1 Seasoning', price: 28.00, images: ['p-combo.webp', 'p-combo-2.webp'],
      cats: ['gifts', 'sauces', 'rubs'], badge: 'Free shipping', code: 'bbq28', best: 3,
      tagline: 'Choose 3 total items: 2 bottles of 18 oz sauce plus 1 seasoning.',
      desc: 'Combo Pack. Choose 3 total items: 2 bottles of 18 oz barbecue sauce plus 1 container of seasoning of your choice. Shipping included with code bbq28.',
      mix: { total: 3, groups: [{ label: '18 oz BBQ Sauce', options: SAUCE_18 }, { label: 'Gates Seasoning', options: SEASONINGS }] },
      details: {} },
    { slug: 'gift-pack-3-18oz-bbq-sauce', name: 'Gift Pack: 18 oz BBQ Sauce, Case of 3', price: 16.37, images: ['p-giftpack3.webp'],
      cats: ['gifts', 'sauces'], best: 4,
      tagline: 'Pick any combo of 3 flavors.',
      desc: 'A gift pack carrying three 18 oz bottles of Gates favorites: "Classic" Original, Extra Hot, and Sweet and Mild barbecue sauces. Pick any combo of 3 flavors.',
      mix: { total: 3, groups: [{ label: '18 oz BBQ Sauce', options: SAUCE_18 }] },
      details: { Weight: '5 lbs', Dimensions: '14 x 10 x 8 in' } },
    { slug: 'holiday_gift_basket', name: 'Gates BBQ Holiday Gift Basket', price: 35.99, images: ['p-holiday.webp'],
      cats: ['gifts'], badge: 'Holiday',
      tagline: 'Gates BBQ Holiday Gift Basket with Sauces & Seasonings',
      desc: 'The Gates BBQ gift box includes: 2 (8 oz) bottles of Gates BBQ Sauce, 1 Sweet & Mild and 1 Original Classic, 1 canister of Gates Original Classic Seasoning, 1 canister of Gates Salad Seasoning, and 1 utensil set: fork, spoon, and tongs.',
      details: {} },
    { slug: '18-oz-bbq-sauce-original', name: '18 oz BBQ Sauce, Original', price: 3.45, images: ['p-18-original.webp'], cats: ['sauces'], tagline: 'Gates Original Bar-B-Q Sauce. 18 oz.', desc: 'Gates Original Bar-B-Q Sauce in the 18 oz bottle.', details: {} },
    { slug: '18-oz-bbq-sauce-sweet-mild', name: '18 oz BBQ Sauce, Sweet & Mild', price: 3.45, images: ['p-sweetmild-28.webp'], cats: ['sauces'], tagline: 'Gates Sweet & Mild Bar-B-Q Sauce. 18 oz.', desc: 'Gates Sweet & Mild Bar-B-Q Sauce in the 18 oz bottle.', details: {} },
    { slug: '18-oz-bbq-sauce-mild', name: '18 oz BBQ Sauce, Mild', price: 3.45, images: ['p-18-mild.webp'], cats: ['sauces'], tagline: 'Gates Mild Bar-B-Q Sauce. 18 oz.', desc: 'Gates Mild Bar-B-Q Sauce in the 18 oz bottle.', details: {} },
    { slug: '18-oz-bbq-sauce-extra-hot', name: '18 oz BBQ Sauce, Extra Hot', price: 3.45, images: ['p-18-extrahot.webp'], cats: ['sauces'], tagline: 'Gates Extra Hot Bar-B-Q Sauce. 18 oz.', desc: 'Gates Extra Hot Bar-B-Q Sauce in the 18 oz bottle.', details: {} },
    { slug: '28-oz-bbq-sauce-original', name: '28 oz BBQ Sauce, Original', price: 4.45, images: ['p-28-original.webp'], cats: ['sauces'], tagline: 'Gates Original Bar-B-Q Sauce. 28 oz.', desc: 'Gates Original Bar-B-Q Sauce in the 28 oz bottle.', details: {} },
    { slug: '28-oz-bbq-sauce-sweet-mild', name: '28 oz BBQ Sauce, Sweet & Mild', price: 4.45, images: ['p-28-sweetmild.webp'], cats: ['sauces'], tagline: 'Gates Sweet & Mild Bar-B-Q Sauce. 28 oz.', desc: 'Gates Sweet & Mild Bar-B-Q Sauce in the 28 oz bottle.', details: {} },
    { slug: '28-oz-bbq-sauce-extra-hot', name: '28 oz BBQ Sauce, Extra Hot', price: 4.45, images: ['p-28-extrahot.webp'], cats: ['sauces'], tagline: 'Gates Extra Hot Bar-B-Q Sauce. 28 oz.', desc: 'Gates Extra Hot Bar-B-Q Sauce in the 28 oz bottle.', details: {} },
    { slug: '8-oz-bbq-sauce-original', name: '8 oz BBQ Sauce, Original', price: 2.10, images: ['p-8-original.webp'], cats: ['sauces'], tagline: '8 oz BBQ Sauce, Original flavor.', desc: 'Gates Original Bar-B-Q Sauce in the 8 oz bottle.', details: {} },
    { slug: '8-oz-bbq-sauce-sweet-mild', name: '8 oz BBQ Sauce, Sweet & Mild', price: 2.10, images: ['p-8-sweetmild.webp'], cats: ['sauces'], tagline: '8 oz BBQ Sauce, Sweet & Mild flavor.', desc: 'Gates Sweet & Mild Bar-B-Q Sauce in the 8 oz bottle.', details: {} },
    { slug: '8-oz-bbq-sauce-extra-hot', name: '8 oz BBQ Sauce, Extra Hot', price: 2.10, images: ['p-8-extrahot.webp'], cats: ['sauces'], tagline: '8 oz BBQ Sauce, Extra Hot flavor.', desc: 'Gates Extra Hot Bar-B-Q Sauce in the 8 oz bottle.', details: {} },
    { slug: 'gates-seasoning-original', name: 'Gates Seasoning, Original', price: 4.15, images: ['p-seasoning-original.webp'], cats: ['rubs'], tagline: 'Gates Seasoning, Original.', desc: 'Gates Original Seasoning for ribs, chicken, beef and more.', details: {} },
    { slug: 'gates-seasoning-sweet-mild', name: 'Gates Seasoning, Sweet & Mild', price: 4.15, images: ['p-seasoning-sweet.webp'], cats: ['rubs'], tagline: 'Gates Seasoning, Sweet & Mild.', desc: 'Gates Sweet & Mild Seasoning.', details: {} },
    { slug: 'gates-seasoning-hot-spicy', name: 'Gates Seasoning, Hot & Spicy', price: 4.15, images: ['p-seasoning-hot.webp'], cats: ['rubs'], tagline: 'Gates Seasoning, Hot & Spicy.', desc: 'Gates Hot & Spicy Seasoning.', details: {} },
    { slug: 'gates-seasoning-salad', name: 'Gates Seasoning, Salad', price: 4.15, images: ['p-seasoning-salad.webp'], cats: ['rubs'], tagline: 'Gates Seasoning, Salad.', desc: 'Gates Salad Seasoning.', details: {} },
    { slug: '18-oz-bbq-sauce-case', name: '18 oz BBQ Sauce, Case of 12', price: 44.19, images: ['p-case-18.webp'], cats: ['sauces', 'gifts'],
      tagline: 'Mix-n-match flavors. 12 bottles of 18 oz Gates sauce.', desc: 'Our great sauce by the case: 12 bottles of 18 oz Gates Bar-B-Q Sauce. We let you pick which sauces go in the case.',
      mix: { total: 12, groups: [{ label: '18 oz BBQ Sauce', options: SAUCE_18 }] }, details: {} },
    { slug: '8-oz-bbq-sauce-case', name: '8 oz BBQ Sauce, Case of 12', price: 28.22, images: ['p-case-8.webp'], cats: ['sauces', 'gifts'],
      tagline: 'Mix-n-match flavors. 12 bottles of 8 oz Gates sauce.', desc: 'Our great sauce by the case: 12 bottles of 8 oz Gates Bar-B-Q Sauce. We let you pick which sauces go in the case.',
      mix: { total: 12, groups: [{ label: '8 oz BBQ Sauce', options: ['Original', 'Sweet & Mild', 'Extra Hot'] }] }, details: {} },
    { slug: '40-oz-classic-only-bbq-sauce-case', name: '40 oz BBQ Sauce, Case of 12', price: 81.60, images: ['p-case-40.webp'], cats: ['sauces'],
      tagline: 'Case of 12. Original Classic flavor only.', desc: 'Case of 12 bottles of 40 oz Gates Bar-B-Q Sauce, available in Original Classic flavor only.', details: {} },
    { slug: 'gates-seasonings', name: 'Gates Seasonings, Case of 12', price: 54.81, images: ['p-seasonings-case.webp'], cats: ['rubs', 'gifts'],
      tagline: 'Mix-n-match. 12 canisters of Gates Seasoning.', desc: 'Mix-n-match our great seasonings: 12 canisters of barbecue seasoning. Choose between Original, Spicy & Hot, or Mild & Sweet.',
      mix: { total: 12, groups: [{ label: 'Gates Seasoning', options: SEASONINGS }] }, details: {} },
    { slug: 't-shirts', name: 'Gates T-Shirts', price: 19.50, images: ['p-shirt.webp', 'p-shirt-2.webp', 'p-shirt-3.webp'], cats: ['merch'],
      tagline: 'Comes in White, Red, or Black. Sizes S to XXXL.', desc: 'Get your Gates Bar-B-Q T-Shirt today! Comes in White, Red, or Black. Available in Small, Medium, Large, X-Large, XX-Large, and XXX-Large.',
      variants: [{ name: 'Color', options: ['White', 'Red', 'Black'], swatch: true }, { name: 'Size', options: ['S', 'M', 'L', 'XL', 'XXL', 'XXXL'] }], details: {} },
    { slug: 'gates-bar-b-q-hat', name: 'Gates Bar-B-Q Hat', price: 25.00, images: ['p-hat.webp', 'p-hat-2.webp', 'p-hat-3.webp'], cats: ['merch'],
      tagline: 'Adjustable. One size fits all.', desc: 'Gates Bar-B-Q Hat. Adjustable. One size fits all.', details: {} },
    { slug: 'gates-crewneck-sweatshirt-2', name: 'Gates Crewneck Sweatshirt', price: 30.00, images: ['p-sweatshirt.webp', 'p-sweatshirt-2.webp'], cats: ['merch'],
      tagline: 'Black crewneck sweatshirt, Small to XX-Large.', desc: 'Black Crewneck Sweatshirt available in Small, Medium, Large, Extra Large, XX Large.',
      variants: [{ name: 'Color', options: ['Black'], swatch: true }, { name: 'Size', options: ['Small', 'Medium', 'Large', 'Extra-Large', 'XX-Large'] }], details: {} },
    { slug: 'gates-crewneck-sweatshirt', name: 'New Gates Struttin\u2019 Man Crewneck Sweatshirt', price: 35.00, images: ['p-struttin-sweatshirt.webp'], cats: ['merch'],
      tagline: 'Gray crewneck with the Struttin\u2019 Man.', desc: 'New Gates Struttin\u2019 Man Crewneck Sweatshirt.',
      variants: [{ name: 'Color', options: ['Gray'], swatch: true }, { name: 'Size', options: ['Small', 'Medium', 'Large', 'XL', 'XXL'] }], details: {} },
    { slug: 'gates-bbq-gift-cards-for-restaurant-use-only-2', name: 'Gates BBQ Gift Card', price: 5.00, priceLabel: '$5 to $100', images: ['p-giftcard.webp'], cats: ['gifts'],
      tagline: 'Gift cards from $5 to $100. Restaurant use only.',
      desc: 'Gift cards available from $5 to $100. Gift card must be used at a restaurant location and cannot be redeemed online. If you wish this gift card to be sent to an address other than your billing address, please include the name, address, and phone number of the recipient in the shipping section before check-out. All cards are mailed via United States Post Office.',
      variants: [{ name: 'Amount', options: ['$5','$10','$15','$20','$25','$30','$35','$40','$45','$50','$55','$60','$65','$70','$75','$80','$85','$90','$95','$100'], priceFromOption: true }], details: {} }
  ];
  P.forEach(function (p) { p.images = p.images.map(function (i) { return IMG + i; }); p.url = p.slug === '2-pack-18-oz-sauce' ? '/product/2-pack-18-oz-sauce/' : '/product/?slug=' + encodeURIComponent(p.slug); });
  window.GATES.products = P;
  window.GATES.bySlug = function (s) { for (var i = 0; i < P.length; i++) if (P[i].slug === s) return P[i]; return null; };
  window.GATES.IMG = IMG;

  // Real Google reviews. Quotes are verbatim. Sources: Restaurantji and Restaurant Guru, which label each review "on Google".
  window.GATES.reviews = [
    { name: 'Adrian Hall', when: 'November 2026', stars: 5, loc: 'Emanuel Cleaver II Blvd', text: 'I could immediately tell what type of wood they use. The food was amazing. Sometimes going to a place this legendary is a disappointment but this place did not let me down. I got a plate and the portions were enough for the wife and I to eat and still have a leftover sandwich worth. Everyone in our group loved the food.' },
    { name: 'SJ G', when: 'October 2026', stars: 5, loc: 'Emanuel Cleaver II Blvd', text: "Might be the best BBQ I've ever had" },
    { name: 'Diana Thomas', when: 'November 2026', stars: 5, loc: 'Emanuel Cleaver II Blvd', text: 'Always good, #1 request from outta towners. Always have had to bring some back to Springfield!' },
    { name: 'Joe Johnson', when: 'October 2026', stars: 5, loc: 'Emanuel Cleaver II Blvd', text: "When you first open the door, you are slapped in the face with that beautiful, delicious smoke. [...] The sweet is just the right amount of sweetness, original has a barbecue flavor that is just what you think of when you want barbecue sauce. The hot brings just enough heat to fire your tongue, but not too hot to ruin the food. [...] All in all, if you're looking for barbecue in KC, look no further than Gates Bar-B-Q! It will not disappoint!" },
    { name: 'Dorothy Nelson', when: 'about a month ago', stars: 5, loc: 'Brooklyn Ave', text: 'Unique sauce, quite different from anything I ever tasted but good. Excellent customer service! Huge portions, yummy potato salad, Ice cold Coke to wash it all down!' },
    { name: 'Desirai Carter', when: 'October 2026', stars: 5, loc: 'Emanuel Cleaver II Blvd', text: 'Ms. Jasper is going to get you right. Hi! May I help you. The bar is great, you can always see the Gates owner and his family at this location.' },
    { name: 'jake edge', when: 'about 3 months ago', stars: null, loc: 'Main St', text: 'Gates is also in my top 5 rotation of the KCMO BBQ to do list. The smoking of meats can be detected a mile away. The flavor and sauce have been around this city since mafia days. Great for a sit down lunch or take out dinner.' },
    { name: 'Patricio Rodriguez', when: 'November 2026', stars: 5, loc: 'Independence, E US Hwy 40', text: 'I live in Washington state and back in 2001 I was in Kansas City for police training. For lunch someone brought some Gates BBQ and it was good. Today 25 years later I an in Kansas city just to try Gates BBq. This place is great. Friendly staff good food and very clean place. [...] I strongly recommend this place if you are in Kansas city.' },
    { name: 'Douglas White', when: 'October 2026', stars: 5, loc: 'Emanuel Cleaver II Blvd', text: 'I did not get the rude staff experience that I heard about. I spent a week in Texas prior to visiting Gates and I can honestly say Gates was the best barbeque I had all that week' },
    { name: 'William Halter', when: 'September 2026', stars: 5, loc: 'Independence, E US Hwy 40', text: 'Wonderful KC barbecue as always. Jefferson the manager was very genuine and nice guy!' }
  ];

  // Real YouTube comments from creator review videos about Gates Bar-B-Q (verbatim).
  window.GATES.ugc = [
    { name: '@KevinBrown-p6i', src: 'YouTube comment on "Demetria Eats: Gates BBQ in Kansas City"', text: "I've lived all my 57 years in or near KC, and I'm a BBQ Snob.  Gates was, is and will always be my #1, out of more than 100 BBQ joints here." },
    { name: '@mosdagoat9216', src: 'YouTube comment on "Kansas City or Texas BBQ? Gates BBQ HONEST review!"', text: 'As a Kansas City native, our BBQ is made to be eaten with the sauce. We are big on our sauces. That being said, Gates has the best sauces in town' },
    { name: '@waterdawg08', src: 'YouTube comment on "Demetria Eats: Gates BBQ in Kansas City"', text: 'I lived in kc for 11 years. Left in 2006. And ive been having gates bbq sauce shipped every since 2016. I live in  michigan, currently, but also lived in a few other states. and i ordered the sauce everywhere lve  lived.' },
    { name: '@obibruhkenobi_84', src: 'YouTube comment on "Kansas City or Texas BBQ? Gates BBQ HONEST review!"', text: 'Gates is my all time favorite BBQ place. I miss it so damn much and yes those pickles are like that!' }
  ];

  window.GATES.videos = [
    { id: 'CqntsTVjTlE', kind: 'short', thumb: IMG + 'video-sjohnson-short.webp', title: 'Kansas City or Texas BBQ? Gates BBQ HONEST review!', channel: 'SJohnsonVoiceOvers', meta: '515K views' },
    { id: 'atkFrEsOGZk', kind: 'wide', thumb: IMG + 'video-demetria.webp', title: 'Demetria Eats: Gates BBQ in Kansas City: BEST Sauce, Brisket Sandwich, delicious sides + more!', channel: 'Demetria Obilor', meta: '61K views' },
    { id: 'nlmoh6NbFY0', kind: 'wide', thumb: IMG + 'video-darius.webp', title: "Here's Everything I Ate At Gates BBQ in Kansas City", channel: 'Darius Cooks', meta: '19K views' },
    { id: '9wLJiNbnP_I', kind: 'short', thumb: IMG + 'video-purplehippo-short.webp', title: 'Gates Bar-B-Q Burnt End Review', channel: 'Purple Hippo Cinema', meta: 'YouTube Short' }
  ];

  // Ratings from Google Maps (PlacesSearch), Dec 2026. Hours: Google Maps for the 4 KC metro spots, gatesbbq.com for Leawood.
  window.GATES.locations = [
    { name: 'Gates on Main St.', addr: '3205 Main St, Kansas City, MO 64111', phone: '(816) 753-0828', rating: 4.0, count: '4,273', img: IMG + 'loc-main.webp', hours: ['Mon to Thu: 11 AM to 10 PM', 'Fri and Sat: 11 AM to 12 AM', 'Sun: 11 AM to 10 PM'] },
    { name: 'Gates on Brooklyn Ave.', addr: '1221 Brooklyn Ave, Kansas City, MO 64127', phone: '(816) 483-3880', rating: 4.1, count: '4,342', img: IMG + 'loc-brooklyn.webp', hours: ['Mon to Thu: 11 AM to 11 PM', 'Fri and Sat: 11 AM to 12 AM', 'Sun: 11 AM to 10 PM'], note: 'Chili, chili with beans, and chili cheese fries on the menu here.' },
    { name: 'Gates on Emanuel Cleaver II Blvd.', addr: '1325 Emanuel Cleaver II Blvd, Kansas City, MO 64110', phone: '(816) 531-7522', rating: 4.1, count: '4,737', img: IMG + 'loc-cleaver.webp', hours: ['Sun to Thu: 11 AM to 11 PM', 'Fri and Sat: 11 AM to 12 AM'] },
    { name: 'Gates on East 40 Hwy.', addr: '10440 E US Hwy 40, Independence, MO 64055', phone: '(816) 353-5880', rating: 4.0, count: '3,930', img: IMG + 'loc-independence.webp', hours: ['Mon to Thu: 11 AM to 10 PM', 'Fri and Sat: 11 AM to 11 PM', 'Sun: 11 AM to 9 PM'], note: 'Private dining rooms available.' },
    { name: 'Gates on State Line', addr: '2001 W 103rd Terrace, Leawood, KS 66206', phone: '(913) 383-1752', rating: null, count: null, img: IMG + 'loc-stateline.webp', hours: ['Sun to Thu: 11 AM to 9 PM', 'Fri and Sat: 11 AM to 11 PM'] }
  ];
})();
