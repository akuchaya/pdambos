// form.tsx
"use client"
import Modal from "@/components/modal"
import { useState } from "react"
import { toast, ToastContainer } from "react-toastify"
import { useRouter } from 'next/navigation'
import { UploadPayment } from "@/services/payment"

type PropsFormAdd = {
    id?: number
    label: string
    className?: string
}

const FormPayment = ({id, label, className}: PropsFormAdd) => {
    const [isOpen, setIsOpen] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!file) {
            toast("Silakan pilih file bukti pembayaran", { 
                type: "error", 
                autoClose: 3000,
                containerId: "UploadID"
            });
            return;
        }

        setIsLoading(true);
        const formData = new FormData();
        formData.append("file", file);
        formData.append('bill_id', String(id));

        try {
            const response = await UploadPayment(formData);
            if(response.status){
                toast(response.message, { 
                    type: "success", 
                    autoClose: 2000,
                    containerId: "UploadID"
                });
                setIsOpen(false);
                setFile(null);
                router.refresh();
            } else {
                toast(response.message, { 
                    type: "error", 
                    autoClose: 3000,
                    containerId: "UploadID"
                });
            }
        } catch (error) {
            toast("Terjadi kesalahan", { 
                type: "error", 
                autoClose: 3000,
                containerId: "UploadID"
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <button onClick={() => setIsOpen(true)} className={className}>
                {label}
            </button>
            <ToastContainer containerId="UploadID" position="top-right" />
            <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Upload Bukti Pembayaran">
                <form className="space-y-4" onSubmit={handleSubmit}>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Upload Bukti Pembayaran
                        </label>
                        <input 
                            onChange={e => setFile(e.target.files?.[0] || null)} 
                            type="file" 
                            accept="image/*,application/pdf"
                            className="mt-1 block w-full border border-gray-300 rounded-md p-2" 
                            required
                        />
                        <p className="text-xs text-gray-500 mt-1">
                            Format: JPG, PNG, PDF (Max 2MB)
                        </p>
                    </div>
                    <div className="flex justify-end gap-2">
                        <button 
                            type="button" 
                            onClick={() => setIsOpen(false)}
                            className="bg-gray-500 text-white p-2 rounded hover:bg-gray-600"
                        >
                            Batal
                        </button>
                        <button 
                            type="submit" 
                            disabled={isLoading}
                            className="bg-green-500 text-white p-2 rounded hover:bg-green-600 disabled:bg-green-300"
                        >
                            {isLoading ? "Mengupload..." : "Simpan"}
                        </button>
                    </div>
                </form>
            </Modal>
        </>
    )
}

export default FormPayment