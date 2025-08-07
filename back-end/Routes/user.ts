import express, { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../Schemas/user';

const router = express.Router();


router.post("/register", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { username, password } = req.body;

    if (!username  || !password) {
      return res.status(400).send("All fields are required");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = {
      username: username,
      password: hashedPassword
    };

    await User.create(user);
    res.status(201).send("User created successfully");

  } catch (err:any) {
    if (err.code === 11000 && err.keyPattern?.username) {
      return res.status(409).send("Username already exists");
    }
    console.error(err);
    res.status(500).send("Error creating user");
  }
});


router.post("/login", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const {username, password } = req.body;

    if (!password || !username) {
      return res.status(400).send("username and password required");
    }

    const user = await User.findOne({ username });

    if (!user) {
      return res.status(401).send("Invalid email or password");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).send("Invalid email or password");
    }

    const { password: _, ...userWithoutPass } = user.toObject();

    const token = jwt.sign(
      { data: userWithoutPass },
      process.env.JWT_SECRET || "privateKey",
      { expiresIn: "1h" }
    );

    res.status(200).json({ token });

  } catch (err) {
    console.error(err);
    res.status(500).send("Login error");
  }
});

export default router;
