import express from 'express';
import dontenv from 'dotenv';
import cookieParser  from 'cookie-parser';
import path from 'path';
import authentication from '#/routes/auth/auth.routes.js'
import user from '#/routes/user/user.routes.js'
import verifyEmail from '#/routes/verifyemail/verfiy.js'
import blog from '#/routes/blog/blog.routes.js';
import authMiddleware from './middleware/auth/auth.middleware.js';
import blogMedia from '#/routes/media/blogMedia.routes.js';
import comment from '#/routes/comment/comment.routes.js';
import GlobalMiddleware from '#/middleware/Error/global_error.middleware.js';
import { allowRole } from './middleware/authorization/authorization.middleware.js';
import { Role } from '#/type/user/user.type.js';
// import verifyEmailSent from '#/routes/verifyemail/verfiy.js'
const app = express();
const envPath =  path.resolve(process.cwd(),".env")

dontenv.config({path:envPath,debug:true,encoding:"utf8",quiet:true})
const allowedOrigin = process.env.CLIENT_URL;

app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin && origin === allowedOrigin) {
    res.header('Access-Control-Allow-Origin', origin);
    res.header('Access-Control-Allow-Credentials', 'true');
    res.header('Vary', 'Origin');
    res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  }
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});
   
app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use(cookieParser()); 

app.use('/api/auth',authentication);
app.use('/api/user',authMiddleware,allowRole(Role.ADMIN,Role.AUTHOR),user)
app.use('/api/user/sent/email',verifyEmail)
app.use('/api/blog',authMiddleware,allowRole(Role.ADMIN,Role.AUTHOR),blog)
app.use('/api/media',authMiddleware,allowRole(Role.ADMIN,Role.AUTHOR),blogMedia)
app.use('/api/comment',authMiddleware,allowRole(Role.ADMIN,Role.AUTHOR),comment)

app.use(GlobalMiddleware)
export default app;