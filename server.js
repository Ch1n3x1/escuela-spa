const jsonServer = require('json-server');
const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(jsonServer.bodyParser);

// 🛡️ 1. ENDPOINT DE LOGIN DINÁMICO (Nivel Sobresaliente)
server.post('/login', (req, res) => {
  const { email, password } = req.body;
  
  // 1. Leemos la lista de usuarios directamente de tu db.json
  const users = router.db.get('users').value() || [];
  
  // 2. Buscamos si el usuario y la clave coinciden con alguno registrado
  const user = users.find(u => u.email === email && u.password === password);
  
  if (user) {
    // Si existe, lo dejamos pasar y le damos un token con su rol
    return res.status(200).json({ 
      token: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.${user.role}_token_falso`,
      role: user.role
    });
  }

  // Si no coincide, lo bloqueamos
  return res.status(401).json({ message: 'Credenciales inválidas' });
});

// 🛡️ 2. BARRERA DE SEGURIDAD (Obliga a Angular a usar el Interceptor)
server.use((req, res, next) => {
  if (req.path === '/login') return next();
  
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
    next(); 
  } else {
    res.status(401).json({ message: 'Acceso Denegado: Falta el token JWT' });
  }
});

server.use(router);

// 🚀 3. INICIAR SERVIDOR
server.listen(3000, () => {
  console.log('✅ API Dinámica y Seguridad activadas en http://localhost:3000');
});