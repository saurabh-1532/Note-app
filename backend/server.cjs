const app = require('./app.cjs');
const mongoose = require('mongoose');

const PORT = 5000;
const MONGO_URI = 'mongodb://127.0.0.1:27017/notesAppDb';

mongoose.connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
})
.catch((err) => {
    console.error("MongoDB connection error:", err.message);
});
