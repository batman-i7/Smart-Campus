const supabase = window.supabase.createClient(
  "YOUR_SUPABASE_URL",
  "YOUR_PUBLIC_ANON_KEY"
);

// EVENTS
async function loadEvents() {
  const { data } = await supabase.from("events").select("*");
  document.getElementById("events").innerHTML =
    data.map(e => `<li>${e.title} - ${e.date}</li>`).join("");
}

// FACULTY
async function loadFaculty() {
  const { data } = await supabase.from("faculty").select("*");
  document.getElementById("faculty").innerHTML =
    data.map(f => `<li>${f.name} (${f.department}) - ${f.available ? "Available" : "Busy"}</li>`).join("");
}

// CLASSROOMS
async function loadClassrooms() {
  const { data } = await supabase.from("classrooms").select("*");
  document.getElementById("classrooms").innerHTML =
    data.map(c => `<li>${c.name} - ${c.status}</li>`).join("");
}

loadEvents();
loadFaculty();
loadClassrooms();
