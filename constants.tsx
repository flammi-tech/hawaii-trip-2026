
import React from 'react';
import { DayPlan, HotelInfo, ChecklistItem } from './types';

export const HOTELS: HotelInfo[] = [
  { dates: '12/29 - 1/1', name: 'OUTRIGGER Reef Waikiki Beach Resort', location: '威基基 (Waikiki)', tag: 'Beachfront' },
  { dates: '1/1 - 1/3', name: 'Embassy Suites by Hilton Oahu Kapolei', location: '西岸 (West Coast)', tag: 'Family Suite' },
  { dates: '1/3 - 1/6', name: 'Hilton Grand Vacations Club Kings’ Land', location: '大岛 (Big Island)', tag: 'Resort' },
  { dates: '1/6 - 1/7', name: 'Ala Moana Honolulu', location: '威基基 (Waikiki)', tag: 'Shopping' }
];

export const CHECKLIST: ChecklistItem[] = [
  { id: 'evus', label: '打印 EVUS 和机票行程单' },
  { id: 'license', label: '带好日本驾照 + 国际驾照 (IDP)' },
  { id: 'diamond-head', label: '抢 12/31 钻石头山门票 (8:00 AM)' },
  { id: 'reservations', label: '预订 Chief\'s Luau (1/2) 和 魔鬼鱼夜潜 (1/3)' },
  { id: 'booster', label: '购买浮潜面镜和呼吸管' },
  { id: 'jacket', label: '带厚外套 (Mauna Kea 观星用)' }
];

