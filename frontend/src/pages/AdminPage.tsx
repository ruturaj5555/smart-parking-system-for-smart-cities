import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Shield, ParkingSquare, Users, CalendarDays, BarChart3, Settings, Wrench, Activity, CheckCircle, XCircle, UserCheck, Clock } from "lucide-react"
import { getAdminStats, getAllUsers, getPendingBookings, approveBooking, rejectBooking } from "@/lib/api"
import { useToast } from "@/context/ToastContext"
import { formatDate } from "@/lib/utils"
import type { Booking } from "@/types"

const adminCards = [
  { title: "Manage Slots", icon: ParkingSquare, color: "from-blue-500 to-cyan-500", desc: "Configure parking slots" },
  { title: "Manage Vehicles", icon: Users, color: "from-emerald-500 to-teal-500", desc: "View all vehicles" },
  { title: "Manage Bookings", icon: CalendarDays, color: "from-amber-500 to-orange-500", desc: "All reservations" },
  { title: "View Reports", icon: BarChart3, color: "from-violet-500 to-purple-500", desc: "Generate reports" },
  { title: "System Settings", icon: Settings, color: "from-rose-500 to-pink-500", desc: "Configure system" },
  { title: "Maintenance", icon: Wrench, color: "from-slate-500 to-gray-500", desc: "Slot maintenance" },
]

export function AdminPage() {
  const [stats, setStats] = useState({
    total_users: 0,
    total_customers: 0,
    total_bookings: 0,
    pending_bookings: 0,
    active_vehicles: 0,
  })
  const [users, setUsers] = useState<any[]>([])
  const [pendingBookings, setPendingBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(false)
  const { showToast } = useToast()

  const fetchData = async () => {
    try {
      const [statsRes, usersRes, bookingsRes] = await Promise.all([
        getAdminStats(),
        getAllUsers(),
        getPendingBookings(),
      ])
      setStats(statsRes.data)
      setUsers(usersRes.data)
      setPendingBookings(bookingsRes.data)
    } catch {
      showToast("Failed to load admin data", "error")
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const handleApprove = async (id: number) => {
    setLoading(true)
    try {
      await approveBooking(id)
      showToast("Booking approved!", "success")
      fetchData()
    } catch {
      showToast("Approval failed", "error")
    } finally {
      setLoading(false)
    }
  }

  const handleReject = async (id: number) => {
    setLoading(true)
    try {
      await rejectBooking(id)
      showToast("Booking rejected", "success")
      fetchData()
    } catch {
      showToast("Rejection failed", "error")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-foreground">Admin Panel</h1>
        <p className="text-sm text-muted-foreground mt-1">System administration and configuration</p>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { label: "Total Users", value: stats.total_users, icon: Users, color: "text-blue-400" },
          { label: "Customers", value: stats.total_customers, icon: UserCheck, color: "text-emerald-400" },
          { label: "Total Bookings", value: stats.total_bookings, icon: CalendarDays, color: "text-amber-400" },
          { label: "Pending", value: stats.pending_bookings, icon: Clock, color: "text-red-400" },
          { label: "Active Vehicles", value: stats.active_vehicles, icon: Activity, color: "text-cyan-400" },
        ].map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="rounded-xl border border-border bg-card p-4"
            >
              <div className="flex items-center gap-3">
                <Icon className={`h-8 w-8 ${stat.color}`} />
                <div>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                  <p className="text-xl font-bold text-foreground">{stat.value}</p>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Admin Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {adminCards.map((card, index) => {
          const Icon = card.icon
          return (
            <motion.button
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="p-6 rounded-xl border border-border bg-card text-left hover:bg-accent/50 transition-all"
            >
              <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-4 shadow-lg`}>
                <Icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">{card.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{card.desc}</p>
            </motion.button>
          )
        })}
      </div>

      {/* Pending Bookings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="rounded-xl border border-border bg-card p-6"
      >
        <h3 className="text-lg font-semibold text-foreground mb-4">Pending Bookings (Approval Required)</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th className="text-left py-3 px-2">ID</th>
                <th className="text-left py-3 px-2">Customer</th>
                <th className="text-left py-3 px-2">Vehicle</th>
                <th className="text-left py-3 px-2">Slot</th>
                <th className="text-left py-3 px-2">Date</th>
                <th className="text-left py-3 px-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {pendingBookings.map((booking) => (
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
                  <td className="py-3 px-2 text-muted-foreground">{formatDate(booking.booking_date)}</td>
                  <td className="py-3 px-2">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleApprove(booking.booking_id)}
                        disabled={loading}
                        className="flex items-center gap-1 rounded-lg bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-400 hover:bg-emerald-500/20 transition-colors"
                      >
                        <CheckCircle className="h-3 w-3" /> Approve
                      </button>
                      <button
                        onClick={() => handleReject(booking.booking_id)}
                        disabled={loading}
                        className="flex items-center gap-1 rounded-lg bg-red-500/10 px-3 py-1.5 text-xs font-medium text-red-400 hover:bg-red-500/20 transition-colors"
                      >
                        <XCircle className="h-3 w-3" /> Reject
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
              {pendingBookings.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-muted-foreground">
                    No pending bookings
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Users List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="rounded-xl border border-border bg-card p-6"
      >
        <h3 className="text-lg font-semibold text-foreground mb-4">All Users</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th className="text-left py-3 px-2">ID</th>
                <th className="text-left py-3 px-2">Name</th>
                <th className="text-left py-3 px-2">Email</th>
                <th className="text-left py-3 px-2">Phone</th>
                <th className="text-left py-3 px-2">Role</th>
                <th className="text-left py-3 px-2">Joined</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <motion.tr
                  key={user.user_id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="border-b border-border/50 hover:bg-accent/50 transition-colors"
                >
                  <td className="py-3 px-2 text-foreground">#{user.user_id}</td>
                  <td className="py-3 px-2 text-foreground font-medium">{user.full_name}</td>
                  <td className="py-3 px-2 text-muted-foreground">{user.email}</td>
                  <td className="py-3 px-2 text-muted-foreground">{user.phone || "N/A"}</td>
                  <td className="py-3 px-2">
                    <span className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${
                      user.role === "admin"
                        ? "bg-primary/10 text-primary"
                        : "bg-emerald-500/10 text-emerald-400"
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="py-3 px-2 text-muted-foreground">{formatDate(user.created_at)}</td>
                </motion.tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-muted-foreground">
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* System Status */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="rounded-xl border border-border bg-card p-6"
      >
        <h3 className="text-lg font-semibold text-foreground mb-4">System Status</h3>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          {[
            { label: "Database", status: "Connected", color: "text-emerald-400" },
            { label: "IoT Simulator", status: "Running", color: "text-emerald-400" },
            { label: "API Server", status: "Online", color: "text-emerald-400" },
            { label: "Dashboard", status: "Active", color: "text-emerald-400" },
          ].map((item) => (
            <div key={item.label} className="p-4 rounded-lg bg-accent/50">
              <p className="text-xs text-muted-foreground">{item.label}</p>
              <div className="flex items-center gap-2 mt-1">
                <Activity className={`h-4 w-4 ${item.color}`} />
                <p className={`text-sm font-semibold ${item.color}`}>{item.status}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
