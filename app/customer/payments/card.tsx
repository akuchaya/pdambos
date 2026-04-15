import { Bill } from "@/types/bill"
import FormPayment from "./payment"

type Props = {
    bill?: Bill|undefined
}

const CardPayment = ({bill}: Props) =>{
    const changeKalender = (bulan:number|undefined) => {
        const bulanMap: {[key: number]: string} = {
            1: "Januari", 2: "Februari", 3: "Maret", 4: "April",
            5: "Mei", 6: "Juni", 7: "Juli", 8: "Agustus",
            9: "September", 10: "Oktober", 11: "November", 12: "Desember"
        };
        return bulan ? bulanMap[bulan] : "salah bulan";
    }

    // Tentukan status yang benar
    const getStatusText = () => {
        if(bill?.paid) return "Lunas";
        if(!bill?.payments) return "Belum Bayar";
        if(bill.payments.verified) return "Lunas"; // Sudah diverifikasi
        return "Belum Konfirm";
    }

    const getStatusColor = () => {
        if(bill?.paid) return "bg-green-500";
        if(!bill?.payments) return "bg-orange-500";
        if(bill.payments.verified) return "bg-green-500";
        return "bg-yellow-500";
    }

    return (
        <div className="my-2 border border-gray-300 rounded-md bg-white shadow-md">
            <div className={`${getStatusColor()} w-full rounded-t-md p-2 text-white text-center font-semibold`}>
                <p>Status: {getStatusText()}</p>
            </div>
            <div className="p-4 text-center">
                <h1 className="text-xl font-bold mb-3 text-black">
                    Tagihan: {changeKalender(bill?.month)} {bill?.year}
                </h1>  
                <div className="text-lg bg-blue-100 p-2 rounded-md mb-2 font-semibold text-blue-800">
                    Jumlah Tagihan: Rp. {bill?.amount?.toLocaleString('id-ID')}
                </div>
                <p className="text-gray-600">jumlah Meteran: {bill?.measurement_number}</p>
                <p className="text-gray-600">penggunaan: {bill?.usage_value}</p>
                
                {/* Tombol upload hanya jika belum bayar */}
                {!bill?.paid && !bill?.payments?.verified && (
                    <FormPayment 
                        id={bill?.id} 
                        label="Upload Bukti Bayar" 
                        className="mt-3 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition w-full"
                    />
                )}
            </div>
        </div>
    )
}

export default CardPayment