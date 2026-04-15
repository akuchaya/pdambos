import { BillByCustomer } from "@/services/bill"
import CardPayment from "./card"

const PaymentsPage = async () => {
    try {
        const billsCustomer = await BillByCustomer({page: 1, quantity: 1000})
        
        return (
            <div className="p-6">
                <h1 className="text-2xl font-bold mb-4">Payments Page</h1>    
                <p className="mb-6">Welcome to the Payments page!</p>
                
                {!billsCustomer.status ? (
                    <div className="text-red-500 text-center p-4">
                        Error: {billsCustomer.message}
                    </div>
                ) : billsCustomer.data && billsCustomer.data.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {billsCustomer.data.map((bill) => (
                            <CardPayment key={bill.id} bill={bill} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center text-gray-500 p-8">
                        Belum ada tagihan
                    </div>
                )}
            </div>
        )
    } catch (error) {
        console.error("Error loading payments:", error)
        return (
            <div className="p-6">
                <h1 className="text-2xl font-bold mb-4">Payments Page</h1>
                <div className="text-red-500 text-center p-4">
                    Gagal memuat data tagihan. Silakan coba lagi nanti.
                </div>
            </div>
        )
    }
}

export default PaymentsPage