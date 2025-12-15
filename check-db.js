const mongoose = require('mongoose');

const MONGODB_URI = process.env.MONGODB_URI || "mongodb+srv://axieanemonaoz_db_user:97g7ITee2eLEbDc2@webmusic.symnkkz.mongodb.net/?appName=webmusic";

async function checkDb() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log("Connected to DB");

        // Define schema briefly to query
        const ProfileSchema = new mongoose.Schema({}, { strict: false });
        const Profile = mongoose.models.Profile || mongoose.model('Profile', ProfileSchema);

        const profiles = await Profile.find({});
        console.log(`Found ${profiles.length} profiles:`);
        console.log(JSON.stringify(profiles, null, 2));

        await mongoose.disconnect();
    } catch (error) {
        console.error("Error:", error);
    }
}

checkDb();
