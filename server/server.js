const exp = require("express");
const app = exp();
require('dotenv').config(); // Load environment variables
const mongoose = require("mongoose");
const userApp = require("./APIs/userApi");
const authorApp = require("./APIs/authorApi");
const adminApp = require("./APIs/adminApi");
const cors=require('cors')
const port = process.env.PORT || 4000;
app.use(cors())
// Debugging: Check if DBURL is loaded correctly
// console.log("Database URL:", process.env.DBURL);

// DB connection
mongoose.connect(process.env.DBURL)
    .then(() => {
        app.listen(port, () => console.log(`Server listening on port ${port}..`));
        console.log("DB connection success");
    })
    .catch(err => console.log("Error in DB connection:", err));

// Body parser middleware
app.use(exp.json());

// Connect API routes
app.use('/user-api', userApp);
app.use("/author-api", authorApp);
app.use('/admin-api', adminApp);

// Error handler
app.use((err, req, res, next) => {
    console.log("Error object in Express error handler:", err);
    res.send({ message: err.message });
});
