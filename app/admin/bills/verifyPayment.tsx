'use client'
import { VerifyPaymentApi } from "@/services/payment"
import { useState } from "react"
import { useRouter } from "next/navigation"
type VerifyPaymentProps = {
  verified?: boolean
  idPayment?:number
}
const VerifyPayment = ({ verified, idPayment }: VerifyPaymentProps) => {
const [verify, setVerify] = useState<boolean | undefined>(verified)
const router = useRouter()
const handdleVerify = async(e: React.ChangeEvent<HTMLSelectElement>) =>{
    const value = e.target.value
        const Verify = await VerifyPaymentApi(value, idPayment)
        // console.log(verified)
        router.refresh()
        setVerify(
          value === "" ? undefined : value === "true"
        )
}
  return (
    <select
        value={verify === undefined ? "" : String(verify)}
        onChange={(e) => handdleVerify(e)}
        className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        style={{
            backgroundColor: verify === undefined ? "#fef3c7" : verify ? "#dcfce7" : "#fee2e2",
            color: verify === undefined ? "#92400e" : verify ? "#166534" : "#991b1b"
        }}
    >
      <option value="">Belum diverifikasi</option>
      <option value="false">ditolak</option>
      <option value="true">diterima</option>
    </select>
  )
}
export default VerifyPayment