export const ITINERARY: DayPlan[] = [
  {
    day: 1, date: '12/29', title: '抵达威基基 (Waikiki)',
    locationQuery: 'Outrigger Reef Waikiki Beach Resort',
    items: [
      { time: '上午', activity: '抵达 HNL 机场，打车去酒店', note: '开启夏威夷时光' },
      { time: '午餐', activity: 'Steak Shack', note: '经典的沙滩牛排饭', link: 'https://www.steakshackwaikiki.com/' },
      { time: '下午', activity: '酒店泳池或 Kalia Beach 踩水', note: '初步调整时差' },
      { time: '晚餐', activity: 'Monkeypod Kitchen', note: '尝试 Mai Tai 鸡尾酒', link: 'https://www.monkeypodkitchen.com/' }
    ],
    tasks: ['去 Ross/ABC Store 买水母衣和防晒霜']
  },
  {
    day: 2, date: '12/30', title: '海龟峡谷 (Turtle Canyon)',
    locationQuery: 'Turtle Canyon Snorkel',
    items: [
      { time: '09:00', activity: 'Holokai Catamaran 船潜', note: '寻找海龟', link: 'https://holokaicatamaran.com/' },
      { time: '中午', activity: 'Musubi Cafe Iyasume 饭团', note: '快餐简餐', link: 'https://www.iyasumehawaii.com/' },
      { time: '下午', activity: '威基基逛街或午睡', note: '休息恢复体力' },
      { time: '晚餐', activity: 'Marukame Udon 或 Paia Fish Market', link: 'https://www.marugameudon.com/' }
    ]
  },
  {
    day: 3, date: '12/31', title: '钻石头山 & 跨年烟花',
    locationQuery: 'Diamond Head State Monument',
    items: [
      { time: '08:00', activity: '爬钻石头山', note: '需提前预约', link: 'https://gohawaii.com/islands/oahu/regions/honolulu/diamond-head-state-monument' },
      { time: '午餐', activity: 'Monsarrat Ave 美食探索', note: 'Pioneer Saloon 或 Diamond Head Market 司康饼', link: 'http://pioneer-saloon.net/' },
      { time: '14:00', activity: '全家强制午睡', note: '为跨年夜储备能量' },
      { time: '23:55', activity: 'Outrigger 沙滩看跨年烟花', note: '迎来 2026 年！' }
    ]
  },
  {
    day: 4, date: '1/1', title: '搬家 & 西岸奥特莱斯',
    locationQuery: 'Waikele Premium Outlets',
    items: [
      { time: '上午', activity: '取车 (Enterprise)', note: '前往西岸' },
      { time: '中午', activity: 'Waikele Premium Outlets 购物', note: '新年开购', link: 'https://www.premiumoutlets.com/outlet/waikele' },
      { time: '下午', activity: '入住 Embassy Suites Kapolei', note: '科奥利纳泻湖 (Ko Olina) 浮潜' },
      { time: '傍晚', activity: 'Ko Olina Lagoon 4 看日落', note: '绝美余晖' }
    ]
  },
  {
    day: 5, date: '1/2', title: '珍珠港 & 鲁奥晚宴',
    locationQuery: 'Pearl Harbor National Memorial',
    items: [
      { time: '上午', activity: '珍珠港 密苏里号战列舰', note: '历史之旅', link: 'https://www.ussmissouri.org/' },
      { time: '14:45', activity: '亚利桑那号纪念馆 (USS Arizona)', note: '需预约', link: 'https://www.nps.gov/valr/index.htm' },
      { time: '17:30', activity: 'Chief\'s Luau (Wet \'n\' Wild)', note: '火刀舞和草裙舞盛宴', link: 'https://www.chiefsluau.com/' }
    ]
  },
  {
    day: 6, date: '1/3', title: '登陆大岛 (Big Island)',
    locationQuery: 'Keauhou Bay',
    items: [
      { time: '上午', activity: '飞往大岛 Kona (KOA)', note: '机场取车' },
      { time: '中午', activity: 'Costco 采购', note: '买 Poke 和 早餐食材' },
      { time: '下午', activity: '入住 Kings\' Land', note: '玩酒店滑梯泳池' },
      { time: '晚上', activity: 'Keauhou Bay 魔鬼鱼夜潜', note: '震撼体验', link: 'https://www.mantarayadv.com/' }
    ]
  },
  {
    day: 7, date: '1/4', title: '火山国家公园特种兵',
    locationQuery: 'Hawaii Volcanoes National Park',
    items: [
      { time: '09:00', activity: 'Saddle Road 横穿大岛', note: '风景优美' },
      { time: '13:00', activity: '火山国家公园', note: '熔岩隧道, 火山口', link: 'https://www.nps.gov/havo/index.htm' },
      { time: '16:30', activity: '普纳鲁吾黑沙滩', note: '看海龟在黑沙滩休息' }
    ]
  },
  {
    day: 8, date: '1/5', title: '观鲸 & Mauna Kea 星空',
    locationQuery: 'Mauna Kea Visitor Information Station',
    items: [
      { time: '上午', activity: 'Pu\'ukoholā Heiau 岸边观鲸', note: '运气大考验' },
      { time: '中午', activity: 'Waipio Valley Lookout', note: 'Tex Drive In 甜甜圈', link: 'https://www.texdrivein.com/' },
      { time: '16:00', activity: '上 Mauna Kea 游客中心', note: '穿上最厚的羽绒服', link: 'https://www.ifa.hawaii.edu/info/vis/' },
      { time: '18:00', activity: '看云海日落 & 观星', note: '世界顶级观星地' }
    ]
  },
  {
    day: 9, date: '1/6', title: '重返檀香山',
    locationQuery: 'Ala Moana Center',
    items: [
      { time: '上午', activity: 'UCC 咖啡园', note: '吃冰淇淋, 买特产', link: 'https://www.ucc-hawaii.com/' },
      { time: '中午', activity: '飞回檀香山 (HNL)', note: '收心返程' },
      { time: '下午', activity: 'Ala Moana Center', note: '最后补货', link: 'https://www.alamoanacenter.com/' }
    ]
  },
  {
    day: 10, date: '1/7', title: '返程东京',
    locationQuery: 'Daniel K. Inouye International Airport',
    items: [
      { time: '中午', activity: '飞回东京', note: '旅程圆满结束' }
    ]
  }
];

export const Icons = {
  Palm: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v18M3 12h18" />
    </svg>
  ),
  Map: () => (
    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
    </svg>
  ),
  Hotel: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  ),
  Check: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  ),
  Link: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
  )
};
