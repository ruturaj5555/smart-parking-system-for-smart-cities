import { motion } from "framer-motion"
import { Car, Clock, Wrench } from "lucide-react"
import type { ParkingSlot } from "@/types"

interface ParkingSlotGridProps {
  slots: ParkingSlot[]
}

const statusConfig = {
  available: {
    color: "bg-emerald-500",
    bg: "bg-emerald-500/10 border-emerald-500/30",
    text: "text-emerald-400",
    icon: null,
    label: "Available",
  },
  occupied: {
    color: "bg-red-500",
    bg: "bg-red-500/10 border-red-500/30",
    text: "text-red-400",
    icon: Car,
    label: "Occupied",
  },
  reserved: {
    color: "bg-amber-500",
    bg: "bg-amber-500/10 border-amber-500/30",
    text: "text-amber-400",
    icon: Clock,
    label: "Reserved",
  },
  maintenance: {
    color: "bg-slate-500",
    bg: "bg-slate-500/10 border-slate-500/30",
    text: "text-slate-400",
    icon: Wrench,
    label: "Maintenance",
  },
}

export function ParkingSlotGrid({ slots }: ParkingSlotGridProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
      {slots.map((slot, index) => {
        const config = statusConfig[slot.status]
        const Icon = config.icon

        return (
          <motion.div
            key={slot.slot_id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.05 }}
            className={`relative rounded-xl border p-4 text-center transition-all ${config.bg}`}
          >
            <div className={`absolute top-2 right-2 h-3 w-3 rounded-full ${config.color}`} />
            <p className="text-lg font-bold text-foreground">{slot.slot_number}</p>
            {Icon && <Icon className={`mx-auto mt-2 h-5 w-5 ${config.text}`} />}
            <p className={`mt-1 text-xs font-medium ${config.text}`}>{config.label}</p>
          </motion.div>
        )
      })}
    </div>
  )
}
