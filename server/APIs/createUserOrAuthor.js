const UserAuthor = require('../models/userAuthorModel');



async function createUserOrAuthor(req,res)
{
    const newUserAuthor=req.body;
    const userindb=await UserAuthor.findOne({email:newUserAuthor.email})

    if(userindb!==null)
    {
        if(newUserAuthor.role===userindb.role)
        {
            res.status(200).send({message:newUserAuthor.role,payload:userindb})
        }
        else
        {
            res.status(200).send({message:"Invalid role"})
        }
    }
    else
    {
        let newUser=new UserAuthor(newUserAuthor)
        let newUserOrAuthordoc=await newUser.save();
        res.status(201).send({message:newUserOrAuthordoc.role,payload:newUserOrAuthordoc})
    }
}

module.exports=createUserOrAuthor;