import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import {
  Box, Typography, Grid, Container, IconButton, CardContent, Card,
  Dialog, DialogContent, Slide, Chip, Button,
} from '@mui/material';
import {
  LocalFireDepartment as FireIcon,
  EventAvailable as CalendarIcon,
  Close as CloseIcon,
  Discount as DiscountIcon,
  LocalShipping as ShippingIcon,
} from '@mui/icons-material';
import { keyframes } from '@mui/system';

import { api } from '../services/api';
import { useParams } from 'react-router-dom';

const pulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(232,93,36,0.4); }
  70% { box-shadow: 0 0 0 12px rgba(232,93,36,0); }
  100% { box-shadow: 0 0 0 0 rgba(232,93,36,0); }
`;

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

// ── تحويل بيانات الـ API لصيغة الفرونت ──
// الباك بيرجع discount_percent — نحسب السعر بعد الخصم منه
const mapOffer = (o) => {
  const originalPrice  = parseFloat(o.meal?.price || 0);
  const discountPrice  = o.discount_percent && originalPrice > 0
    ? parseFloat((originalPrice * (1 - o.discount_percent / 100)).toFixed(2))
    : originalPrice;

  const storageBase = (process.env.REACT_APP_API_URL || 'http://qresto.test/api')
    .replace('/api', '');

  return {
    id:              o.id,
    name:            o.meal?.name || o.title,
    description:     o.description || '',
    fullDescription: o.description || '',
    image:           o.meal?.images?.[0]?.image
                       ? `${storageBase}/storage/${o.meal.images[0].image}`
                       : (o.image || ''),
    originalPrice,
    discountPrice,
    validUntil:      o.expires_at
                       ? new Date(o.expires_at).toLocaleDateString('ar-SA')
                       : 'غير محدد',
    badge:           o.title || '',
    badgeType:       'primary',
    freeDelivery:    false,
    rating:          0,
    terms:           '',
  };
};

// ─── Dialog تفاصيل العرض ───────────────────────────────────────
function OfferDialog({ offer, open, onClose }) {
  if (!offer) return null;

  const discountPct = offer.discountPrice < offer.originalPrice
    ? Math.round((1 - offer.discountPrice / offer.originalPrice) * 100)
    : null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      TransitionComponent={Transition}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: { xs: '20px 20px 0 0', sm: '24px' },
          overflow: 'hidden',
          m: 0,
          position: { xs: 'fixed', sm: 'relative' },
          bottom: { xs: 0, sm: 'auto' },
          left: { xs: 0, sm: 'auto' },
          right: { xs: 0, sm: 'auto' },
          width: { xs: '100%', sm: 'calc(100% - 48px)' },
          maxWidth: { sm: '600px' },
          mx: { sm: 'auto' },
          maxHeight: { xs: '92dvh', sm: '90vh' },
        },
      }}
      sx={{ '& .MuiDialog-container': { alignItems: { xs: 'flex-end', sm: 'center' } } }}
    >
      <Box sx={{ position: 'relative', paddingTop: { xs: '32%', sm: '48%' }, background: '#f0ede8', flexShrink: 0 }}>
        {offer.image && (
          <Box component="img" src={offer.image} alt={offer.name}
            sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        )}
        <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 60%)' }} />

        <Box sx={{ position: 'absolute', bottom: 16, right: 16, left: 56 }}>
          <Typography sx={{ color: 'white', fontWeight: 900, fontSize: { xs: '1.15rem', sm: '1.4rem' }, fontFamily: 'var(--font-arabic)', lineHeight: 1.3 }}>
            {offer.name}
          </Typography>
        </Box>

        {discountPct && (
          <Box sx={{ position: 'absolute', top: 16, right: 16, bgcolor: '#e85d24', color: 'white', borderRadius: '12px', px: 1.5, py: 0.5, fontWeight: 900, fontSize: '1rem' }}>
            -{discountPct}%
          </Box>
        )}

        {offer.freeDelivery && (
          <Box sx={{ position: 'absolute', top: 16, left: 56, bgcolor: '#335511', color: 'white', borderRadius: '12px', px: 1.5, py: 0.5, fontWeight: 700, fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <ShippingIcon sx={{ fontSize: 14 }} /> توصيل مجاني
          </Box>
        )}

        <IconButton onClick={onClose} sx={{ position: 'absolute', top: 12, left: 12, bgcolor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(8px)', width: { xs: 40, sm: 36 }, height: { xs: 40, sm: 36 } }}>
          <CloseIcon sx={{ fontSize: 18 }} />
        </IconButton>
      </Box>

      <DialogContent sx={{ p: { xs: 1.5, sm: 3 }, display: 'flex', flexDirection: 'column', gap: { xs: 1.25, sm: 2 } }}>
        {offer.fullDescription && (
          <Typography sx={{ color: '#555', lineHeight: 1.8, fontSize: { xs: '0.82rem', sm: '0.95rem' }, fontFamily: 'var(--font-arabic)' }}>
            {offer.fullDescription}
          </Typography>
        )}

        <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1.25, sm: 2 }, p: { xs: 1.25, sm: 2 }, borderRadius: '16px', bgcolor: 'rgba(51,85,17,0.05)', border: '1.5px solid rgba(51,85,17,0.1)' }}>
          <DiscountIcon sx={{ color: 'var(--primary)', fontSize: { xs: '1.4rem', sm: '1.8rem' }, flexShrink: 0 }} />
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, flexWrap: 'wrap' }}>
              <Typography sx={{ fontSize: { xs: '1.5rem', sm: '1.8rem' }, fontWeight: 900, color: 'var(--primary)', fontFamily: 'var(--font-arabic)', lineHeight: 1 }}>
                ₪{offer.discountPrice.toFixed(2)}
              </Typography>
              {offer.discountPrice < offer.originalPrice && (
                <Typography sx={{ fontSize: '1rem', fontWeight: 600, color: '#aaa', textDecoration: 'line-through', fontFamily: 'var(--font-arabic)' }}>
                  ₪{offer.originalPrice.toFixed(2)}
                </Typography>
              )}
              {discountPct && (
                <Chip label={`توفير ₪${(offer.originalPrice - offer.discountPrice).toFixed(2)}`} size="small"
                  sx={{ bgcolor: '#fef3c7', color: '#92400e', fontWeight: 700, fontSize: '0.72rem', fontFamily: 'var(--font-arabic)' }} />
              )}
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5 }}>
              <CalendarIcon sx={{ fontSize: '0.8rem', color: '#888' }} />
              <Typography sx={{ fontSize: '0.78rem', color: '#888', fontFamily: 'var(--font-arabic)' }}>
                صالح حتى: {offer.validUntil}
              </Typography>
            </Box>
          </Box>
        </Box>

        <Button onClick={onClose} variant="contained" fullWidth sx={{ borderRadius: '50px', py: { xs: 1.25, sm: 1.5 }, fontFamily: 'var(--font-arabic)', fontWeight: 800, fontSize: '1rem', bgcolor: 'var(--primary)', '&:hover': { bgcolor: 'var(--primary-dark)' }, boxShadow: '0 6px 20px rgba(51,85,17,0.3)' }}>
          حسناً، فهمت!
        </Button>
      </DialogContent>
    </Dialog>
  );
}

// ─── OfferCard ────────────────────────────────────────────────
function OfferCard({ offer, index, onOpen }) {


  return (
    <Card onClick={() => onOpen(offer)} sx={{
      borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)',
      display: 'flex', flexDirection: 'column', height: '100%', transition: 'var(--transition)', overflow: 'hidden',
      animation: 'fadeInUp 0.5s ease both', animationDelay: `${index * 0.06}s`, opacity: 0, cursor: 'pointer',
      '@keyframes fadeInUp': { from: { opacity: 0, transform: 'translateY(20px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
      '&:hover': { boxShadow: 'var(--shadow-lg)', transform: 'translateY(-6px)', '& .offer-card-image': { transform: 'scale(1.07)' } },
    }}>
      <Box sx={{ position: 'relative', paddingTop: '62%', overflow: 'hidden', background: 'var(--cream-dark)' }}>
        {offer.image && (
          <Box className="offer-card-image" component="img" src={offer.image} alt={offer.name} loading="lazy"
            sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} />
        )}

        {offer.badge && (
          <Box className={`product-badge badge-${offer.badgeType || 'primary'}`}>
            {offer.discountPrice < offer.originalPrice
              ? `${offer.badge} · -${Math.round((1 - offer.discountPrice / offer.originalPrice) * 100)}%`
              : offer.badge}
          </Box>
        )}

        {offer.freeDelivery && (
          <Box sx={{ position: 'absolute', bottom: 8, right: 8, bgcolor: '#335511', color: 'white', borderRadius: '8px', px: 1, py: 0.3, fontSize: '0.7rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 0.4 }}>
            <ShippingIcon sx={{ fontSize: 11 }} /> مجاني
          </Box>
        )}


      </Box>

      <CardContent sx={{ p: 2, display: 'flex', flexDirection: 'column', flex: 1, gap: 1, '&:last-child': { pb: 2 } }}>
        <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.4, fontFamily: 'var(--font-arabic)' }}>
          {offer.name}
        </Typography>

        {offer.description && (
          <Typography sx={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.6, flex: 1, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', fontFamily: 'var(--font-arabic)' }}>
            {offer.description}
          </Typography>
        )}

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
          <CalendarIcon sx={{ fontSize: '0.85rem', color: 'var(--primary)' }} />
          <Typography sx={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-arabic)' }}>
            صالح حتى: {offer.validUntil}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 0.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
            <Typography sx={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-arabic)' }}>
              ₪{offer.discountPrice.toFixed(2)}
            </Typography>
            {offer.discountPrice < offer.originalPrice && (
              <Typography sx={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', textDecoration: 'line-through', fontFamily: 'var(--font-arabic)' }}>
                ₪{offer.originalPrice.toFixed(2)}
              </Typography>
            )}
          </Box>

        </Box>
      </CardContent>
    </Card>
  );
}

// ─── OffersPage ───────────────────────────────────────────────
export default function OffersPage() {
  const { slug: slugParam } = useParams();
  // اقرأ الـ slug من الـ URL مباشرة كـ fallback
  const slug = slugParam || window.location.pathname.split('/').filter(Boolean).pop() || '';
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [offers, setOffers]               = useState([]);
  const [loading, setLoading]             = useState(true);

  useEffect(() => {
    if (!slug) return;
    api.getMenuOffers(slug)
      .then(data => {
        if (Array.isArray(data)) setOffers(data.map(mapOffer));
      })
      .catch(err => console.error('offers fetch error:', err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Box sx={{ bgcolor: 'var(--cream, #f9f9f7)', minHeight: '100vh', pb: { xs: 6, md: 10 } }}>
      <Box sx={{ background: 'linear-gradient(135deg, #335511 0%, #4a701c 100%)', pt: { xs: 12, md: 15 }, pb: { xs: 8, md: 12 }, color: 'white', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <Box sx={{ position: 'absolute', inset: 0, opacity: 0.07, backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />
        <Container sx={{ position: 'relative', zIndex: 1, px: { xs: 2, md: 3 } }}>
          <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, px: 2.5, py: 0.8, background: 'rgba(255,255,255,0.15)', borderRadius: '50px', border: '1px solid rgba(255,255,255,0.2)', mb: 3, animation: `${pulse} 2.5s infinite` }}>
            <FireIcon sx={{ color: '#ffca28', fontSize: '1.2rem' }} />
            <Typography variant="subtitle2" sx={{ fontWeight: 800, fontFamily: 'var(--font-arabic)' }}>عروض حصرية 2026</Typography>
          </Box>
          <Typography variant="h1" sx={{ fontWeight: 900, fontFamily: 'var(--font-arabic)', mb: 2, fontSize: { xs: '1.8rem', sm: '2.5rem', md: '3.8rem' } }}>
            وفر أكثر، استمتع أكثر
          </Typography>
          <Typography sx={{ opacity: 0.85, maxWidth: '600px', mx: 'auto', fontFamily: 'var(--font-arabic)', fontSize: { xs: '0.95rem', md: '1.1rem' } }}>
            اضغط على أي عرض لرؤية التفاصيل كاملة
          </Typography>
        </Container>
      </Box>

      <Container sx={{ py: { xs: 5, md: 8 }, px: { xs: 2, md: 3 } }}>
        {loading ? (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography sx={{ color: '#999', fontFamily: 'var(--font-arabic)' }}>جاري تحميل العروض...</Typography>
          </Box>
        ) : offers.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography sx={{ color: '#999', fontFamily: 'var(--font-arabic)' }}>لا توجد عروض متاحة حالياً</Typography>
          </Box>
        ) : (
          <Grid container spacing={{ xs: 2, md: 3 }}>
            {offers.map((offer, i) => (
              <Grid item xs={6} sm={6} md={4} lg={3} key={offer.id} sx={{ display: 'flex' }}>
                <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column' }}>
                  <OfferCard offer={offer} index={i} onOpen={setSelectedOffer} />
                </Box>
              </Grid>
            ))}
          </Grid>
        )}
      </Container>

      <OfferDialog offer={selectedOffer} open={!!selectedOffer} onClose={() => setSelectedOffer(null)} />
    </Box>
  );
}