import memory7Img from '../assets/images/memory-7.png';
import memory8Img from '../assets/images/memory-8.png';
import memory9Img from '../assets/images/memory-9.png';
import memory10Img from '../assets/images/memory-10.png';
import memory11Img from '../assets/images/memory-11.png';

export type ScreenId =
  | 'surprise'
  | 'ceremony'
  | 'letter'
  | 'reasons'
  | 'memories'
  | 'finale';

export interface PolaroidMemory {
  id: number;
  src: string;
  fallbackSrc?: string;
  caption: string;
  alt: string;
  rotationClass: string;
}

export interface SpecialReason {
  id: number;
  numberLabel: string;
  title: string;
  shortReason: string;
  fullNote: string;
  icon: string;
}

export interface TimelineChapter {
  chapter: string;
  title: string;
  description: string;
}

export const HERO_CELEBRATION_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCntN4eQ9uGEM0LDt49gQK7cWL8xRTeZHkfhymHi3SIcxDwYC4C6EuFzz7VEsMo4ccsVVC9uX4faIlhp1dtYR1kPKPHp4MILd_FPXPFoJqFAGtWk5Vpo3Q0aYoToQMB-DswInOMMge-aW-619FYJYIKmZ9GpFMokX-CP-RRt_NCl4XX8Dd3VJzh5Bi6SLPW_eSUrw2KIN4iljwZizUR581NnWg2bbk5nD_67ymZJWTc';

export const FINALE_PORTRAIT_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDigYNfB6g0VwALx6lXDG2WjthweGHCAir4c-Tz6jceSYaWwnJbuFevgt-cfWv5CxfPFG-5d59Bx0VKtwllz6NRWXDmy0a_jc_n_bjSjM9Q2vxh18X7SYrOkt0I5QNU4ZNSL8CIxitapRTM1rAaxLgJS807MWbwxi1NzXssepfzPR92rNF0AL4La4oWLs-IXbd79lG45VShm0EhQMvhjaTSadNYRSb-hPjFxzXB5eSKKj23i1VtE0Nomg';

