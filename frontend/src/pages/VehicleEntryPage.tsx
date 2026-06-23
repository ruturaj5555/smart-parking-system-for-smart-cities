import { useState } from "react"
import { motion } from "framer-motion"
import { LogIn, Car } from "lucide-react"
import { vehicleEntry, getParkingSlots } from "@/lib/api"
import { useToast } from "@/context/ToastContext"
import { useParkingSlots } from "@/hooks/useParkingSlots"

export function VehicleEntryPage() {
  const [vehicleNumber, setVehicleNumber] = useState("")
  const [loading, setLoading] = useState(false)
  const { showToast } = useToast()
  const { slots, refetch } = useParkingSlots()

  const availableSlots = slots.filter((s) => s.status === "available")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!vehicleNumber.trim()) {
      showToast("Please enter vehicle number", "error")
      return
    }
    if (availableSlots.length === 0) {
      showToast("No slots available", "error")
      return
    }

    setLoading(true)
    try {
      const slot = availableSlots[0]
      await vehicleEntry({
        vehicle_number: vehicleNumber.toUpperCase(),
        slot_number: slot.slot_number,
      })
      showToast(`Vehicle ${vehicleNumber.toUpperCase()} parked at ${slot.slot_number}`, "success")
      setVehicleNumber("")
      refetch()
    } catch {
      showToast("Entry failed", "error")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-foreground">Vehicle Entry</h1>
        <p className="text-sm text-muted-foreground mt-1">Register new vehicle entry</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mt-6 rounded-xl border border-border bg-card p-6"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground">Vehicle Number</label>
            <div className="relative mt-1">
              <Car className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                value={vehicleNumber}
                onChange={(e) => setVehicleNumber(e.target.value)}
                placeholder="e.g. MH12AB1234"
                className="w-full rounded-lg border border-input bg-background pl-10 pr-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">Available Slots</label>
            <div className="mt-2 grid grid-cols-5 gap-2">
              {availableSlots.map((slot) => (
                <div
                  key={slot.slot_id}
                  className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-center text-sm font-medium text-emerald-400"
                >
                  {slot.slot_number}
                </div>
              ))}
              {availableSlots.length === 0 && (
                <p className="col-span-5 text-sm text-red-400">No slots available</p>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center gap-2 w-full rounded-lg bg-primary px-4 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors"
          >
            <LogIn className="h-4 w-4" />
            {loading ? "Processing..." : "Record Entry"}
          </button>
        </form>
      </motion.div>
    </div>
  )
}
