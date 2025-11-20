const {User} = require('../models/user');
const express = require('express');
const router = express.Router();
const bcrypt= require('bcryptjs');
const jwt = require('jsonwebtoken');

router.get(`/`, async (req, res) =>{
    const userList = await User.find().select('-passwordHash');
    if(!userList) {
        res.status(500).json({message: "the user with the given ID was not found."})
    }
    res.send(userList);
});

router.get(`/:id`, async (req, res) =>{
    const user = await User.findById(req.params.id).select('-passwordHash');
    if(!user) {
        res.status(500).json({message: "the user with the given ID was not found."})
    }
    res.send(user);
});

router.post('/register', async (req, res) => {
    let user = new User({
        name: req.body.name,
        email: req.body.email,
        passwordHash: bcrypt.hashSync(req.body.password,10),
        phone: req.body.phone,
        isAdmin: req.body.isAdmin,
        street: req.body.street,
        apartment: req.body.apartment,
        zip: req.body.zip,
        city: req.body.city,
        country: req.body.country
    })
    user = await user.save();
    if(!user)
    return res.status(404).send('the user cannot be created!');
    res.send(user);
});

router.post('/login', async (req, res) => {
    const user = await User.findOne({ email: req.body.email });

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    const isPasswordValid = bcrypt.compareSync(req.body.password, user.passwordHash);

    if (!isPasswordValid) {
        return res.status(400).json({ message: "Password is wrong!" });
    }
    const secret = process.env.secret;
    const token = jwt.sign(
        { userId: user.id , isAdmin: user.isAdmin },  // استبدل 'id' بـ 'userId' و أضف isAdmin,
        secret         // استبدل 'secretKey'  
        , { expiresIn: '1d' }    
    );

    // لو الباسورد صح، ابعت بيانات اليوزر أو JWT بعدين
    return res.status(200).json({ message: "Login successful", user: user.email, token: token});
});


router.post('/', async (req, res) => {
    let user = new User({
        name: req.body.name,
        email: req.body.email,
        passwordHash: bcrypt.hashSync(req.body.password,10),
        phone: req.body.phone,
        isAdmin: req.body.isAdmin,
        street: req.body.street,
        apartment: req.body.apartment,
        zip: req.body.zip,
        city: req.body.city,
        country: req.body.country
    })
    user = await user.save();
    if(!user)
    return res.status(404).send('the user cannot be created!');
    res.send(user);
});

 router.get('/get/count', async (req, res) => {
        const userCount = await User.countDocuments()
        if(!userCount ) {
            res.status(500).json({success: false})
        };
    
        res.send({
            userCount: userCount
        });
    })

    router.delete('/:id', (req, res) => {
    User.findByIdAndRemove(req.params.id).then(user => {
        if(user) {  
            return res.status(200).json({success: true, message: 'the user is deleted!'})
        } else {
            return res.status(404).json({success: false , message: "user not found!"})
        }
    }).catch(err => {
        return res.status(400).json({success: false, error: err})
    });
});


module.exports = router;