import React, { useState, useRef } from 'react';
import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../services/api';
import {
  Box, Typography, Button, IconButton, TextField, Select, MenuItem,
  FormControl, InputLabel, Switch, FormControlLabel, Chip,
  Avatar, Divider, Dialog, DialogTitle, DialogContent, DialogActions,
  Paper, Tooltip, Alert, Snackbar, Grid, InputAdornment, Drawer,
  List, ListItemButton, ListItemIcon, ListItemText, useMediaQuery,
  useTheme, Tab, Tabs, Stack,
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  Restaurant as MenuIcon,
  LocalOffer as OffersIcon,
  Info as AboutIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Save as SaveIcon,
  Close as CloseIcon,
  Search as SearchIcon,
  Star as StarIcon,
  VisibilityOff as EyeOffIcon,
  CheckCircle as CheckIcon,
  Warning as WarningIcon,
  RestaurantMenu as RestaurantIcon,
  Palette as PaletteIcon,
  BarChart as ChartIcon,
  ArrowUpward as UpIcon,
  ArrowDownward as DownIcon,
  AddCircleOutline as AddCircleOutlineIcon,
  Web as WebIcon,
  Tune as TuneIcon,
  LockReset as LockResetIcon,
  ManageAccounts as ManageAccountsIcon,
  CloudUpload as UploadIcon,
  Image as ImageIcon,
  FilterList as FilterIcon,
  Visibility as VisibilityIcon,
  Label as LabelIcon,
  Category as CategoryIcon,
  Link as LinkIcon,
  AttachMoney as MoneyIcon,
  LocalShipping as ShippingIcon,
  FiberNew as NewIcon,
} from '@mui/icons-material';


// ── استبدل كل الـ imports بهذه ──
import LocalPizzaIcon from '@mui/icons-material/LocalPizza';
import RamenDiningIcon from '@mui/icons-material/RamenDining';
import LunchDiningIcon from '@mui/icons-material/LunchDining';
import DinnerDiningIcon from '@mui/icons-material/DinnerDining';
import BakeryDiningIcon from '@mui/icons-material/BakeryDining';
import BreakfastDiningIcon from '@mui/icons-material/BreakfastDining';
import EmojiFoodBeverageIcon from '@mui/icons-material/EmojiFoodBeverage';
import LocalCafeIcon from '@mui/icons-material/LocalCafe';
import LocalBarIcon from '@mui/icons-material/LocalBar';
import LocalDrinkIcon from '@mui/icons-material/LocalDrink';
import IcecreamIcon from '@mui/icons-material/Icecream';
import CakeIcon from '@mui/icons-material/Cake';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import FlatwareIcon from '@mui/icons-material/Flatware';
import SetMealIcon from '@mui/icons-material/SetMeal';
import RiceBowlIcon from '@mui/icons-material/RiceBowl';
import TakeoutDiningIcon from '@mui/icons-material/TakeoutDining';
import KebabDiningIcon from '@mui/icons-material/KebabDining';
import SoupKitchenIcon from '@mui/icons-material/SoupKitchen';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import SpaIcon from '@mui/icons-material/Spa';
import NatureIcon from '@mui/icons-material/Nature';
import WineBarIcon from '@mui/icons-material/WineBar';

// ═══════════════════════════════════════════
// DESIGN TOKENS
// ═══════════════════════════════════════════
const C = {
  g900:'#1e2520', g800:'#2a3328', g700:'#3d4f3a',
  g600:'#4a6045', g500:'#5a7554', g400:'#7a9874',
  g300:'#9db896', g200:'#c2d4be', g100:'#e4ede2', g50:'#f4f7f3',
  white:'#ffffff', gray50:'#f7f8f6', gray100:'#eef0eb',
  gray200:'#d8dcd2', gray400:'#9aa390', gray600:'#5c6354', gray800:'#2c3228',
  accent:'#e85d24', danger:'#ef4444', success:'#22c55e', amber:'#f59e0b',
};
const SIDEBAR_WIDTH = 264;
const MAX_IMAGES    = 3;

const fieldSx = {
  '& .MuiOutlinedInput-root': {
    borderRadius:'12px', background:C.gray50,
    '& fieldset':{ borderColor:C.gray200 },
    '&:hover fieldset':{ borderColor:C.g400 },
    '&.Mui-focused fieldset':{ borderColor:C.g700, borderWidth:2 },
  },
  '& .MuiInputLabel-root.Mui-focused':{ color:C.g700 },
};
const switchSx = {
  '& .MuiSwitch-switchBase.Mui-checked':{ color:C.g600 },
  '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track':{ background:C.g500 },
};

// ═══════════════════════════════════════════
// DATA
// ═══════════════════════════════════════════
const INITIAL_PRODUCTS = [
  { id:1,  name:'باستا ألفريدو بالدجاج', category:'pasta',      price:12.99, cost:5.50, rating:4.8, isPopular:true,  isFeatured:true,  badge:'الأكثر طلباً', images:['https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=400&q=80'], description:'باستا فريش مطبوخة في صلصة كريمية غنية', ingredients:'باستا، دجاج، كريمة، بارميزان، فطر', deliveryTime:'30-45 دقيقة', visible:true },
  { id:2,  name:'برجر لحم فاخر',          category:'burgers',    price:11.99, cost:4.80, rating:4.7, isPopular:false, isFeatured:true,  badge:'',             images:['https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80'], description:'لحم مشوي عالي الجودة مع جبنة شيدر', ingredients:'لحم بقري، جبن شيدر، خس، طماطم', deliveryTime:'25-40 دقيقة', visible:true },
  { id:3,  name:'بيتزا مارغريتا',         category:'pizza',      price:10.99, cost:3.90, rating:4.6, isPopular:false, isFeatured:true,  badge:'جديد',         images:['https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80'], description:'صلصة الطماطم الطازجة مع جبن الموتزاريلا', ingredients:'عجين، طماطم، موتزاريلا، ريحان', deliveryTime:'20-35 دقيقة', visible:true },
  { id:4,  name:'سلطة سيزر',              category:'salads',     price:8.99,  cost:2.50, rating:4.5, isPopular:false, isFeatured:true,  badge:'',             images:['https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80'], description:'خس روماني طازج مع صلصة سيزر', ingredients:'خس روماني، بارميزان، صلصة سيزر، خبز محمص', deliveryTime:'15-25 دقيقة', visible:true },
  { id:5,  name:'سلمون مشوي',             category:'appetizers', price:18.99, cost:9.00, rating:4.9, isPopular:true,  isFeatured:false, badge:'مميز',         images:['https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&q=80'], description:'فيليه سلمون طازج مشوي مع الخضروات', ingredients:'سلمون، بروكلي، ليمون، أعشاب', deliveryTime:'30-45 دقيقة', visible:true },
  { id:6,  name:'شوربة الطماطم',          category:'appetizers', price:6.99,  cost:1.80, rating:4.4, isPopular:false, isFeatured:false, badge:'',             images:['https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&q=80'], description:'شوربة طماطم كريمية دافئة', ingredients:'طماطم، كريمة، ريحان، ثوم', deliveryTime:'15-20 دقيقة', visible:true },
  { id:7,  name:'ستيك ريبآي',            category:'appetizers', price:24.99, cost:14.00, rating:4.8, isPopular:true,  isFeatured:false, badge:'مميز',         images:['https://images.unsplash.com/photo-1546964124-0cce460f38ef?w=400&q=80'], description:'ستيك ريبآي فاخر مشوي على الحجر البركاني', ingredients:'لحم ريبآي، ثوم، زبدة، فلفل أسود', deliveryTime:'35-50 دقيقة', visible:true },
  { id:8,  name:'ريزوتو الفطر',          category:'pasta',      price:13.99, cost:5.20, rating:4.6, isPopular:false, isFeatured:false, badge:'',             images:['https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400&q=80'], description:'ريزوتو إيطالي كريمي مع مزيج من الفطر البري', ingredients:'أرز أربوريو، فطر بري، بارميزان، كريمة', deliveryTime:'30-40 دقيقة', visible:true },
  { id:9,  name:'تيراميسو',              category:'desserts',   price:7.99,  cost:2.20, rating:4.9, isPopular:true,  isFeatured:false, badge:'الأكثر طلباً', images:['https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&q=80'], description:'تيراميسو إيطالي أصيل بالقهوة الإسبريسو', ingredients:'مسكربون، إسبريسو، بسكويت، كاكاو', deliveryTime:'10-15 دقيقة', visible:true },
  { id:10, name:'تشيز كيك',             category:'desserts',   price:6.99,  cost:1.90, rating:4.7, isPopular:false, isFeatured:false, badge:'',             images:['https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80'], description:'تشيز كيك نيويورك كريمي فاخر', ingredients:'جبن كريم، فراولة، بسكويت، زبدة', deliveryTime:'10-15 دقيقة', visible:true },
  { id:11, name:'عصير برتقال طبيعي',    category:'drinks',     price:4.50,  cost:1.20, rating:4.6, isPopular:false, isFeatured:false, badge:'',             images:['https://images.unsplash.com/photo-1613478223719-2ab802602423?w=400&q=80'], description:'عصير برتقال طازج 100% طبيعي', ingredients:'برتقال طازج', deliveryTime:'5-10 دقيقة', visible:true },
  { id:12, name:'قهوة فلات وايت',       category:'drinks',     price:5.00,  cost:1.50, rating:4.8, isPopular:false, isFeatured:false, badge:'',             images:['https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80'], description:'قهوة فلات وايت بالحليب المبخر الكريمي', ingredients:'إسبريسو، حليب مبخر', deliveryTime:'5-10 دقيقة', visible:true },
];

const STORAGE_BASE = (process.env.REACT_APP_API_URL || 'http://qresto.test/api').replace('/api', '');

const resolveImage = (src) => {
  if (!src) return '';
  if (typeof src === 'object' && src.image) return `${STORAGE_BASE}/storage/${src.image}`;
  if (typeof src === 'string' && src.startsWith('data:')) return src;
  if (typeof src === 'string' && src.startsWith('http')) return src;
  if (typeof src === 'string') return `${STORAGE_BASE}/storage/${src}`;
  return '';
};

const getMainImage = p => {
  const imgs = p.images ?? [];
  if (imgs.length > 0) return resolveImage(imgs[0]);
  if (p.image) return resolveImage(p.image);
  return '';
};

const INITIAL_OFFERS = [
  { id:1, title:'خصم 20% على أول طلب',    code:'WELCOME20', discount:'20%',          validUntil:'31 ديسمبر 2026', minOrder:'بدون حد أدنى', active:true,  desc:'مرحباً بك في عائلة Bite & Delight! استمتع بخصم 20% على طلبك الأول.' },
  { id:2, title:'توصيل مجاني طوال اليوم', code:'FREESHIP',  discount:'توصيل مجاني',  validUntil:'30 يونيو 2026',  minOrder:'50₪',           active:true,  desc:'اطلب أي وجبة بقيمة 50₪ فأكثر واحصل على توصيل مجاني.' },
  { id:3, title:'اطلب 3 وادفع 2',         code:'BUY3GET1',  discount:'اشتر 3 ادفع 2', validUntil:'15 أغسطس 2026', minOrder:'3 أطباق',       active:false, desc:'اطلب أي 3 أطباق من قائمتنا واحصل على أرخصهم مجاناً.' },
];

const INITIAL_MEAL_OFFERS = [
  { id:1, productId:1, newPrice:10.39, badges:['جديد'], freeDelivery:false, active:true },
  { id:2, productId:2, newPrice:8.99,  badges:['عرض محدود'], freeDelivery:true,  active:true },
  { id:3, productId:3, newPrice:9.33,  badges:['عرض المجموعات'], freeDelivery:false, active:true },
];

const INITIAL_SITE_INFO = {
  restaurantName:'Bite & Delight', tagline:'أشهى الأطباق تُوصَل لباب بيتك',
  phone:'+970 59 123 4567', phone2:'+970 59 765 4321',
  email:'info@bitedelight.ps',
  address:'شارع الرئيسي، المدينة، الطابق الأول، مجمع النور',
  workHours:'الأحد - الخميس: 10:00 ص - 11:00 م',
  workHours2:'الجمعة - السبت: 10:00 ص - 12:00 م',
  facebook:'https://facebook.com/bitedelight',
  instagram:'https://instagram.com/bitedelight',
  whatsapp:'+970591234567',
  heroTitle1:    'نكهات استثنائية',
  heroTitle2:    'تجربة لا تُنسى',
  heroBadge:     'نكهات استثنائية من حول العالم',
  heroDesc:      'نقدم لك أشهى الأطباق المحضرة من أفضل المكونات الطازجة بإبداع طهاتنا لتستمتع بكل لقمة.',
  heroBtn1:      'استكشف القائمة',
  heroBtn2:      'شاهد الفيديو',
  heroRating:    '4.8',
  heroRatingTxt: '+2K تقييم من عملائنا',
  heroDelivery1: 'توصيل سريع',
  heroDelivery2: 'خلال 30-45 دقيقة',
  heroImage:     'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=80',
  stat1Value:'500+', stat1Label:'طبق شهي',
  stat2Value:'50K+', stat2Label:'عميل سعيد',
  stat3Value:'4.8★', stat3Label:'تقييم متوسط',
  stat4Value:'30د',  stat4Label:'وقت التوصيل',
  aboutMission:'نؤمن بأن الطعام الجيد يجمع الناس ويصنع الذكريات.',
  primaryColor:'#335511', secondaryColor:'#e85d24',
  menuPageTitle: 'قائمة الطعام',
  menuPageSubtitle: 'اختر من مجموعة واسعة من الأطباق الشهية',
  footerTeamName: 'DevTeam',
  footerTeamUrl: 'https://your-website.com',
  footerDesc: 'نقدم لك أشهى الأطباق المحضرة من أفضل المكونات الطازجة بإبداع طهاتنا لتستمتع بكل لقمة.',
  footerCopyright: '2026 Bite & Delight. جميع الحقوق محفوظة.',
};

