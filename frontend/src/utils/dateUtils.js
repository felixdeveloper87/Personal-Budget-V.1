// utils/dateUtils.js
export function groupByDay(transactions) {
  return transactions.reduce((acc, tx) => {
    const day = new Date(tx.date).toISOString().split("T")[0]; // yyyy-mm-dd
    if (!acc[day]) acc[day] = [];
    acc[day].push(tx);
    return acc;
  }, {});
}

export function groupByMonth(transactions) {
  return transactions.reduce((acc, tx) => {
    const month = new Date(tx.date).toISOString().slice(0, 7); // yyyy-mm
    if (!acc[month]) acc[month] = [];
    acc[month].push(tx);
    return acc;
  }, {});
}

export function groupByYear(transactions) {
  return transactions.reduce((acc, tx) => {
    const year = new Date(tx.date).getFullYear();
    if (!acc[year]) acc[year] = [];
    acc[year].push(tx);
    return acc;
  }, {});
}
