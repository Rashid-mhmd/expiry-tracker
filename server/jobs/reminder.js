import cron from 'node-cron';
import Product from '../models/Product.js';
import { sendEmail } from '../utils/mailer.js';


export default function startReminderJob() {
    cron.schedule('0 8 * * *', async () => {
        try {

            const daysAhead = parseInt(process.env.REMINDER_DAYS || '3', 10);
            const now = new Date();
            const future = new Date(now);
            future.setDate(now.getDate() + daysAhead);


            const expiringProducts = await Product.find({
                expiryDate: { $gte: now, $lte: future },
                notified: false
            }).populate('user');

            const groupedByUser = {};

            for (const product of expiringProducts) {
                if (!product.user?.email) continue;
                const userId = product.user._id.toString();
                groupedByUser[userId] = groupedByUser[userId] || { user: product.user, items: [] }
                groupedByUser[userId].items.push(product);

            }


            for (const userId in groupedByUser) {
                const { user, items } = groupedByUser[userId];
                const listItems = items.map(i => `<li>${i.name} - expires ${i.expiryDate.toDateString()}</li>`).join('');
                const html = `<p>Hi ${user.name}</p><p>The following items will expire soon : </p><ul>${listItems}</ul>`;



                await sendEmail(user.email, 'Expiry Reminder', '', html);
                const ids = items.map(i => i._id);
                await Product.updateMany({ _id: { $in: ids } }, { notified: true });

            }

            console.log('Reminder job done:', Object.keys(groupedByUser).length, 'Users notified');


        } catch (error) {

            console.log('Reminder job error:', error);

        }
    }, { timezone: process.env.SERVER_TZ || 'UTC' });
}