const INITIAL_MENU_CATEGORIES = [
  { id:'all',        label:'الكل',        icon:'🍽️' },
  { id:'pasta',      label:'المعكرونة',    icon:'🍝' },
  { id:'burgers',    label:'البرجر',      icon:'🍔' },
  { id:'pizza',      label:'البيتزا',     icon:'🍕' },
  { id:'salads',     label:'السلطات',     icon:'🥗' },
  { id:'appetizers', label:'المقبلات',    icon:'🥘' },
  { id:'desserts',   label:'الحلويات',    icon:'🍰' },
  { id:'drinks',     label:'المشروبات',   icon:'🥤' },
];

const CATEGORIES = [
  { id:'pasta',      label:'المعكرونة' },
  { id:'burgers',    label:'البرجر'    },
  { id:'pizza',      label:'البيتزا'   },
  { id:'salads',     label:'السلطات'   },
  { id:'appetizers', label:'المقبلات'  },
  { id:'desserts',   label:'الحلويات'  },
  { id:'drinks',     label:'المشروبات' },
];

// ═══════════════════════════════════════════
// SHARED COMPONENTS
// ═══════════════════════════════════════════
function PrimaryBtn({ children, ...props }) {
  return (
    <Button variant="contained" {...props} sx={{
      borderRadius:'12px',
      background:`linear-gradient(135deg,${C.g600},${C.g700})`,
      px:2.5, py:1.15, fontWeight:700, fontSize:13.5, gap:1,
      boxShadow:`0 4px 16px rgba(51,85,17,0.25)`,
      transition:'all 0.22s',
      '&:hover':{ background:`linear-gradient(135deg,${C.g500},${C.g600})`, boxShadow:`0 8px 24px rgba(51,85,17,0.35)`, transform:'translateY(-1px)' },
      ...props.sx,
    }}>
      {children}
    </Button>
  );
}

function SectionHeader({ title, subtitle, action }) {
  return (
    <Box sx={{ display:'flex', alignItems:'center', justifyContent:'space-between', mb:3, flexWrap:'wrap', gap:2 }}>
      <Box>
        <Typography sx={{ fontSize:{ xs:18, md:22 }, fontWeight:800, color:C.gray800, letterSpacing:'-0.5px' }}>{title}</Typography>
        {subtitle && <Typography sx={{ color:C.gray400, fontSize:{ xs:12.5, md:13.5 }, mt:0.3, fontWeight:500 }}>{subtitle}</Typography>}
      </Box>
      {action}
    </Box>
  );
}

// ─── Image Uploader ───────────────────────
function ImageUploader({ images=[], onChange }) {
  const fileRef = useRef();
  const openPicker = () => { if (images.length < MAX_IMAGES) fileRef.current.click(); };
  const handleFiles = e => {
    const files = Array.from(e.target.files).slice(0, MAX_IMAGES - images.length);
    files.forEach(f => {
      const r = new FileReader();
      r.onload = ev => onChange(prev => [...prev, ev.target.result]);
      r.readAsDataURL(f);
    });
    e.target.value = '';
  };
  const remove  = idx => onChange(prev => prev.filter((_,i)=>i!==idx));
  const setMain = idx => {
    if (idx===0) return;
    onChange(prev => { const n=[...prev]; const [p]=n.splice(idx,1); n.unshift(p); return n; });
  };
  return (
    <Box>
      <Box sx={{ display:'flex', alignItems:'center', justifyContent:'space-between', mb:1.5 }}>
        <Typography sx={{ fontSize:13, fontWeight:700, color:C.gray600 }}>صور الطبق</Typography>
        <Typography sx={{ fontSize:11.5, color:images.length>=MAX_IMAGES?C.danger:C.gray400, fontWeight:600 }}>{images.length} / {MAX_IMAGES}</Typography>
      </Box>
      <Box sx={{ display:'flex', gap:1.5, flexWrap:'wrap' }}>
        {images.map((src,idx)=>(
          <Box key={idx} sx={{ position:'relative', width:{ xs:80, sm:100 }, height:{ xs:80, sm:100 } }}>
            <Box sx={{ width:'100%', height:'100%', borderRadius:'14px', overflow:'hidden', border:idx===0?`2.5px solid ${C.g500}`:`1.5px solid ${C.gray200}`, boxShadow:idx===0?`0 0 0 3px ${C.g100}`:'none' }}>
              <img src={src} alt="" style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }} />
            </Box>
            {idx===0 && (
              <Box sx={{ position:'absolute', top:5, right:5, background:C.g700, borderRadius:'6px', px:0.75, py:0.25, display:'flex', alignItems:'center', gap:0.4 }}>
                <StarIcon sx={{ fontSize:9, color:C.g200 }} />
                <Typography sx={{ fontSize:9, color:C.white, fontWeight:800, lineHeight:1 }}>رئيسية</Typography>
              </Box>
            )}
            <IconButton size="small" onClick={()=>remove(idx)} sx={{ position:'absolute', top:-8, left:-8, width:22, height:22, background:C.danger, color:C.white, border:`2px solid ${C.white}`, '&:hover':{ background:'#dc2626' }, boxShadow:'0 2px 6px rgba(0,0,0,0.2)' }}>
              <CloseIcon sx={{ fontSize:11 }} />
            </IconButton>
            {idx!==0 && (
              <Tooltip title="اجعلها رئيسية" arrow>
                <IconButton size="small" onClick={()=>setMain(idx)} sx={{ position:'absolute', bottom:-8, right:-8, width:22, height:22, background:C.amber, color:C.white, border:`2px solid ${C.white}`, '&:hover':{ background:'#d97706' }, boxShadow:'0 2px 6px rgba(0,0,0,0.2)' }}>
                  <StarIcon sx={{ fontSize:11 }} />
                </IconButton>
              </Tooltip>
            )}
          </Box>
        ))}
        {images.length < MAX_IMAGES && (
          <Box onClick={openPicker} sx={{ width:{ xs:80, sm:100 }, height:{ xs:80, sm:100 }, borderRadius:'14px', border:`2px dashed ${C.g300}`, background:C.g50, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:0.5, cursor:'pointer', transition:'all 0.2s', '&:hover':{ background:C.g100, borderColor:C.g500, transform:'scale(1.03)' } }}>
            <UploadIcon sx={{ fontSize:22, color:C.g500 }} />
            <Typography sx={{ fontSize:10.5, color:C.g600, fontWeight:700, textAlign:'center', lineHeight:1.3 }}>رفع صورة</Typography>
          </Box>
        )}
      </Box>
      <input ref={fileRef} type="file" accept="image/*" multiple style={{ display:'none' }} onChange={handleFiles} />
      <Typography sx={{ fontSize:11, color:C.gray400, mt:1.5, display:'flex', alignItems:'center', gap:0.5 }}>
        <ImageIcon sx={{ fontSize:13 }} />
        الصورة الأولى هي الرئيسية · الحد الأقصى {MAX_IMAGES} صور
      </Typography>
    </Box>
  );
}

// ═══════════════════════════════════════════
// SIDEBAR
// ═══════════════════════════════════════════
function Sidebar({ activeSection, setActiveSection, onLogout, mobileOpen, onMobileClose, siteInfo }) {
  const theme    = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navItems = [
    { id:'dashboard',    label:'لوحة التحكم',      icon:<DashboardIcon sx={{ fontSize:20 }} /> },
    { id:'menu',         label:'إدارة المنيو',      icon:<MenuIcon      sx={{ fontSize:20 }} /> },
    { id:'meal-offers',  label:'عروض الوجبات',      icon:<OffersIcon    sx={{ fontSize:20 }} /> },
    { id:'settings',     label:'الإعدادات العامة',  icon:<SettingsIcon  sx={{ fontSize:20 }} /> },
  ];
  const content = (
    <Box sx={{ width:SIDEBAR_WIDTH, height:'100%', display:'flex', flexDirection:'column', background:`linear-gradient(175deg,${C.g900} 0%,${C.g800} 60%,${C.g700} 100%)`, borderLeft:`1px solid rgba(255,255,255,0.06)`, position:'relative', '&::before':{ content:'""', position:'absolute', inset:0, pointerEvents:'none', backgroundImage:'radial-gradient(circle at 1px 1px,rgba(255,255,255,0.03) 1px,transparent 0)', backgroundSize:'28px 28px' } }}>
      <Box sx={{ p:3, pb:2.5 }}>
        <Box sx={{ display:'flex', alignItems:'center', gap:1.5 }}>
          {siteInfo?.logo
            ? <Box sx={{ width:44, height:44, borderRadius:'14px', overflow:'hidden', border:`1px solid rgba(255,255,255,0.15)`, boxShadow:`0 8px 24px rgba(0,0,0,0.3)`, flexShrink:0 }}>
                <img src={`${(process.env.REACT_APP_API_URL||'http://qresto.test/api').replace('/api','')}/storage/${siteInfo.logo}`} alt="logo" style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }} />
              </Box>
            : <Box sx={{ width:44, height:44, borderRadius:'14px', background:`linear-gradient(135deg,${C.g500},${C.g700})`, border:`1px solid rgba(255,255,255,0.15)`, display:'flex', alignItems:'center', justifyContent:'center', boxShadow:`0 8px 24px rgba(0,0,0,0.3)` }}>
                <RestaurantIcon sx={{ color:C.white, fontSize:22 }} />
              </Box>
          }
          <Box>
            <Typography sx={{ color:C.white, fontWeight:800, fontSize:15, lineHeight:1.2 }}>{siteInfo?.restaurantName || 'QResto'}</Typography>
            <Box sx={{ display:'flex', alignItems:'center', gap:0.6, mt:0.3 }}>
              <Box sx={{ width:6, height:6, borderRadius:'50%', background:C.g300 }} />
              <Typography sx={{ color:C.g300, fontSize:11, fontWeight:600 }}>لوحة الإدارة</Typography>
            </Box>
          </Box>
        </Box>
      </Box>
      <Box sx={{ mx:2, height:'1px', background:'linear-gradient(90deg,transparent,rgba(255,255,255,0.12),transparent)' }} />
      <List sx={{ flex:1, px:1.5, py:2, display:'flex', flexDirection:'column', gap:0.5 }}>
        {navItems.map(item => {
          const active = activeSection === item.id;
          return (
            <ListItemButton key={item.id} onClick={()=>{ setActiveSection(item.id); if(isMobile) onMobileClose(); }}
              sx={{ borderRadius:'14px', px:1.75, py:1.1, gap:1, transition:'all 0.18s', position:'relative', overflow:'hidden',
                background:active?'rgba(255,255,255,0.12)':'transparent',
                '&::before':{ content:'""', position:'absolute', right:0, top:'50%', transform:'translateY(-50%)', width:active?3:0, height:24, background:C.g300, borderRadius:'3px 0 0 3px', transition:'width 0.18s' },
                '&:hover':{ background:active?'rgba(255,255,255,0.15)':'rgba(255,255,255,0.06)' },
              }}>
              <ListItemText primary={item.label} primaryTypographyProps={{ fontSize:13.5, fontWeight:active?700:500, color:active?C.white:'rgba(255,255,255,0.7)', lineHeight:1.3, transition:'all 0.18s' }} />
              <ListItemIcon sx={{ minWidth:0, '& svg':{ color:active?C.white:C.g300, transition:'color 0.18s' } }}>{item.icon}</ListItemIcon>
            </ListItemButton>
          );
        })}
      </List>
      <Box sx={{ p:2, borderTop:'1px solid rgba(255,255,255,0.07)' }}>
        <ListItemButton onClick={onLogout} sx={{ borderRadius:'14px', px:1.75, py:1, gap:1, '&:hover':{ background:'rgba(239,68,68,0.12)' }, transition:'all 0.18s' }}>
          <ListItemText primary="تسجيل الخروج" primaryTypographyProps={{ fontSize:13.5, color:'rgba(255,255,255,0.45)', fontWeight:500 }} />
          <ListItemIcon sx={{ minWidth:0 }}><LogoutIcon sx={{ fontSize:20, color:'rgba(255,255,255,0.45)' }} /></ListItemIcon>
        </ListItemButton>
      </Box>
    </Box>
  );
  if (isMobile) return (
    <Drawer open={mobileOpen} onClose={onMobileClose} anchor="right" sx={{ '& .MuiDrawer-paper':{ border:'none', width:SIDEBAR_WIDTH } }}>
      {content}
    </Drawer>
  );
  return <Box sx={{ width:SIDEBAR_WIDTH, flexShrink:0, position:'fixed', top:0, right:0, bottom:0, zIndex:100 }}>{content}</Box>;
}

