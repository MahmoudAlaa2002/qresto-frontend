import React, { useState } from 'react';
import {
  Card,
  CardContent,
  Box,
  Typography,
  IconButton,
  Dialog,
  DialogContent,
  Chip,
  Grid,
  Divider,
  Paper,
  Button,
  useMediaQuery,
  useTheme,
  Slide,
} from '@mui/material';
import {
  AccessTime as ClockIcon,
  Add as AddIcon,
  Remove as RemoveIcon,
  Close as CloseIcon,
  ArrowBackIosNew as BackIcon,
} from '@mui/icons-material';
import { products } from '../../data/products';

// Slide transition للـ Dialog
const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function ProductCard({ product, style }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const [open, setOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  // Related products
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  // ── Dialog handlers ────────────────────────────────────
  const handleOpenDialog = (e) => {
    e.preventDefault();
    setOpen(true);
    setActiveImage(0);
    setQuantity(1);
  };

  const handleCloseDialog = () => {
    setOpen(false);
  };

  return (
    <>
      {/* ════════════ CARD ════════════ */}
      <Card
        onClick={handleOpenDialog}
        style={style}
        sx={{
          textDecoration: 'none',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-light)',
          boxShadow: 'var(--shadow-sm)',
          display: 'flex',
          flexDirection: 'column',
          cursor: 'pointer',
          transition: 'var(--transition)',
          overflow: 'hidden',
          animation: 'fadeInUp 0.5s ease both',
          opacity: 0,
          '&:hover': {
            boxShadow: 'var(--shadow-lg)',
            transform: 'translateY(-6px)',
            '& .product-card-image': {
              transform: 'scale(1.07)',
            },
          },
        }}
      >
        {/* Image */}
        <Box sx={{ position: 'relative', paddingTop: '62%', overflow: 'hidden', background: 'var(--cream-dark)' }}>
          <Box
            className="product-card-image"
            component="img"
            src={product.image}
            alt={product.name}
            loading="lazy"
            sx={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.5s ease',
            }}
          />

          {/* Badge */}
          {product.badge && (
            <Box className={`product-badge badge-${product.badgeType || 'primary'}`}>
              {product.badge}
            </Box>
          )}
        </Box>

        {/* Body */}
        <CardContent
          sx={{
            p: 2,
            display: 'flex',
            flexDirection: 'column',
            flex: 1,
            gap: 1,
            '&:last-child': { pb: 2 },
          }}
        >
          <Typography
            variant="h6"
            sx={{
              fontSize: '1rem',
              fontWeight: 700,
              color: 'var(--text-primary)',
              lineHeight: 1.4,
              fontFamily: 'var(--font-arabic)',
            }}
          >
            {product.name}
          </Typography>

          <Typography
            sx={{
              fontSize: '0.82rem',
              color: 'var(--text-muted)',
              lineHeight: 1.6,
              flex: 1,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              fontFamily: 'var(--font-arabic)',
            }}
          >
            {product.description}
          </Typography>

          {/* Footer */}
          <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
            <Typography
              sx={{
                fontSize: '1.15rem',
                fontWeight: 800,
                color: 'var(--text-primary)',
                fontFamily: 'var(--font-arabic)',
              }}
            >
              ₪{product.price.toFixed(2)}
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* ════════════ DIALOG ════════════ */}
      <Dialog
        open={open}
        onClose={handleCloseDialog}
        TransitionComponent={Transition}
        fullScreen={isMobile}
        maxWidth="md"
        fullWidth
        scroll="paper"
        sx={{
          '& .MuiDialog-paper': {
            borderRadius: isMobile ? 0 : '24px',
            overflowX: 'hidden',
            maxHeight: isMobile ? '100%' : '90vh',
            width: '100%',
            m: isMobile ? 0 : 2,
          },
          '& .MuiDialog-container': {
            alignItems: isMobile ? 'flex-end' : 'center',
          },
          '& .MuiBackdrop-root': {
            backdropFilter: 'blur(4px)',
            backgroundColor: 'rgba(0,0,0,0.5)',
          },
        }}
      >
        {/* ── Dialog Header ── */}
        <Box sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: { xs: 2, md: 3 },
          py: { xs: 1.5, md: 2 },
          borderBottom: '1px solid #eee',
          bgcolor: 'white',
          position: 'sticky',
          top: 0,
          zIndex: 10,
        }}>
          <Button
            startIcon={<BackIcon sx={{ fontSize: '0.85rem !important' }} />}
            onClick={handleCloseDialog}
            sx={{
              color: '#666',
              fontFamily: 'var(--font-arabic)',
              fontWeight: 700,
              fontSize: '0.9rem',
              gap: 0.5,
              '&:hover': { color: 'var(--primary)' },
              '& .MuiButton-startIcon': { marginLeft: 0, marginRight: 0 },
            }}
          >
            إغلاق
          </Button>

          <Box sx={{ display: { xs: 'none', sm: 'flex' }, alignItems: 'center', gap: 1, color: '#999', fontSize: '0.85rem' }}>
            <Typography sx={{ fontSize: '0.85rem', color: '#888', fontWeight: 700, fontFamily: 'var(--font-arabic)' }}>
              القائمة
            </Typography>
            <span>/</span>
            <Typography sx={{ fontSize: '0.85rem', color: '#444', fontWeight: 700, fontFamily: 'var(--font-arabic)' }}>
              {product.name}
            </Typography>
          </Box>

          <IconButton onClick={handleCloseDialog} size="small" sx={{ color: '#999' }}>
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>

        {/* ── Dialog Content ── */}
        <DialogContent sx={{ p: 0, bgcolor: '#f9f9f7', overflowX: 'hidden' }}>
          <Box sx={{ p: { xs: 2, sm: 3, md: 4 }, width: '100%', boxSizing: 'border-box' }}>
            <Grid container spacing={{ xs: 2, md: 4 }} sx={{ width: '100%', m: 0 }}>

              {/* ── Images ── */}
              <Grid item xs={12} md={6}>
                <Box>
                  <Box sx={{
                    position: 'relative',
                    borderRadius: '20px',
                    overflow: 'hidden',
                    aspectRatio: '1/1',
                    bgcolor: '#fff',
                    border: '1px solid #eee',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.05)',
                  }}>
                    <Box
                      component="img"
                      src={product.images ? (product.images[activeImage] || product.image) : product.image}
                      alt={product.name}
                      sx={{ width: '100%', height: '100%', objectFit: 'cover', transition: '0.5s ease' }}
                    />
                    {product.badge && (
                      <Chip
                        label={product.badge}
                        sx={{
                          position: 'absolute', top: 16, right: 16,
                          bgcolor: 'var(--primary)', color: 'white',
                          fontWeight: 800, px: 1, fontFamily: 'var(--font-arabic)',
                        }}
                      />
                    )}
                  </Box>

                  {product.images && product.images.length > 1 && (
                    <Box sx={{ display: 'flex', gap: 1.5, mt: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                      {product.images.map((img, i) => (
                        <Box
                          key={i}
                          onClick={() => setActiveImage(i)}
                          sx={{
                            width: { xs: 52, md: 64 },
                            height: { xs: 52, md: 64 },
                            borderRadius: '12px',
                            overflow: 'hidden',
                            cursor: 'pointer',
                            border: `3px solid ${activeImage === i ? 'var(--primary)' : 'white'}`,
                            boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
                            transition: '0.2s',
                          }}
                        >
                          <img src={img} alt={`thumb-${i}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </Box>
                      ))}
                    </Box>
                  )}
                </Box>
              </Grid>

              {/* ── Details ── */}
              <Grid item xs={12} md={6}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>

                  {/* Name */}
                  <Box>
                    <Typography variant="h4" sx={{
                      fontWeight: 900,
                      mb: 1,
                      fontFamily: 'var(--font-arabic)',
                      color: '#1a1a1a',
                      fontSize: { xs: '1.4rem', sm: '1.7rem', md: '2rem' },
                    }}>
                      {product.name}
                    </Typography>
                  </Box>

                  {/* Description */}
                  <Typography sx={{
                    color: '#555',
                    lineHeight: 1.8,
                    fontSize: { xs: '0.9rem', md: '1rem' },
                    fontFamily: 'var(--font-arabic)',
                  }}>
                    {product.description}
                  </Typography>

                  {/* Price + Delivery */}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
                    <Typography sx={{
                      fontSize: { xs: '1.8rem', md: '2.3rem' },
                      fontWeight: 900,
                      color: 'var(--primary)',
                    }}>
                      ₪{product.price.toFixed(2)}
                    </Typography>
                    {product.deliveryTime && (
                      <Chip
                        icon={<ClockIcon />}
                        label={product.deliveryTime}
                        sx={{
                          fontWeight: 700,
                          bgcolor: '#f0f4eb',
                          color: 'var(--primary)',
                          fontFamily: 'var(--font-arabic)',
                        }}
                      />
                    )}
                  </Box>

                  <Divider />

                  {/* Ingredients */}
                  {product.ingredients && product.ingredients.length > 0 && (
                    <Box>
                      <Typography sx={{
                        fontWeight: 800,
                        mb: 1.5,
                        fontSize: { xs: '0.9rem', md: '0.95rem' },
                        fontFamily: 'var(--font-arabic)',
                      }}>
                        المكونات الأساسية:
                      </Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                        {product.ingredients.map((ing, i) => (
                          <Chip
                            key={i}
                            label={ing}
                            variant="outlined"
                            sx={{
                              borderRadius: '8px',
                              fontWeight: 600,
                              fontSize: { xs: '0.72rem', md: '0.78rem' },
                              fontFamily: 'var(--font-arabic)',
                            }}
                          />
                        ))}
                      </Box>
                    </Box>
                  )}

                  {/* ── حاسبة الوجبات ── */}
                  <Paper elevation={0} sx={{
                    p: { xs: 2, md: 2.5 },
                    borderRadius: '20px',
                    border: '1.5px solid #eee',
                    bgcolor: 'white',
                  }}>
                    <Typography sx={{
                      fontWeight: 800,
                      mb: 2,
                      fontSize: { xs: '0.9rem', md: '0.95rem' },
                      fontFamily: 'var(--font-arabic)',
                      color: '#1a1a1a',
                    }}>
                      احسب تكلفة وجباتك
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      {/* عداد الكمية */}
                      <Box sx={{
                        display: 'flex',
                        alignItems: 'center',
                        bgcolor: '#f5f5f5',
                        borderRadius: '50px',
                        px: 0.5,
                        border: '1.5px solid #eee',
                      }}>
                        <IconButton
                          onClick={() => setQuantity(q => Math.max(1, q - 1))}
                          size="small"
                          sx={{ color: 'var(--primary)' }}
                        >
                          <RemoveIcon fontSize="small" />
                        </IconButton>
                        <Typography sx={{
                          px: 2,
                          fontWeight: 900,
                          minWidth: '36px',
                          textAlign: 'center',
                          fontSize: '1.1rem',
                        }}>
                          {quantity}
                        </Typography>
                        <IconButton
                          onClick={() => setQuantity(q => q + 1)}
                          size="small"
                          sx={{ color: 'var(--primary)' }}
                        >
                          <AddIcon fontSize="small" />
                        </IconButton>
                      </Box>

                      {/* السعر الكلي */}
                      <Box sx={{ flex: 1, textAlign: 'center' }}>
                        <Typography sx={{ fontSize: '0.72rem', color: '#888', fontFamily: 'var(--font-arabic)', mb: 0.25 }}>
                          الإجمالي
                        </Typography>
                        <Typography sx={{
                          fontSize: { xs: '1.5rem', md: '1.8rem' },
                          fontWeight: 900,
                          color: 'var(--primary)',
                          lineHeight: 1,
                        }}>
                          ₪{(product.price * quantity).toFixed(2)}
                        </Typography>
                      </Box>

                      {/* سعر الوحدة */}
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography sx={{ fontSize: '0.72rem', color: '#888', fontFamily: 'var(--font-arabic)', mb: 0.25 }}>
                          سعر الوحدة
                        </Typography>
                        <Typography sx={{ fontSize: '0.95rem', fontWeight: 700, color: '#444' }}>
                          ₪{product.price.toFixed(2)}
                        </Typography>
                      </Box>
                    </Box>
                  </Paper>

                </Box>
              </Grid>
            </Grid>
          </Box>

          {/* ── Related Products ── */}
          {related.length > 0 && (
            <Box sx={{ mt: 2, py: { xs: 4, md: 6 }, bgcolor: 'white', borderTop: '1px solid #eee', width: '100%', boxSizing: 'border-box' }}>
              <Box sx={{ px: { xs: 2, md: 4 } }}>
                <Typography variant="h5" sx={{
                  fontWeight: 900,
                  mb: 3,
                  textAlign: 'center',
                  fontFamily: 'var(--font-arabic)',
                  fontSize: { xs: '1.1rem', md: '1.4rem' },
                }}>
                  أطباق قد تعجبك أيضاً
                </Typography>
                <Grid container spacing={{ xs: 1.5, md: 2.5 }} sx={{ width: '100%', m: 0 }}>
                  {related.map((p) => (
                    <Grid item xs={6} sm={6} md={3} key={p.id}>
                      <ProductCard product={p} />
                    </Grid>
                  ))}
                </Grid>
              </Box>
            </Box>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}