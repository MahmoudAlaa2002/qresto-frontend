import React from 'react';
import { Box, Typography } from '@mui/material';
import Menu from '../components/Menu/Menu';

export default function MenuPage() {
  return (
    <Box className="menu-page page-enter" sx={{ overflowX: 'hidden', width: '100%' }}>
      <Box
        sx={{
          background: 'linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 100%)',
          pt: { xs: '100px', md: '120px' },
          pb: { xs: '40px', md: '60px' },
          textAlign: 'center',
          color: 'white',
          overflowX: 'hidden',
          width: '100%',
        }}
      >
        <Box className="container">
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2rem', md: '3rem' },
              fontWeight: 900,
              mb: 1.5,
              fontFamily: 'var(--font-arabic)',
              color: 'white',
            }}
          >
            قائمة الطعام
          </Typography>
          <Typography
            sx={{
              fontSize: '1.1rem',
              opacity: 0.8,
              fontFamily: 'var(--font-arabic)',
            }}
          >
            اختر من مجموعة واسعة من الأطباق الشهية
          </Typography>
        </Box>
      </Box>
      <Menu showFilter={true} title="" subtitle="" />
    </Box>
  );
}