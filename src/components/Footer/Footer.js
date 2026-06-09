import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Box, Typography, IconButton, Grid } from '@mui/material';
import {
  RestaurantMenu as RestaurantMenuIcon,
  Facebook as FacebookIcon,
  Instagram as InstagramIcon,
  LocationOn as LocationIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  AccessTime as TimeIcon,
  Code as CodeIcon,
} from '@mui/icons-material';
import { useSite } from '../../context/SiteContext';

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.117 1.528 5.847L.057 23.882a.5.5 0 0 0 .606.61l6.198-1.625A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.9a9.878 9.878 0 0 1-5.031-1.375l-.36-.214-3.733.979.995-3.638-.234-.374A9.865 9.865 0 0 1 2.1 12C2.1 6.533 6.533 2.1 12 2.1c5.467 0 9.9 4.433 9.9 9.9 0 5.467-4.433 9.9-9.9 9.9z"/>
  </svg>
);

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z"/>
  </svg>
);

const linkStyle = {
  fontSize: '0.88rem',
  color: 'rgba(255,255,255,0.6)',
  textDecoration: 'none',
  transition: 'color 0.2s',
  fontFamily: 'var(--font-arabic)',
  display: 'block',
  cursor: 'pointer',
  '&:hover': { color: 'white' },
};

