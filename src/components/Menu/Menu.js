import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Box, Typography, InputAdornment, Select, MenuItem, FormControl,
  OutlinedInput, Button, Chip, Grid, Container, Skeleton,
} from '@mui/material';
import {
  Search as SearchIcon,
  Restaurant as RestaurantIcon,
  Cake as CakeIcon,
  LocalBar as DrinkIcon,
  LunchDining as BurgerIcon,
  LocalPizza as PizzaIcon,
  RamenDining as PastaIcon,
  SoupKitchen as SaladIcon,
  NoFood as NoFoodIcon,
} from '@mui/icons-material';
import ProductCard from '../ProductCard/ProductCard';
import { useSite } from '../../context/SiteContext';

const API_URL = process.env.REACT_APP_API_URL || 'http://qresto.test/api';
const slug = window.location.pathname.split('/').filter(Boolean).pop() || 'burger-house';
const STORAGE = API_URL.replace('/api', '') + '/storage/';

const categoryIconMap = {
  all:        <RestaurantIcon />,
  desserts:   <CakeIcon />,
  drinks:     <DrinkIcon />,
  burgers:    <BurgerIcon />,
  pizza:      <PizzaIcon />,
  pasta:      <PastaIcon />,
  salads:     <SaladIcon />,
  appetizers: <SaladIcon />,
};

const mapMeal = (meal, categoryId) => {
  const firstImage = meal.images?.[0]?.image ? STORAGE + meal.images[0].image : null;
  const allImages  = meal.images?.length ? meal.images.map(img => STORAGE + img.image) : [];
  return {
    id: meal.id, name: meal.name, category: categoryId,
    price: parseFloat(meal.price), rating: 0, reviewCount: 0,
    image: firstImage, images: allImages,
    badge: meal.badge || null, badgeType: 'primary',
    description: meal.description || '', ingredients: [],
    extras: Array.isArray(meal.extras) ? meal.extras : [],
    deliveryTime: '', isPopular: !!meal.is_popular, isFeatured: !!meal.is_featured,
  };
};

function ProductCardSkeleton() {
  return (
    <Box sx={{ borderRadius: '16px', overflow: 'hidden', bgcolor: 'white', border: '1px solid #eee' }}>
      <Skeleton variant="rectangular" height={180} />
      <Box sx={{ p: 2 }}>
        <Skeleton variant="text" width="70%" height={24} />
        <Skeleton variant="text" width="50%" height={20} sx={{ mt: 0.5 }} />
        <Skeleton variant="text" width="30%" height={28} sx={{ mt: 1 }} />
      </Box>
    </Box>
  );
}