// ═══════════════════════════════════════════
// STAT CARD
// ═══════════════════════════════════════════
function StatCard({ label, value, icon, colorKey, trend }) {
  const colors = {
    green:  { bg:C.g50,      icon:C.g700,    border:C.g100   },
    orange: { bg:'#fff5f0',  icon:C.accent,  border:'#fde4d4' },
    purple: { bg:'#f3f0ff',  icon:'#7c3aed', border:'#ddd6fe' },
    amber:  { bg:'#fffbeb',  icon:C.amber,   border:'#fde68a' },
  };
  const cl = colors[colorKey]||colors.green;
  return (
    <Paper elevation={0} sx={{ borderRadius:'20px', p:{ xs:2, md:2.5 }, background:C.white, border:`1px solid ${C.gray100}`, position:'relative', overflow:'hidden', transition:'all 0.25s', '&:hover':{ transform:'translateY(-3px)', boxShadow:`0 12px 32px rgba(51,85,17,0.10)`, borderColor:C.g200 }, '&::after':{ content:'""', position:'absolute', top:0, left:0, right:0, height:3, background:`linear-gradient(90deg,${cl.icon},transparent)`, borderRadius:'20px 20px 0 0' } }}>
      <Box sx={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', mb:{ xs:1.5, md:2 } }}>
        <Box sx={{ width:{ xs:40, md:46 }, height:{ xs:40, md:46 }, borderRadius:'14px', background:cl.bg, border:`1px solid ${cl.border}`, display:'flex', alignItems:'center', justifyContent:'center', '& svg':{ color:cl.icon, fontSize:{ xs:18, md:22 } } }}>
          {icon}
        </Box>
        {trend!==0 && (
          <Chip size="small" icon={trend>0?<UpIcon sx={{ fontSize:'11px !important' }} />:<DownIcon sx={{ fontSize:'11px !important' }} />} label={`${Math.abs(trend)}%`} sx={{ height:24, fontSize:11, fontWeight:700, borderRadius:'8px', mr:0.5, background:trend>0?'rgba(34,197,94,0.1)':'rgba(239,68,68,0.1)', color:trend>0?'#16a34a':'#dc2626', border:trend>0?'1px solid rgba(34,197,94,0.2)':'1px solid rgba(239,68,68,0.2)', '& .MuiChip-icon':{ color:'inherit', margin:'0 4px' }, '& .MuiChip-label':{ padding:'0 6px' }}} />
        )}
      </Box>
      <Typography sx={{ fontSize:{ xs:24, md:30 }, fontWeight:800, color:C.gray800, lineHeight:1, letterSpacing:'-1px' }}>{value}</Typography>
      <Typography sx={{ fontSize:{ xs:11.5, md:13 }, color:C.gray400, mt:0.5, fontWeight:500 }}>{label}</Typography>
    </Paper>
  );
}

// ═══════════════════════════════════════════
// DASHBOARD SECTION
// ═══════════════════════════════════════════
function DashboardSection({ products, mealOffers, menuCategories, siteInfo }) {
  const totalProducts = products.length;
  const featuredCount = products.filter(p=>p.isFeatured).length;
  const hiddenCount   = products.filter(p=>!p.is_available).length;
  const activeOffers  = mealOffers.filter(o=>o.active).length;
  return (
    <Box>
      <Box sx={{ mb:3, p:{ xs:2.5, md:3 }, borderRadius:'20px', background:`linear-gradient(135deg,${C.g700} 0%,${C.g900} 100%)`, position:'relative', overflow:'hidden', '&::before':{ content:'""', position:'absolute', top:-40, left:-40, width:200, height:200, borderRadius:'50%', background:'rgba(255,255,255,0.04)' }, '&::after':{ content:'""', position:'absolute', bottom:-60, right:-20, width:250, height:250, borderRadius:'50%', background:'rgba(255,255,255,0.03)' } }}>
        <Box sx={{ position:'relative', zIndex:1 }}>
          <Typography sx={{ color:C.g200, fontSize:{ xs:11.5, md:13 }, fontWeight:600, mb:0.5 }}>{new Date().toLocaleDateString('ar-SA',{ weekday:'long', year:'numeric', month:'long', day:'numeric' })}</Typography>
          <Typography sx={{ color:C.white, fontSize:{ xs:18, md:24 }, fontWeight:800, letterSpacing:'-0.5px', mb:0.5 }}>مرحباً، {siteInfo?.restaurantName || 'مدير النظام'}</Typography>
          <Typography sx={{ color:'rgba(255,255,255,0.55)', fontSize:{ xs:12.5, md:14 } }}>إليك نظرة عامة على حالة موقعك اليوم</Typography>
        </Box>
      </Box>
      <Grid container spacing={{ xs:1.5, md:2 }} mb={3}>
        <Grid item xs={6} md={3}><StatCard label="إجمالي الأطباق" value={totalProducts} icon={<MenuIcon />}   colorKey="green"  trend={8}  /></Grid>
        <Grid item xs={6} md={3}><StatCard label="أطباق مميزة"    value={featuredCount} icon={<StarIcon />}   colorKey="orange" trend={12} /></Grid>
        <Grid item xs={6} md={3}><StatCard label="عروض الوجبات النشطة"  value={activeOffers}  icon={<OffersIcon />} colorKey="purple" trend={-5} /></Grid>
        <Grid item xs={6} md={3}><StatCard label="أطباق مخفية"    value={hiddenCount}   icon={<EyeOffIcon />} colorKey="amber"  trend={0}  /></Grid>
      </Grid>
      <Typography sx={{ fontWeight:700, color:C.gray600, fontSize:12, textTransform:'uppercase', letterSpacing:'0.8px', mb:1.5 }}>آخر الأطباق</Typography>
      <Paper elevation={0} sx={{ borderRadius:'20px', border:`1px solid ${C.gray100}`, overflow:'hidden', background:C.white }}>
        {products.slice(0,5).map((p,i)=>(
          <Box key={p.id} sx={{ display:'flex', alignItems:'center', gap:{ xs:1.5, md:2 }, px:{ xs:2, md:2.5 }, py:{ xs:1.5, md:1.75 }, borderBottom:i<4?`1px solid ${C.gray100}`:'none', transition:'background 0.15s', '&:hover':{ background:C.gray50 } }}>
            <Avatar src={getMainImage(p)} variant="rounded" sx={{ width:{ xs:38, md:44 }, height:{ xs:38, md:44 }, borderRadius:'12px', border:`1px solid ${C.gray100}`, flexShrink:0 }} />
            <Box sx={{ flex:1, minWidth:0 }}>
              <Typography sx={{ fontWeight:700, fontSize:{ xs:12.5, md:13.5 }, color:C.gray800, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{p.name}</Typography>
              <Typography sx={{ fontSize:{ xs:11, md:12 }, color:C.gray400, mt:0.2 }}>{(menuCategories||CATEGORIES).find(c=>c.id===p.category)?.label}</Typography>
            </Box>
            <Typography sx={{ fontWeight:800, fontSize:{ xs:13, md:14 }, color:C.g600, flexShrink:0 }}>{p.price}₪</Typography>
            <Chip size="small" label={p.is_available?'ظاهر':'مخفي'} sx={{ height:22, fontSize:10.5, fontWeight:600, borderRadius:'8px', background:p.is_available?'rgba(34,197,94,0.1)':C.gray100, color:p.is_available?'#16a34a':C.gray400, border:p.is_available?'1px solid rgba(34,197,94,0.2)':`1px solid ${C.gray200}`, flexShrink:0 }} />
          </Box>
        ))}
      </Paper>
    </Box>
  );
}

// ═══════════════════════════════════════════
// MENU SECTION
// ═══════════════════════════════════════════
function MenuSection({ products, setProducts, menuCategories }) {
  const theme    = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [search, setSearch]             = useState('');
  const [filterCat, setFilterCat]       = useState('all');
  const [showFilters, setShowFilters]   = useState(false);
  const [editDialog, setEditDialog]     = useState({ open:false, product:null });
  const [deleteDialog, setDeleteDialog] = useState({ open:false, product:null });
  const [snack, setSnack]               = useState({ open:false, msg:'', type:'success' });

  const dynCats = (menuCategories || CATEGORIES).filter(c => c.id !== 'all');

  const EMPTY = { id:null, name:'', category: dynCats[0]?.id || 'pasta', price:'', cost:'', rating:5.0, isPopular:false, isFeatured:false, badge:'', images:[], description:'', ingredients:'', deliveryTime:'25-35 دقيقة', visible:true };

  const filtered = products.filter(p=>(filterCat==='all'||p.category===filterCat) && p.name.includes(search));

  const openEdit = p => {
    const imgs = p
      ? (p.images ?? (p.image ? [p.image] : [])).map(resolveImage).filter(Boolean)
      : [];
    setEditDialog({ open:true, product: p ? { ...p, images: imgs } : { ...EMPTY } });
  };
  const closeEdit = () => setEditDialog({ open:false, product:null });
  const upd       = (f,v) => setEditDialog(prev=>({ ...prev, product:{ ...prev.product, [f]:v } }));
  const setImages = updater => setEditDialog(prev=>({ ...prev, product:{ ...prev.product, images:typeof updater==='function'?updater(prev.product.images):updater } }));

  const saveProduct = async () => {
    const p = editDialog.product;
    if (!p.name || !p.price) {
      setSnack({ open:true, msg:'يرجى ملء الحقول المطلوبة', type:'error' });
      return;
    }

    const payload = {
      name:         p.name,
      description:  p.description  || null,
      price:        parseFloat(p.price),
      badge:        p.badge         || null,
      is_available: p.is_available  ?? true,
      is_featured:  p.isFeatured    ?? false,
      is_popular:   p.isPopular     ?? false,
      sort_order:   p.sort_order    ?? 0,
    };

    if (!p.id) payload.category_id = parseInt(p.category);

    try {
      let savedMeal;

      if (p.id) {
        const res = await api.updateMeal(p.id, payload);
        savedMeal = res.meal || res;
        setProducts(prev => prev.map(x => x.id === p.id ? { ...x, ...savedMeal, images: x.images } : x));
      } else {
        const res = await api.createMeal(payload);
        if (!res.meal) {
          setSnack({ open:true, msg: res.message || 'تعذر إضافة الوجبة', type:'error' });
          return;
        }
        savedMeal = res.meal;
        setProducts(prev => [...prev, { ...savedMeal, images: [] }]);
      }

      const existingImages = (p.images || []).filter(src => !src.startsWith('data:'));
      const newImages      = (p.images || []).filter(src =>  src.startsWith('data:'));

      if (newImages.length > 0) {
        const storageBase = STORAGE_BASE;
        const uploadedUrls = [];
        const token  = localStorage.getItem('token');
        const apiUrl = process.env.REACT_APP_API_URL || 'http://qresto.test/api';

        for (const base64 of newImages) {
          try {
            const fetchRes = await fetch(base64);
            const blob     = await fetchRes.blob();
            const ext      = blob.type.includes('png') ? 'png' : blob.type.includes('webp') ? 'webp' : 'jpg';
            const file     = new File([blob], `image.${ext}`, { type: blob.type });

            const formData = new FormData();
            formData.append('image', file);

            const uploadRes  = await fetch(`${apiUrl}/meals/${savedMeal.id}/images`, {
              method:  'POST',
              headers: { 'Authorization': `Bearer ${token}` },
              body:    formData,
            });
            const uploadData = await uploadRes.json();

            if (uploadData.image?.url) {
              uploadedUrls.push(`${storageBase}${uploadData.image.url}`);
            }
          } catch (uploadErr) {
            console.error('خطأ في رفع صورة:', uploadErr);
          }
        }

        setProducts(prev => prev.map(x =>
          x.id === savedMeal.id
            ? { ...x, images: [...existingImages, ...uploadedUrls] }
            : x
        ));
      }

      setSnack({ open:true, msg: p.id ? 'تم حفظ التعديلات ✓' : 'تم إضافة الطبق ✓', type:'success' });
      closeEdit();

    } catch (err) {
      console.error('saveProduct error:', err);
      setSnack({ open:true, msg:'تعذر الاتصال بالسيرفر', type:'error' });
    }
  };

  const deleteProduct = async () => {
    try {
      await api.deleteMeal(deleteDialog.product.id);
      setProducts(prev => prev.filter(x => x.id !== deleteDialog.product.id));
      setSnack({ open:true, msg:'تم حذف الطبق', type:'info' });
    } catch (err) {
      console.error('deleteProduct error:', err);
      setSnack({ open:true, msg:'تعذر حذف الطبق', type:'error' });
    } finally {
      setDeleteDialog({ open:false, product:null });
    }
  };

  const MobileProductCard = ({ p }) => (
    <Paper elevation={0} sx={{ borderRadius:'18px', border:`1px solid ${C.gray100}`, background:C.white, overflow:'hidden', transition:'box-shadow 0.2s', '&:hover':{ boxShadow:`0 8px 24px rgba(51,85,17,0.08)` } }}>
      <Box sx={{ display:'flex', gap:0, position:'relative' }}>
        <Box sx={{ width:90, flexShrink:0 }}>
          <img src={getMainImage(p)} alt={p.name} style={{ width:'100%', height:'100%', objectFit:'cover', display:'block', minHeight:90 }} />
        </Box>
        <Box sx={{ flex:1, p:1.5, display:'flex', flexDirection:'column', gap:0.75, minWidth:0 }}>
          <Box sx={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap:1 }}>
            <Typography sx={{ fontWeight:700, fontSize:13.5, color:C.gray800, lineHeight:1.3, flex:1 }}>{p.name}</Typography>
            <Typography sx={{ fontWeight:800, fontSize:14, color:C.g600, flexShrink:0 }}>₪{p.price}</Typography>
          </Box>
          <Box sx={{ display:'flex', alignItems:'center', gap:1, flexWrap:'wrap' }}>
            <Typography sx={{ fontSize:11.5, color:C.gray400 }}>{dynCats.find(c=>c.id===p.category)?.label}</Typography>
            <Box sx={{ display:'flex', alignItems:'center', gap:0.3 }}>
              <StarIcon sx={{ fontSize:12, color:C.amber }} />
              <Typography sx={{ fontSize:11.5, color:C.gray600, fontWeight:600 }}>{p.rating}</Typography>
            </Box>
            {p.badge && <Chip size="small" label={p.badge} sx={{ height:18, fontSize:9.5, fontWeight:700, background:'#fef9e7', color:'#92400e', border:'1px solid #fde68a' }} />}
          </Box>
          <Box sx={{ display:'flex', alignItems:'center', justifyContent:'space-between', mt:0.5 }}>
            <Box sx={{ display:'flex', alignItems:'center', gap:1 }}>
              <Switch size="small" checked={p.is_available} onChange={async()=>{ setProducts(prev=>prev.map(x=>x.id===p.id?{...x,is_available:!x.is_available}:x)); await api.updateMeal(p.id,{is_available:!p.is_available}); }} sx={switchSx} />
              <Typography sx={{ fontSize:11, color:C.gray400 }}>{p.is_available?'ظاهر':'مخفي'}</Typography>
            </Box>
            <Box sx={{ display:'flex', gap:0.5 }}>
              <IconButton size="small" onClick={()=>openEdit(p)} sx={{ width:32, height:32, borderRadius:'9px', background:C.g50, color:C.g700, border:`1px solid ${C.g100}` }}>
                <EditIcon sx={{ fontSize:15 }} />
              </IconButton>
              <IconButton size="small" onClick={()=>setDeleteDialog({ open:true, product:p })} sx={{ width:32, height:32, borderRadius:'9px', background:'rgba(239,68,68,0.07)', color:C.danger, border:'1px solid rgba(239,68,68,0.15)' }}>
                <DeleteIcon sx={{ fontSize:15 }} />
              </IconButton>
            </Box>
          </Box>
        </Box>
      </Box>
    </Paper>
  );

  return (
    <Box>
      <Box sx={{ display:'flex', alignItems:'center', justifyContent:'space-between', mb:2.5, flexWrap:'wrap', gap:1.5 }}>
        <Box>
          <Typography sx={{ fontSize:{ xs:18, md:22 }, fontWeight:800, color:C.gray800 }}>إدارة المنيو</Typography>
          <Typography sx={{ color:C.gray400, fontSize:12.5, mt:0.3 }}>{products.length} طبق في القائمة</Typography>
        </Box>
        <PrimaryBtn startIcon={<AddIcon />} onClick={()=>openEdit(null)} sx={{ fontSize:{ xs:12.5, md:13.5 }, px:{ xs:2, md:2.5 }, py:{ xs:0.9, md:1.15 } }}>
          إضافة طبق
        </PrimaryBtn>
      </Box>

      <Paper elevation={0} sx={{ borderRadius:'16px', border:`1px solid ${C.gray100}`, p:{ xs:1.5, md:2 }, mb:2.5, background:C.white }}>
        <Box sx={{ display:'flex', gap:1.5, alignItems:'center' }}>
          <TextField size="small" placeholder="بحث عن طبق..." value={search} onChange={e=>setSearch(e.target.value)} fullWidth
            InputProps={{ startAdornment:<InputAdornment position="start"><SearchIcon sx={{ fontSize:18, color:C.gray400 }} /></InputAdornment> }}
            sx={fieldSx}
          />
          {isMobile && (
            <IconButton onClick={()=>setShowFilters(p=>!p)} sx={{ borderRadius:'12px', border:`1px solid ${showFilters?C.g300:C.gray200}`, color:showFilters?C.g700:C.gray600, background:showFilters?C.g50:C.white, width:40, height:40, flexShrink:0 }}>
              <FilterIcon sx={{ fontSize:20 }} />
            </IconButton>
          )}
        </Box>
        {(!isMobile || showFilters) && (
          <Box sx={{ display:'flex', gap:1.5, alignItems:'center', mt:1.5, flexWrap:'wrap' }}>
            <FormControl size="small" sx={{ minWidth:{ xs:'100%', sm:155 } }}>
              <InputLabel>الفئة</InputLabel>
              <Select value={filterCat} onChange={e=>setFilterCat(e.target.value)} label="الفئة" sx={{ borderRadius:'12px' }}>
                <MenuItem value="all">الكل</MenuItem>
                {dynCats.map(c=><MenuItem key={c.id} value={c.id}>{c.label}</MenuItem>)}
              </Select>
            </FormControl>
            <Chip label={`${filtered.length} نتيجة`} size="small" sx={{ background:C.g50, color:C.g700, border:`1px solid ${C.g100}`, fontWeight:700 }} />
          </Box>
        )}
      </Paper>

      {isMobile ? (
        <Stack spacing={1.5}>
          {filtered.map(p=><MobileProductCard key={p.id} p={p} />)}
          {filtered.length===0 && (
            <Box sx={{ textAlign:'center', py:6 }}>
              <Typography sx={{ color:C.gray400, fontSize:14 }}>لا توجد أطباق مطابقة للبحث</Typography>
            </Box>
          )}
        </Stack>
      ) : (
        <Paper elevation={0} sx={{ borderRadius:'20px', border:`1px solid ${C.gray100}`, overflow:'hidden', background:C.white }}>
          <Box component="table" sx={{ width:'100%', borderCollapse:'collapse' }}>
            <Box component="thead">
              <Box component="tr" sx={{ background:C.gray50 }}>
                {['الطبق','الفئة','السعر','ظاهر','إجراءات'].map(h=>(
                  <Box component="th" key={h} sx={{ fontWeight:700, fontSize:12.5, color:C.gray600, borderBottom:`1px solid ${C.gray100}`, py:1.5, px:2, textAlign:h==='إجراءات'?'center':'right', letterSpacing:'0.3px', whiteSpace:'nowrap' }}>{h}</Box>
                ))}
              </Box>
            </Box>
            <Box component="tbody">
              {filtered.map(p=>(
                <Box component="tr" key={p.id} sx={{ '&:hover':{ background:C.gray50 }, transition:'background 0.12s', '& td':{ borderBottom:`1px solid ${C.gray100}` } }}>
                  <Box component="td" sx={{ px:2, py:1.5 }}>
                    <Box sx={{ display:'flex', alignItems:'center', gap:1.5 }}>
                      <Box sx={{ position:'relative', width:42, height:42, flexShrink:0 }}>
                        <Avatar src={getMainImage(p)} variant="rounded" sx={{ width:42, height:42, borderRadius:'11px', border:`1px solid ${C.gray100}` }} />
                        {(p.images??[]).length>1 && <Box sx={{ position:'absolute', bottom:-4, right:-4, background:C.g700, color:C.white, borderRadius:'5px', px:0.5, fontSize:9, fontWeight:800, lineHeight:'16px', border:`1.5px solid ${C.white}`, zIndex:5 }}>{(p.images??[]).length}</Box>}
                      </Box>
                      <Box>
                        <Typography sx={{ fontWeight:700, fontSize:13.5, color:C.gray800 }}>{p.name}</Typography>
                        {p.badge && <Chip size="small" label={p.badge} sx={{ height:18, fontSize:10, fontWeight:700, background:'#fef9e7', color:'#92400e', border:'1px solid #fde68a', mt:0.3 }} />}
                      </Box>
                    </Box>
                  </Box>
                  <Box component="td" sx={{ px:2, py:1.5 }}>
                    <Typography sx={{ fontSize:13, color:C.gray600 }}>{dynCats.find(c=>c.id===p.category)?.label}</Typography>
                  </Box>
                  <Box component="td" sx={{ px:2, py:1.5 }}>
                    <Typography sx={{ fontWeight:800, fontSize:14, color:C.g600 }}>₪{p.price}</Typography>
                  </Box>
                  <Box component="td" sx={{ px:2, py:1.5 }}>
                    <Switch size="small" checked={p.is_available} onChange={async()=>{ setProducts(prev=>prev.map(x=>x.id===p.id?{...x,is_available:!x.is_available}:x)); await api.updateMeal(p.id,{is_available:!p.is_available}); }} sx={switchSx} />
                  </Box>
                  <Box component="td" sx={{ px:2, py:1.5, textAlign:'center' }}>
                    <Box sx={{ display:'flex', gap:0.5, justifyContent:'center' }}>
                      <Tooltip title="تعديل" arrow>
                        <IconButton size="small" onClick={()=>openEdit(p)} sx={{ width:32, height:32, borderRadius:'9px', background:C.g50, color:C.g700, border:`1px solid ${C.g100}`, '&:hover':{ background:C.g100 } }}>
                          <EditIcon sx={{ fontSize:16 }} />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="حذف" arrow>
                        <IconButton size="small" onClick={()=>setDeleteDialog({ open:true, product:p })} sx={{ width:32, height:32, borderRadius:'9px', background:'rgba(239,68,68,0.07)', color:C.danger, border:'1px solid rgba(239,68,68,0.15)', '&:hover':{ background:'rgba(239,68,68,0.14)' } }}>
                          <DeleteIcon sx={{ fontSize:16 }} />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </Box>
                </Box>
              ))}
              {filtered.length===0 && (
                <Box component="tr">
                  <Box component="td" colSpan={5} sx={{ textAlign:'center', py:5 }}>
                    <Typography sx={{ color:C.gray400, fontSize:14 }}>لا توجد أطباق مطابقة للبحث</Typography>
                  </Box>
                </Box>
              )}
            </Box>
          </Box>
        </Paper>
      )}

      {/* Edit/Add Dialog */}
      <Dialog open={editDialog.open} onClose={closeEdit} maxWidth="sm" fullWidth
        PaperProps={{ sx: { borderRadius:{ xs:'20px 20px 0 0', sm:'24px' }, border:`1px solid ${C.gray100}`, m:{ xs:0, sm:2 }, mt:{ xs:'auto', sm:2 }, maxHeight:{ xs:'95dvh', sm:'90vh' } } }}>
        <DialogTitle sx={{ pb:1.5, display:'flex', justifyContent:'space-between', alignItems:'center', borderBottom:`1px solid ${C.gray100}`, px:{ xs:2, md:3 } }}>
          <Box sx={{ display:'flex', alignItems:'center', gap:1.5 }}>
            <Box sx={{ width:36, height:36, borderRadius:'10px', background:C.g50, border:`1px solid ${C.g100}`, display:'flex', alignItems:'center', justifyContent:'center' }}>
              <MenuIcon sx={{ fontSize:18, color:C.g700 }} />
            </Box>
            <Typography sx={{ fontWeight:800, fontSize:{ xs:15, md:16 }, color:C.gray800 }}>
              {editDialog.product?.id ? 'تعديل الطبق' : 'إضافة طبق جديد'}
            </Typography>
          </Box>
          <IconButton onClick={closeEdit} sx={{ borderRadius:'10px', '&:hover':{ background:C.gray100 } }}>
            <CloseIcon sx={{ fontSize:18 }} />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ display:'flex', flexDirection:'column', gap:2, pt:4.5, px:{ xs:2, md:3 }, overflowY:'auto' }}>
          {editDialog.product && (<>
            <TextField label="اسم الوجبة *" value={editDialog.product.name} onChange={e=>upd('name',e.target.value)} fullWidth size="small" sx={{ ...fieldSx, mt:1 }} />

            <Grid container spacing={2}>
              <Grid item xs={6}>
                <FormControl fullWidth size="small" sx={fieldSx}>
                  <InputLabel>التصنيف *</InputLabel>
                  <Select value={editDialog.product.category} onChange={e=>upd('category',e.target.value)} label="التصنيف *" sx={{ borderRadius:'12px' }}>
                    {dynCats.map(c=><MenuItem key={c.id} value={c.id}>{c.label}</MenuItem>)}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={6}>
                <TextField label="وقت التحضير" value={editDialog.product.deliveryTime} onChange={e=>upd('deliveryTime',e.target.value)} fullWidth size="small" sx={fieldSx} placeholder="مثال: 25-35 دقيقة" />
              </Grid>
            </Grid>

            <TextField label="سعر البيع (₪) *" type="number" value={editDialog.product.price} onChange={e=>upd('price',e.target.value)} fullWidth size="small" sx={fieldSx} />

            <Box sx={{ borderRadius:'16px', border:`1px solid ${C.gray200}`, background:C.gray50, p:2 }}>
              <ImageUploader images={editDialog.product.images} onChange={setImages} />
            </Box>

            <TextField label="التفاصيل / الوصف" multiline rows={2} value={editDialog.product.description} onChange={e=>upd('description',e.target.value)} fullWidth size="small" sx={fieldSx} />

            <TextField label="المكونات (افصل بفاصلة)" value={editDialog.product.ingredients||''} onChange={e=>upd('ingredients',e.target.value)} fullWidth size="small" sx={fieldSx} placeholder="مثال: دجاج، باستا، كريمة، فطر" />

            <Box>
              <Typography sx={{ fontSize:12.5, fontWeight:700, color:C.gray600, mb:1 }}>الوسام (اختر واحداً فقط)</Typography>
              <Box sx={{ display:'flex', gap:1, flexWrap:'wrap', mb:1.5 }}>
                {['جديد','عرض خاص','مميز','الأكثر طلباً',
                  ...(editDialog.product.badge && !['جديد','عرض خاص','مميز','الأكثر طلباً',''].includes(editDialog.product.badge) ? [editDialog.product.badge] : []),
                  ''
                ].map(b=>(
                  <Chip key={b||'none'} label={b||'بدون وسام'} size="small" clickable
                    onClick={()=>upd('badge',b)}
                    sx={{ fontWeight:700, fontSize:11.5, background:editDialog.product.badge===b?C.g100:C.gray100, color:editDialog.product.badge===b?C.g700:C.gray600, border:`1px solid ${editDialog.product.badge===b?C.g300:C.gray200}` }}
                  />
                ))}
              </Box>
              <Box sx={{ display:'flex', gap:1 }}>
                <TextField
                  size="small" fullWidth sx={fieldSx}
                  placeholder="أضف وسام مخصص..."
                  value={editDialog._customBadge||''}
                  onChange={e=>setEditDialog(prev=>({ ...prev, _customBadge:e.target.value }))}
                  onKeyDown={e=>{ if(e.key==='Enter' && editDialog._customBadge?.trim()){ upd('badge', editDialog._customBadge.trim()); setEditDialog(prev=>({ ...prev, _customBadge:'' })); }}}
                />
                <Button variant="outlined" size="small"
                  onClick={()=>{ if(editDialog._customBadge?.trim()){ upd('badge', editDialog._customBadge.trim()); setEditDialog(prev=>({ ...prev, _customBadge:'' })); }}}
                  sx={{ borderRadius:'12px', borderColor:C.g300, color:C.g700, fontWeight:700, flexShrink:0, px:2 }}>
                  إضافة
                </Button>
              </Box>
            </Box>

            <Box sx={{ display:'flex', gap:{ xs:0.5, md:1 }, flexWrap:'wrap' }}>
              {[['visible','ظاهر في الموقع']].map(([key,lbl])=>(
                <FormControlLabel key={key} control={<Switch size="small" checked={editDialog.product[key]} onChange={e=>upd(key,e.target.checked)} sx={switchSx} />} label={<Typography sx={{ fontSize:12.5 }}>{lbl}</Typography>} />
              ))}
            </Box>
          </>)}
        </DialogContent>
        <DialogActions sx={{ px:{ xs:2, md:3 }, pb:{ xs:3, md:3 }, gap:1, borderTop:`1px solid ${C.gray100}`, pt:2 }}>
          <Button onClick={closeEdit} sx={{ borderRadius:'11px', color:C.gray600, border:`1px solid ${C.gray200}`, px:2.5, fontWeight:600, flex:{ xs:1, sm:'none' } }}>إلغاء</Button>
          <PrimaryBtn onClick={saveProduct} startIcon={<SaveIcon />} sx={{ flex:{ xs:1, sm:'none' } }}>حفظ التغييرات</PrimaryBtn>
        </DialogActions>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog open={deleteDialog.open} onClose={()=>setDeleteDialog({ open:false, product:null })}
        PaperProps={{ sx: { borderRadius:{ xs:'20px 20px 0 0', sm:'24px' }, maxWidth:380, border:`1px solid ${C.gray100}`, m:{ xs:0, sm:2 }, mt:{ xs:'auto', sm:2 }, width:'100%' } }}>
        <DialogTitle sx={{ textAlign:'center', pt:4 }}>
          <Box sx={{ width:64, height:64, borderRadius:'20px', background:'rgba(239,68,68,0.08)', border:'1px solid rgba(239,68,68,0.15)', display:'flex', alignItems:'center', justifyContent:'center', mx:'auto', mb:2 }}>
            <WarningIcon sx={{ fontSize:32, color:C.danger }} />
          </Box>
          <Typography sx={{ fontWeight:800, fontSize:17, color:C.gray800 }}>تأكيد الحذف</Typography>
        </DialogTitle>
        <DialogContent sx={{ textAlign:'center', pb:1 }}>
          <Typography sx={{ color:C.gray400, fontSize:14, lineHeight:1.7 }}>
            هل أنت متأكد من حذف <Typography component="span" sx={{ fontWeight:700, color:C.gray800 }}>{deleteDialog.product?.name}</Typography>؟<br />لا يمكن التراجع عن هذا الإجراء.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent:'center', pb:{ xs:4, md:3.5 }, gap:1.5, pt:2 }}>
          <Button onClick={()=>setDeleteDialog({ open:false, product:null })} sx={{ borderRadius:'11px', border:`1px solid ${C.gray200}`, color:C.gray600, px:3, fontWeight:600 }}>إلغاء</Button>
          <Button variant="contained" onClick={deleteProduct} sx={{ borderRadius:'11px', px:3, fontWeight:700, background:C.danger, '&:hover':{ background:'#dc2626' } }}>نعم، احذف</Button>
        </DialogActions>
      </Dialog>

      <Snackbar open={snack.open} autoHideDuration={3000} onClose={()=>setSnack(p=>({ ...p, open:false }))} anchorOrigin={{ vertical:'bottom', horizontal:'center' }}>
        <Alert severity={snack.type} sx={{ borderRadius:'14px', fontWeight:600 }}>{snack.msg}</Alert>
      </Snackbar>
    </Box>
  );
}

