export function formatRelativeTime(dateString, locale = "ar") {
  if (!dateString) return "";

  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let inputDate;

    // Parse D/M/YYYY format
    if (typeof dateString === "string" && dateString.includes("/")) {
      const parts = dateString.split("/").map((n) => parseInt(n, 10));
      if (parts.length === 3) {
        const [day, month, year] = parts;
        inputDate = new Date(year, month - 1, day);
        inputDate.setHours(0, 0, 0, 0);
      }
    } else {
      inputDate = new Date(dateString);
      inputDate.setHours(0, 0, 0, 0);
    }

    // Validate date
    if (!inputDate || isNaN(inputDate.getTime())) {
      return "";
    }

    const diffMs = today - inputDate;
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    // Future dates return empty
    if (diffDays < 0) {
      return "";
    }

    const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });

    // Calculate time units (days and above only)
    const days = diffDays;
    const weeks = Math.floor(days / 7);
    const months = Math.floor(days / 30);
    const years = Math.floor(days / 365);

    // Return only: years → months → weeks → days → today
    if (years > 0) return rtf.format(-years, "year");
    if (months > 0) return rtf.format(-months, "month");
    if (weeks > 0) return rtf.format(-weeks, "week");
    if (days > 0) return rtf.format(-days, "day");

    // If same day
    return locale === "ar" ? "اليوم" : "today";
  } catch (error) {
    console.error("Date formatting error:", error);
    return "";
  }
}

// Simple test function - run in browser console
export function testDateFormatter() {
  const testCases = [
    { date: new Date().toISOString(), desc: "Today" },
    { date: new Date(Date.now() - 86400000).toISOString(), desc: "Yesterday" },
    {
      date: new Date(Date.now() - 604800000).toISOString(),
      desc: "1 week ago",
    },
    { date: "15/1/2024", desc: "Custom format (15/1/2024)" },
  ];

  console.log("Testing formatRelativeTime:");
  testCases.forEach(({ date, desc }) => {
    console.log(`${desc}: ${formatRelativeTime(date)}`);
  });
}
