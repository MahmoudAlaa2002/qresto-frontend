import React, { useState } from 'react';
import {
  Box, Typography, TextField, Button, IconButton,
  InputAdornment, Alert, CircularProgress, Paper, Fade
} from '@mui/material';
import {
  Visibility, VisibilityOff,
  AdminPanelSettings as AdminIcon,
  Lock as LockIcon,
  Person as PersonIcon,
  Restaurant as RestaurantIcon,
} from '@mui/icons-material';
import { api } from '../services/api';

const LUXURY_TRANSITION = 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)';

const inputSx = {
  '& .MuiOutlinedInput-root': {
    borderRadius: '18px',
    background: 'rgba(255,255,255,0.04)',
    transition: LUXURY_TRANSITION,
    '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' },
    '&:hover fieldset': { borderColor: 'rgba(160,170,155,0.5)' },
    '&.Mui-focused fieldset': { borderColor: '#9db896' },
  },
  '& .MuiInputLabel-root': { color: 'rgba(255,255,255,0.4)', fontFamily: 'var(--font-arabic)' },
  '& .MuiInputLabel-root.Mui-focused': { color: '#9db896' },
  '& input': {
    color: '#fff',
    fontFamily: 'var(--font-arabic)',
    '&:-webkit-autofill': {
      WebkitBoxShadow: '0 0 0 1000px rgba(42, 51, 40, 0.8) inset !important',
      WebkitTextFillColor: '#ffffff !important',
      caretColor: '#ffffff',
      borderRadius: '18px',
      transition: 'background-color 5000s ease-in-out 0s',
    },
    '&:-webkit-autofill:hover': {
      WebkitBoxShadow: '0 0 0 1000px rgba(42, 51, 40, 0.9) inset !important',
    },
    '&:-webkit-autofill:focus': {
      WebkitBoxShadow: '0 0 0 1000px rgba(42, 51, 40, 0.9) inset !important',
    },
  },
};

export default function AdminLogin({ onLogin }) {
  const [email, setEmail]         = useState('');
  const [password, setPassword]   = useState('');
  const [showPass, setShowPass]   = useState(false);
  const [error, setError]         = useState('');
  const [loading, setLoading]     = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const res = await api.login({ email, password });

    if (res.token) {
      localStorage.setItem('token', res.token);
      localStorage.setItem('adminAuth', JSON.stringify({
        loggedIn: true,
        time: Date.now(),
      }));
      onLogin();
    } else {
      setError('عذراً، بيانات الدخول غير صحيحة');
    }

    setLoading(false);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #111512 0%, #1e2520 50%, #2a3328 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          opacity: 0.2,
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.04) 1px, transparent 0)',
          backgroundSize: '40px 40px',
        },
      }}
    >
      <Box sx={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 600, height: 600, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(157,184,150,0.08) 0%, transparent 60%)',
        filter: 'blur(80px)',
        pointerEvents: 'none', zIndex: 0,
      }} />

      <Fade in={true} timeout={1000}>
        <Paper
          elevation={0}
          sx={{
            width: { xs: '92%', sm: 450 },
            borderRadius: '40px',
            background: 'rgba(255,255,255,0.05)',
            backdropFilter: 'blur(40px)',
            border: '1px solid rgba(255,255,255,0.1)',
            p: { xs: 4, sm: 6 },
            position: 'relative', zIndex: 1,
            boxShadow: '0 50px 100px rgba(0,0,0,0.5), inset 0 1px 1px rgba(255,255,255,0.07)',
            textAlign: 'center',
          }}
        >
          {/* الشعار */}
          <Box sx={{ mb: 4 }}>
            <Box sx={{
              width: 80, height: 80, borderRadius: '28px',
              background: 'linear-gradient(135deg, #3d4f3a 0%, #2a3328 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              mx: 'auto', mb: 2,
              boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}>
              <RestaurantIcon sx={{ fontSize: 40, color: '#fff' }} />
            </Box>

            <Typography variant="h5" sx={{ fontWeight: 900, color: '#fff', mb: 1, fontFamily: 'var(--font-arabic)' }}>
              Bite & Delight
            </Typography>

            <Box sx={{
              display: 'inline-flex', alignItems: 'center', gap: 1,
              background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '100px', px: 2.5, py: 0.5,
            }}>
              <AdminIcon sx={{ fontSize: 16, color: '#9db896' }} />
              <Typography sx={{ fontSize: 12, color: '#9db896', fontWeight: 800, fontFamily: 'var(--font-arabic)', letterSpacing: 0.5 }}>
                بوابة الإدارة المخصصة
              </Typography>
            </Box>
          </Box>

          {/* الفورم */}
          <Box component="form" onSubmit={handleLogin} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {error && (
              <Alert severity="error" sx={{
                borderRadius: '15px', bgcolor: 'rgba(211, 47, 47, 0.15)',
                color: '#ffcdd2', border: '1px solid rgba(211, 47, 47, 0.2)',
                fontFamily: 'var(--font-arabic)', fontSize: '0.85rem',
              }}>
                {error}
              </Alert>
            )}

            <TextField
              label="البريد الإلكتروني"
              value={email}
              onChange={e => setEmail(e.target.value)}
              autoComplete="email"
              fullWidth
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start" sx={{ mr: 1 }}>
                    <PersonIcon sx={{ color: '#9db896' }} />
                  </InputAdornment>
                ),
              }}
              sx={inputSx}
            />

            <TextField
              label="كلمة المرور"
              type={showPass ? 'text' : 'password'}
              value={password}
              onChange={e => setPassword(e.target.value)}
              autoComplete="current-password"
              fullWidth
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start" sx={{ mr: 1 }}>
                    <LockIcon sx={{ color: '#9db896' }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPass(!showPass)} sx={{ color: 'rgba(255,255,255,0.3)' }}>
                      {showPass ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={inputSx}
            />

            <Button
              type="submit"
              variant="contained"
              disabled={loading}
              sx={{
                py: 2, borderRadius: '18px',
                background: 'linear-gradient(135deg, #3d4f3a 0%, #2a3328 100%)',
                fontSize: '1.05rem', fontWeight: 800, fontFamily: 'var(--font-arabic)',
                boxShadow: '0 15px 30px rgba(0,0,0,0.3)',
                transition: LUXURY_TRANSITION,
                '&:hover': {
                  background: 'linear-gradient(135deg, #4a6045 0%, #3d4f3a 100%)',
                  transform: 'translateY(-3px)',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
                },
              }}
            >
              {loading ? <CircularProgress size={26} sx={{ color: '#fff' }} /> : 'دخول نظام الإدارة'}
            </Button>
          </Box>

          {/* التلميح */}
          <Box sx={{
            mt: 4, p: 2, borderRadius: '20px',
            background: 'rgba(255,255,255,0.03)',
            border: '1px dashed rgba(255,255,255,0.08)',
          }}>
            <Typography sx={{ color: 'rgba(255,255,255,0.3)', fontSize: 12, fontFamily: 'var(--font-arabic)', lineHeight: 1.6 }}>
              بيانات الدخول التجريبية
              <br />
              <span style={{ color: '#9db896', fontWeight: 700 }}>owner@qresto.com</span> / <span style={{ color: '#9db896', fontWeight: 700 }}>owner123</span>
            </Typography>
          </Box>
        </Paper>
      </Fade>
    </Box>
  );
}