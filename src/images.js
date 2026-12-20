// All photos are from Wikimedia Commons under free licences.
// Each entry keeps the author, licence and source page so the credits
// section can be generated from this one list.
// To swap in the museum's own photos, change `src` to a file in /public
// and update the credit fields.

const thumb = (path, width = 1920) =>
  `https://upload.wikimedia.org/wikipedia/commons/thumb/${path}/${width}px-${path.split('/').pop()}`

const img = (path, meta) => ({
  src: thumb(path, 1920),
  srcSmall: thumb(path, 960),
  ...meta,
})

export const images = {
  hero: img(
    'b/be/Main_path_lined_with_stone_pillars_to_the_ruined_Khmer_Hindu_temple_of_Wat_Phou%2C_Champasak%2C_Laos.jpg',
    {
      author: 'Basile Morin',
      license: 'CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Main_path_lined_with_stone_pillars_to_the_ruined_Khmer_Hindu_temple_of_Wat_Phou,_Champasak,_Laos.jpg',
    },
  ),
  drum: img('8/86/Bronze_drum_1_-_CPM.JPG', {
    author: 'GuillaumeG',
    license: 'CC BY-SA 3.0',
    page: 'https://commons.wikimedia.org/wiki/File:Bronze_drum_1_-_CPM.JPG',
  }),
  frog: img('a/a6/Frog_on_a_bronze_drum_3_-_CPM.JPG', {
    author: 'GuillaumeG',
    license: 'CC BY-SA 3.0',
    page: 'https://commons.wikimedia.org/wiki/File:Frog_on_a_bronze_drum_3_-_CPM.JPG',
  }),
  lintel: img('9/9f/Vishnu_on_Garuda_Wat_Phu_0514.jpg', {
    author: 'Michael Gunther',
    license: 'CC BY-SA 4.0',
    page: 'https://commons.wikimedia.org/wiki/File:Vishnu_on_Garuda_Wat_Phu_0514.jpg',
  }),
  stone: img(
    '3/39/Blind_window_with_moss-covered_stones_in_the_ruined_Khmer_Hindu_temple_complex_of_Wat_Phou%2C_Champasak%2C_Laos.jpg',
    {
      author: 'Basile Morin',
      license: 'CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Blind_window_with_moss-covered_stones_in_the_ruined_Khmer_Hindu_temple_complex_of_Wat_Phou,_Champasak,_Laos.jpg',
    },
  ),
  loom: img('0/08/Silk_Loom_and_Sand_-_Ban_Saphai_-_Laos.JPG', {
    author: 'Adam Jones',
    license: 'CC BY-SA 3.0',
    page: 'https://commons.wikimedia.org/wiki/File:Silk_Loom_and_Sand_-_Ban_Saphai_-_Laos.JPG',
  }),
  watPhou: img('d/dc/Champassak.-_Panorama_of_Vat_Phou_.jpg', {
    author: 'Pierre André Leclercq',
    license: 'CC BY-SA 4.0',
    page: 'https://commons.wikimedia.org/wiki/File:Champassak.-_Panorama_of_Vat_Phou_.jpg',
  }),
  khone: img(
    'a/af/Khone_Phapheng_Falls%2C_Si_Phan_Don%2C_Laos%2C_widest_waterfall_in_the_world.jpg',
    {
      author: 'Basile Morin',
      license: 'CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Khone_Phapheng_Falls,_Si_Phan_Don,_Laos,_widest_waterfall_in_the_world.jpg',
    },
  ),
  siPhanDon: img('b/bf/20171122_Sunset_Four_Thousand_Islands_Laos_3960.jpg', {
    author: 'Jakub Hałun',
    license: 'CC BY-SA 4.0',
    page: 'https://commons.wikimedia.org/wiki/File:20171122_Sunset_Four_Thousand_Islands_Laos_3960.jpg',
  }),
  bolaven: img('d/d9/Coffee_plantations_Bolaven_Plateau_01.jpg', {
    author: 'Christophe95',
    license: 'CC BY-SA 4.0',
    page: 'https://commons.wikimedia.org/wiki/File:Coffee_plantations_Bolaven_Plateau_01.jpg',
  }),
  mekong: img('8/88/2024-11-11_Sunset_over_Mekong_in_Pakse_1.jpg', {
    author: 'Alexkom000',
    license: 'CC BY 4.0',
    page: 'https://commons.wikimedia.org/wiki/File:2024-11-11_Sunset_over_Mekong_in_Pakse_1.jpg',
  }),
}
