// All page text in one place, keyed by language.
// Museum facts checked on 2026-12-20 against the Google Maps listing
// (hours, phone, address) and published descriptions of the collection.

export const museum = {
  phone: '020 55 631 169',
  phoneHref: 'tel:+8562055631169',
  lat: 15.1152617,
  lng: 105.7977078,
  mapsLink: 'https://maps.app.goo.gl/GT68xmsq9iM4Upsy8',
}

export const content = {
  lo: {
    langName: 'ລາວ',
    switchTo: 'EN',
    nav: {
      about: 'ກ່ຽວກັບ',
      collection: 'ຂອງສະສົມ',
      visit: 'ການຢ້ຽມຊົມ',
      nearby: 'ສະຖານທີ່ໃກ້ຄຽງ',
    },
    hero: {
      eyebrow: 'ນະຄອນປາກເຊ · ແຂວງຈຳປາສັກ',
      title: 'ຫໍພິພິທະພັນແຂວງຈຳປາສັກ',
      tagline: 'ເລື່ອງລາວຫຼາຍພັນປີຂອງພາກໃຕ້ລາວ ລໍຖ້າທ່ານຢູ່ໃຈກາງເມືອງປາກເຊ',
      ctaVisit: 'ວາງແຜນການຢ້ຽມຊົມ',
      ctaMap: 'ເບິ່ງແຜນທີ່',
      caption: 'ພາບ: ທາງຂຶ້ນປາສາດວັດພູ ມໍລະດົກໂລກຂອງແຂວງຈຳປາສັກ',
    },
    about: {
      title: 'ບ່ອນທີ່ປະຫວັດສາດພາກໃຕ້ມາພົບກັນ',
      body: [
        'ຫໍພິພິທະພັນແຂວງຈຳປາສັກ ເກັບຮັກສາ ແລະ ວາງສະແດງປະຫວັດສາດ, ວັດທະນະທຳ ແລະ ຮີດຄອງປະເພນີຂອງແຂວງຈຳປາສັກ ນັບແຕ່ຍຸກກ່ອນປະຫວັດສາດ ຈົນເຖິງປັດຈຸບັນ.',
        'ປັດຈຸບັນ ຫໍພິພິທະພັນໄດ້ຍ້າຍມາຢູ່ອາຄານໃໝ່ທີ່ທັນສະໄໝ ຕັ້ງຢູ່ຕາມເສັ້ນທາງເລກ 13 ໃນນະຄອນປາກເຊ ມີຫ້ອງວາງສະແດງກວ້າງຂວາງທັງຊັ້ນໜຶ່ງ ແລະ ຊັ້ນສອງ.',
      ],
      facts: [
        { value: '2,500+', label: 'ປີ ຂອງປະຫວັດສາດ ຈາກກອງທອງເຖິງປັດຈຸບັນ' },
        { value: '2', label: 'ຊັ້ນ ຂອງຫ້ອງວາງສະແດງ' },
        { value: '6', label: 'ມື້ຕໍ່ອາທິດ ເປີດໃຫ້ເຂົ້າຊົມ' },
      ],
    },
    collection: {
      title: 'ຂອງສະສົມເດັ່ນ',
      intro: 'ບາງສ່ວນຂອງສິ່ງທີ່ທ່ານຈະໄດ້ພົບເຫັນພາຍໃນຫໍພິພິທະພັນ.',
      items: [
        {
          key: 'drum',
          title: 'ກອງທອງ (ກອງມະໂຫລະທຶກ)',
          text: 'ກອງທອງສຳລິດບູຮານ ອາຍຸປະມານ 2,500 ປີ ຂຸດພົບໃນແຂວງຈຳປາສັກ ເປັນຫຼັກຖານຂອງອາລະຍະທຳຍຸກໂລຫະໃນລຸ່ມແມ່ນ້ຳຂອງ.',
        },
        {
          key: 'frog',
          title: 'ຮູບກົບເທິງໜ້າກອງ',
          text: 'ຮູບປັ້ນກົບນ້ອຍໆ ເທິງໜ້າກອງ ເປັນສັນຍາລັກຂອງການຂໍຝົນ ແລະ ຄວາມອຸດົມສົມບູນ.',
        },
        {
          key: 'lintel',
          title: 'ທັບຫຼັງ ແລະ ຮູບແກະສະຫຼັກສະໄໝຂະແມ',
          text: 'ທັບຫຼັງ ແລະ ຮູບປັ້ນເທບພະເຈົ້າຮິນດູ ສັດຕະວັດທີ 7–13 ຈາກປາສາດຕາມຝັ່ງແມ່ນ້ຳຂອງ ລວມທັງຂົງເຂດວັດພູ.',
        },
        {
          key: 'stone',
          title: 'ສີລາຈາລຶກ ແລະ ເຄື່ອງປັ້ນດິນເຜົາ',
          text: 'ສີລາຈາລຶກອັກສອນທຳ ສັດຕະວັດທີ 15–18, ໄຫນ້ຳ ສັດຕະວັດທີ 11–12 ແລະ ເຄື່ອງປັ້ນດິນເຜົາຈາກທົ່ວແຂວງ.',
        },
        {
          key: 'loom',
          title: 'ຜ້າທໍ ແລະ ເຄື່ອງນຸ່ງຊົນເຜົ່າ',
          text: 'ຊັ້ນເທິງວາງສະແດງຜ້າທໍ, ເຄື່ອງນຸ່ງ ແລະ ເຄື່ອງປະດັບ ຂອງບັນດາຊົນເຜົ່າໃນພາກໃຕ້.',
        },
        {
          key: 'mekong',
          title: 'ຊີວິດລຸ່ມແມ່ນ້ຳຂອງ',
          text: 'ແຄນ, ລະນາດໄມ້, ເຄື່ອງມືຫາປາແມ່ນ້ຳຂອງ ແລະ ເອກະສານປະຫວັດສາດຂອງແຂວງ.',
        },
      ],
    },
    visit: {
      title: 'ວາງແຜນການຢ້ຽມຊົມ',
      hoursTitle: 'ເວລາເປີດ',
      hours: [
        { days: 'ວັນຈັນ – ວັນເສົາ', time: '07:30 – 11:30 ແລະ 13:30 – 16:30' },
        { days: 'ວັນອາທິດ', time: 'ປິດ' },
      ],
      addressTitle: 'ທີ່ຕັ້ງ',
      address: 'ເສັ້ນທາງເລກ 13, ນະຄອນປາກເຊ, ແຂວງຈຳປາສັກ',
      phoneTitle: 'ໂທລະສັບ',
      ticketTitle: 'ຄ່າເຂົ້າຊົມ',
      ticket: 'ມີຄ່າເຂົ້າຊົມເລັກນ້ອຍ. ກະລຸນາໂທສອບຖາມລາຄາລ່າສຸດ.',
      directions: 'ນຳທາງດ້ວຍ Google Maps',
      tip: 'ຄຳແນະນຳ: ຄວນມາຕອນເຊົ້າ ແລະ ໃຊ້ເວລາປະມານ 1 ຊົ່ວໂມງ ເພື່ອຊົມທັງສອງຊັ້ນ.',
    },
    nearby: {
      title: 'ທ່ຽວຕໍ່ໃນແຂວງຈຳປາສັກ',
      intro: 'ຫຼັງຈາກຊົມຫໍພິພິທະພັນແລ້ວ ທ່ານຈະເຂົ້າໃຈສະຖານທີ່ເຫຼົ່ານີ້ໄດ້ເລິກເຊິ່ງຂຶ້ນ.',
      items: [
        { key: 'watPhou', title: 'ປາສາດວັດພູ', text: 'ມໍລະດົກໂລກ UNESCO ປາສາດຂະແມບູຮານ ຢູ່ຕີນພູເກົ້າ. ຫ່າງປະມານ 45 ກມ.' },
        { key: 'khone', title: 'ນ້ຳຕົກຕາດຄອນພະເພັງ', text: 'ນ້ຳຕົກທີ່ກວ້າງທີ່ສຸດໃນອາຊີຕາເວັນອອກສ່ຽງໃຕ້ ເທິງແມ່ນ້ຳຂອງ.' },
        { key: 'siPhanDon', title: 'ສີ່ພັນດອນ', text: 'ໝູ່ເກາະກາງແມ່ນ້ຳຂອງ ບ່ອນພັກຜ່ອນ ແລະ ຊົມຕາເວັນຕົກ.' },
        { key: 'bolaven', title: 'ພູພຽງບໍລະເວນ', text: 'ສວນກາເຟ, ອາກາດເຢັນ ແລະ ນ້ຳຕົກຫຼາຍແຫ່ງ.' },
      ],
    },
    footer: {
      credits: 'ພາບຖ່າຍຈາກ Wikimedia Commons ພາຍໃຕ້ໃບອະນຸຍາດເສລີ:',
      note: 'ເວັບໄຊນີ້ເຮັດຂຶ້ນເພື່ອໂຄສະນາການທ່ອງທ່ຽວ. ກະລຸນາກວດສອບເວລາເປີດກັບຫໍພິພິທະພັນກ່ອນເດີນທາງ.',
    },
  },

  en: {
    langName: 'EN',
    switchTo: 'ລາວ',
    nav: {
      about: 'About',
      collection: 'Collection',
      visit: 'Visit',
      nearby: 'Nearby',
    },
    hero: {
      eyebrow: 'Pakse · Champasak Province',
      title: 'Champasak Provincial Museum',
      tagline: 'Thousands of years of southern Lao history, in the heart of Pakse.',
      ctaVisit: 'Plan your visit',
      ctaMap: 'Open map',
      caption: 'Photo: the processional way at Wat Phou, Champasak’s World Heritage temple',
    },
    about: {
      title: 'Where the south’s history comes together',
      body: [
        'The Champasak Provincial Museum collects and displays the history, culture and traditions of Champasak Province, from prehistory to the present day.',
        'The museum has recently moved into a modern new building on Route 13 in Pakse, with spacious galleries across two floors.',
      ],
      facts: [
        { value: '2,500+', label: 'years of history, from bronze drums to today' },
        { value: '2', label: 'floors of exhibitions' },
        { value: '6', label: 'days a week open to visitors' },
      ],
    },
    collection: {
      title: 'Collection highlights',
      intro: 'A taste of what you will find inside.',
      items: [
        {
          key: 'drum',
          title: 'Bronze kettle drums',
          text: 'Bronze drums around 2,500 years old, excavated in Champasak Province: evidence of the Mekong valley’s early metal-age cultures.',
        },
        {
          key: 'frog',
          title: 'Frogs on the drumhead',
          text: 'Small cast frogs sit on the rim of the drums, a symbol linked to calling the rain and to fertility.',
        },
        {
          key: 'lintel',
          title: 'Khmer-era lintels and sculpture',
          text: 'Carved lintels and Hindu deities from the 7th to 13th centuries, taken from shrines along the Mekong including the Wat Phou area.',
        },
        {
          key: 'stone',
          title: 'Stelae and ceramics',
          text: 'Tham-script stelae from the 15th to 18th centuries, an 11th–12th century water jar and pottery from across the province.',
        },
        {
          key: 'loom',
          title: 'Textiles and ethnic dress',
          text: 'The upper floor shows woven textiles, clothing and jewellery of the south’s many ethnic groups.',
        },
        {
          key: 'mekong',
          title: 'Life on the Mekong',
          text: 'Khaen pipes, wooden xylophones, Mekong fishing tools and historical documents of the province.',
        },
      ],
    },
    visit: {
      title: 'Plan your visit',
      hoursTitle: 'Opening hours',
      hours: [
        { days: 'Monday – Saturday', time: '07:30 – 11:30 and 13:30 – 16:30' },
        { days: 'Sunday', time: 'Closed' },
      ],
      addressTitle: 'Address',
      address: 'Route 13, Pakse, Champasak Province, Laos',
      phoneTitle: 'Phone',
      ticketTitle: 'Admission',
      ticket: 'A small entry fee applies. Please call for current prices.',
      directions: 'Get directions on Google Maps',
      tip: 'Tip: come in the morning and allow about an hour for both floors.',
    },
    nearby: {
      title: 'Explore more of Champasak',
      intro: 'After the museum, these places make a lot more sense.',
      items: [
        { key: 'watPhou', title: 'Wat Phou', text: 'UNESCO World Heritage Khmer temple at the foot of Phou Kao, about 45 km away.' },
        { key: 'khone', title: 'Khone Phapheng Falls', text: 'The widest waterfall in Southeast Asia, on the Mekong.' },
        { key: 'siPhanDon', title: 'Si Phan Don', text: 'The “4,000 islands” of the Mekong, made for slow days and sunsets.' },
        { key: 'bolaven', title: 'Bolaven Plateau', text: 'Coffee farms, cool air and a string of waterfalls.' },
      ],
    },
    footer: {
      credits: 'Photos from Wikimedia Commons under free licences:',
      note: 'This site promotes tourism to the museum. Please confirm opening hours with the museum before you travel.',
    },
  },
}
