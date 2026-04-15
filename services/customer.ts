import { APP_KEY, BASE_API_URL } from '@/global';
import { getServerCookie } from '@/lib/server-cookie';
import { Customer } from '@/types/customer';
import axios from 'axios';
type ResponseData = {
    status: boolean
    message: string
    data?: Customer[]
}

type GetCustomerParams = {
    page?: number
    quantity?: number
    search?: string
}

export const GetCustomerApi = async ({ page = 1, quantity = 10, search = "" }: GetCustomerParams = {}): Promise<ResponseData> => {
    try {
        const token = await getServerCookie("token");
        const response = await axios.get(`${BASE_API_URL}/customers?page=${page}&quantity=${quantity}&search=${encodeURIComponent(search)}`, { 
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'app-key': `${APP_KEY}`,
                'authorization': `Bearer ${token}`
            },
        });
        const data = response.data;
        return {
            status: true,
            message: "Customer data fetched successfully",
            data: data.data
        };
    } catch (error) {
        return {
            status: false,
            message: "Failed to fetch customer data",
        };
    }   
} 

export const CreateUpdateCustomer = async (id: number | undefined, customerData: { name: string, customer_number: string, phone: string, address: string, service_id: number, username: string, password: string }): Promise<ResponseData> => {
    try {
        const token = await getServerCookie("token");
        let response;
        if (id === undefined) {
             response = await axios.post(`${BASE_API_URL}/customers`, customerData, {
                headers: {
                    "Content-Type": "application/json",
                    'app-key': `${APP_KEY}`,
                    'authorization': `Bearer ${token}`
                }
            })
        } else {
              response = await axios.patch(`${BASE_API_URL}/customers/${id}`, customerData, {
            headers: {
                "Content-Type": "application/json",
                'app-key': `${APP_KEY}`,
                'authorization': `Bearer ${token}`
            }
        })
        }


        const data = response.data
        return {
            status: true,
            message: `Service ${id ? "updated" : "added"} successfully`,
            data: data.data
        }
    }
    catch (error : any) {
        const errorMessage = error?.response?.data?.message || error?.message || "Unknown error";
        return {
            status: false,
            message: `Failed to ${id ? "update" : "add"} customer. ${errorMessage}`,
        };
    }
}

export const DropCustomer = async (customerId: number): Promise<ResponseData> => {
    try {
        const token = await getServerCookie("token");
        const response = await axios.delete(`${BASE_API_URL}/customers/${customerId}`, {
            headers: {
                "Content-Type": "application/json",
                'app-key': `${APP_KEY}`,
                'authorization': `Bearer ${token}`
            }
        })      
        const data = response.data
        return {
            status: true,
            message: "Customer deleted successfully",
            data: data.data
        }
    }
    catch (error) {
        return {
            status: false,
            message: "Failed to delete customer",
        };
    }
}


