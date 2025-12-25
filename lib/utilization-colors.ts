// Utility function to determine color class based on utilization percentage
export function getUtilizationColor(utilization: number): {
  bgClass: string
  textClass: string
  badgeClass: string
} {
  if (utilization >= 95) {
    return {
      bgClass: "bg-green-100 dark:bg-green-900/20",
      textClass: "text-green-700 dark:text-green-400",
      badgeClass: "bg-green-600 text-white",
    }
  } else if (utilization >= 80) {
    return {
      bgClass: "bg-yellow-100 dark:bg-yellow-900/20",
      textClass: "text-yellow-700 dark:text-yellow-400",
      badgeClass: "bg-yellow-500 text-white",
    }
  } else {
    return {
      bgClass: "bg-red-100 dark:bg-red-900/20",
      textClass: "text-red-700 dark:text-red-400",
      badgeClass: "bg-red-600 text-white",
    }
  }
}