export const POLAROID_MEMORIES: PolaroidMemory[] = [
  {
    id: 1,
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDXNXL-thqzjKJACL0bNZ-kN6Dc6ynG7dOgeF4kX3EWvy8uaKD1U_MT6SarsxWyJeDNUvnfg6GyM3hgSRE4v2uMhNgF9BDvaXE7qD6KeenOhpR8YeJOrx5kafslJ0FICpa3FoHVfS1Tl0ydwpX4Az-0hwRidsxrISS19RDmrr9cTk6qmzzXtRkPzeJz6imkxZrnYTV0IXS26oCJHUh1sYODDZHvBcGWnZEqQ-JdIoA-5MTm_kL1_H26_A',
    fallbackSrc: memory11Img,
    caption: 'Even in black and white, your smile brings all the colours.',
    alt: 'A joyful walk along a scenic coastline during sunset, captured in soft monochrome styling with luminous lighting.',
    rotationClass: '-rotate-2',
  },
  {
    id: 2,
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBql_aUdXQLMrAqgv8cSevh1fpB5xo34GODS9SyVuFH4xTdbSURf7G-L0Jt1ggRiqGoV5ULTbvIJ0AKCD80f6Rox5g7h9hJpREcZAb611-kSAdCwj5ViDJvLVugclZF1gmKV2PHRAgaMePhPNOC9qepJXKqw8V6Hx7VmEkbLfw5K-aZLw-D5ZOFfmW__4WkDd_h6xRjtJeQGBrMOyJX-jEz0nPzc4tt-kV5WenEmHmkPOprI6rq7qf96A',
    fallbackSrc: memory7Img,
    caption: 'Surrounded by flowers, yet you are still the prettiest part of this memory.',
    alt: 'Smiling surrounded by lush green foliage and vibrant blooming pink bougainvillea flowers in a sunlit garden.',
    rotationClass: 'rotate-1',
  },
  {
    id: 3,
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQgAQUk4Xv6-Z9SIlLB0dNPalRHxn0-ZPKyfT5VxVcMAGhs7vd_c6x1sn-CMhxQ3dd74XkHESq_kd4y7v51TOYj28dU97Q0QWXmeZ8IWyJZWIQXwst01kF_DXBzR-dS4fI3QUO4_jXbAlAugL0cROfKAf6Vkz27FjLv8-V5AGrTwm2DFIWMIO6oulDbDKr1Ct8RgiQz4qwpV9qsnNam4GeVwmQ9xXLS9CkMSE-zdP6kly3YzSLucZUUw',
    fallbackSrc: memory8Img,
    caption: "Some moments don't need a pose; they just need to be remembered.",
    alt: 'Candid lifestyle portrait inside a warm sunlit cafe with artistic illustrations on the wall behind.',
    rotationClass: '-rotate-1',
  },
  {
    id: 4,
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCi6JYlnW2N28AHW2qxmD2zxUi8i-UPd3UQSZZuieDe9oz9SbQPOef9o5kJfvf4VdlDqAgcx2zUsd7KY0ndB21bY1E4gdAan0grT0E6_oFgo7ByYcf7QL85VesZkkduT7HEHQVjdE1D1IaKS2S7eFoHpC-hlK1jSid9HyFadL8n_nbax8nEiDaA83C7aAlwGj7WhkvtNM2CZymBExAx0rXlxeEyZLVPa4WVYKgIABLmBDWv78P_kNSPHQ',
    fallbackSrc: memory10Img,
    caption: 'A face full of innocence and a smile full of happiness.',
    alt: 'Close-up portrait with cute pink decorative bows in dark wavy hair, smiling softly toward the camera.',
    rotationClass: 'rotate-2',
  },
  {
    id: 5,
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQ7tnhgmBM5sXJf8rz9yMk68Y2b-aNMwcSFz2aT8lRqEl_nUwArbktkyLMkKTEHU-nvRp_x6YhNfPQY6OBY4ngMZ4Ej4Yr8Rq5MELsCahBMCOHd9JvOV7BJNMy2LQF6kyEcDnPqrm3ebumwKhLvjoVSU1S5bRggvY7Cw7dKwnP_sijhGui6nleCFy1U3Rw1-VvWWgazMY3L7cWXYU7NYQeGoBnMd4l6-O6ythRbaSm71rBocnT-G5yeg',
    fallbackSrc: memory11Img,
    caption: 'Different poses, same beautiful Puspa! 💕',
    alt: 'Radiant portrait of Puspa smiling warmly.',
    rotationClass: '-rotate-2',
  },
  {
    id: 6,
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAxRT2tiAHIh-_I9hBTjfjkstzTSf8fztaJY94MIxsbrdvYVlKtIsgE1BvBnEArEVDLHCnf8J3x0LJZt8uHRKpQseqq2tASMCiDmx38u9KnHER0nX-qBQzTA4zsCR9m3grQtq0knZZpJHWsGkd9jLd0nYu7kI3pWUy_yN8yH0A-XSu7O6KYkcZv9C7WzaWeGWnTSTyBxlLDheL94XFFJDzaWTZzfKYD7UqATg_7CQbbDaPJ1QErztPglQ',
    fallbackSrc: memory9Img,
    caption: 'A little pose, a lovely smile, and a memory worth keeping forever.',
    alt: 'Intimate golden hour portrait wearing clear-framed glasses against a rustic wooden door.',
    rotationClass: 'rotate-1',
  },
  {
    id: 7,
    src: memory7Img,
    fallbackSrc:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAm8CO05KYtEB3qtxHlYOM2GmYOu9bDFzRj8_S61ST-nhOwv7ESyESfoijmO-vUhviIk0Mq36yYx0nnud1_NiO5MGm14FkuDhVS2en9ZGxQn6varOT1f0H7gzznKsbMiXlMHqkzoCigT_4l2YgQf2D0ii9jbWrp07qTqfB_lNZWf7yGW2ryx4mOFIxqb4fIUeQKOY8Pt_Myawsguuat0qpYApZXjtKJWtQYA1Y8aVHwqe7uF9A98ppkWg',
    caption: 'Nature made the background beautiful, but you made the picture special.',
    alt: 'Outdoor portrait wearing a dark ribbed turtleneck near an ancient stone wall draped with lush green vines and purple wildflowers.',
    rotationClass: '-rotate-1',
  },
  {
    id: 8,
    src: memory8Img,
    fallbackSrc:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAYkyj2hEOdPDNpqJJEjLH-FE6VaHp5Ew_2eIn43lHWS4xb1_ZWtfmLSkzlIpWN8jOHPEGw7GN7PWZ6k8Lq_IqHl2qmWV3FHpS1h9jR4fBrIqTyzlOjBevmyZYCPU3ASQP6XRpybXPAxUvIEHo7Te05H4S8XTbfp_Rssxm17mz2D_QelrKX-lijmMlyL5iB_PLpfkTIL12TdxIO9zbLewTA_b3X6o74YfFIFZlNuErdyBlSCOzMe9h_lQ',
    caption: 'If happiness had a picture, this would be one of my favourites.',
    alt: 'Candid indoor portrait resting chin on hand, smiling playfully with soft warm lighting.',
    rotationClass: 'rotate-2',
  },
  {
    id: 9,
    src: memory9Img,
    fallbackSrc:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBJOfovhd99doJknZ6FLIIza75UC8AyrIW2X1TxYisxZhigTdLUxgpqQO0trUwxlml1_am6QsOP3Fkdu63ANZuNJMI15hEeLOlr5ypgRNWkwZUrgjB-Az4vdWTku7wtRGn1RRJN6o-A220y078Ju-oSNmXZ9zXm04Zo8g1QSZ1xwCsNN2wwPXxV-BiJCyrnkWGwCJc1e-Anqx8gmXWddkAxSWoMQvI8rq-FN0TWlasL2U_zJzBMtZb_Hw',
    caption: 'Life can be upside down sometimes, but never stop smiling!',
    alt: 'Playful overhead-angle selfie in a purple top with a cheerful and joyful expression.',
    rotationClass: '-rotate-2',
  },
  {
    id: 10,
    src: memory10Img,
    fallbackSrc:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC9IQLzjlO8ZQ4Iex6Uah6ICwGiuz4_vYshRcztwi6WMlX36phBzDHtwA-ZVY5sBH6dZ4BWQoPYNN0KCzfjShSfQSrxKj6QOtABhfB8qF7igDcpujs0yR32_yz-kAatHbBpVtuOIwTYhpRQJMP6E_IpLTjOhfFgUF8nduHHjGTtsZiOP8iCtYWe7nlbR3b4nnCPYFh8qLJLomFcEFFwhhb90ZbTSUaQWenqY2b0tOBhcBi9FAjbY_IpwQ',
    caption: 'One more picture, one more memory, one more reason to celebrate you.',
    alt: 'Cheerful portrait with dark curly hair wearing a striped top against a warm yellow background.',
    rotationClass: 'rotate-1',
  },
  {
    id: 11,
    src: memory11Img,
    fallbackSrc:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDXNXL-thqzjKJACL0bNZ-kN6Dc6ynG7dOgeF4kX3EWvy8uaKD1U_MT6SarsxWyJeDNUvnfg6GyM3hgSRE4v2uMhNgF9BDvaXE7qD6KeenOhpR8YeJOrx5kafslJ0FICpa3FoHVfS1Tl0ydwpX4Az-0hwRidsxrISS19RDmrr9cTk6qmzzXtRkPzeJz6imkxZrnYTV0IXS26oCJHUh1sYODDZHvBcGWnZEqQ-JdIoA-5MTm_kL1_H26_A',
    caption: 'Every glance of yours holds a universe of grace and warmth.',
    alt: 'Atmospheric portrait near a scenic water fountain surrounded by tropical greenery and glowing ambient lights.',
    rotationClass: '-rotate-1',
  },
  {
    id: 12,
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBql_aUdXQLMrAqgv8cSevh1fpB5xo34GODS9SyVuFH4xTdbSURf7G-L0Jt1ggRiqGoV5ULTbvIJ0AKCD80f6Rox5g7h9hJpREcZAb611-kSAdCwj5ViDJvLVugclZF1gmKV2PHRAgaMePhPNOC9qepJXKqw8V6Hx7VmEkbLfw5K-aZLw-D5ZOFfmW__4WkDd_h6xRjtJeQGBrMOyJX-jEz0nPzc4tt-kV5WenEmHmkPOprI6rq7qf96A',
    fallbackSrc: memory7Img,
    caption: "Forever cherished, endlessly loved — here's to a lifetime of beautiful smiles.",
    alt: 'Outdoor portrait framed by vibrant floral bushes and warm golden sunlight.',
    rotationClass: 'rotate-2',
  },
];

