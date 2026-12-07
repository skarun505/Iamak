'use client'
import { Printer, Download } from 'lucide-react'

interface PrintExportButtonProps {
  brand: string
  className?: string
}

export default function PrintExportButton({ brand, className = '' }: PrintExportButtonProps) {
  const handlePrint = () => {
    window.print()
  }

  return (
    <button
      onClick={handlePrint}
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 hover:border-blue-300 hover:text-accent text-xs font-semibold text-text-primary shadow-sm transition-all print:hidden ${className}`}
      title="Download or Print Executive One-Pager as PDF"
    >
      <Download size={14} className="text-accent" />
      <span>Executive PDF One-Pager</span>
    </button>
  )
}
