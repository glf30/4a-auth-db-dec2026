const User = require("./usersModel");
const bcrypt = require("bcrypt")

const createUser = async (req,res) => {
    // when we store our password in the database, the password should be completely obscured, so the original plaintext password is NOT what gets stored in the database
    try {

        // 1. Generate salt (random string that gets added to our password before hashing)
        const salt = await bcrypt.genSalt();

        // res.json({ salt });

        // 2. Generate our hashed password (utilizes our plaintext password and the previously generated salt.  then we can hash the password)
        const hashedPassword = await bcrypt.hash(req.body.password,salt);

        // res.json({ hashedPassword })

        // 3. utilize our hashed password to create a new secure user object
        const secureUserData = {
            username: req.body.username,
            password: hashedPassword
        }

        // 4. add secure user to DB
        const newUser = await User.create(secureUserData);
        res.json({ message: `New User ${newUser.username} successfully added!`});
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = { createUser };