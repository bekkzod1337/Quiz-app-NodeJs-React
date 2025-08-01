import dotenv from "dotenv";

dotenv.config();

export default function GetConfig(name){
    return process.env[name]
}
