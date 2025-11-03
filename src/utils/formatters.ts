// Date Formatting
export const calculateAge = (dateOfBirth: string | null): { years: number, months: number, days: number } | null => {
  if (!dateOfBirth) return null;
  const dob = new Date(dateOfBirth);
  const today = new Date();
  
  let years = today.getFullYear() - dob.getFullYear();
  let months = today.getMonth() - dob.getMonth();
  let days = today.getDate() - dob.getDate();

  if (days < 0) {
    months--;
    days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
  }
  if (months < 0) {
    years--;
    months += 12;
  }
  return { years, months, days };
};

export const formatAge = (dateOfBirth: string | null): string => {
  const age = calculateAge(dateOfBirth);
  if (!age) return "Age unknown";
  
  if (age.years > 0) {
    return `${age.years}y ${age.months}m`;
  }
  if (age.months > 0) {
    return `${age.months}m ${age.days}d`;
  }
  return `${age.days}d`;
};

export const formatDate = (dateString: string | null | undefined): string => {
    if (!dateString) return "N/A";
    try {
        // The date from input type="date" is YYYY-MM-DD. Parsing this as new Date() can have timezone issues.
        // Adding 'T00:00:00' makes it explicit that it's local time, but parsing is still inconsistent.
        // Splitting the string is the most reliable way to avoid timezone off-by-one errors.
        const parts = dateString.split('-');
        if (parts.length !== 3) return "Invalid Date";
        const year = parseInt(parts[0], 10);
        const month = parseInt(parts[1], 10) - 1; // Month is 0-indexed
        const day = parseInt(parts[2], 10);
        const date = new Date(year, month, day);
        
        return new Intl.DateTimeFormat('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        }).format(date);
    } catch (e) {
        return "Invalid Date";
    }
};

// Number Formatting
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
};