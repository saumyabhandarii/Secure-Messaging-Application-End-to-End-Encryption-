// client/socLogger.js
// SOC-style security alert logger
// No plaintext, no keys, no sensitive data

const socAlerts = [];

/**
 * Logs a security alert in SOC format
 */
function logSecurityAlert({ type, severity, description, metadata }) {
  const alert = {
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    type,        // INTEGRITY_VIOLATION | REPLAY_ATTACK | STALE_MESSAGE
    severity,    // LOW | MEDIUM | HIGH
    description,
    metadata     // safe metadata only
  };

  socAlerts.push(alert);

  console.warn("🚨 SECURITY ALERT:", alert);

  renderSOCAlerts();
  return alert;
}

/**
 * Render SOC alerts in UI panel
 */
function renderSOCAlerts() {
  const list = document.getElementById("socAlerts");
  if (!list) return;

  list.innerHTML = "";

  socAlerts
    .slice()
    .reverse()
    .forEach(alert => {
      const li = document.createElement("li");
      li.className = `alert ${alert.severity.toLowerCase()}`;
      li.textContent =
        `[${alert.severity}] ${alert.type} — ${alert.description}`;
      list.appendChild(li);
    });
}

/**
 * Optional helper (for future dashboards)
 */
function getAllSOCAlerts() {
  return socAlerts;
}