export default function Footer() {
  const navigate = useNavigate();
  const { siteInfo, restaurantLoaded } = useSite();
  const { slug: slugParam } = useParams();
  // اقرأ الـ slug من الـ URL مباشرة كـ fallback
  const slug = slugParam || window.location.pathname.split('/').filter(s => s && s !== 'menu' && s !== 'offers').pop() || '';

  // أصناف المطعم الحقيقية (بتتحدث من Menu.js عبر SiteContext)
  const footerCategories = (siteInfo.categories || []).slice(0, 5);

  const goToCategory = (categoryId) => {
    const base = slug ? `/menu/${slug}` : '/menu';
    navigate(`${base}?category=${categoryId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const logoText = siteInfo.restaurantName || siteInfo.footerLogoText || 'المطعم';
  const tagline  = siteInfo.footerTagline  || siteInfo.tagline || '';
  const currentYear = new Date().getFullYear();
  const copyright = `© ${currentYear} ${siteInfo.restaurantName || ''}. جميع الحقوق محفوظة.`;
  const teamName  = siteInfo.footerTeamName || 'DevTeam';

  // فقط الأيقونات اللي عندها رابط حقيقي تظهر
  const socialButtons = [
    siteInfo.facebook  && { icon: <FacebookIcon />,  href: siteInfo.facebook },
    siteInfo.instagram && { icon: <InstagramIcon />, href: siteInfo.instagram },
    siteInfo.whatsapp  && { icon: <WhatsAppIcon />,  href: `https://wa.me/${siteInfo.whatsapp.replace(/\D/g,'')}` },
    siteInfo.tiktok    && { icon: <TikTokIcon />,    href: `https://tiktok.com/@${siteInfo.tiktok.replace('@','')}` },
  ].filter(Boolean);

  const contactItems = [
    { icon: <LocationIcon sx={{ fontSize: '1.1rem' }} />, text: siteInfo.address || 'شارع الرئيسي، المدينة' },
    { icon: <PhoneIcon    sx={{ fontSize: '1.1rem' }} />, text: siteInfo.phone   || '+970 59 000 0000' },
    { icon: <EmailIcon    sx={{ fontSize: '1.1rem' }} />, text: siteInfo.email   || 'hello@bitedelight.com' },
    { icon: <TimeIcon     sx={{ fontSize: '1.1rem' }} />, text: siteInfo.workHours || 'يومياً 10:00 ص – 11:00 م' },
  ];

  const quickLinks = [
    siteInfo.headerShowMenu   !== false && { label: siteInfo.headerNavMenu   || 'القائمة', to: slug ? `/menu/${slug}`   : '/menu'   },
    siteInfo.headerShowOffers !== false && { label: siteInfo.headerNavOffers || 'عروضنا',  to: slug ? `/offers/${slug}` : '/offers' },

  ].filter(Boolean);

  return (
    <Box component="footer" sx={{ background: 'var(--primary-dark)', color: 'rgba(255,255,255,0.85)', pt: { xs: 5, md: 8 } }}>
      <Box className="container">
        <Grid container spacing={{ xs: 4, md: 6 }} sx={{ pb: 6, borderBottom: '1px solid rgba(255,255,255,0.1)' }}>

          {/* Brand */}
          <Grid item xs={12} sm={12} md={5}>
            <Box
              sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 2, cursor: 'pointer' }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              {(siteInfo.headerLogoImage || siteInfo.footerLogoImage) ? (
                <Box sx={{ width: 36, height: 36, borderRadius: '8px', overflow: 'hidden' }}>
                  <img src={siteInfo.headerLogoImage || siteInfo.footerLogoImage} alt="logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </Box>
              ) : (
                <Box sx={{
                  width: 36, height: 36, background: 'rgba(255,255,255,0.1)',
                  borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white',
                }}>
                  <RestaurantMenuIcon sx={{ fontSize: 20 }} />
                </Box>
              )}
              {restaurantLoaded ? (
                <Typography variant="h6" sx={{ fontSize: '1.3rem', fontWeight: 800, color: 'white', fontFamily: 'var(--font-arabic)' }}>
                  {logoText}
                </Typography>
              ) : (
                <Box sx={{ width: 120, height: 20, borderRadius: '6px', bgcolor: 'rgba(255,255,255,0.15)', animation: 'pulse 1.5s ease-in-out infinite', '@keyframes pulse': { '0%,100%': { opacity: 1 }, '50%': { opacity: 0.4 } } }} />
              )}
            </Box>

            <Typography sx={{ fontSize: '0.88rem', lineHeight: 1.8, color: 'rgba(255,255,255,0.6)', mb: 3, fontFamily: 'var(--font-arabic)', maxWidth: 340 }}>
              {tagline}
            </Typography>

            <Box sx={{ display: 'flex', gap: 1.25 }}>
              {socialButtons.length > 0
                ? socialButtons.map((s, i) => (
                    <IconButton key={i} component="a" href={s.href}
                      target="_blank" rel="noopener noreferrer"
                      sx={{
                        width: 38, height: 38, borderRadius: '10px',
                        background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.7)',
                        '&:hover': { background: 'rgba(255,255,255,0.18)', color: 'white' },
                        transition: 'background 0.2s',
                      }}>
                      {s.icon}
                    </IconButton>
                  ))
                : <Typography sx={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.3)', fontFamily: 'var(--font-arabic)' }}>لا توجد روابط</Typography>
              }
            </Box>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={6} sm={4} md={2}>
            <Typography sx={{ fontSize: '1rem', fontWeight: 700, color: 'white', mb: 2.5, fontFamily: 'var(--font-arabic)' }}>
              روابط سريعة
            </Typography>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {quickLinks.map((link) => (
                <Box component="li" key={link.to}>
                  <Box component={Link} to={link.to} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} sx={linkStyle}>
                    {link.label}
                  </Box>
                </Box>
              ))}
            </Box>
          </Grid>

          {/* Categories */}
          <Grid item xs={6} sm={4} md={2}>
            <Typography sx={{ fontSize: '1rem', fontWeight: 700, color: 'white', mb: 2.5, fontFamily: 'var(--font-arabic)' }}>
              الفئات
            </Typography>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {footerCategories.length > 0
                ? footerCategories.map((cat) => (
                    <Box component="li" key={cat.id || cat.category}>
                      <Box component="span" onClick={() => goToCategory(String(cat.id || cat.category))} sx={linkStyle}>
                        {cat.name || cat.label}
                      </Box>
                    </Box>
                  ))
                : <Typography sx={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)', fontFamily: 'var(--font-arabic)' }}>جاري التحميل...</Typography>
              }
            </Box>
          </Grid>

          {/* Contact */}
          <Grid item xs={12} sm={4} md={3}>
            <Typography sx={{ fontSize: '1rem', fontWeight: 700, color: 'white', mb: 2.5, fontFamily: 'var(--font-arabic)' }}>
              تواصل معنا
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {contactItems.map((item, i) => (
                <Box key={i} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25 }}>
                  <Box sx={{ color: 'var(--accent-light)', flexShrink: 0, mt: '2px' }}>{item.icon}</Box>
                  <Typography sx={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--font-arabic)', lineHeight: 1.6 }}>
                    {item.text}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Grid>
        </Grid>

        {/* Bottom Bar */}
        <Box sx={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          py: 2.5, flexWrap: 'wrap', gap: 2,
        }}>
          <Typography sx={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.4)', fontFamily: 'var(--font-arabic)' }}>
            {copyright}
          </Typography>

          <Box
            component="span"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            sx={{
              display: 'flex', alignItems: 'center', gap: 1,
              px: 1.5, py: 0.75,
              background: 'rgba(255,255,255,0.07)',
              borderRadius: '8px',
              border: '1px solid rgba(255,255,255,0.12)',
              textDecoration: 'none',
              cursor: 'pointer',
              transition: 'all 0.2s',
              '&:hover': {
                background: 'rgba(255,255,255,0.14)',
                borderColor: 'rgba(255,255,255,0.25)',
              },
            }}
          >
            <CodeIcon sx={{ fontSize: '1rem', color: 'var(--accent-light)' }} />
            <Typography sx={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)', fontFamily: 'var(--font-arabic)', lineHeight: 1 }}>
              تطوير
            </Typography>
            <Typography sx={{ fontSize: '0.85rem', fontWeight: 700, color: 'rgba(255,255,255,0.85)', fontFamily: 'monospace', lineHeight: 1 }}>
              {teamName}
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}