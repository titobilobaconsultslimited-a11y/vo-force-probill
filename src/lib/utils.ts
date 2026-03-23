// Format currency
export function formatCurrency(amount: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(amount);
}

// Format date
export function formatDate(date: Date | string): string {
  const d = new Date(date);
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

// Format percentage
export function formatPercent(value: number): string {
  return `${value.toFixed(2)}%`;
}

// Get date range for report
export function getDateRange(period: "month" | "quarter" | "year") {
  const today = new Date();
  const startDate = new Date();

  switch (period) {
    case "month":
      startDate.setMonth(today.getMonth());
      startDate.setDate(1);
      break;
    case "quarter":
      const quarter = Math.floor(today.getMonth() / 3);
      startDate.setMonth(quarter * 3);
      startDate.setDate(1);
      break;
    case "year":
      startDate.setFullYear(today.getFullYear());
      startDate.setMonth(0);
      startDate.setDate(1);
      break;
  }

  return {
    startDate: startDate.toISOString().split("T")[0],
    endDate: today.toISOString().split("T")[0],
  };
}
