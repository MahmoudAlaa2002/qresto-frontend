import React, { createContext, useContext, useState } from 'react';

const INITIAL_SITE_INFO = {
  restaurantName: 'Bite & Delight',
  tagline: 'أشهى الأطباق تُوصَل لباب بيتك',
  phone: '+970 59 123 4567',
  phone2: '+970 59 765 4321',
  email: 'info@bitedelight.ps',
  address: 'شارع الرئيسي، المدينة، الطابق الأول، مجمع النور',
  workHours: 'الأحد - الخميس: 10:00 ص - 11:00 م',
  workHours2: 'الجمعة - السبت: 10:00 ص - 12:00 م',
  facebook: '',
  instagram: '',
  whatsapp: '',
  heroTitle1: 'نكهات استثنائية',
  heroTitle2: 'تجربة لا تُنسى',
  heroBadge: 'نكهات استثنائية من حول العالم',
  heroDesc: 'نقدم لك أشهى الأطباق المحضرة من أفضل المكونات الطازجة بإبداع طهاتنا لتستمتع بكل لقمة.',
  heroBtn1: 'استكشف القائمة',
  heroBtn2: 'شاهد الفيديو',
  heroRating: '4.8',
  heroRatingTxt: '+2K تقييم من عملائنا',
  heroDelivery1: 'توصيل سريع',
  heroDelivery2: 'خلال 30-45 دقيقة',
  heroImage: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=80',
  stat1Value: '500+', stat1Label: 'طبق شهي',
  stat2Value: '50K+', stat2Label: 'عميل سعيد',
  stat3Value: '4.8★', stat3Label: 'تقييم متوسط',
  stat4Value: '30د', stat4Label: 'وقت التوصيل',
  aboutMission: 'نؤمن بأن الطعام الجيد يجمع الناس ويصنع الذكريات.',
  primaryColor: '#335511',
  secondaryColor: '#e85d24',
  // Header settings
  headerLogoText: 'Bite&Delight',
  headerLogoIcon: '🍽️',
  headerLogoImage: '',        // if set, show image instead of icon+text
  headerNavOffers: 'عروضنا',
  headerNavMenu: 'القائمة',
  headerNavAbout: 'من نحن',
  headerShowOffers: true,
  headerShowMenu: true,
  headerShowAbout: true,
  // Footer settings
  footerLogoText: 'Bite&Delight',
  footerLogoImage: '',
  footerTagline: 'نقدم لك أشهى الأطباق المحضرة من أفضل المكونات الطازجة بإبداع طهاتنا لتستمتع بكل لقمة.',
  footerCopyright: '© 2026 Bite & Delight. جميع الحقوق محفوظة.',
  footerTeamName: 'DevTeam',
  footerTeamUrl: 'https://your-website.com',
  // About page content
  aboutHeroTitle: 'قصة شغف\nتذوقها في كل لقمة',
  aboutHeroSubtitle: 'منذ عام 2018 ونحن نخطو بثبات لنكون وجهتكم الأولى لأرقى الأطباق العالمية والمحلية المحضرة بكل حب.',
  aboutStat1Value: '3+',  aboutStat1Label: 'جوائز تميز',
  aboutStat2Value: '50K+', aboutStat2Label: 'عميل سعيد',
  aboutStat3Value: '12+', aboutStat3Label: 'شيف محترف',
  aboutStat4Value: '4.9', aboutStat4Label: 'تقييم عام',
  aboutWhyTitle: 'لماذا نختلف عن البقية؟',
  aboutMissionText: 'هل أنت مستعد لتجربة لا تُنسى؟',
  aboutCtaBtn: 'اطلب الآن',
  // Offers page
  offersHeroTitle: 'عروضنا الحصرية',
  offersHeroSubtitle: 'استمتع بأفضل العروض والخصومات على أشهى الأطباق',
};

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [siteInfo, setSiteInfo] = useState(INITIAL_SITE_INFO);
  const [restaurantLoaded, setRestaurantLoaded] = useState(false);

  // يتنادى من Menu.js لما تتحمل بيانات المطعم من الـ API
  const updateFromRestaurant = (restaurant) => {
    if (!restaurant) return;
    setRestaurantLoaded(true);
    const STORAGE_BASE = (process.env.REACT_APP_API_URL || 'http://qresto.test/api').replace('/api', '');
    setSiteInfo(prev => ({
      ...prev,
      restaurantName:  restaurant.name      || prev.restaurantName,
      headerLogoText:  restaurant.name      || prev.headerLogoText,
      headerLogoImage: restaurant.logo
        ? `${STORAGE_BASE}/storage/${restaurant.logo}`
        : '',
      phone:           restaurant.phone     || prev.phone,
      address:         restaurant.address   || prev.address,
      workHours:       restaurant.work_hours|| prev.workHours,
      whatsapp:        restaurant.whatsapp  || prev.whatsapp,
      facebook:        restaurant.facebook  || prev.facebook,
      instagram:       restaurant.instagram || prev.instagram,
      primaryColor:    restaurant.primary_color   || prev.primaryColor,
      secondaryColor:  restaurant.secondary_color || prev.secondaryColor,
      categories:      restaurant.categories || prev.categories || [],
    }));
  };

  return (
    <SiteContext.Provider value={{ siteInfo, setSiteInfo, updateFromRestaurant, restaurantLoaded }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  return useContext(SiteContext);
}

export { INITIAL_SITE_INFO };