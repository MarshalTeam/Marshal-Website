(() => {
  const endpoint = "https://marshal-stats.michalwhow.workers.dev/";
  const servers = document.getElementById("stat-servers");
  const installs = document.getElementById("stat-installs");
  const note = document.getElementById("stats-note");
  const valid = value => Number.isSafeInteger(value) && value >= 0;
  const format = value => valid(value) ? value.toLocaleString("en-US") : "-";
  async function refresh() {
    try {
      const response = await fetch(endpoint, {signal: AbortSignal.timeout(10000)});
      if (!response.ok) throw new Error("Statistics unavailable");
      const data = await response.json();
      servers.textContent = format(data.servers);
      installs.textContent = format(data.user_installs);
      note.textContent = valid(data.servers) && valid(data.user_installs)
        ? "Approximate counts from Discord · refreshed every 5 minutes"
        : "Some statistics are currently unavailable.";
    } catch {
      servers.textContent = installs.textContent = "-";
      note.textContent = "Statistics temporarily unavailable.";
    }
  }
  refresh();
  setInterval(refresh, 300000);
})();
