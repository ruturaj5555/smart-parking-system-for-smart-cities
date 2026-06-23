import { useTheme } from "@/context/ThemeContext"
import { useAuth } from "@/context/AuthContext"
import { Sun, Moon, Bell, LogOut, User, Shield } from "lucide-react"
import { motion } from "framer-motion"
import { useNavigate } from "react-router-dom"
import { useToast } from "@/context/ToastContext"

export function TopBar() {
  const { theme, toggleTheme } = useTheme()
  const { user, isAdmin, logout } = useAuth()
  const navigate = useNavigate()
  const { showToast } = useToast()

  const handleLogout = () => {
    logout()
    showToast("Logged out successfully", "success")
    navigate("/login")
  }

  return (
    <header className="flex items-center justify-between border-b border-border bg-card/50 backdrop-blur-xl px-6 py-3">
      <div>
        <h2 className="text-lg font-semibold text-foreground">Smart Parking System</h2>
        <p className="text-xs text-muted-foreground">Real-time IoT Monitoring</p>
      </div>
      <div className="flex items-center gap-3">
        {user && (
          <div className="flex items-center gap-2 mr-2">
            <div className="flex items-center gap-1.5 rounded-lg bg-primary/10 px-3 py-1.5">
              {isAdmin ? (
                <Shield className="h-4 w-4 text-primary" />
              ) : (
                <User className="h-4 w-4 text-primary" />
              )}
              <span className="text-sm font-medium text-primary">
                {user.full_name}
              </span>
              {isAdmin && (
                <span className="rounded bg-primary px-1.5 py-0.5 text-[10px] font-bold text-primary-foreground">
                  ADMIN
                </span>
              )}
            </div>
          </div>
        )}

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleTheme}
          className="rounded-lg p-2 hover:bg-accent transition-colors"
        >
          {theme === "dark" ? (
            <Sun className="h-5 w-5 text-amber-400" />
          ) : (
            <Moon className="h-5 w-5 text-slate-600" />
          )}
        </motion.button>

        <button className="relative rounded-lg p-2 hover:bg-accent transition-colors">
          <Bell className="h-5 w-5 text-muted-foreground" />
          <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500" />
        </button>

        {user && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleLogout}
            className="rounded-lg p-2 hover:bg-red-500/10 text-red-400 transition-colors"
            title="Logout"
          >
            <LogOut className="h-5 w-5" />
          </motion.button>
        )}
      </div>
    </header>
  )
}
