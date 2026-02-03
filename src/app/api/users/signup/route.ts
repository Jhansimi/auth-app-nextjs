import {connect} from "@/dbConfig/dbConfig";
import User from "@/app/models/userModel"
import { NextRequest, NextResponse } from "next/server";
import bcryptjs from "bcryptjs";


connect()


export async function POST(request: NextRequest){
    try{
        const reqBody=await request.json()
        const {username,email,password}=reqBody
        console.log(reqBody)
//Check if user alredy exists
const user=await User.findOne({email})

if(user){
    return NextResponse.json({error:"User alredy exists"}, {status:400})
}
//hash password
const salt=await bcryptjs.genSalt(10)
const hashedPassword=await bcryptjs.hash(password,salt)

  const newuser= new User({
    username,
    email,
    password:hashedPassword
  })

  const savedUser= await newuser.save()
  console.log(savedUser)
    }
    catch(error:any){
        return NextResponse.json({
            error:error.message},
            {status:500})
        }

    }
