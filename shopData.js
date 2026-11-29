// I EXTRACTED THESE INFORMATION FROM PHANTOM CONSOLE
const shopData = [
  {
    name: [
      "travel stipend to phantom",
      "covers flights, visas, and more, to get you to philadelphia! (1 hour = $8.5 USD)",
      "buy",
      "for",
      "10",
      "fragments",
      "about 1h of work",
    ],
    details:
      "covers flights, visas, and more, to get you to philadelphia! (1 hour = $8.5 USD) | buy | for | 10 | fragments | about 1h of work",
    image:
      "https://cdn.hackclub.com/019db788-3d2d-75f9-a939-c9ce618dc449/image.png",
  },
  {
    name: [
      "chrome web store license",
      "go publish that extension!",
      "buy",
      "for",
      "10",
      "fragments",
      "about 1h of work",
    ],
    details:
      "go publish that extension! | buy | for | 10 | fragments | about 1h of work",
    image:
      "https://cdn.hackclub.com/01a129a0-12a1-7cdd-99da-292ce61163fd/chrome-web-store.png",
  },
  {
    name: [
      "hardware grant",
      "five dollars towards stuff for your hardware projects! stack as many as you need.",
      "buy",
      "for",
      "10",
      "fragments",
      "about 1h of work",
    ],
    details:
      "five dollars towards stuff for your hardware projects! stack as many as you need. | buy | for | 10 | fragments | about 1h of work",
    image:
      "https://cdn.hackclub.com/01a0a876-352a-7dd9-84a6-69ae8f43dda7/hardware-grant.png",
  },
  {
    name: [
      "random pack of stickers",
      "5 random hack club stickers, mailed to you! could include a phantom sticker or two.",
      "buy",
      "for",
      "10",
      "fragments",
      "about 1h of work",
    ],
    details:
      "5 random hack club stickers, mailed to you! could include a phantom sticker or two. | buy | for | 10 | fragments | about 1h of work",
    image:
      "https://cdn.hackclub.com/01a05e1b-d96a-78d7-ad99-cddb75e19000/pile_of_stickers.png",
  },
  {
    name: [
      "3d printing credits",
      "$10 grant for all things 3d printing! 3d printers, filament, and more!",
      "buy",
      "for",
      "20",
      "fragments",
      "about 2h of work",
    ],
    details:
      "$10 grant for all things 3d printing! 3d printers, filament, and more! | buy | for | 20 | fragments | about 2h of work",
    image:
      "https://cdn.hackclub.com/01a0a876-4466-78e6-96e3-8e4033375f33/print3d.png",
  },
  {
    name: [
      "ai credits",
      "$10 worth of ai credits! you better not submit ai projects though",
      "buy",
      "for",
      "20",
      "fragments",
      "about 2h of work",
    ],
    details:
      "$10 worth of ai credits! you better not submit ai projects though | buy | for | 20 | fragments | about 2h of work",
    image:
      "https://cdn.hackclub.com/01a0bc20-7c58-7231-a1ac-49a2fbc42130/image.png",
  },
  {
    name: [
      "free domain",
      "a $10 grant to register any domain! host your dream website (or ai slop)",
      "buy",
      "for",
      "20",
      "fragments",
      "about 2h of work",
    ],
    details:
      "a $10 grant to register any domain! host your dream website (or ai slop) | buy | for | 20 | fragments | about 2h of work",
    image:
      "https://cdn.hackclub.com/01a0a876-3119-74bd-aa58-35e46f360b7a/domain.png",
  },
  {
    name: [
      "hosting credits",
      "$10 for server hosting! now your (hopefully) amazing projects can see the light of day!",
      "buy",
      "for",
      "20",
      "fragments",
      "about 2h of work",
    ],
    details:
      "$10 for server hosting! now your (hopefully) amazing projects can see the light of day! | buy | for | 20 | fragments | about 2h of work",
    image:
      "https://cdn.hackclub.com/01a19035-b9bc-7c68-8c1d-5da01ef5e342/hosting-credits.png",
  },
  {
    name: [
      "aseprite license",
      "i was never that good at pixel art. hope you are, though!",
      "buy",
      "for",
      "40",
      "fragments",
      "about 4h of work",
    ],
    details:
      "i was never that good at pixel art. hope you are, though! | buy | for | 40 | fragments | about 4h of work",
    image:
      "https://cdn.hackclub.com/01a1cc16-35aa-7ff0-82e8-7fc91b41ef9b/image.png",
  },
  {
    name: [
      "balatro",
      "shoutout localthunk for inspiring gambling addictions early",
      "buy",
      "for",
      "40",
      "fragments",
      "about 4h of work",
    ],
    details:
      "shoutout localthunk for inspiring gambling addictions early | buy | for | 40 | fragments | about 4h of work",
    image:
      "https://upload.wikimedia.org/wikipedia/en/8/89/Balatro_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
  },
  {
    name: [
      "blåhaj",
      "your own personal shonk friend! both sizes available.",
      "buy from",
      "40",
      "fragments",
      "from about 4h of work",
    ],
    details:
      "your own personal shonk friend! both sizes available. | buy from | 40 | fragments | from about 4h of work",
    image:
      "https://cdn.hackclub.com/01a0c4e1-4cef-7cde-94de-81bda0812134/image-removebg-preview%20(7).png",
  },
  {
    name: [
      "cat receipt printer",
      "prints receipts! meows not included - bring your own.",
      "buy",
      "for",
      "40",
      "fragments",
      "about 4h of work",
    ],
    details:
      "prints receipts! meows not included - bring your own. | buy | for | 40 | fragments | about 4h of work",
    image:
      "https://cdn.hackclub.com/01a136ad-00d6-7bb1-a69f-43ab7ab803bf/image-removebg-preview%20(9)%20(1).png",
  },
  {
    name: [
      "hack club microSD card",
      "hack club themed 64gb microSD... pretty peak right?",
      "buy",
      "for",
      "40",
      "fragments",
      "about 4h of work",
    ],
    details:
      "hack club themed 64gb microSD... pretty peak right? | buy | for | 40 | fragments | about 4h of work",
    image:
      "https://cdn.hackclub.com/01a19035-b6a8-70b4-b3b7-8353092ef7b3/hack-club-microsd-64gb.png",
  },
  {
    name: [
      "hack club pin",
      "rep hack club anywhere a pin can be worn! just hope it doesn't fall off.",
      "buy",
      "for",
      "40",
      "fragments",
      "about 4h of work",
    ],
    details:
      "rep hack club anywhere a pin can be worn! just hope it doesn't fall off. | buy | for | 40 | fragments | about 4h of work",
    image:
      "https://cdn.hackclub.com/01a0faab-f164-7616-a205-f901dd9c2d2b/Flavortown%20Shop%20Image%20(1).webp",
  },
  {
    name: [
      "nintendo eshop gift card",
      "$10 for games on the nintendo eshop!",
      "buy",
      "for",
      "40",
      "fragments",
      "about 4h of work",
    ],
    details:
      "$10 for games on the nintendo eshop! | buy | for | 40 | fragments | about 4h of work",
    image:
      "https://cdn.hackclub.com/01a1f5cc-d48c-7fd5-bf87-183f0cb4f83a/eshop-gift-card-800.png",
  },
  {
    name: [
      "steam/gog gift card",
      "$10 for video games on steam or gog.com! no, you can't use this on any other website.",
      "buy",
      "for",
      "40",
      "fragments",
      "about 4h of work",
    ],
    details:
      "$10 for video games on steam or gog.com! no, you can't use this on any other website. | buy | for | 40 | fragments | about 4h of work",
    image:
      "https://cdn.hackclub.com/019e1eff-862b-7ebf-868b-7ed5ac4fd3cf/image.png",
  },
  {
    name: [
      "blue Prince",
      "−46%",
      "off",
      "blue prince",
      "a roguelike escape room... might be relevant",
      "buy",
      "for",
      "80",
      "43",
      "fragments",
      "about 4.3h of work",
    ],
    details:
      "−46% | off | blue prince | a roguelike escape room... might be relevant | buy | for | 80 | 43 | fragments | about 4.3h of work",
    image:
      "https://cdn.hackclub.com/01a0d4bc-b05a-7f7e-b94d-644b41ea7e17/blue_prince.jpg",
  },
  {
    name: [
      "airtag",
      "−20%",
      "off",
      "airtag",
      "never lose your keys again! (or at least just find them faster)",
      "buy from",
      "60",
      "48",
      "fragments",
      "from about 4.8h of work",
    ],
    details:
      "−20% | off | airtag | never lose your keys again! (or at least just find them faster) | buy from | 60 | 48 | fragments | from about 4.8h of work",
    image:
      "https://cdn.hackclub.com/01a1f5c3-8b69-795a-a1fd-d7d71623e13c/airtag-1pack.png",
  },
  {
    name: [
      "cheese grater",
      "an homage to a battle well fought.",
      "buy",
      "for",
      "50",
      "fragments",
      "about 5h of work",
    ],
    details:
      "an homage to a battle well fought. | buy | for | 50 | fragments | about 5h of work",
    image:
      "https://cdn.hackclub.com/01a0f055-fa30-7538-8a3e-7f12c2725515/cheese_grater-removebg-preview.png",
  },
  {
    name: [
      "google play license grant",
      "grant for the $25 fee to put your app on the play store. go ship it!",
      "buy",
      "for",
      "50",
      "fragments",
      "about 5h of work",
    ],
    details:
      "grant for the $25 fee to put your app on the play store. go ship it! | buy | for | 50 | fragments | about 5h of work",
    image:
      "https://cdn.hackclub.com/01a19046-59b1-7855-a357-da23cdf8d514/google-play.png",
  },
  {
    name: [
      "raspberry pi zero 2 w",
      "host your discord bot and appease your kittens! or... something",
      "buy",
      "for",
      "50",
      "fragments",
      "about 5h of work",
    ],
    details:
      "host your discord bot and appease your kittens! or... something | buy | for | 50 | fragments | about 5h of work",
    image:
      "https://cdn.hackclub.com/01a0faba-6a2f-7315-9724-eb8f84105d5c/image.png",
  },
  {
    name: [
      "chants of sennaar",
      "one of sana's favorite games - and a very good puzzle adventure! you could train for phantom?",
      "buy",
      "for",
      "60",
      "fragments",
      "about 6h of work",
    ],
    details:
      "one of sana's favorite games - and a very good puzzle adventure! you could train for phantom? | buy | for | 60 | fragments | about 6h of work",
    image:
      "https://cdn.hackclub.com/01a0c1b1-d6f9-70b0-a859-ca17ef2a6d24/image.png",
  },
  {
    name: [
      "minecraft",
      "the iconic block game you know and love! what? no, not tetris!",
      "buy",
      "for",
      "60",
      "fragments",
      "about 6h of work",
    ],
    details:
      "the iconic block game you know and love! what? no, not tetris! | buy | for | 60 | fragments | about 6h of work",
    image:
      "https://cdn.hackclub.com/019f6358-5043-7362-b9cb-8eeb7023dcac/Hero-Image_Vanilla_Standard_1200x675_OV.jpg",
  },
  {
    name: [
      "the phantom of the opera",
      'your very own copy of the "phaAaaaaAAaaaAaaaaAaantom of the opera" by gaston leroux',
      "buy",
      "for",
      "60",
      "fragments",
      "about 6h of work",
    ],
    details:
      'your very own copy of the "phaAaaaaAAaaaAaaaaAaantom of the opera" by gaston leroux | buy | for | 60 | fragments | about 6h of work',
    image:
      "https://user-cdn.hackclub-assets.com/01a0b556-d085-750c-83ba-1047a8b13cb3/untitled_design__1_.png",
  },
  {
    name: [
      "cmf buds pro 2",
      "−30%",
      "off",
      "cmf buds pro 2",
      "these are actually crazy good earbuds for the price",
      "buy",
      "for",
      "100",
      "70",
      "fragments",
      "about 7h of work",
    ],
    details:
      "−30% | off | cmf buds pro 2 | these are actually crazy good earbuds for the price | buy | for | 100 | 70 | fragments | about 7h of work",
    image:
      "https://cdn.hackclub.com/01a1411f-8c2c-79be-8ee6-7c284c964cac/cmf-buds-pro-2-blue.png",
  },
  {
    name: [
      "github frisbee",
      "follow in mkbhd's footsteps (yeah, he was a frisbee player!)",
      "buy",
      "for",
      "70",
      "fragments",
      "about 7h of work",
    ],
    details:
      "follow in mkbhd's footsteps (yeah, he was a frisbee player!) | buy | for | 70 | fragments | about 7h of work",
    image:
      "https://cdn.hackclub.com/01a0faa8-f9f1-7fc4-9bab-cde73e2f379c/5485CD5C-5A5E-4DEB-6F0F-AFB0385F4EE8_240612.webp",
  },
  {
    name: [
      "hades",
      "one of stelle & sana's favorite games! an action-packed roguelike where you literally fight through hell",
      "buy",
      "for",
      "70",
      "fragments",
      "about 7h of work",
    ],
    details:
      "one of stelle & sana's favorite games! an action-packed roguelike where you literally fight through hell | buy | for | 70 | fragments | about 7h of work",
    image:
      "https://cdn.hackclub.com/01a0c1bb-822b-7e59-b8a7-ff1dd82d7e8a/image.png",
  },
  {
    name: [
      "hack club socks",
      "so your toes can be just as hacker as you are. one size fits all!",
      "buy",
      "for",
      "80",
      "fragments",
      "about 8h of work",
    ],
    details:
      "so your toes can be just as hacker as you are. one size fits all! | buy | for | 80 | fragments | about 8h of work",
    image:
      "https://cdn.hackclub.com/01a0a876-46d5-7947-9402-4125d1b1bc88/socks.png",
  },
  {
    name: [
      "hades 2",
      "the sequel to hades, and an even more elaborate action roguelike with an incredible story!",
      "buy",
      "for",
      "80",
      "fragments",
      "about 8h of work",
    ],
    details:
      "the sequel to hades, and an even more elaborate action roguelike with an incredible story! | buy | for | 80 | fragments | about 8h of work",
    image:
      "https://cdn.hackclub.com/01a0c1c2-0cf4-7065-a884-164e2c6e1ad3/image.png",
  },
  {
    name: [
      "pinecil",
      "soldering iron that's portable, usb-c, and solves all your problems!*",
      "*doesn't actually solve all of your problems. not enforceable by fulfillment bounty.",
      "buy",
      "for",
      "80",
      "fragments",
      "about 8h of work",
    ],
    details:
      "soldering iron that's portable, usb-c, and solves all your problems!* | *doesn't actually solve all of your problems. not enforceable by fulfillment bounty. | buy | for | 80 | fragments | about 8h of work",
    image:
      "https://cdn.hackclub.com/01a0fab8-5c89-7d93-a881-9818a50ec03d/image.png",
  },
  {
    name: [
      "unbeatable",
      "silly rhythm game with an amazing artstyle!!",
      "buy",
      "for",
      "80",
      "fragments",
      "about 8h of work",
    ],
    details:
      "silly rhythm game with an amazing artstyle!! | buy | for | 80 | fragments | about 8h of work",
    image:
      "https://cdn.hackclub.com/01a0d4a1-36ce-7be3-be9d-0dcfc0d21cba/unbeatable.jpg",
  },
  {
    name: [
      "fiio snowsky echo nano",
      "a small, cute, and lossless music player.",
      "buy",
      "for",
      "100",
      "fragments",
      "about 10h of work",
    ],
    details:
      "a small, cute, and lossless music player. | buy | for | 100 | fragments | about 10h of work",
    image:
      "https://cdn.hackclub.com/01a12769-a9ed-72c3-abd4-faa7dcce44da/echo-nano-titanium-gold.png",
  },
  {
    name: [
      "filming grant",
      "stackable $50 grant towards cameras, microphones, tripods, or other filming gear of your choice!",
      "buy",
      "for",
      "100",
      "fragments",
      "about 10h of work",
    ],
    details:
      "stackable $50 grant towards cameras, microphones, tripods, or other filming gear of your choice! | buy | for | 100 | fragments | about 10h of work",
    image:
      "https://cdn.hackclub.com/01a1f294-bbb5-7808-8f36-7828132e3c06/filming-grant-50.png",
  },
  {
    name: [
      "laptop grant",
      "stackable $50 grant toward a laptop of your choosing or accessories for it!",
      "buy",
      "for",
      "100",
      "fragments",
      "about 10h of work",
    ],
    details:
      "stackable $50 grant toward a laptop of your choosing or accessories for it! | buy | for | 100 | fragments | about 10h of work",
    image:
      "https://cdn.hackclub.com/01a0e48d-11b2-79fb-913f-a43d46161257/laptop-grant-50.png",
  },
  {
    name: [
      "pc grant",
      "stackable $50 grant towards PC/home lab components, monitors, and other peripherals!",
      "buy",
      "for",
      "100",
      "fragments",
      "about 10h of work",
    ],
    details:
      "stackable $50 grant towards PC/home lab components, monitors, and other peripherals! | buy | for | 100 | fragments | about 10h of work",
    image:
      "https://cdn.hackclub.com/01a0e48d-1bd9-7fe8-a8dc-e77721df8051/pc-grant-50.png",
  },
  {
    name: [
      "tablet grant",
      "stackable $50 grant toward a tablet of your choosing! drawing tablets are also allowed.",
      "buy",
      "for",
      "100",
      "fragments",
      "about 10h of work",
    ],
    details:
      "stackable $50 grant toward a tablet of your choosing! drawing tablets are also allowed. | buy | for | 100 | fragments | about 10h of work",
    image:
      "https://cdn.hackclub.com/01a0e48d-21cc-7261-b313-f646ede4701a/tablet-grant-50.png",
  },
  {
    name: [
      "yubikey 5c nfc",
      "−15%",
      "off",
      "yubikey 5c nfc",
      "a hack clubber rite of passage. i don't know any without one",
      "buy",
      "for",
      "120",
      "102",
      "fragments",
      "about 10.2h of work",
    ],
    details:
      "−15% | off | yubikey 5c nfc | a hack clubber rite of passage. i don't know any without one | buy | for | 120 | 102 | fragments | about 10.2h of work",
    image:
      "https://cdn.hackclub.com/01a0fab2-9642-76f4-bfc5-1665e972de33/8596debb-52ed-4854-9159-73d7c2da9412.b3f476340ecd6b112547a4d5948f5fbd.webp",
  },
  {
    name: [
      "github keycaps",
      "maybe you will finally write commit messages now",
      "buy",
      "for",
      "120",
      "fragments",
      "about 12h of work",
    ],
    details:
      "maybe you will finally write commit messages now | buy | for | 120 | fragments | about 12h of work",
    image:
      "https://cdn.hackclub.com/01a0a876-3abb-7c62-9f9e-e73a0b3e3782/keycaps.png",
  },
  {
    name: [
      "snowsky/fiio echo mini",
      "a slick, retro, lossless music player for the modern era.",
      "buy",
      "for",
      "120",
      "fragments",
      "about 12h of work",
    ],
    details:
      "a slick, retro, lossless music player for the modern era. | buy | for | 120 | fragments | about 12h of work",
    image:
      "https://cdn.hackclub.com/01a12769-b822-7141-92de-64b64fe913a4/echo-mini-pink.png",
  },
  {
    name: [
      "apple pencil (usb-c)",
      "−14%",
      "off",
      "the budget apple pencil (and one that works with older ipads!)",
      "buy",
      "for",
      "160",
      "137",
      "fragments",
      "about 13.7h of work",
    ],
    details:
      "−14% | off | apple pencil (usb-c) | the budget apple pencil (and one that works with older ipads!) | buy | for | 160 | 137 | fragments | about 13.7h of work",
    image:
      "https://cdn.hackclub.com/01a19035-b3c5-7b89-8a1a-af9756c67cc4/apple-pencil-usb-c.png",
  },
  {
    name: [
      "ugreen nexode power bank",
      "−30%",
      "off",
      "ugreen nexode power bank",
      "my own personal power bank! it stores 20000mAh at a 165W output... sheesh",
      "buy",
      "for",
      "200",
      "140",
      "fragments",
      "about 14h of work",
    ],
    details:
      "−30% | off | ugreen nexode power bank | my own personal power bank! it stores 20000mAh at a 165W output... sheesh | buy | for | 200 | 140 | fragments | about 14h of work",
    image:
      "https://cdn.hackclub.com/01a19035-df56-7c22-8639-0e594ccc3d59/ugreen-nexode-power-bank-20000.png",
  },
  {
    name: [
      "plastation and xbox subscription grant",
      "−33%",
      "off",
      "$80 playstation/xbox grant",
      "an $80 grant for no specific game in particular",
      "buy from",
      "240",
      "160",
      "fragments",
      "from about 16h of work",
    ],
    details:
      "−33% | off | $80 playstation/xbox grant | an $80 grant for no specific game in particular | buy from | 240 | 160 | fragments | from about 16h of work",
    image:
      "https://cdn.hackclub.com/01a1f768-5102-7635-a03b-51734b3c7788/image.png",
  },
  {
    name: [
      "logitech mx master 3s",
      "−20%",
      "off",
      "everyone at hq seems to use this for no reason... including me",
      "buy",
      "for",
      "200",
      "160",
      "fragments",
      "about 16h of work",
    ],
    details:
      "−20% | off | logitech mx master 3s | everyone at hq seems to use this for no reason... including me | buy | for | 200 | 160 | fragments | about 16h of work",
    image:
      "https://cdn.hackclub.com/01a19035-bbf2-7ee0-8324-6a6a949353a0/mx-master-3s-graphite.png",
  },
  {
    name: [
      "instax mini 12 instant camera",
      "−12%",
      "off",
      "so you can take photos at phantom!",
      "buy",
      "for",
      "190",
      "167",
      "fragments",
      "about 16.7h of work",
    ],
    details:
      "−12% | off | instax mini 12 instant camera | so you can take photos at phantom! | buy | for | 190 | 167 | fragments | about 16.7h of work",
    image:
      "https://cdn.hackclub.com/01a0c007-aa24-75d6-8e1f-126a6995e21a/instax-mini-12-mint_green.png",
  },
  {
    name: [
      "anbernic rg ds plus",
      "fun on two screens - now comes with an microSD card!",
      "buy",
      "for",
      "190",
      "fragments",
      "about 19h of work",
    ],
    details:
      "fun on two screens - now comes with an microSD card! | buy | for | 190 | fragments | about 19h of work",
    image:
      "https://cdn.hackclub.com/01a1410a-7e18-7828-8748-503109c5f552/blue-removebg-preview.png",
  },
  {
    name: [
      "8bitdo retro mechanical keyboard",
      "sana's keyboard of choice!",
      "buy",
      "for",
      "200",
      "fragments",
      "about 20h of work",
    ],
    details:
      "sana's keyboard of choice! | buy | for | 200 | fragments | about 20h of work",
    image:
      "https://cdn.hackclub.com/01a0a889-f597-7c78-bae0-b07b003a6445/8b-n.png",
  },
  {
    name: [
      "sony wh-ch720n",
      "i heckin love sony",
      "buy",
      "for",
      "200",
      "fragments",
      "about 20h of work",
    ],
    details:
      "i heckin love sony | buy | for | 200 | fragments | about 20h of work",
    image:
      "https://cdn.hackclub.com/01a19035-db63-7d1d-8c2e-46878da09bd2/sony-wh-ch720n-white.png",
  },
  {
    name: [
      "steam license",
      "now you too can make two cents on steam",
      "buy",
      "for",
      "200",
      "fragments",
      "about 20h of work",
    ],
    details:
      "now you too can make two cents on steam | buy | for | 200 | fragments | about 20h of work",
    image:
      "https://cdn.hackclub.com/01a09e10-e9bc-778c-8a83-5ab10efd4e16/image.png",
  },
  {
    name: [
      "nothing headphone (a)",
      "−45%",
      "off",
      "a cheap, yet classy fashion statement of a headphone. sounds pretty good too!",
      "buy",
      "for",
      "400",
      "220",
      "fragments",
      "about 22h of work",
    ],
    details:
      "−45% | off | nothing headphone (a) | a cheap, yet classy fashion statement of a headphone. sounds pretty good too! | buy | for | 400 | 220 | fragments | about 22h of work",
    image:
      "https://cdn.hackclub.com/01a19035-c83b-7eac-a3a9-8ad788967d72/nothing-headphone-a-pink.png",
  },
  {
    name: [
      "raspberry pi 5",
      "pbbbbbtttt... (that's a raspberry! get it?)",
      "buy from",
      "220",
      "fragments",
      "from about 22h of work",
    ],
    details:
      "pbbbbbtttt... (that's a raspberry! get it?) | buy from | 220 | fragments | from about 22h of work",
    image:
      "https://cdn.hackclub.com/01a19035-d1ca-7fd7-afdd-056be922ce4d/raspberry-pi-5.png",
  },
  {
    name: [
      "amazon kindle paperwhite",
      "−40%",
      "off",
      "read books and stuff, but digital! it's the 16gb, 2026 model.",
      "buy",
      "for",
      "440",
      "264",
      "fragments",
      "about 26.4h of work",
    ],
    details:
      "−40% | off | amazon kindle paperwhite | read books and stuff, but digital! it's the 16gb, 2026 model. | buy | for | 440 | 264 | fragments | about 26.4h of work",
    image:
      "https://cdn.hackclub.com/01a1cc13-4573-7b08-81a7-c53586bffe2a/image.png",
  },
  {
    name: [
      "evoworks evo80",
      'stelle\'s keyboard of choice. she says it sounds "creamy," whatever that means',
      "buy",
      "for",
      "340",
      "fragments",
      "about 34h of work",
    ],
    details:
      'stelle\'s keyboard of choice. she says it sounds "creamy," whatever that means | buy | for | 340 | fragments | about 34h of work',
    image:
      "https://cdn.hackclub.com/01a0a8c6-19d8-7366-bbfb-0c4f73220218/evo80-ink.png",
  },
  {
    name: [
      "airpods pro 3",
      "−30%",
      "off",
      "the ANC is really good! idk why but it can also sense your heart rate",
      "buy",
      "for",
      "510",
      "357",
      "fragments",
      "about 35.7h of work",
    ],
    details:
      "−30% | off | airpods pro 3 | the ANC is really good! idk why but it can also sense your heart rate | buy | for | 510 | 357 | fragments | about 35.7h of work",
    image:
      "https://cdn.hackclub.com/01a0c007-24e1-7303-a9a4-1de83c8c9bd7/airpods-pro-3.png",
  },
  {
    name: [
      "bambu lab a1 mini",
      "−10%",
      "off",
      "now with 100% less overheating!*",
      "*this claim was not verified by the phantom team",
      "buy",
      "for",
      "440",
      "396",
      "fragments",
      "about 39.6h of work",
    ],
    details:
      "−10% | off | bambu lab a1 mini | now with 100% less overheating!* | *this claim was not verified by the phantom team | buy | for | 440 | 396 | fragments | about 39.6h of work",
    image:
      "https://cdn.hackclub.com/01a0a8cc-0454-74f8-8ef8-5ca6d8dd062b/a1mini.png",
  },
  {
    name: [
      "flipper zero",
      "hack the planet!",
      "buy",
      "for",
      "400",
      "fragments",
      "about 40h of work",
    ],
    details:
      "hack the planet! | buy | for | 400 | fragments | about 40h of work",
    image:
      "https://cdn.hackclub.com/01a09e25-4823-781e-a2e8-42591f5c5680/product_flipper-zero_1.webp",
  },
  {
    name: [
      "ayn thor (preorder grant)",
      "this is a grant for the ayn thor, the best not-a-DS that money can buy!",
      "buy from",
      "520",
      "fragments",
      "from about 52h of work",
    ],
    details:
      "this is a grant for the ayn thor, the best not-a-DS that money can buy! | buy from | 520 | fragments | from about 52h of work",
    image:
      "https://cdn.hackclub.com/01a12763-e59b-7f6d-a9e8-2eacd5af252d/ayn-thor-black.png",
  },
  {
    name: [
      "sony wh-1000xm6",
      "−18%",
      "off",
      "sony's flagship noise cancelling headphones. the best ANC you can get, and 30 hours of battery",
      "buy",
      "for",
      "920",
      "754",
      "fragments",
      "about 75.4h of work",
    ],
    details:
      "−18% | off | sony wh-1000xm6 | sony's flagship noise cancelling headphones. the best ANC you can get, and 30 hours of battery | buy | for | 920 | 754 | fragments | about 75.4h of work",
    image:
      "https://cdn.hackclub.com/01a1cc39-2638-7844-91d7-44cf605ec3cf/sony-wh-1000xm6-sand-pink.png",
  },
  {
    name: [
      "flipper one (preorder grant)",
      "a grant to back the flipper one on kickstarter, the pocket linux multi-tool!",
      "buy from",
      "800",
      "fragments",
      "from about 80h of work",
    ],
    details:
      "a grant to back the flipper one on kickstarter, the pocket linux multi-tool! | buy from | 800 | fragments | from about 80h of work",
    image:
      "https://cdn.hackclub.com/01a1ec61-a870-74ee-b75f-7b01cf09072a/flipper-one.png",
  },
  {
    name: [
      "bambu lab p2s",
      "−17%",
      "off",
      "the a1's bigger, badder brother (and a very capable enclosed CoreXY printer)",
      "buy from",
      "1,150",
      "954",
      "fragments",
      "from about 95.4h of work",
    ],
    details:
      "−17% | off | bambu lab p2s | the a1's bigger, badder brother (and a very capable enclosed CoreXY printer) | buy from | 1,150 | 954 | fragments | from about 95.4h of work",
    image:
      "https://cdn.hackclub.com/01a1c6c0-314b-78c9-a888-354e9c0ae593/bambu-p2s-cropped.png",
  },
  {
    name: [
      "11-inch ipad air",
      "−13%",
      "off",
      "imagine an iphone but like, bigger",
      "buy",
      "for",
      "1,500",
      "1,305",
      "fragments",
      "about 130.5h of work",
    ],
    details:
      "−13% | off | 11-inch ipad air | imagine an iphone but like, bigger | buy | for | 1,500 | 1,305 | fragments | about 130.5h of work",
    image:
      "https://cdn.hackclub.com/01a0a876-3800-74fc-aaba-eacb11a4b926/ipad.png",
  },
  {
    name: [
      "ipad mini (wi-fi)",
      "apple's smallest ipad, with the a17 pro chip. this is the wi-fi model - no cellular.",
      "buy from",
      "1,400",
      "fragments",
      "from about 140h of work",
    ],
    details:
      "apple's smallest ipad, with the a17 pro chip. this is the wi-fi model - no cellular. | buy from | 1,400 | fragments | from about 140h of work",
    image:
      "https://cdn.hackclub.com/01a11058-b43f-7c06-a753-433b726048af/ipad-mini-spacegray.png",
  },
  {
    name: [
      "macbook neo",
      "256gb, or 512gb with touch id.",
      "buy from",
      "1,400",
      "fragments",
      "from about 140h of work",
    ],
    details:
      "256gb, or 512gb with touch id. | buy from | 1,400 | fragments | from about 140h of work",
    image:
      "https://cdn.hackclub.com/01a0a883-d318-7240-9296-05b6e97e4411/neo-citrus.png",
  },
  {
    name: [
      "framework laptop 12",
      "a well-priced DIY 2-in-1 touchscreen laptop, cause the PROLED is 3000 dollars! comes with no os... use linux!!!!!",
      "buy from",
      "1,770",
      "fragments",
      "from about 177h of work",
    ],
    details:
      "a well-priced DIY 2-in-1 touchscreen laptop, cause the PROLED is 3000 dollars! comes with no os... use linux!!!!! | buy from | 1,770 | fragments | from about 177h of work",
    image:
      "https://cdn.hackclub.com/01a1cc58-3f95-7d29-9c4e-e9d3b5997866/framework-laptop-12-lid-bubblegum.png",
  },
  {
    name: [
      "nintendo switch 2",
      "idk why they didnt call it the nintendo snap like cmon it was right there",
      "buy from",
      "2,000",
      "fragments",
      "from about 200h of work",
    ],
    details:
      "idk why they didnt call it the nintendo snap like cmon it was right there | buy from | 2,000 | fragments | from about 200h of work",
    image:
      "https://cdn.hackclub.com/01a1276c-3f10-7e47-803b-9ef82c6a914f/switch-2-tabletop.png",
  },
  {
    name: [
      "macbook air (m5)",
      "apple m5, 16gb unified memory, 512gb ssd. it's reeeeal nice.",
      "buy from",
      "2,600",
      "fragments",
      "from about 260h of work",
    ],
    details:
      "apple m5, 16gb unified memory, 512gb ssd. it's reeeeal nice. | buy from | 2,600 | fragments | from about 260h of work",
    image:
      "https://cdn.hackclub.com/01a0bc5b-ef7e-7052-82bc-a18cc161621a/macbook-air-m5-lid-skyblue.png",
  },
  {
    name: [
      "framework laptop 13",
      "ryzen ai, ddr5 ram, ssd storage - pick ur specs. no os included... use linux!!!",
      "put ur bezel + keyboard color in the order notes!",
      "buy from",
      "2,750",
      "fragments",
      "from about 275h of work",
    ],
    details:
      "ryzen ai, ddr5 ram, ssd storage - pick ur specs. no os included... use linux!!! | put ur bezel + keyboard color in the order notes! | buy from | 2,750 | fragments | from about 275h of work",
    image:
      "https://cdn.hackclub.com/01a0a876-3398-74fe-b597-189776b19ab3/framework.png",
  },
  {
    name: [
      "framework laptop 13 pro",
      '"pro" tag comes with core ultra, lpcamm2 ram, and a touchscreen! still no os... boot ur fav distro, maybe?',
      "put ur bezel + keyboard color in the order notes!",
      "buy from",
      "3,400",
      "fragments",
      "from about 340h of work",
    ],
    details:
      '"pro" tag comes with core ultra, lpcamm2 ram, and a touchscreen! still no os... boot ur fav distro, maybe? | put ur bezel + keyboard color in the order notes! | buy from | 3,400 | fragments | from about 340h of work',
    image:
      "https://cdn.hackclub.com/01a1904c-ae0d-75da-978f-ff604af8f573/framework-13-pro.png",
  },
];
