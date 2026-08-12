import express from 'express'; 
import cors from 'cors'; 
import routes from './routes'; 
import { errorHandler } from './middleware/error'; 
import { env } from './config/env';
const app=express();app.use(cors({origin:env.clientUrl,credentials:true}));
app.use(express.json());app.get('/health',(_r,s)=>s.json({success:true,data:{status:'ok'}}));
app.use('/api',routes);app.use(errorHandler);export default app;
