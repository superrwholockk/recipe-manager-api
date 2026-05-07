const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // ლოკალური ბაზის ან Cloud (MongoDB Atlas) ლინკი
        const URI = `${process.env.MONGO_URI}`;
        console.log(URI);

        await mongoose.connect(URI);
        console.log('✅ MongoDB Connected Successfully');
    } catch (error) {
        console.error('❌ MongoDB Connection Error:', error.message);
        // პროცესის შეწყვეტა თუ ბაზას ვერ დავუკავშირდით
        process.exit(1);
    }
};

module.exports = connectDB;