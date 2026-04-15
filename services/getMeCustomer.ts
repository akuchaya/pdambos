import { getCookie } from "@/lib/client-cookie"
import { getServerCookie } from "@/lib/server-cookie";
import { Data } from "@/types/getMe";
import axios from "axios";

type ResponseData ={
    status: boolean
    message: string
    data?: Data
}

const GetMerApi = async (): Promise<ResponseData> => {
    try {
        const token = await getServerCookie("token");
        const response = await axios.get(`${process.env.NEXT_PUBLIC_BASE_URL}/customers/me`, {
            headers: {
                "Content-Type": "application/json",
                'app-key': '87695e1ac32d5efd05f6a25df94914a924b60f97',
                Authorization: `Bearer ${token}`
            }
        });
        const data= response.data;
        return{
            status:true,
            message: "User data fetched successfully",
            data: data.data       
        };
    } catch (error) {
        console.error("Error fetching user data:", error);
        return{
            status:false,          
            message: "Failed to fetch user data",          
        };
    }
}
export default GetMerApi;