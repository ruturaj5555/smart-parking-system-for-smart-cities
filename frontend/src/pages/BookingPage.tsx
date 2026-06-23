import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { CalendarPlus, User, Car, Calendar, Clock, CheckCircle, XCircle, AlertCircle } from "lucide-react"
import { createBooking, getMyBookings, getParkingSlots } from "@/lib/api"
import { useAuth } from "@/context/AuthContext"
import { useToast } from "@/context/ToastContext"
import { useParkingSlots } from "@/hooks/useParkingSlots"
import { formatDate } from "@/lib/utils"
import type { Booking } from "@/types"

export function BookingPage() {
  const { user } = useAuth()
  const [formData, setFormData] = useState({
    customer_name: user?.full_name || "",
    vehicle_number: "",
    slot_number: "",
    booking_date: "",
  })
  const [myBookings, setMyBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(false)
  const { showToast } = useToast()
  const { slots, refetch } = useParkingSlots()

  const availableSlots = slots.filter((s) => s.status === "available")

  const fetchMyBookings = async () => {
    if (!user) return
    try {
      const res = await getMyBookings(user.email)
      setMyBookings(res.data)
    } catch {
      // handle error
    }
  }

  useEffect(() => {
    fetchMyBookings()
  }, [user])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.customer_name || !formData.vehicle_number || !formData.slot_number || !formData.booking_date) {
      showToast("Please fill all fields", "error")
      return
    }

    setLoading(true)
    try {
      await createBooking(formData)
      showToast("Booking request submitted! Waiting for admin approval.", "success")
      setFormData({ customer_name: user?.full_name || "", vehicle_number: "", slot_number: "", booking_date: "" })
      refetch()
      fetchMyBookings()
    } catch {
      showToast("Booking failed", "error")
    } finally {
      setLoading(false)
    }
  }

  const statusConfig: Record<string, { color: string; icon: any; label: string }> = {
    pending: { color: "bg-amber-500/10 text-amber-400 border-amber-500/30", icon: Clock, label: "Pending Approval" },
    active: { color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30", icon: CheckCircle, label: "Approved" },
    rejected: { color: "bg-red-500/10 text-red-400 border-red-500/30", icon: XCircle, label: "Rejected" },
    cancelled: { color: "bg-slate-500/10 text-slate-400 border-slate-500/30", icon: AlertCircle, label: "Cancelled" },
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-foreground">New Booking</h1>
        <p className="text-sm text-muted-foreground mt-1">Reserve a parking slot</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-xl border border-border bg-card p-6"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground">Customer Name</label>
            <div className="relative mt-1">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                value={formData.customer_name}
                onChange={(e) => setFormData({ ...formData, customer_name: e.target.value })}
                placeholder="Enter customer name"
                className="w-full rounded-lg border border-input bg-background pl-10 pr-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">Vehicle Number</label>
            <div className="relative mt-1">
              <Car className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                value={formData.vehicle_number}
                onChange={(e) => setFormData({ ...formData, vehicle_number: e.target.value.toUpperCase() })}
                placeholder="e.g. MH12AB1234"
                className="w-full rounded-lg border border-input bg-background pl-10 pr-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">Select Slot</label>
            <select
              value={formData.slot_number}
              onChange={(e) => setFormData({ ...formData, slot_number: e.target.value })}
              className="w-full mt-1 rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">Select a slot</option>
              {availableSlots.map((slot) => (
                <option key={slot.slot_id} value={slot.slot_number}>
                  {slot.slot_number} - Available
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">Booking Date</label>
            <div className="relative mt-1">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                type="datetime-local"
                value={formData.booking_date}
                onChange={(e) => setFormData({ ...formData, booking_date: e.target.value })}
                className="w-full rounded-lg border border-input bg-background pl-10 pr-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center gap-2 w-full rounded-lg bg-primary px-4 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors"
          >
            <CalendarPlus className="h-4 w-4" />
            {loading ? "Processing..." : "Submit Booking Request"}
          </button>
        </form>
      </motion.div>

      {/* My Bookings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="rounded-xl border border-border bg-card p-6"
      >
        <h3 className="text-lg font-semibold text-foreground mb-4">My Bookings</h3>
        <div className="space-y-3">
          {myBookings.map((booking) => {
            const config = statusConfig[booking.booking_status]
            const Icon = config?.icon || Clock
            return (
              <motion.div
                key={booking.booking_id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`flex items-center justify-between rounded-lg border p-4 ${config?.color || ""}`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="h-5 w-5" />
                  <div>
                    <p className="font-medium">Slot {booking.slot_number}</p>
                    <p className="text-xs opacity-70">{booking.vehicle_number}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium">{config?.label || booking.booking_status}</p>
                  <p className="text-xs opacity-70">{formatDate(booking.booking_date)}</p>
                </div>
              </motion.div>
            )
          })}
          {myBookings.length === 0 && (
            <p className="text-center text-muted-foreground py-4">No bookings yet</p>
          )}
        </div>
      </motion.div>
    </div>
  )
}
