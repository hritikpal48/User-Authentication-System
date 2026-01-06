import express from "express"
import User from "../models/User.js"
import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"


let router = express.Router();

router.post("/register", async (req, res) => {
 
  let { username, password } = req.body;

  try {
    let user = await User.findOne({ username });

    if (user) {
     return res.status(400).json({ msg: "User already exists" });
    }

    // create new user
    user = new User({ username, password });

    // hash password
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);

    // save user
    await user.save();

    // jwt payload
    const payload = {
     id: user.id  //here we are using user’s unique MongoDB ID
    };

    // generate token
    jwt.sign(
      payload,
      process.env.JWT,
      { expiresIn: 3600 },
      (err, token) => {
        if (err) {
          return res.status(500).json("Token error");
        }
        res.json({ token }); //<-- this jwt token as json response to the client  .The client then store this token and uses it to acces protected routes 
      }
    );

  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});

/* =====================
   Login Route
===================== */
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  try {
    let user = await User.findOne({ username: username });
    if (!user) {
      return res.status(400).json({ msg: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compareSync(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: "Invalid credentials" });
    }

    const payload = {
     id: user.id 
    };

    jwt.sign(
      payload,
      process.env.JWT,
      { expiresIn: 3600 },
      (err, token) => {
        if (err) throw err;
        res.json({ token });
      }
    );
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});


export default router;





