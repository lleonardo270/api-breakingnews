const mongoose = require('mongoose');

const connectDatabase = () => {
    console.log("Wait, connecting to the database");

    mongoose.connect("mongodb://root:root@ac-j2bvcre-shard-00-00.qhhoz4l.mongodb.net:27017,ac-j2bvcre-shard-00-01.qhhoz4l.mongodb.net:27017,ac-j2bvcre-shard-00-02.qhhoz4l.mongodb.net:27017/?ssl=true&replicaSet=atlas-5g61gh-shard-0&authSource=admin&appName=Cluster0",
    ).then(() => console.log("MongoDB Atlas Connected")).catch((error) => console.log("error", error.message));
};

module.exports = connectDatabase;