// LoginPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api';
import {
  Box,
  Button,
  TextField,
  Typography,
  Checkbox,
  FormControlLabel,
  IconButton,
  InputAdornment,
  Modal,
  Paper
} from '@mui/material';
import { Visibility, VisibilityOff, ContentCut, LocalBar } from '@mui/icons-material';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [registerData, setRegisterData] = useState({
    name: '',
    email: '',
    password: '',
    phone: ''
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await api.post('/auth/login', { email, password });
      const { token } = response.data;
      
      localStorage.setItem('token', token);
      localStorage.setItem('isAuthenticated', 'true');
      
      navigate('/admin/agendamentos');
    } catch (err) {
      console.error('Login error:', err);
      setError(err.response?.data?.message || 'Credenciais inválidas. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterChange = (e) => {
    const { name, value } = e.target;
    setRegisterData(prev => ({ ...prev, [name]: value }));
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await api.post('/auth/register', {
        name: registerData.name,
        email: registerData.email,
        password: registerData.password,
        phoneNumber: registerData.phone
      });
      
      setShowModal(false);
      alert('Cadastro realizado com sucesso! Faça login para continuar.');
      setRegisterData({ name: '', email: '', password: '', phone: '' });
    } catch (err) {
      console.error('Register error:', err);
      alert(err.response?.data || 'Erro ao realizar cadastro. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      display="flex"
      minHeight="100vh"
      fontFamily="Roboto, sans-serif"
      sx={{
        background: 'linear-gradient(135deg, #111 0%, #222 100%)'
      }}
    >
      {/* Lado esquerdo - login */}
      <Box
        flex={1}
        display="flex"
        justifyContent="center"
        alignItems="center"
        sx={{ backgroundColor: 'transparent' }}
      >
        <Paper
          elevation={6}
          sx={{
            p: 6,
            borderRadius: 3,
            width: '90%',
            maxWidth: 400,
            textAlign: 'center',
            backgroundColor: '#1f1d1dff',
            color: '#fff'
          }}
        >
          <Typography variant="h4" color="primary" mb={1} fontWeight="bold">
            Login
          </Typography>
          <Typography variant="body1" color="white" mb={3}>
            Entre com suas credenciais para acessar o Beard Soft
            </Typography>
          <form onSubmit={handleSubmit}>
            <TextField
              label="E-mail"
              type="email"
              fullWidth
              margin="normal"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              InputProps={{ style: { color: '#fff' } }}
              InputLabelProps={{ style: { color: '#aaa' } }}
            />
            <TextField
              label="Senha"
              type={showPassword ? "text" : "password"}
              fullWidth
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              InputProps={{
                style: { color: '#fff' },
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? <VisibilityOff sx={{ color: '#1abc9c' }} /> : <Visibility sx={{ color: '#1abc9c' }} />}
                    </IconButton>
                  </InputAdornment>
                )
              }}
              InputLabelProps={{ style: { color: '#aaa' } }}
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  sx={{ color: '#1abc9c' }}
                />
              }
              label="Lembrar da senha"
            />
            {error && (
              <Typography color="error" mt={1} mb={1}>
                {error}
              </Typography>
            )}
            <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }} disabled={loading}>
              {loading ? 'Carregando...' : 'Login'}
            </Button>
          </form>
          <Typography mt={2}>
            Não tem uma conta?{' '}
            <Button variant="text" color="primary" onClick={() => setShowModal(true)}>
              Registrar
            </Button>
          </Typography>
        </Paper>
      </Box>

      {/* Lado direito - título e instruções */}
      <Box
        flex={1}
        display="flex"
        flexDirection="column"
        justifyContent="center"
        alignItems="center"
        p={6}
        sx={{ overflowY: 'auto', backgroundColor: '#f5f5f5' }}
      >
        <Box display="flex" alignItems="center" mb={2}>
          <LocalBar fontSize="large" color="primary" sx={{ mr: 1 }} />
          <Typography variant="h3" color="primary" fontWeight="bold">
            Beard Soft
          </Typography>
          <ContentCut fontSize="large" color="primary" sx={{ ml: 1 }} />
        </Box>
        <Typography variant="h5" mb={2} color="text.primary">
          Bem-vindo à nossa barbearia
        </Typography>
        <Typography variant="body1" mb={1} color="text.secondary">
          Entre para gerenciar agendamentos e clientes.
        </Typography>
        <Typography variant="body1" mb={1} color="text.secondary">
          Controle cortes, serviços e horários de forma profissional.
        </Typography>
        <Typography variant="body1" mb={1} color="text.secondary">
          Seu estilo começa aqui!
        </Typography>
      </Box>

      {/* Modal de Registro */}
      <Modal open={showModal} onClose={() => setShowModal(false)}>
        <Box
          position="absolute"
          top="50%"
          left="50%"
          transform="translate(-50%, -50%)"
          bgcolor="#1a1a1a"
          p={4}
          borderRadius={3}
          minWidth={300}
          color="#fff"
        >
          <Typography variant="h5" mb={2} color="primary" fontWeight="bold">
            Registrar
          </Typography>
          <form onSubmit={handleRegisterSubmit}>
            <TextField
              label="Nome da barbearia"
              name="name"
              fullWidth
              margin="normal"
              value={registerData.name}
              onChange={handleRegisterChange}
              required
              InputProps={{ style: { color: '#fff' } }}
              InputLabelProps={{ style: { color: '#aaa' } }}
            />
            <TextField
              label="E-mail"
              name="email"
              type="email"
              fullWidth
              margin="normal"
              value={registerData.email}
              onChange={handleRegisterChange}
              required
              InputProps={{ style: { color: '#fff' } }}
              InputLabelProps={{ style: { color: '#aaa' } }}
            />
            <TextField
              label="Senha"
              name="password"
              type="password"
              fullWidth
              margin="normal"
              value={registerData.password}
              onChange={handleRegisterChange}
              required
              InputProps={{ style: { color: '#fff' } }}
              InputLabelProps={{ style: { color: '#aaa' } }}
            />
            <TextField
              label="Telefone"
              name="phone"
              type="tel"
              fullWidth
              margin="normal"
              value={registerData.phone}
              onChange={handleRegisterChange}
              required
              InputProps={{ style: { color: '#fff' } }}
              InputLabelProps={{ style: { color: '#aaa' } }}
            />
            <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }}>
              Registrar
            </Button>
          </form>
        </Box>
      </Modal>
    </Box>
  );
}

export default LoginPage;