export const SPECIAL_REASONS: SpecialReason[] = [
  {
    id: 1,
    numberLabel: '01',
    title: 'Your Beautiful Smile',
    shortReason: 'Your infectious laugh that turns any gloomy day instantly bright.',
    fullNote:
      "Your smile has an incredible power to instantly brighten up any room and melt away anyone's worries. It is radiant, genuine, and absolutely unforgettable.",
    icon: 'sentiment_satisfied',
  },
  {
    id: 2,
    numberLabel: '02',
    title: 'Your Kindness',
    shortReason: 'The way you listen with your whole heart and make everyone feel heard.',
    fullNote:
      'You treat everyone with such genuine warmth, empathy, and grace. Your gentle heart makes the world a profoundly better and softer place to live in.',
    icon: 'volunteer_activism',
  },
  {
    id: 3,
    numberLabel: '03',
    title: 'Your Positive Attitude',
    shortReason: 'Your impeccable sense of style and effortless grace.',
    fullNote:
      'Even when faced with challenges, your optimism shines through. You find the silver lining in everything and inspire everyone around you to stay strong and hopeful.',
    icon: 'wb_sunny',
  },
  {
    id: 4,
    numberLabel: '04',
    title: 'Your Friendship',
    shortReason: 'Your unwavering kindness to strangers, animals, and everyone in between.',
    fullNote:
      'Being a true, loyal, and supportive friend comes so naturally to you. Having you in life is a rare and precious gift that is cherished beyond measure.',
    icon: 'handshake',
  },
  {
    id: 5,
    numberLabel: '05',
    title: 'Your Efforts',
    shortReason: 'How you find magic in the smallest, simplest moments of life.',
    fullNote:
      'The dedication and passion you put into everything you do—big or small—is truly admirable. You never half-heart anything and always give your absolute best.',
    icon: 'workspace_premium',
  },
  {
    id: 6,
    numberLabel: '06',
    title: 'Your Funny Nature',
    shortReason: 'Your hilarious sense of humor that leaves us crying with laughter.',
    fullNote:
      'Your witty remarks, playful humor, and ability to make people laugh out loud bring immense joy and lightness into ordinary days. Never lose that spark!',
    icon: 'psychology',
  },
  {
    id: 7,
    numberLabel: '07',
    title: 'Your Caring Heart',
    shortReason: 'The comforting warmth of your care when things get tough.',
    fullNote:
      'You always check up on others and remember the little details that matter. Your deep empathy and protective care make everyone feel safe and loved around you.',
    icon: 'favorite',
  },
  {
    id: 8,
    numberLabel: '08',
    title: 'Your Personality',
    shortReason: 'Your brilliant mind and inspiring passion for your goals.',
    fullNote:
      'You have a gorgeous blend of strength, sweetness, intelligence, and charm. Your authentic uniqueness is something to celebrate every single day.',
    icon: 'local_florist',
  },
  {
    id: 9,
    numberLabel: '09',
    title: 'Our Beautiful Memories',
    shortReason: 'How bravely you face every challenge with a gorgeous smile.',
    fullNote:
      'Every single moment shared with you becomes an instant favorite memory. From quiet conversations to loud laughs, they are treasures kept close to the heart.',
    icon: 'photo_library',
  },
  {
    id: 10,
    numberLabel: '10',
    title: 'Simply Because You Are Puspa.',
    shortReason: 'Simply because you are Puspa—uniquely, wonderfully, beautifully you.',
    fullNote:
      'No extra reason is ever needed. You are special simply for being exactly who you are—uniquely, wonderfully, and beautifully you.',
    icon: 'star',
  },
];

