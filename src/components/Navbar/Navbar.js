import React, { useState, useEffect } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import {
  AppBar, Toolbar, Box, IconButton, Button,
  Drawer, List, ListItem, ListItemButton, ListItemText,
  Typography, Divider, Badge, Avatar,
} from '@mui/material';
import {
  RestaurantMenu as RestaurantMenuIcon,
  Menu as MenuIcon,
  Close as CloseIcon,
  FavoriteBorder as FavoriteBorderIcon,
  Favorite as FavoriteIcon,
  DeleteOutline as DeleteIcon,
} from '@mui/icons-material';
import { useCart } from '../../context/CartContext';
import { useSite } from '../../context/SiteContext';
import { products } from '../../data/products';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const { wishlist, toggleWishlist } = useCart();
  const { siteInfo, restaurantLoaded } = useSite();
  const location = useLocation();
  const { slug: slugParam } = useParams();
  // اقرأ الـ slug من الـ URL مباشرة كـ fallback
  const slug = slugParam || window.location.pathname.split('/').filter(s => s && s !== 'menu' && s !== 'offers').pop() || '';

  useEffect(() => setMobileOpen(false), [location]);

  // روابط التنقل العادية
  const navLinks = [
    siteInfo.headerShowMenu   !== false && { to: slug ? `/menu/${slug}`   : '/menu',   label: siteInfo.headerNavMenu   || 'القائمة' },
    siteInfo.headerShowOffers !== false && { to: slug ? `/offers/${slug}` : '/offers', label: siteInfo.headerNavOffers || 'العروض'  },
  ].filter(Boolean);

  const wishlistItems = products.filter(p => wishlist.includes(p.id));

  const Logo = () => (
    <Box
      component={Link}
      to={slug ? `/menu/${slug}` : '/menu'}
      sx={{
        display: 'flex', alignItems: 'center', gap: 1.25,
        textDecoration: 'none', flexShrink: 0,
      }}
    >
      {siteInfo.headerLogoImage ? (
        <Box sx={{ width: 38, height: 38, borderRadius: '10px', overflow: 'hidden', flexShrink: 0 }}>
          <img src={siteInfo.headerLogoImage} alt="logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </Box>
      ) : (
        <Box sx={{
          width: 38, height: 38,
          background: 'var(--primary)',
          borderRadius: '10px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'white',
        }}>
          {siteInfo.headerLogoIcon && siteInfo.headerLogoIcon !== '🍽️'
            ? <span style={{ fontSize: 20 }}>{siteInfo.headerLogoIcon}</span>
            : <RestaurantMenuIcon sx={{ fontSize: 20 }} />
          }
        </Box>
      )}
      {restaurantLoaded ? (
        <Typography variant="h6" sx={{
          fontWeight: 800, fontSize: '1.3rem',
          color: 'var(--text-primary)',
          fontFamily: 'var(--font-arabic)',
        }}>
          {(siteInfo.headerLogoText || 'Bite&Delight').includes('&')
            ? <>
                {(siteInfo.headerLogoText || 'Bite&Delight').split('&')[0]}
                <Box component="span" sx={{ color: '#351' }}>&</Box>
                {(siteInfo.headerLogoText || 'Bite&Delight').split('&')[1]}
              </>
            : siteInfo.headerLogoText || 'Bite&Delight'
          }
        </Typography>
      ) : (
        <Box sx={{ width: 120, height: 20, borderRadius: '6px', bgcolor: '#eee', animation: 'pulse 1.5s ease-in-out infinite', '@keyframes pulse': { '0%,100%': { opacity: 1 }, '50%': { opacity: 0.4 } } }} />
      )}
    </Box>
  );

  return (
    <>
      <AppBar position="fixed" elevation={0} sx={{
        background: 'rgba(255,255,255,0.95)',
        backdropFilter: 'blur(20px)',
        boxShadow: '0 2px 24px rgba(0,0,0,0.08)',
        py: '6px',
        transition: 'all 0.25s cubic-bezier(0.4,0,0.2,1)',
      }}>
        <Toolbar sx={{
          maxWidth: 1200, width: '100%', mx: 'auto',
          px: { xs: 2, md: 3 }, gap: 3,
          justifyContent: 'space-between',
        }}>
          <Logo />

          {/* Desktop Nav Links */}
          <Box component="ul" sx={{
            display: { xs: 'none', md: 'flex' },
            alignItems: 'center', gap: 0.5,
            listStyle: 'none', m: 0, p: 0,
          }}>
            {navLinks.map((link) => (
              <Box component="li" key={link.to}>
                <Box component={Link} to={link.to} sx={{
                  px: '14px', py: '8px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.95rem', fontWeight: 600,
                  fontFamily: 'var(--font-arabic)',
                  color: location.pathname.startsWith(link.to.split('/').slice(0,2).join('/')) ? 'var(--primary)' : 'var(--text-secondary)',
                  background: location.pathname.startsWith(link.to.split('/').slice(0,2).join('/')) ? 'rgba(45,80,22,0.08)' : 'transparent',
                  textDecoration: 'none',
                  transition: 'var(--transition-fast)',
                  display: 'block',
                  '&:hover': { color: 'var(--primary)', background: 'rgba(45,80,22,0.08)' },
                }}>
                  {link.label}
                </Box>
              </Box>
            ))}
          </Box>

          {/* Actions */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexShrink: 0 }}>

            {/* Mobile Menu Toggle */}
            <IconButton
              sx={{ display: { md: 'none' }, color: '#351' }}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="القائمة"
            >
              {mobileOpen ? <CloseIcon /> : <MenuIcon />}
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="top" open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        sx={{
          display: { md: 'none' },
          '& .MuiDrawer-paper': {
            top: '64px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
            borderRadius: '0 0 20px 20px',
            overflow: 'hidden',
          },
        }}
      >
        <List sx={{ py: 1.5, px: 1 }}>
          {navLinks.map((link) => {
            const isActive = location.pathname === link.to;
            return (
              <ListItem key={link.to} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  component={Link} to={link.to}
                  sx={{
                    px: 2.5, py: 1.5, borderRadius: '12px',
                    background: isActive ? 'rgba(45,80,22,0.08)' : 'transparent',
                    '&:hover': { background: 'rgba(45,80,22,0.06)' },
                  }}
                >
                  {isActive && (
                    <Box sx={{
                      width: 4, height: 20, borderRadius: 4,
                      background: '#351', mr: 1.5, flexShrink: 0,
                    }} />
                  )}
                  <ListItemText
                    primary={link.label}
                    primaryTypographyProps={{
                      fontFamily: 'var(--font-arabic)',
                      fontWeight: isActive ? 700 : 500,
                      fontSize: '1rem',
                      color: isActive ? '#351' : 'var(--text-secondary)',
                    }}
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Drawer>

    </>
  );
}