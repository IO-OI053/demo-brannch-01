const mongoose = require('mongoose')

const connectDB = async () => {
    try {
        await mongoose.connect('mongodb+srv://hnduya25053_db_user:w1CFjkQCE45njavT@kiet.mda1xte.mongodb.net/?appName=kiet/users_db');
        console.log("Kết nối MongoDB thành công ");

    }catch(err){
        console.error("Lỗi kết nối MongDB: ", err);
        process.exit(1);
    };
};
module.exports = connectDB