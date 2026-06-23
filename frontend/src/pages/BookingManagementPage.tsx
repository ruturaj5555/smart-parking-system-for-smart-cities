import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { CalendarDays, Search, X, RefreshCw } from "lucide-react"
import { getBookings, cancelBooking, searchBookings } from "@/lib/api"
import { useToast } from "@/context/ToastContext"
import { formatDate } from "@/lib/utils"
import type { Booking } from "@/types"

export function BookingManagementPage() {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [loading, setLoading] = useState(false)
  const { showToast } = useToast()

  const fetchBookings = async () => {
    try {
      const res = await getBookings()
      setBookings(res.data)
    } catch {
      showToast("Failed to load bookings", "error")
    }
  }

  useEffect(() => {
    fetchBookings()
  }, [])

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      fetchBookings()
      return
    }
    try {
      const res = await searchBookings(searchQuery)
      setBookings(res.data)
    } catch {
      showToast("Search failed", "error")
    }
  }

  const handleCancel = async (id: number) => {
    setLoading(true)
    try {
      await cancelBooking(id)
      showToast("Booking cancelled", "success")
      fetchBookings()
    } catch {
      showToast("Cancel failed", "error")
    } finally {
      setLoading(false)
    }
  }

  const statusColors: Record<string, string> = {
    pending: "bg-amber-500/10 text-amber-400 border-amber-500/30",
    active: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    completed: "bg-blue-500/10 text-blue-400 border-blue-500/30",
    cancelled: "bg-red-500/10 text-red-400 border-red-500/30",
  }

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-foreground">Booking Management</h1>
        <p className="text-sm text-muted-foreground mt-1">View and manage all bookings</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mt-6 rounded-xl border border-border bg-card p-6"
      >
        <div className="flex gap-2 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search bookings..."
              className="w-full rounded-lg border border-input bg-background pl-10 pr-4 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
          </div>
          <button
            onClick={handleSearch}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Search
          </button>
          <button
            onClick={fetchBookings}
            className="rounded-lg border border-border px-4 py-2 text-sm text-foreground hover:bg-accent transition-colors"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th className="text-left py-3 px-2">ID</th>
                <th className="text-left py-3 px-2">Customer</th>
                <th className="text-left py-3 px-2">Vehicle</th>
                <th className="text-left py-3 px-2">Slot</th>
                <th className="text-left py-3 px-2">Date</th>
                <th className="text-left py-3 px-2">Status</th>
                <th className="text-left py-3 px-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <motion.tr
                  key={booking.booking_id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="border-b border-border/50 hover:bg-accent/50 transition-colors"
                >
                  <td className="py-3 px-2 text-foreground">#{booking.booking_id}</td>
                  <td className="py-3 px-2 text-foreground">{booking.customer_name}</td>
                  <td className="py-3 px-2 text-foreground">{booking.vehicle_number}</td>
                  <td className="py-3 px-2 text-foreground">{booking.slot_number}</td>
                  <td className="py-3 px-2 text-muted-foreground">
                    {formatDate(booking.booking_date)}
                  </td>
                  <td className="py-3 px-2">
                    <span className={`inline-flex rounded-full border px-2 py-1 text-xs font-medium ${statusColors[booking.booking_status] || ""}`}>
                      {booking.booking_status}
                    </span>
                  </td>
                  <td className="py-3 px-2">
                    {booking.booking_status === "pending" && (
                      <button
                        onClick={() => handleCancel(booking.booking_id)}
                        disabled={loading}
                        className="rounded-lg p-1.5 text-red-400 hover:bg-red-500/10 transition-colors"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </td>
                </motion.tr>
              ))}
              {bookings.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-muted-foreground">
                    No bookings found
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
