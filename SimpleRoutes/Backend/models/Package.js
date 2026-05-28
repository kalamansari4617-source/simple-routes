import { Schema, model } from "mongoose";

const packageSchema = new Schema(

{

trackingId:{
type:String,
required:true
},

customerName:{
type:String,
default:"Customer"
},

phoneNumber:{
type:String,
default:"9999999999"
},

address:{
type:String,
required:true
},

latitude:{
type:Number,
required:true
},

longitude:{
type:Number,
required:true
},

assignedTo:{
type:String,
default:""
},

status:{
type:String,
default:"Pending"
},

paymentMode:{
type:String,
default:"COD"
},

isUrgent:{
type:Boolean,
default:false
},

otp:{
type:String,
default:"1234"
},

deliveryProof:{
type:String,
default:""
},

parcelType:{
type:String,
default:"Regular"
}

},

{
timestamps:true
}

);

const Package = model("Package", packageSchema);

export default Package;