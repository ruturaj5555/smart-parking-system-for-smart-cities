import { useState } from "react"
import { motion } from "framer-motion"
import { LogOut, Search, Clock } from "lucide-react"
import { vehicleExit, searchVehicles } from "@/lib/api"
import { useToast } from "@/context/ToastContext"
import { formatDuration } from "@/lib/utils"
import type { Vehicle } from "@/types"

export function VehicleExitPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [vehicle, setVehicle] = useState<Vehicle | null>(null)
  const [loading, setLoading] = useState(false)
  const { showToast } = useToast()

  const handleSearch = async () => {
    if (!searchQuery.trim()) return
    try {
      const res = await searchVehicles(searchQuery)
      const active = res.data.find((v: Vehicle) => v.status === "active")
      if (active) {
        setVehicle(active)
      } else {
        showToast("No active vehicle found", "error")
        setVehicle(null)
      }
    } catch {
      showToast("Search failed", "error")
    }
  }

  const handleExit = async () => {
    if (!vehicle) return
    setLoading(true)
    try {
      const res = await vehicleExit({ vehicle_number: vehicle.vehicle_number })
      showToast(
        `Vehicle ${vehicle.vehicle_number} exited. Duration: ${formatDuration(res.data.duration)}`,
        "success"
      )
      setVehicle(null)
      setSearchQuery("")
    } catch {
      showToast("Exit failed", "error")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-foreground">Vehicle Exit</h1>
        <p className="text-sm text-muted-foreground mt-1">Process vehicle exit</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mt-6 rounded-xl border border-border bg-card p-6"
      >
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search vehicle number..."
              className="w-full rounded-lg border border-input bg-background pl-10 pr-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
          </div>
          <button
            onClick={handleSearch}
            className="rounded-lg bg-primary px-4 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Search
          </button>
        </div>

        {vehicle && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 rounded-lg border border-border bg-accent/50 p-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Vehicle Number</p>
                <p className="text-lg font-bold text-foreground">{vehicle.vehicle_number}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Slot</p>
                <p className="text-lg font-bold text-foreground">{vehicle.slot_number}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Entry Time</p>
                <p className="text-sm font-medium text-foreground">
                  {new Date(vehicle.entry_time).toLocaleTimeString()}
                </p>
              </div>
            </div>
            <button
              onClick={handleExit}
              disabled={loading}
              className="mt-4 flex items-center justify-center gap-2 w-full rounded-lg bg-red-500 px-4 py-3 text-sm font-medium text-white hover:bg-red-600 disabled:opacity-50 transition-colors"
            >
              <LogOut className="h-4 w-4" />
              {loading ? "Processing..." : "Process Exit"}
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}
