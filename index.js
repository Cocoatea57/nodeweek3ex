const express = require('express');

const app = express()

const register = async (req,res) => {
    const {name,age,email,password} = req.body

    const newUser = {
        name,
        age,
        email,
        password,
    }
    res.status(201).json({message: 'user registered successfully'}, newUser)
}

const login = async (req,res) =>{
    const {email,password} = req.body

    if(email){
        res.status(200).json({message:'login successfull'})
    }
}


app.listen(5000, () => {
    console.log('started successfully')
})