export const TIMELINE_CHAPTERS: TimelineChapter[] = [
  {
    chapter: 'Chapter One',
    title: 'The Day We Met',
    description:
      'Instant connection, late night study for exams, and laughing until our stomachs hurt.',
  },
  {
    chapter: 'Chapter Two',
    title: 'Chasing Sunsets',
    description:
      'Chasing sunsets and creating unforgettable playlists that defined our special year together.',
  },
  {
    chapter: 'Chapter Three',
    title: 'Today & Beyond',
    description:
      "Celebrating another fabulous year of Puspa's incredible journey through life!",
  },
];

export const LETTERS = {
  personal: {
    id: 'personal',
    label: 'Personal Note (Madam Ji)',
    footerLeft: 'Happy Birthday Madam Ji!',
    footerRight: '❤️🙌🏻✨',
    content:
      'Wish you many many happy returns of the day puspa (madam ji). God sabubele khusi re rakhantu. Janichhi eve to life re bahut sara problem chalichhi try kar sabu fix kariba pain. Bhagwan tate sabu muskil ru help karantu. Mu bahut lucky bhabuchhi nijaku bhagwan mate to bhalia gote mst frd deichhanti jie ki sabubele nija kasta bhuli ama mananka upare efforts die kasta bujhe. And mu to upare bahut ragichhi gali bi karichhi but tu sabubele calm heiki rahichhu. Au mu tate jete bi rageichhi and hurt karichhi sethipain sorry. Tate ara thara kahithili ki hurt kareibini but ei yr re bi tate bahut rageichhi. Thanks you yaar sabubele tu mate bujhichhu. God nku etiki request karibi ki jete tu ama mananka pain karichhu sethire bhagwan please tate khusi re rakhantu toh life re jetiki bi problem achi taku solve karidiantu. And lastly kahibi ki sabubele khusi re raha au please pila chinhibare bug karani jaha pain pare hurt habu. Again happy birthday madam ji ❤️🙌🏻✨🎉. May all your dreams come true. Stay blessed and keep shining! ❤️',
  },
  classic: {
    id: 'classic',
    label: 'Classic Wish',
    footerLeft: 'Happy Birthday!',
    footerRight: 'Forever Yours',
    content:
      'On this gorgeous day, I want to remind you how deeply cherished you are. Your smile brightens every room, and your kind heart makes the world infinitely more beautiful. May this year bring you endless joy, breathtaking adventures, and all the love your heart can hold. Happy Birthday, Puspa! ✨',
  },
} as const;
