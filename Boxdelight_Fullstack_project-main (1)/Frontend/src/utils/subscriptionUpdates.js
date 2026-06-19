export const subscriptionUpdatesKey = "subscriptionUpdates";

export const actionLabels = {
  CANCELLED: "Cancelled",
  PAUSED: "Paused",
  DATE_CHANGED: "Delivery Date Changed",
  SKIPPED: "Skipped Delivery"
};

export const readSubscriptionUpdates = () => {
  try {
    const updates = JSON.parse(localStorage.getItem(subscriptionUpdatesKey) || "[]");
    return Array.isArray(updates) ? updates : [];
  } catch {
    return [];
  }
};

export const saveSubscriptionUpdate = ({ action, subscription, details = {} }) => {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const updates = readSubscriptionUpdates();
  const now = new Date().toISOString();
  const boxName =
    subscription?.name ||
    subscription?.subscriptionBoxName ||
    subscription?.boxName ||
    "Subscription Box";

  const update = {
    id: `${action}-${Date.now()}`,
    action,
    actionLabel: actionLabels[action] || action,
    customerEmail: user?.email || subscription?.customerEmail || "guest",
    customerName: user?.name || user?.email?.split("@")[0] || "Customer",
    subscriptionId: subscription?.backendId || subscription?.id || "",
    boxName,
    plan: subscription?.plan || "monthly",
    price: subscription?.price || 0,
    nextDelivery: subscription?.nextDelivery || "",
    reason: details.reason || "",
    resumeDate: details.resumeDate || "",
    changedDeliveryDate: details.changedDeliveryDate || "",
    skipped: action === "SKIPPED",
    status:
      action === "CANCELLED"
        ? "Cancelled"
        : action === "PAUSED"
          ? "Paused"
          : action === "SKIPPED"
            ? "Skipped"
            : "Updated",
    updatedAt: now
  };

  const withoutSameAction = updates.filter(
    (item) =>
      !(
        item.customerEmail === update.customerEmail &&
        item.boxName === update.boxName &&
        item.action === update.action
      )
  );

  localStorage.setItem(
    subscriptionUpdatesKey,
    JSON.stringify([update, ...withoutSameAction])
  );

  fetch("http://localhost:8080/subscription-updates", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(update)
  }).catch((error) => {
    console.log(error);
  });

  return update;
};

export const formatUpdateDate = (value) => {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  });
};