// ═══════════════════════════════════════════
// MEAL OFFERS SECTION
// ═══════════════════════════════════════════
function MealOffersSection({ products, mealOffers, setMealOffers, siteInfo, setSiteInfo, menuCategories }) {
  const [editDialog, setEditDialog] = useState({ open:false, offer:null });
  const [deleteDialog, setDeleteDialog] = useState({ open:false, offer:null });
  const [snack, setSnack] = useState({ open:false, msg:'', type:'success' });
  const [tab, setTab] = useState(0);

  const BADGE_OPTIONS = ['جديد','عرض محدود','عرض المجموعات','توصيل مجاني','عرض رمضان','ولاء العملاء','مميز'];
  const EMPTY = { id:null, productId:'', newPrice:'', badges:[], freeDelivery:false, active:true };

  const openEdit  = o => setEditDialog({ open:true, offer:o?{ ...o }:{ ...EMPTY } });
  const closeEdit = () => setEditDialog({ open:false, offer:null });
  const upd       = (f,v) => setEditDialog(prev=>({ ...prev, offer:{ ...prev.offer, [f]:v } }));

  const saveOffer = async () => {
    const o = editDialog.offer;
    if (!o.productId || !o.newPrice) {
      setSnack({ open: true, msg: 'اختر الوجبة وحدد السعر الجديد', type: 'error' });
      return;
    }

    try {
      const originalPrice = parseFloat(
        products.find(p => p.id === parseInt(o.productId))?.price || 0
      );
      const newPrice    = parseFloat(o.newPrice);
      const discountPct = originalPrice > 0 && newPrice < originalPrice
        ? parseFloat(((1 - newPrice / originalPrice) * 100).toFixed(2))
        : null;

      const payload = {
        meal_id:          parseInt(o.productId),
        title:            o.badges?.[0] || 'عرض خاص',
        description:      o.description  || null,
        discount_percent: discountPct,
        is_active:        o.active        ?? true,
        expires_at:       o.validUntil    || null,
      };

      if (o.id) {
        const res = await api.updateOffer(o.id, payload);
        // حافظ على format الـ frontend (productId/newPrice/badges) + merge أي حقول جديدة من السيرفر
        setMealOffers(prev => prev.map(x => x.id === o.id ? { ...o } : x));
      } else {
        const res = await api.createOffer(payload);
        if (!res.offer) {
          setSnack({ open: true, msg: res.message || 'تعذر إضافة العرض', type: 'error' });
          return;
        }
        setMealOffers(prev => [...prev, { ...o, id: res.offer.id }]);
      }

      setSnack({ open: true, msg: 'تم الحفظ بنجاح ✓', type: 'success' });
      closeEdit();

    } catch (err) {
      console.error('saveOffer error:', err);
      setSnack({ open: true, msg: 'حدث خطأ أثناء الحفظ', type: 'error' });
    }
  };

  const toggleBadge = badge => {
    const current = editDialog.offer.badges || [];
    const next = current.includes(badge) ? [] : [badge];
    upd('badges', next);
  };

  const getProduct = id => products.find(p=>p.id===parseInt(id));

  return (
    <Box>
      <SectionHeader
        title="عروض صفحة العروض"
        subtitle="تحكم بصفحة العروض"
        action={
          <PrimaryBtn startIcon={<AddIcon />} onClick={()=>openEdit(null)} sx={{ background:`linear-gradient(135deg,${C.accent},#c94d1a)`, boxShadow:'0 4px 16px rgba(232,93,36,0.28)', fontSize:{ xs:12.5, md:13.5 } }}>
            إضافة عرض وجبة
          </PrimaryBtn>
        }
      />

      <Paper elevation={0} sx={{ borderRadius:'20px', border:`1px solid ${C.gray100}`, overflow:'hidden', background:C.white, mb:3 }}>
        <Box sx={{ p:{ xs:2, md:3 } }}>
          {mealOffers.length === 0 && (
            <Box sx={{ textAlign:'center', py:6 }}>
              <Typography sx={{ color:C.gray400, fontSize:14 }}>لا توجد عروض حتى الآن. أضف أول عرض!</Typography>
            </Box>
          )}
          <Grid container spacing={{ xs:2, md:2.5 }}>
            {mealOffers.map(offer => {
              const product = getProduct(offer.productId);
              if (!product) return null;
              const discountPct = product.price > offer.newPrice
                ? Math.round((1 - offer.newPrice / product.price) * 100) : null;
              return (
                <Grid item xs={12} sm={6} md={4} key={offer.id}>
                  <Paper elevation={0} sx={{ borderRadius:'18px', border:`1px solid ${offer.active?C.g200:C.gray200}`, background:C.white, overflow:'hidden', transition:'all 0.2s', '&:hover':{ transform:'translateY(-3px)', boxShadow:`0 12px 32px rgba(51,85,17,0.10)` } }}>
                    <Box sx={{ position:'relative', paddingTop:'56%', overflow:'hidden', background:C.gray100 }}>
                      {product.images?.[0] && (
                        <Box component="img" src={product.images[0]} alt={product.name}
                          sx={{ position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover' }} />
                      )}
                      {discountPct && (
                        <Box sx={{ position:'absolute', top:10, right:10, background:C.accent, color:'white', borderRadius:'10px', px:1.25, py:0.4, fontWeight:900, fontSize:13 }}>
                          -{discountPct}%
                        </Box>
                      )}
                      {offer.freeDelivery && (
                        <Box sx={{ position:'absolute', top:10, left:10, background:C.g700, color:'white', borderRadius:'10px', px:1.25, py:0.4, fontWeight:700, fontSize:11, display:'flex', alignItems:'center', gap:0.5 }}>
                          <ShippingIcon sx={{ fontSize:13 }} /> مجاني
                        </Box>
                      )}
                      <Box sx={{ position:'absolute', bottom:0, left:0, right:0, background:'linear-gradient(to top, rgba(0,0,0,0.6), transparent)', p:1.5, pt:3 }}>
                        {(offer.badges||[]).map(b=>(
                          <Chip key={b} label={b} size="small" sx={{ mr:0.5, mb:0.5, height:20, fontSize:10, fontWeight:700, background:'rgba(255,255,255,0.9)', color:C.g700 }} />
                        ))}
                      </Box>
                    </Box>
                    <Box sx={{ p:2 }}>
                      <Typography sx={{ fontWeight:700, fontSize:14, color:C.gray800, mb:0.5 }}>{product.name}</Typography>
                      <Box sx={{ display:'flex', alignItems:'center', gap:1, mb:1.5 }}>
                        <Typography sx={{ fontWeight:800, fontSize:16, color:C.g600 }}>₪{offer.newPrice}</Typography>
                        {product.price !== offer.newPrice && (
                          <Typography sx={{ fontSize:12, color:C.gray400, textDecoration:'line-through' }}>₪{product.price}</Typography>
                        )}
                      </Box>
                      <Box sx={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                        <Box sx={{ display:'flex', alignItems:'center', gap:1 }}>
                          <Switch size="small" checked={offer.active} onChange={()=>setMealOffers(prev=>prev.map(o=>o.id===offer.id?{...o,active:!o.active}:o))} sx={switchSx} />
                          <Typography sx={{ fontSize:11, color:C.gray400 }}>{offer.active?'نشط':'متوقف'}</Typography>
                        </Box>
                        <Box sx={{ display:'flex', gap:0.5 }}>
                          <IconButton size="small" onClick={()=>openEdit(offer)} sx={{ width:32, height:32, borderRadius:'9px', background:C.g50, color:C.g700, border:`1px solid ${C.g100}` }}>
                            <EditIcon sx={{ fontSize:15 }} />
                          </IconButton>
                          <IconButton size="small" onClick={()=>setDeleteDialog({ open:true, offer })} sx={{ width:32, height:32, borderRadius:'9px', background:'rgba(239,68,68,0.07)', color:C.danger, border:'1px solid rgba(239,68,68,0.15)' }}>
                            <DeleteIcon sx={{ fontSize:15 }} />
                          </IconButton>
                        </Box>
                      </Box>
                    </Box>
                  </Paper>
                </Grid>
              );
            })}
          </Grid>
        </Box>
      </Paper>

      {/* Dialog إضافة/تعديل عرض وجبة */}
      <Dialog open={editDialog.open} onClose={closeEdit} maxWidth="sm" fullWidth
        PaperProps={{ sx: { borderRadius:{ xs:'20px 20px 0 0', sm:'24px' }, border:`1px solid ${C.gray100}`, m:{ xs:0, sm:2 }, mt:{ xs:'auto', sm:2 }, maxHeight:{ xs:'95dvh', sm:'90vh' } } }}>
        <DialogTitle sx={{ pb:1.5, display:'flex', justifyContent:'space-between', alignItems:'center', borderBottom:`1px solid ${C.gray100}`, px:{ xs:2, md:3 } }}>
          <Typography sx={{ fontWeight:800, fontSize:{ xs:15, md:16 }, color:C.gray800 }}>
            {editDialog.offer?.id ? 'تعديل عرض الوجبة' : 'إضافة عرض وجبة جديد'}
          </Typography>
          <IconButton onClick={closeEdit} sx={{ borderRadius:'10px', '&:hover':{ background:C.gray100 } }}><CloseIcon sx={{ fontSize:18 }} /></IconButton>
        </DialogTitle>
        <DialogContent sx={{ display:'flex', flexDirection:'column', gap:2, pt:4.5, px:{ xs:2, md:3 }, overflowY:'auto' }}>
          {editDialog.offer && (<>
            <FormControl fullWidth size="small" sx={{ ...fieldSx, mt:1 }}>
              <InputLabel>اختر الوجبة *</InputLabel>
              <Select value={editDialog.offer.productId||''} onChange={e=>upd('productId',e.target.value)} label="اختر الوجبة *" sx={{ borderRadius:'12px' }}>
                {products.map(p=>(
                  <MenuItem key={p.id} value={p.id}>
                    <Box sx={{ display:'flex', alignItems:'center', gap:1.5 }}>
                      <Avatar src={getMainImage(p)} variant="rounded" sx={{ width:28, height:28, borderRadius:'7px' }} />
                      <Box>
                        <Typography sx={{ fontSize:13, fontWeight:600 }}>{p.name}</Typography>
                        <Typography sx={{ fontSize:11, color:C.gray400 }}>₪{p.price} — {(menuCategories||CATEGORIES).find(c=>c.id===p.category)?.label}</Typography>
                      </Box>
                    </Box>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {editDialog.offer.productId && (() => {
              const prod = getProduct(editDialog.offer.productId);
              return prod ? (
                <Box sx={{ display:'flex', alignItems:'center', gap:1.5, p:1.5, borderRadius:'14px', background:C.g50, border:`1px solid ${C.g100}` }}>
                  <Avatar src={getMainImage(prod)} variant="rounded" sx={{ width:44, height:44, borderRadius:'11px' }} />
                  <Box sx={{ flex:1 }}>
                    <Typography sx={{ fontWeight:700, fontSize:13 }}>{prod.name}</Typography>
                    <Typography sx={{ fontSize:12, color:C.gray400 }}>السعر الأصلي: ₪{prod.price}</Typography>
                  </Box>
                </Box>
              ) : null;
            })()}

            <TextField label="السعر الجديد بعد الخصم (₪) *" type="number" value={editDialog.offer.newPrice||''} onChange={e=>upd('newPrice',parseFloat(e.target.value))} fullWidth size="small" sx={fieldSx} />

            {editDialog.offer.productId && editDialog.offer.newPrice && (() => {
              const prod = getProduct(editDialog.offer.productId);
              if (!prod || editDialog.offer.newPrice >= prod.price) return null;
              const pct = Math.round((1 - editDialog.offer.newPrice / prod.price) * 100);
              return (
                <Box sx={{ p:1.25, borderRadius:'12px', background:'rgba(232,93,36,0.08)', border:'1px solid rgba(232,93,36,0.2)', display:'flex', alignItems:'center', gap:1 }}>
                  <MoneyIcon sx={{ fontSize:18, color:C.accent }} />
                  <Typography sx={{ fontSize:13, color:C.accent, fontWeight:700 }}>خصم {pct}% — توفير ₪{(prod.price - editDialog.offer.newPrice).toFixed(2)}</Typography>
                </Box>
              );
            })()}

            <Box>
              <Typography sx={{ fontSize:13, fontWeight:700, color:C.gray600, mb:1 }}>الوسام (اختر واحداً فقط)</Typography>
              <Box sx={{ display:'flex', gap:1, flexWrap:'wrap', mb:1.5 }}>
                {[...BADGE_OPTIONS, ...(editDialog.offer.badges||[]).filter(b=>!BADGE_OPTIONS.includes(b))].map(b=>{
                  const selected = (editDialog.offer.badges||[]).includes(b);
                  return (
                    <Chip key={b} label={b} size="small" clickable onClick={()=>toggleBadge(b)}
                      sx={{ fontWeight:700, fontSize:12, background:selected?C.g100:C.gray100, color:selected?C.g700:C.gray500, border:`1px solid ${selected?C.g300:C.gray200}`, transition:'all 0.15s' }} />
                  );
                })}
              </Box>
              <Box sx={{ display:'flex', gap:1 }}>
                <TextField
                  size="small" fullWidth sx={fieldSx}
                  placeholder="أضف وسام مخصص..."
                  value={editDialog._customBadge||''}
                  onChange={e=>setEditDialog(prev=>({ ...prev, _customBadge:e.target.value }))}
                  onKeyDown={e=>{ if(e.key==='Enter' && editDialog._customBadge?.trim()){ upd('badges',[editDialog._customBadge.trim()]); setEditDialog(prev=>({ ...prev, _customBadge:'' })); }}}
                />
                <Button variant="outlined" size="small"
                  onClick={()=>{ if(editDialog._customBadge?.trim()){ upd('badges',[editDialog._customBadge.trim()]); setEditDialog(prev=>({ ...prev, _customBadge:'' })); }}}
                  sx={{ borderRadius:'12px', borderColor:C.g300, color:C.g700, fontWeight:700, flexShrink:0, px:2 }}>
                  إضافة
                </Button>
              </Box>
            </Box>

            <Box sx={{ display:'flex', gap:2, flexWrap:'wrap' }}>
              <FormControlLabel control={<Switch size="small" checked={editDialog.offer.freeDelivery||false} onChange={e=>upd('freeDelivery',e.target.checked)} sx={switchSx} />}
                label={<Typography sx={{ fontSize:13 }}>توصيل مجاني</Typography>} />
              <FormControlLabel control={<Switch size="small" checked={editDialog.offer.active} onChange={e=>upd('active',e.target.checked)} sx={switchSx} />}
                label={<Typography sx={{ fontSize:13 }}>العرض نشط</Typography>} />
            </Box>

            <Box>
              <Typography sx={{ fontSize:13, fontWeight:700, color:C.gray600, mb:1 }}>صالح حتى (اختياري)</Typography>
              <Box sx={{ display:'flex', gap:1, flexWrap:'wrap', mb:1.5 }}>
                {['اليوم','غداً','نهاية الأسبوع','نهاية الشهر'].map(opt=>(
                  <Chip key={opt} label={opt} size="small" clickable
                    onClick={()=>upd('validUntil', editDialog.offer.validUntil===opt ? '' : opt)}
                    sx={{ fontWeight:700, fontSize:12, background:editDialog.offer.validUntil===opt?C.g100:C.gray100, color:editDialog.offer.validUntil===opt?C.g700:C.gray500, border:`1px solid ${editDialog.offer.validUntil===opt?C.g300:C.gray200}`, transition:'all 0.15s' }}
                  />
                ))}
              </Box>
              <TextField
                size="small" fullWidth sx={fieldSx}
                placeholder="أو اكتب تاريخ أو نص مخصص... مثال: 30 يونيو 2026"
                value={['اليوم','غداً','نهاية الأسبوع','نهاية الشهر'].includes(editDialog.offer.validUntil) ? '' : (editDialog.offer.validUntil||'')}
                onChange={e=>upd('validUntil', e.target.value)}
              />
            </Box>
          </>)}
        </DialogContent>
        <DialogActions sx={{ px:{ xs:2, md:3 }, pb:{ xs:3.5, md:3 }, gap:1, borderTop:`1px solid ${C.gray100}`, pt:2 }}>
          <Button onClick={closeEdit} sx={{ borderRadius:'11px', border:`1px solid ${C.gray200}`, color:C.gray600, px:2.5, fontWeight:600, flex:{ xs:1, sm:'none' } }}>إلغاء</Button>
          <Button variant="contained" onClick={saveOffer} startIcon={<SaveIcon />}
            sx={{ borderRadius:'11px', gap:1, background:`linear-gradient(135deg,${C.accent},#c94d1a)`, fontWeight:700, flex:{ xs:1, sm:'none' } }}>
            حفظ
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog open={deleteDialog.open} onClose={()=>setDeleteDialog({ open:false, offer:null })} PaperProps={{ sx: { borderRadius:'20px', maxWidth:360, m:2 } }}>
        <DialogTitle sx={{ textAlign:'center', pt:3.5 }}>
          <Box sx={{ width:56, height:56, borderRadius:'16px', background:'rgba(239,68,68,0.08)', display:'flex', alignItems:'center', justifyContent:'center', mx:'auto', mb:1.5 }}>
            <WarningIcon sx={{ fontSize:28, color:C.danger }} />
          </Box>
          <Typography sx={{ fontWeight:800, fontSize:16 }}>حذف العرض؟</Typography>
        </DialogTitle>
        <DialogContent sx={{ textAlign:'center' }}>
          <Typography sx={{ color:C.gray400, fontSize:14 }}>سيتم إزالة هذا العرض من صفحة العروض.</Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent:'center', pb:3, gap:1.5, pt:1 }}>
          <Button onClick={()=>setDeleteDialog({ open:false, offer:null })} sx={{ borderRadius:'11px', border:`1px solid ${C.gray200}`, color:C.gray600, px:3, fontWeight:600 }}>إلغاء</Button>
          <Button variant="contained" onClick={()=>{ setMealOffers(prev=>prev.filter(o=>o.id!==deleteDialog.offer.id)); setDeleteDialog({ open:false, offer:null }); setSnack({ open:true, msg:'تم حذف العرض', type:'info' }); }}
            sx={{ borderRadius:'11px', px:3, fontWeight:700, background:C.danger, '&:hover':{ background:'#dc2626' } }}>احذف</Button>
        </DialogActions>
      </Dialog>

      <Snackbar open={snack.open} autoHideDuration={3000} onClose={()=>setSnack(p=>({ ...p, open:false }))} anchorOrigin={{ vertical:'bottom', horizontal:'center' }}>
        <Alert severity={snack.type} sx={{ borderRadius:'14px', fontWeight:600 }}>{snack.msg}</Alert>
      </Snackbar>
    </Box>
  );
}

// ═══════════════════════════════════════════
// FOOD ICON MAP
// ═══════════════════════════════════════════
const FOOD_ICON_MAP = [
  { keys: ['بيتزا','بيتزه','pizza'], Icon: LocalPizzaIcon },
  { keys: ['برغر','برجر','burger','ساندويش','ساندويتش','سندويش','sandwich','شاورما','شاورمة','wrap'], Icon: LunchDiningIcon },
  { keys: ['مشاوي','مشويات','كباب','كبدة','شيش','grill','grills','bbq','barbecue'], Icon: KebabDiningIcon },
  { keys: ['سلطة','سلطات','خضار','خضروات','صحي','صحية','vegan','vegetarian','salad','نباتي','دايت','diet','healthy','organic','عضوي'], Icon: NatureIcon },
  { keys: ['سوشي','سمك','بحري','مأكولات بحرية','seafood','sushi','fish','جمبري','روبيان'], Icon: SetMealIcon },
  { keys: ['باستا','مكرونة','معكرونة','سباغيتي','pasta','spaghetti','نودلز','noodles'], Icon: DinnerDiningIcon },
  { keys: ['رامن','ramen','شوربة','شورباء','حساء','soup','مرقة'], Icon: RamenDiningIcon },
  { keys: ['رز','أرز','rice','مجبوس','برياني','كبسة','مندي','ريزوتو'], Icon: RiceBowlIcon },
  { keys: ['إفطار','فطور','فطار','breakfast'], Icon: BreakfastDiningIcon },
  { keys: ['بيض','egg','eggs','أومليت','شكشوكة','فول'], Icon: BreakfastDiningIcon },
  { keys: ['خبز','مخبوزات','كرواسون','croissant','bread','bakery','مخبز','فطائر','فطيرة','مناقيش','منقوشة','pie','pastry'], Icon: BakeryDiningIcon },
  { keys: ['كيك','تورتة','cake','حلويات','حلوى','sweets','dessert','desserts','قطائف','كنافة','بقلاوة'], Icon: CakeIcon },
  { keys: ['آيس كريم','ايس كريم','مثلجات','ice cream','icecream','جيلاتو','gelato'], Icon: IcecreamIcon },
  { keys: ['قهوة','كافيه','cafe','coffee','كابتشينو','لاتيه','espresso'], Icon: LocalCafeIcon },
  { keys: ['شاي','tea','مشروب ساخن','كاكاو','cocoa'], Icon: EmojiFoodBeverageIcon },
  { keys: ['عصير','مشروبات','drinks','beverages','juice','smoothie','كولا','سودا','soda','ماء','water'], Icon: LocalDrinkIcon },
  { keys: ['كوكتيل','cocktail','mocktail','بار','bar','wine','نبيذ'], Icon: WineBarIcon },
  { keys: ['وجبات جانبية','سايد','بطاطس','بطاطا','fries','sides','حمص'], Icon: RestaurantMenuIcon },
  { keys: ['شعبي','تراثي','traditional','heritage','مطبخ عربي','منسف','فتة','ملوخية'], Icon: SoupKitchenIcon },
  { keys: ['وجبات سريعة','fast food','fastfood','تيك أواي','takeaway'], Icon: TakeoutDiningIcon },
  { keys: ['هندي','indian','كاري','curry','تاندوري','مكسيكي','mexican','تاكو','taco'], Icon: SpaIcon },
  { keys: ['مشوي','حار','spicy','حراق','fire'], Icon: LocalFireDepartmentIcon },
  { keys: ['all','الكل','كل','جميع','كافة','عام','general'], Icon: RestaurantIcon },
];

function getIconForCategory(label = '', id = '') {
  const text = `${label} ${id}`.toLowerCase().trim();
  for (const { keys, Icon } of FOOD_ICON_MAP) {
    if (keys.some(k => text.includes(k.toLowerCase()))) return Icon;
  }
  return FlatwareIcon;
}

function CatIcon({ label, id, sx = {} }) {
  const Icon = getIconForCategory(label, id);
  return <Icon sx={sx} />;
}

// ═══════════════════════════════════════════
// SETTINGS CARD
// ═══════════════════════════════════════════
function SCard({ icon, title, children }) {
  return (
    <Paper elevation={0} sx={{
      borderRadius: '20px', border: `1px solid ${C.gray100}`,
      p: { xs: 2, md: 3 }, background: C.white,
    }}>
      <Box sx={{
        display: 'flex', alignItems: 'center', gap: 1.5,
        mb: 2.5, pb: 2, borderBottom: `1px solid ${C.gray100}`,
      }}>
        <Box sx={{
          width: 36, height: 36, borderRadius: '10px',
          background: C.g50, border: `1px solid ${C.g100}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          '& svg': { color: C.g700, fontSize: 18 },
        }}>
          {icon}
        </Box>
        <Typography sx={{ fontWeight: 800, fontSize: { xs: 14, md: 15 }, color: C.gray800 }}>
          {title}
        </Typography>
      </Box>
      {children}
    </Paper>
  );
}

// ═══════════════════════════════════════════
// SETTINGS SECTION
// ═══════════════════════════════════════════
const SettingsSection = React.memo(function SettingsSection({ logo, primaryColor, secondaryColor, setSiteInfo, menuCategories, setMenuCategories }) {
  const STORAGE_BASE = (process.env.REACT_APP_API_URL || 'http://qresto.test/api').replace('/api', '');

  const [local, setLocal] = useState(() => ({
    primaryColor:   primaryColor   || '#335511',
    secondaryColor: secondaryColor || '#e85d24',
  }));
  const [saved,        setSaved]        = useState(false);
  const [colorLoading, setColorLoading] = useState(false);

  const [logoPreview, setLogoPreview] = useState(
    logo ? `${STORAGE_BASE}/storage/${logo}` : ''
  );
  const [logoFile,    setLogoFile]    = useState(null);
  const [logoLoading, setLogoLoading] = useState(false);
  const [logoSaved,   setLogoSaved]   = useState(false);
  const logoInputRef = useRef();

  const [currentPass, setCurrentPass] = useState('');
  const [newPass,     setNewPass]     = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [passError,   setPassError]   = useState('');
  const [passSaved,   setPassSaved]   = useState(false);
  const [passLoading, setPassLoading] = useState(false);

  const [localCats,   setLocalCats]   = useState([...menuCategories]);
  const [newCat,      setNewCat]      = useState({ label: '' });
  const [catsSaved,   setCatsSaved]   = useState(false);
  const [catLoading,  setCatLoading]  = useState(false);
  const [catError,    setCatError]    = useState('');
  const [deletingId,  setDeletingId]  = useState(null);

  const addCat = async () => {
    if (!newCat.label.trim()) return;
    setCatLoading(true);
    setCatError('');
    try {
      const maxOrder = localCats.reduce((max, c) => Math.max(max, c.sort_order ?? 0), 0);
      const res = await api.createCategory({
        name:       newCat.label.trim(),
        sort_order: maxOrder + 1,
        is_active:  true,
      });
      if (res.category) {
        const added = { id: String(res.category.id), label: res.category.name, sort_order: res.category.sort_order };
        setLocalCats(prev => [...prev, added]);
        setMenuCategories(prev => [...prev, added]);
        setNewCat({ label: '' });
        setCatsSaved(true);
        setTimeout(() => setCatsSaved(false), 3000);
      } else {
        setCatError(res.message || 'تعذّر إضافة الصنف');
      }
    } catch (err) {
      console.error('addCat error:', err);
      setCatError('تعذّر الاتصال بالسيرفر');
    } finally {
      setCatLoading(false);
    }
  };

  const removeCat = async (id) => {
    if (id === 'all') return;
    setDeletingId(id);
    try {
      await api.deleteCategory(id);
      setLocalCats(prev => prev.filter(c => c.id !== id));
      setMenuCategories(prev => prev.filter(c => c.id !== id));
    } catch (err) {
      console.error('removeCat error:', err);
      setCatError('تعذّر حذف الصنف');
    } finally {
      setDeletingId(null);
    }
  };

  const handleSaveCats = () => {
    setMenuCategories([...localCats]);
    setCatsSaved(true);
    setTimeout(() => setCatsSaved(false), 3000);
  };

  const upd = (f, v) => setLocal(p => ({ ...p, [f]: v }));

  const handleLogoSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setLogoFile(file);
    setLogoPreview(URL.createObjectURL(file));
    e.target.value = '';
  };

  const handleLogoUpload = async () => {
    if (!logoFile) return;
    setLogoLoading(true);
    try {
      const res = await api.uploadLogo(logoFile);
      if (res.restaurant?.logo) {
        const fullUrl = `${STORAGE_BASE}/storage/${res.restaurant.logo}`;
        setSiteInfo(prev => ({ ...prev, logo: res.restaurant.logo, headerLogoImage: fullUrl }));
        setLogoPreview(fullUrl);
        setLogoFile(null);
        setLogoSaved(true);
        setTimeout(() => setLogoSaved(false), 3000);
      } else {
        alert(res.message || 'تعذر رفع اللوجو');
      }
    } catch (err) {
      console.error('logo upload error:', err);
      alert('تعذر الاتصال بالسيرفر');
    } finally {
      setLogoLoading(false);
    }
  };

  const handleLogoRemove = async () => {
    setLogoLoading(true);
    try {
      await api.removeLogo();
      setSiteInfo(prev => ({ ...prev, logo: null, headerLogoImage: '' }));
      setLogoPreview('');
      setLogoFile(null);
    } catch (err) {
      console.error('logo remove error:', err);
    } finally {
      setLogoLoading(false);
    }
  };

  const handleSaveColors = async () => {
    setColorLoading(true);
    try {
      await api.updateRestaurant({
        primary_color:   local.primaryColor,
        secondary_color: local.secondaryColor,
      });
      setSiteInfo(prev => ({
        ...prev,
        primaryColor:   local.primaryColor,
        secondaryColor: local.secondaryColor,
      }));
      document.documentElement.style.setProperty('--primary',       local.primaryColor);
      document.documentElement.style.setProperty('--primary-light', local.primaryColor + 'cc');
      document.documentElement.style.setProperty('--primary-dark',  local.primaryColor + '99');
      document.documentElement.style.setProperty('--accent',        local.secondaryColor);
      document.documentElement.style.setProperty('--accent-dark',   local.secondaryColor + 'cc');
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      console.error('color save error:', err);
    } finally {
      setColorLoading(false);
    }
  };

  const handleChangePass = async () => {
    setPassError('');
    if (!currentPass)            { setPassError('أدخل كلمة المرور الحالية');     return; }
    if (!newPass)                { setPassError('أدخل كلمة المرور الجديدة');     return; }
    if (newPass !== confirmPass) { setPassError('كلمتا المرور غير متطابقتين');   return; }
    if (newPass.length < 6)     { setPassError('يجب أن تكون 6 أحرف على الأقل'); return; }

    setPassLoading(true);
    try {
      const res = await api.changePassword({
        current_password:          currentPass,
        new_password:              newPass,
        new_password_confirmation: confirmPass,
      });
      if (res.message === 'تم تغيير كلمة المرور بنجاح') {
        setPassSaved(true);
        setCurrentPass(''); setNewPass(''); setConfirmPass('');
        setTimeout(() => setPassSaved(false), 3000);
      } else {
        setPassError(res.message || 'حدث خطأ أثناء تغيير كلمة المرور');
      }
    } catch (err) {
      setPassError('تعذر الاتصال بالسيرفر');
    } finally {
      setPassLoading(false);
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <SectionHeader title="الإعدادات العامة" subtitle="اللوجو · الألوان · تصنيفات القائمة · كلمة المرور" />

      {/* بطاقة اللوجو */}
      <SCard icon={<ImageIcon />} title="لوجو المطعم">
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
          <Box sx={{
            width: 110, height: 110, borderRadius: '16px', flexShrink: 0,
            border: logoPreview ? `2px solid ${C.g200}` : `2px dashed ${C.g200}`,
            background: C.white, overflow: 'hidden', position: 'relative',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: logoPreview ? `0 2px 12px rgba(0,0,0,0.08)` : 'none',
          }}>
            {logoPreview ? (
              <>
                <img src={logoPreview} alt="logo" style={{ width: '100%', height: '100%', objectFit: 'contain', padding: 8 }} />
                <IconButton size="small" onClick={handleLogoRemove} disabled={logoLoading}
                  sx={{ position: 'absolute', top: 4, right: 4, width: 22, height: 22, background: 'rgba(239,68,68,0.9)', color: '#fff', '&:hover': { background: 'rgba(220,38,38,1)' } }}>
                  <DeleteIcon sx={{ fontSize: 13 }} />
                </IconButton>
              </>
            ) : (
              <Box sx={{ textAlign: 'center' }}>
                <ImageIcon sx={{ fontSize: 32, color: C.g200 }} />
                <Typography sx={{ fontSize: 10, color: C.gray400, mt: 0.5 }}>لا يوجد لوجو</Typography>
              </Box>
            )}
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            <Button component="label" variant="outlined" startIcon={<UploadIcon sx={{ ml: 1 }} />} disabled={logoLoading}
              sx={{ borderRadius: '12px', borderColor: C.g300, color: C.g700, fontWeight: 700, px: 2.5, py: 1, '&:hover': { borderColor: C.g500, background: C.g50 } }}>
              {logoPreview ? 'اختر لوجو آخر' : 'اختر لوجو'}
              <input type="file" accept="image/jpg,image/jpeg,image/png,image/webp,image/svg+xml" hidden ref={logoInputRef} onChange={handleLogoSelect} />
            </Button>

            {logoFile && (
              <Button variant="contained" startIcon={logoSaved ? <CheckIcon /> : <SaveIcon />} onClick={handleLogoUpload} disabled={logoLoading}
                sx={{ borderRadius: '12px', fontWeight: 700, px: 2.5, py: 1, background: logoSaved ? 'linear-gradient(135deg,#16a34a,#15803d)' : `linear-gradient(135deg,${C.g600},${C.g700})`, boxShadow: `0 4px 14px rgba(51,85,17,0.25)` }}>
                {logoLoading ? 'جاري الرفع...' : logoSaved ? 'تم الرفع ✓' : 'رفع اللوجو'}
              </Button>
            )}

            <Typography sx={{ fontSize: 11, color: C.gray400 }}>PNG · JPEG · WebP · SVG — الحد الأقصى 2MB</Typography>
            <Typography sx={{ fontSize: 11, color: C.g600 }}>⚠️ الصورة تُرفع للسيرفر فقط عند الضغط على "رفع اللوجو"</Typography>
          </Box>
        </Box>
      </SCard>

      {/* بطاقة الألوان */}
      <SCard icon={<PaletteIcon />} title="ألوان الموقع">
        <Grid container spacing={{ xs: 2.5, md: 3 }}>
          {[['primaryColor', 'اللون الرئيسي'], ['secondaryColor', 'اللون الثانوي']].map(([k, lbl]) => (
            <Grid item xs={12} md={6} key={k}>
              <Typography sx={{ fontSize: 12, color: C.gray600, fontWeight: 700, mb: 1.5, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{lbl}</Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Box sx={{ position: 'relative', width: 48, height: 48, flexShrink: 0 }}>
                  <input type="color" value={local[k]} onChange={e => upd(k, e.target.value)} style={{ position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer', width: '100%', height: '100%' }} />
                  <Box sx={{ width: 48, height: 48, borderRadius: '14px', background: local[k], border: `2px solid ${C.gray200}`, boxShadow: '0 2px 8px rgba(0,0,0,0.12)', cursor: 'pointer' }} />
                </Box>
                <TextField size="small" value={local[k]} onChange={e => upd(k, e.target.value)} sx={{ width: { xs: 110, md: 130 }, ...fieldSx, '& input': { fontFamily: 'monospace', fontSize: 13, fontWeight: 700 } }} />
                <Box sx={{ flex: 1, height: 44, borderRadius: '12px', background: local[k], border: `1px solid ${C.gray200}` }} />
              </Box>
            </Grid>
          ))}
        </Grid>
        <PrimaryBtn startIcon={saved ? <CheckIcon /> : <SaveIcon />} onClick={handleSaveColors} disabled={colorLoading}
          sx={{ mt: 3, background: saved ? 'linear-gradient(135deg,#16a34a,#15803d)' : undefined }}>
          {colorLoading ? 'جاري الحفظ...' : saved ? 'تم الحفظ ✓' : 'حفظ الألوان'}
        </PrimaryBtn>
      </SCard>

      {/* بطاقة تصنيفات القائمة */}
      <SCard icon={<CategoryIcon />} title="تصنيفات القائمة">
        <Alert severity="info" sx={{ borderRadius:'14px', background:C.g50, color:C.g700, border:`1px solid ${C.g100}`, '& .MuiAlert-icon':{ color:C.g600 }, mb:2.5 }}>
          الإضافة والحذف يحفظان فوراً في قاعدة البيانات. الأيقونة تُختار تلقائياً.
        </Alert>

        {catError && (
          <Alert severity="error" sx={{ borderRadius:'12px', mb:2, fontSize:13 }} onClose={() => setCatError('')}>
            {catError}
          </Alert>
        )}

        <Paper elevation={0} sx={{ p:2, borderRadius:'16px', border:`1px solid ${C.g100}`, background:C.g50, mb:2 }}>
          <Typography sx={{ fontSize:13, fontWeight:700, color:C.g700, mb:1.5 }}>إضافة تصنيف جديد</Typography>
          <Grid container spacing={1.5} alignItems="center">
            <Grid item xs="auto">
              <Box sx={{ width:44, height:44, borderRadius:'12px', background:`linear-gradient(135deg,${C.g100},${C.g50})`, border:`1px solid ${C.g100}`, display:'flex', alignItems:'center', justifyContent:'center' }}>
                <CatIcon label={newCat.label} id="" sx={{ fontSize:22, color: newCat.label ? C.g600 : C.g300 }} />
              </Box>
            </Grid>
            <Grid item xs={12} sm={8}>
              <TextField
                label="اسم التصنيف" size="small" fullWidth sx={fieldSx}
                value={newCat.label}
                onChange={e => setNewCat(p => ({ ...p, label: e.target.value }))}
                onKeyDown={e => { if (e.key === 'Enter') addCat(); }}
                placeholder="مثال: برغر، بيتزا، مشروبات..."
                disabled={catLoading}
              />
            </Grid>
            <Grid item xs={12} sm={2}>
              <Button fullWidth variant="contained" onClick={addCat}
                disabled={!newCat.label.trim() || catLoading}
                sx={{ borderRadius:'12px', py:1, background:`linear-gradient(135deg,${C.g600},${C.g700})`, fontWeight:700, minHeight:40 }}>
                {catLoading
                  ? <Box component="span" sx={{ width:18, height:18, border:`2px solid rgba(255,255,255,0.4)`, borderTopColor:'white', borderRadius:'50%', display:'inline-block', animation:'spin 0.7s linear infinite', '@keyframes spin':{ to:{ transform:'rotate(360deg)' } } }} />
                  : catsSaved
                  ? <CheckIcon sx={{ color:'white', fontSize:18 }} />
                  : <AddIcon sx={{ color:'white' }} />
                }
              </Button>
            </Grid>
          </Grid>
        </Paper>

        <Stack spacing={1}>
          {localCats.map((cat) => {
            const Icon = getIconForCategory(cat.label, cat.id);
            const isDeleting = deletingId === cat.id;
            return (
              <Paper key={cat.id} elevation={0} sx={{ borderRadius:'14px', border:`1px solid ${C.gray100}`, p:1.5, background:C.white, display:'flex', alignItems:'center', gap:1.5, opacity: isDeleting ? 0.5 : 1, transition:'opacity 0.2s' }}>
                <Box sx={{ width:36, height:36, borderRadius:'10px', background:`linear-gradient(135deg,${C.g100},${C.g50})`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                  <Icon sx={{ fontSize:18, color:C.g600 }} />
                </Box>
                <Box sx={{ flex:1, minWidth:0 }}>
                  <Typography sx={{ fontWeight:700, fontSize:13.5, color:C.gray800 }}>{cat.label}</Typography>
                </Box>
                {cat.id !== 'all' && (
                  <IconButton size="small" onClick={() => removeCat(cat.id)} disabled={isDeleting}
                    sx={{ width:30, height:30, borderRadius:'8px', background:'rgba(239,68,68,0.07)', color:C.danger }}>
                    {isDeleting
                      ? <Box component="span" sx={{ width:12, height:12, border:`2px solid rgba(239,68,68,0.3)`, borderTopColor:C.danger, borderRadius:'50%', display:'inline-block', animation:'spin 0.7s linear infinite' }} />
                      : <DeleteIcon sx={{ fontSize:14 }} />
                    }
                  </IconButton>
                )}
              </Paper>
            );
          })}
        </Stack>
      </SCard>

      {/* بطاقة كلمة المرور */}
      <SCard icon={<ManageAccountsIcon />} title="تغيير كلمة المرور">
        {passSaved && (
          <Alert severity="success" sx={{ borderRadius: '12px', mb: 2.5, background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.2)', color: '#15803d' }}>
            تم تغيير كلمة المرور بنجاح ✓
          </Alert>
        )}
        {passError && <Alert severity="error" sx={{ borderRadius: '12px', mb: 2.5 }}>{passError}</Alert>}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, maxWidth: { xs: '100%', sm: 400 } }}>
          <TextField label="كلمة المرور الحالية" type="password" value={currentPass} onChange={e => setCurrentPass(e.target.value)} size="small" sx={fieldSx} autoComplete="current-password" />
          <TextField label="كلمة المرور الجديدة" type="password" value={newPass} onChange={e => setNewPass(e.target.value)} size="small" sx={fieldSx} autoComplete="new-password" helperText="6 أحرف على الأقل" />
          <TextField label="تأكيد كلمة المرور الجديدة" type="password" value={confirmPass} onChange={e => setConfirmPass(e.target.value)} size="small" sx={fieldSx} autoComplete="new-password"
            onKeyDown={e => { if (e.key === 'Enter') handleChangePass(); }} />
          <Button variant="contained" onClick={handleChangePass} disabled={passLoading} startIcon={<LockResetIcon />}
            sx={{ borderRadius: '11px', background: `linear-gradient(135deg,${C.g600},${C.g700})`, fontWeight: 700, alignSelf: 'flex-start', px: 3, py: 1.15, gap: 1, boxShadow: `0 4px 14px rgba(51,85,17,0.25)`, width: { xs: '100%', sm: 'auto' } }}>
            {passLoading ? 'جاري التغيير...' : 'تغيير كلمة المرور'}
          </Button>
        </Box>
      </SCard>
    </Box>
  );
});

// ═══════════════════════════════════════════
// BOTTOM NAV
// ═══════════════════════════════════════════
function BottomNav({ activeSection, setActiveSection }) {
  const items = [
    { id:'dashboard',   label:'الرئيسية', icon:<DashboardIcon /> },
    { id:'menu',        label:'المنيو',    icon:<MenuIcon />      },
    { id:'meal-offers', label:'العروض',    icon:<OffersIcon />    },
    { id:'settings',    label:'الإعدادات', icon:<SettingsIcon />  },
  ];
  return (
    <Box sx={{ position:'fixed', bottom:0, left:0, right:0, zIndex:200, background:C.white, borderTop:`1px solid ${C.gray100}`, display:'flex', boxShadow:'0 -4px 20px rgba(0,0,0,0.08)', pb:'env(safe-area-inset-bottom)' }}>
      {items.map(item=>{
        const active = activeSection===item.id;
        return (
          <Box key={item.id} onClick={()=>setActiveSection(item.id)} sx={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', py:1, gap:0.4, cursor:'pointer', transition:'all 0.18s', position:'relative', '&:active':{ background:C.g50 } }}>
            {active && <Box sx={{ position:'absolute', top:0, left:'50%', transform:'translateX(-50%)', width:24, height:3, borderRadius:'0 0 3px 3px', background:C.g700 }} />}
            <Box sx={{ '& svg':{ fontSize:22, color:active?C.g700:C.gray400, transition:'color 0.18s' } }}>
              {item.icon}
            </Box>
            <Typography sx={{ fontSize:10, fontWeight:active?700:500, color:active?C.g700:C.gray400, lineHeight:1, transition:'all 0.18s' }}>{item.label}</Typography>
          </Box>
        );
      })}
    </Box>
  );
}

// ═══════════════════════════════════════════
// MAIN
// ═══════════════════════════════════════════
export default function AdminDashboard({ onLogout }) {
  const navigate  = useNavigate();
  const { slug }  = useParams();
  const [activeSection, setActiveSection] = useState('dashboard');
  const scrollRef  = React.useRef(0);
  const contentRef = React.useRef(null);

  React.useEffect(() => {
    const el = contentRef.current;
    if (el) el.scrollTop = scrollRef.current;
  });

  React.useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const [products, setProducts]           = useState([]);
  const [offers, setOffers]               = useState([]);
  const [mealOffers, setMealOffers]       = useState([]);
  const [loading, setLoading]             = useState(true);
  const [siteInfo, setSiteInfo]           = useState(INITIAL_SITE_INFO);
  const [menuCategories, setMenuCategories] = useState([
    { id: 'all', label: 'الكل' }
  ]);
  const [mobileOpen, setMobileOpen]       = useState(false);
  const theme    = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [mealsRes, offersRes, catsRes, restaurantRes] = await Promise.all([
          api.getMeals(),
          api.getOffers(),
          api.getCategories(),
          api.getRestaurant(),
        ]);

        if (Array.isArray(mealsRes)) {
          const mapped = mealsRes.map(m => ({
            ...m,
            images: (m.images || []).map(img =>
              typeof img === 'object' && img.image
                ? `${STORAGE_BASE}/storage/${img.image}`
                : img
            ),
          }));
          setProducts(mapped);
        }

        if (Array.isArray(offersRes)) {
          const mappedOffers = offersRes.map(o => {
            // احسب newPrice من discount_percent + سعر الوجبة
            const relatedMeal = Array.isArray(mealsRes)
              ? mealsRes.find(m => m.id === (o.meal_id ?? o.meal?.id))
              : null;
            const originalPrice = parseFloat(relatedMeal?.price || 0);
            const discountPct   = parseFloat(o.discount_percent || 0);
            const newPrice = originalPrice > 0 && discountPct > 0
              ? parseFloat((originalPrice * (1 - discountPct / 100)).toFixed(2))
              : originalPrice;
            return {
              id:           o.id,
              productId:    o.meal_id ?? o.meal?.id ?? null,
              newPrice:     newPrice,
              badges:       o.title ? [o.title] : [],
              freeDelivery: false,
              active:       o.is_active ?? true,
              validUntil:   o.expires_at || '',
              description:  o.description || '',
            };
          });
          setMealOffers(mappedOffers);
        }

        if (restaurantRes?.name) {
          document.title = `${restaurantRes.name} | QResto Dashboard`;
          setSiteInfo(prev => ({
            ...prev,
            restaurantName:  restaurantRes.name,
            logo:            restaurantRes.logo            || null,
            primaryColor:    restaurantRes.primary_color   || prev.primaryColor,
            secondaryColor:  restaurantRes.secondary_color || prev.secondaryColor,
          }));
          if (restaurantRes.primary_color) {
            document.documentElement.style.setProperty('--primary',      restaurantRes.primary_color);
            document.documentElement.style.setProperty('--primary-dark', restaurantRes.primary_color + 'cc');
            document.documentElement.style.setProperty('--accent',       restaurantRes.secondary_color || '#e85d24');
          }
          if (restaurantRes.slug && !slug) {
            navigate(`/admin/${restaurantRes.slug}`, { replace: true });
          }
        }

        if (Array.isArray(catsRes)) {
          setMenuCategories([
            { id: 'all', label: 'الكل', sort_order: 0 },
            ...catsRes.map(c => ({
              id:    String(c.id),
              label: c.name,
              sort_order: c.sort_order ?? 0,
            })),
          ]);
        }

      } catch (err) {
        console.error('خطأ في جلب البيانات:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    localStorage.removeItem('token');
    onLogout();
  };

  if (loading) return (
    <Box sx={{ display:'flex', alignItems:'center', justifyContent:'center', minHeight:'100vh' }}>
      <Typography sx={{ color:C.gray400, fontSize:16 }}>جاري التحميل...</Typography>
    </Box>
  );

  const PAGE_TITLES = {
    dashboard:'لوحة التحكم',
    menu:'إدارة المنيو',
    'meal-offers':'عروض الوجبات',
    settings:'الإعدادات',
  };

  const sectionStyle = (id) => ({ display: activeSection === id ? 'block' : 'none' });

  return (
    <Box sx={{ display:'flex', height:'100vh', overflow:'hidden', background:C.gray50, direction:'rtl' }}>
      {!isMobile && (
        <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} onLogout={handleLogout} mobileOpen={false} onMobileClose={()=>{}} siteInfo={siteInfo} />
      )}
      {isMobile && (
        <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} onLogout={handleLogout} mobileOpen={mobileOpen} onMobileClose={()=>setMobileOpen(false)} siteInfo={siteInfo} />
      )}

      <Box sx={{ flex:1, marginRight:{ md:`${SIDEBAR_WIDTH}px` }, display:'flex', flexDirection:'column', height:'100vh', overflow:'hidden', pb:{ xs:'64px', md:0 } }}>
        {/* TOP BAR */}
        <Box sx={{ height:{ xs:56, md:64 }, display:'flex', alignItems:'center', justifyContent:'space-between', px:{ xs:2, md:3 }, background:C.white, borderBottom:`1px solid ${C.gray100}`, position:'sticky', top:0, zIndex:50, backdropFilter:'blur(8px)' }}>
          <Box sx={{ display:'flex', alignItems:'center', gap:1.5 }}>
            {isMobile && (
              <Box sx={{ display:'flex', alignItems:'center', gap:1 }}>
                <Box sx={{ width:32, height:32, borderRadius:'10px', background:`linear-gradient(135deg,${C.g500},${C.g700})`, display:'flex', alignItems:'center', justifyContent:'center' }}>
                  <RestaurantIcon sx={{ color:C.white, fontSize:16 }} />
                </Box>
                <Typography sx={{ fontWeight:800, fontSize:14, color:C.gray800 }}>{siteInfo?.restaurantName || 'QResto'}</Typography>
              </Box>
            )}
            {!isMobile && (
              <Box sx={{ display:'flex', alignItems:'center', gap:1 }}>
                <Typography sx={{ fontSize:12.5, color:C.gray400, fontWeight:500 }}>الإدارة</Typography>
                <Typography sx={{ fontSize:12, color:C.gray200 }}>/</Typography>
                <Typography sx={{ fontSize:13.5, fontWeight:800, color:C.gray800 }}>{PAGE_TITLES[activeSection]}</Typography>
              </Box>
            )}
          </Box>
          <Box sx={{ display:'flex', alignItems:'center', gap:1 }}>
            {isMobile && (
              <Chip label={PAGE_TITLES[activeSection]} size="small" sx={{ height:26, fontSize:11.5, fontWeight:700, borderRadius:'8px', background:C.g50, color:C.g700, border:`1px solid ${C.g100}` }} />
            )}
            {siteInfo?.logo
              ? <Box sx={{ width:{ xs:30, md:34 }, height:{ xs:30, md:34 }, borderRadius:'50%', border:`2px solid ${C.g200}`, overflow:'hidden', cursor:'pointer', flexShrink:0 }}>
                  <img src={`${(process.env.REACT_APP_API_URL||'http://qresto.test/api').replace('/api','')}/storage/${siteInfo.logo}`} alt="logo" style={{ width:'100%', height:'100%', objectFit:'cover' }} />
                </Box>
              : <Avatar sx={{ width:{ xs:30, md:34 }, height:{ xs:30, md:34 }, fontSize:12, fontWeight:800, background:`linear-gradient(135deg,${C.g500},${C.g700})`, border:`2px solid ${C.g200}`, cursor:'pointer' }}>
                  {(siteInfo?.restaurantName || 'م')[0]}
                </Avatar>
            }
          </Box>
        </Box>

        {/* CONTENT */}
        <Box
          ref={contentRef}
          onScroll={e => { scrollRef.current = e.currentTarget.scrollTop; }}
          sx={{ flex:1, p:{ xs:2, md:3 }, overflowX:'hidden', overflowY:'auto' }}
        >
          <div style={sectionStyle('dashboard')}>
            <DashboardSection products={products} mealOffers={mealOffers} menuCategories={menuCategories} siteInfo={siteInfo} />
          </div>
          <div style={sectionStyle('menu')}>
            <MenuSection products={products} setProducts={setProducts} menuCategories={menuCategories} />
          </div>
          <div style={sectionStyle('meal-offers')}>
            <MealOffersSection products={products} mealOffers={mealOffers} setMealOffers={setMealOffers} siteInfo={siteInfo} setSiteInfo={setSiteInfo} menuCategories={menuCategories} />
          </div>
          <div style={sectionStyle('settings')}>
            <SettingsSection
              logo={siteInfo.logo}
              primaryColor={siteInfo.primaryColor}
              secondaryColor={siteInfo.secondaryColor}
              setSiteInfo={setSiteInfo}
              menuCategories={menuCategories}
              setMenuCategories={setMenuCategories}
            />
          </div>
        </Box>
      </Box>

      {isMobile && <BottomNav activeSection={activeSection} setActiveSection={setActiveSection} />}
    </Box>
  );
}