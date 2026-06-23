import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Car, Search, History, Activity } from "lucide-react"
import { getActiveVehicles, getVehicleHistory, searchVehicles } from "@/lib/api"
import { useToast } from "@/context/ToastContext"
import { formatDate, formatDuration } from "@/lib/utils"
import type { Vehicle } from "@/types"

export function VehicleManagementPage() {
  const [activeTab, setActiveTab] = useState<"active" | "history">("active")
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [searchQuery, setSearchQuery] = useState("")

  const fetchVehicles = async () => {
    try {
      const res = activeTab === "active" ? await getActiveVehicles() : await getVehicleHistory()
      setVehicles(res.data)
    } catch {
      // handle error
    }
  }

  useEffect(() => {
    fetchVehicles()
  }, [activeTab])

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      fetchVehicles()
      return
    }
    try {
      const res = await searchVehicles(searchQuery)
      setVehicles(res.data)
    } catch {
      // handle error
    }
  }

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-foreground">Vehicle Management</h1>
        <p className="text-sm text-muted-foreground mt-1">Track active and historical vehicles</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mt-6 rounded-xl border border-border bg-card p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab("active")}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === "active"
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-accent"
              }`}
            >
              <Activity className="h-4 w-4" /> Active
            </button>
            <button
              onClick={() => setActiveTab("history")}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === "history"
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-accent"
              }`}
            >
              <History className="h-4 w-4" /> History
            </button>
          </div>
          <div className="flex gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                className="rounded-lg border border-input bg-background pl-9 pr-4 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              />
            </div>
            <button
              onClick={handleSearch}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Search
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th className="text-left py-3 px-2">ID</th>
                <th className="text-left py-3 px-2">Vehicle Number</th>
                <th className="text-left py-3 px-2">Slot</th>
                <th className="text-left py-3 px-2">Entry Time</th>
                {activeTab === "history" && (
                  <>
                    <th className="text-left py-3 px-2">Exit Time</th>
                    <th className="text-left py-3 px-2">Duration</th>
                  </>
                )}
                <th className="text-left py-3 px-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {vehicles.map((vehicle) => (
                <motion.tr
                  key={vehicle.vehicle_id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="border-b border-border/50 hover:bg-accent/50 transition-colors"
                >
                  <td className="py-3 px-2 text-foreground">#{vehicle.vehicle_id}</td>
                  <td className="py-3 px-2 text-foreground font-medium">{vehicle.vehicle_number}</td>
                  <td className="py-3 px-2 text-foreground">{vehicle.slot_number}</td>
                  <td className="py-3 px-2 text-muted-foreground">{formatDate(vehicle.entry_time)}</td>
                  {activeTab === "history" && (
                    <>
                      <td className="py-3 px-2 text-muted-foreground">
                        {vehicle.exit_time ? formatDate(vehicle.exit_time) : "N/A"}
                      </td>
                      <td className="py-3 px-2 text-muted-foreground">
                        {formatDuration(vehicle.parking_duration)}
                      </td>
                    </>
                  )}
                  <td className="py-3 px-2">
                    <span className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${
                      vehicle.status === "active"
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "bg-blue-500/10 text-blue-400"
                    }`}>
                      {vehicle.status}
                    </span>
                  </td>
                </motion.tr>
              ))}
              {vehicles.length === 0 && (
                <tr>
                  <td colSpan={activeTab === "history" ? 7 : 5} className="py-8 text-center text-muted-foreground">
                    No vehicles found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  )
}