export default function Menu({
  title = 'قائمة الطعام',
  subtitle = 'اختر من مجموعة واسعة من الأطباق الشهية',
  showFilter = true,
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const { updateFromRestaurant } = useSite();

  const [apiCategories, setApiCategories] = useState([]);
  const [apiProducts,   setApiProducts]   = useState([]);
  const [loading,       setLoading]       = useState(true);
  const [error,         setError]         = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch(`${API_URL}/menu/${slug}`)
      .then(res => { if (!res.ok) throw new Error(`HTTP ${res.status}`); return res.json(); })
      .then(data => {

	if (data.restaurant?.name) {
            document.title = `${data.restaurant.name} | QResto`;
        } 

        if (!data.categories) return;

        // حدّث اسم المطعم واللوجو والأصناف في الـ Navbar والفوتر
        updateFromRestaurant({ ...data.restaurant, categories: data.categories });

        const cats  = [{ id: 'all', label: 'الكل' }, ...data.categories.map(cat => ({ id: String(cat.id), label: cat.name }))];
        const meals = data.categories.flatMap(cat => (cat.meals || []).map(meal => mapMeal(meal, String(cat.id))));
        setApiCategories(cats);
        setApiProducts(meals);
      })
      .catch(err => { console.error('Menu fetch error:', err); setError('تعذّر تحميل القائمة، يرجى المحاولة لاحقاً'); })
      .finally(() => setLoading(false));
  }, []);

  const validCategoryIds = apiCategories.map(c => c.id);
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortBy,         setSortBy]         = useState('default');
  const [searchTerm,     setSearchTerm]     = useState('');
  const [debouncedSearch,setDebouncedSearch]= useState('');

  useEffect(() => {
    if (!validCategoryIds.length) return;
    const cat = searchParams.get('category');
    if (cat && validCategoryIds.includes(cat)) setActiveCategory(cat);
    else setActiveCategory('all');
  }, [searchParams, apiCategories]);

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    catId === 'all' ? setSearchParams({}) : setSearchParams({ category: catId });
  };

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(searchTerm), 300);
    return () => clearTimeout(t);
  }, [searchTerm]);

  const filteredItems = useMemo(() => {
    let list = activeCategory === 'all' ? [...apiProducts] : apiProducts.filter(p => p.category === activeCategory);
    if (debouncedSearch.trim()) {
      const q = debouncedSearch.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || (p.description && p.description.toLowerCase().includes(q)));
    }
    switch (sortBy) {
      case 'price-asc':  return [...list].sort((a, b) => a.price - b.price);
      case 'price-desc': return [...list].sort((a, b) => b.price - a.price);
      case 'rating':     return [...list].sort((a, b) => (b.rating || 0) - (a.rating || 0));
      default:           return list;
    }
  }, [activeCategory, sortBy, debouncedSearch, apiProducts]);

  const resetFilters = () => { setSearchTerm(''); setActiveCategory('all'); setSortBy('default'); setSearchParams({}); };

  return (
    <Box component="section" sx={{ py: { xs: 5, md: 10 }, background: 'var(--cream, #f9f9f7)', minHeight: '100vh', '@keyframes fadeInUp': { from: { opacity: 0, transform: 'translateY(20px)' }, to: { opacity: 1, transform: 'translateY(0)' } } }}>
      <Container maxWidth="lg" sx={{ px: { xs: 2, md: 3 } }}>
        {(title || subtitle) && (
          <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 6 } }}>
            {title && <Typography variant="h3" sx={{ fontFamily: 'var(--font-arabic)', fontWeight: 900, mb: 2, fontSize: { xs: '1.8rem', sm: '2.2rem', md: '3.5rem' }, color: 'var(--text-primary)' }}>{title}</Typography>}
            {subtitle && <Typography sx={{ fontFamily: 'var(--font-arabic)', color: 'var(--text-muted)', maxWidth: '600px', mx: 'auto', fontSize: { xs: '0.9rem', md: '1.1rem' } }}>{subtitle}</Typography>}
          </Box>
        )}
        {error && (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography sx={{ color: 'var(--text-muted)', fontFamily: 'var(--font-arabic)', mb: 2 }}>{error}</Typography>
            <Button variant="contained" onClick={() => window.location.reload()} sx={{ borderRadius: '50px', px: 4, bgcolor: 'var(--primary)', fontFamily: 'var(--font-arabic)' }}>إعادة المحاولة</Button>
          </Box>
        )}
        {!error && (
          <>
            {showFilter && (
              <>
                <Grid container spacing={2} sx={{ mb: 3 }} alignItems="center">
                  <Grid item xs={12} md={8}>
                    <OutlinedInput fullWidth value={searchTerm} onChange={e => setSearchTerm(e.target.value)} placeholder="ابحث عن طبقك المفضل..."
                      startAdornment={<InputAdornment position="start"><SearchIcon sx={{ color: 'var(--primary)', fontSize: '1.2rem' }} /></InputAdornment>}
                      sx={{ borderRadius: '16px', bgcolor: 'white', fontFamily: 'var(--font-arabic)', fontSize: { xs: '0.9rem', md: '1rem' }, '& .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--border, #eee)' }, '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--primary)' } }}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <FormControl fullWidth>
                      <Select value={sortBy} onChange={e => setSortBy(e.target.value)} sx={{ borderRadius: '16px', bgcolor: 'white', fontFamily: 'var(--font-arabic)', '& .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--border, #eee)' } }}>
                        <MenuItem value="default"    sx={{ fontFamily: 'var(--font-arabic)' }}>الترتيب التلقائي</MenuItem>
                        <MenuItem value="price-asc"  sx={{ fontFamily: 'var(--font-arabic)' }}>السعر: من الأقل</MenuItem>
                        <MenuItem value="price-desc" sx={{ fontFamily: 'var(--font-arabic)' }}>السعر: من الأعلى</MenuItem>
                        <MenuItem value="rating"     sx={{ fontFamily: 'var(--font-arabic)' }}>الأعلى تقييماً</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                </Grid>
                <Box sx={{ display: 'flex', gap: 1, overflowX: 'auto', pt: 1, pb: 2, mb: 4, scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' }, WebkitOverflowScrolling: 'touch' }}>
                  {loading
                    ? [1,2,3,4,5].map(i => <Skeleton key={i} variant="rounded" width={90} height={38} sx={{ borderRadius: '14px', flexShrink: 0 }} />)
                    : apiCategories.map(cat => {
                        const isActive = activeCategory === cat.id;
                        return (
                          <Chip key={cat.id}
                            icon={React.cloneElement(categoryIconMap[cat.id] || <RestaurantIcon />, { style: { fontSize: '1rem', color: isActive ? 'white' : 'var(--primary)' } })}
                            label={cat.label} onClick={() => handleCategoryChange(cat.id)}
                            sx={{ px: 1, py: { xs: 2.5, md: 3 }, borderRadius: '14px', fontWeight: 700, cursor: 'pointer', transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', fontFamily: 'var(--font-arabic)', fontSize: { xs: '0.8rem', md: '0.875rem' }, bgcolor: isActive ? 'var(--primary)' : 'white', color: isActive ? 'white' : 'text.secondary', border: '1.5px solid', borderColor: isActive ? 'var(--primary)' : 'var(--border, #eee)', boxShadow: isActive ? '0 8px 20px rgba(0,0,0,0.1)' : 'none', flexShrink: 0, '&:hover': { transform: 'translateY(-4px)', bgcolor: isActive ? 'var(--primary)' : '#fff', borderColor: 'var(--primary)', boxShadow: '0 8px 16px rgba(0,0,0,0.08)' }, '& .MuiChip-icon': { ml: 0.5, mr: 0.5 } }}
                          />
                        );
                      })
                  }
                </Box>
              </>
            )}
            {loading ? (
              <Grid container spacing={{ xs: 2, md: 3 }}>
                {[1,2,3,4,5,6,7,8].map(i => <Grid item xs={6} sm={6} md={4} lg={3} key={i}><ProductCardSkeleton /></Grid>)}
              </Grid>
            ) : filteredItems.length > 0 ? (
              <Grid container spacing={{ xs: 2, md: 3 }}>
                {filteredItems.map((product, i) => (
                  <Grid item xs={6} sm={6} md={4} lg={3} key={product.id}>
                    <Box sx={{ animation: 'fadeInUp 0.6s ease forwards', animationDelay: `${i * 0.04}s`, opacity: 0 }}>
                      <ProductCard product={product} />
                    </Box>
                  </Grid>
                ))}
              </Grid>
            ) : (
              <Box sx={{ textAlign: 'center', py: { xs: 8, md: 12 } }}>
                <NoFoodIcon sx={{ fontSize: { xs: '4rem', md: '5rem' }, color: 'var(--border, #ccc)', mb: 2, opacity: 0.5 }} />
                <Typography variant="h6" sx={{ color: 'text.secondary', mb: 3, fontFamily: 'var(--font-arabic)', fontSize: { xs: '1rem', md: '1.1rem' } }}>عذراً، لم نجد أي أطباق تطابق بحثك حالياً.</Typography>
                <Button variant="contained" onClick={resetFilters} sx={{ borderRadius: '50px', px: 5, py: 1.5, fontFamily: 'var(--font-arabic)', bgcolor: 'var(--primary)', boxShadow: 'none', '&:hover': { bgcolor: 'var(--primary-dark)', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' } }}>إعادة ضبط الفلاتر</Button>
              </Box>
            )}
          </>
        )}
      </Container>
    </Box>
  );
}