import express from 'express';
import dotenv from 'dotenv';
import morgan from 'morgan';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import cors from 'cors';
import connectDB from './config/db.js';
import authRoutes from './routes/auth.js';
import productRoutes from './routes/products.js';
import startReminderJob from './jobs/reminder.js';


dotenv.config();

const app = express();

// Middlewares
app.use(express.json());
//app.use(helmet());
app.use(morgan('dev'));
app.use(cors());

// Basic Rate limit
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));


app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);

app.get('/', (req, res) => {
    res.send('Expiry Tracker API is running')
});

const PORT = process.env.PORT || 5000;


connectDB()
    .then(() => {
        app.listen(PORT,() => {
            console.log(`Server running on ${PORT}`);
            if (process.env.RUN_CORN === 'true') {
                startReminderJob();
                console.log(' Reminder job started (RUN_CRON=true)');

            }
        });
    }).catch((error) => {
        console.log('DB connection failed', error);
        process.exit(1);

    })

























