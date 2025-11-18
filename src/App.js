// src/App.js
import React, { useState } from "react";
import {
  Home,
  Search,
  Calendar,
  ClipboardList,
  BarChart3,
  Users,
  Video,
  MapPin,
  Star,
  Clock,
} from "lucide-react";
import "./App.css";
import PostCard from "./PostCard";
import AddPostModal from "./AddPostModal";

// ---------- DUMMY DATA FOR WINS WALL ----------
const initialWins = [
  {
    id: 1,
    text: "Had my first therapy session today.",
    time: "2h ago",
    category: "Therapy Progress",
    hearts: 3,
    sprouts: 1,
    thumbs: 2,
  },
  {
    id: 2,
    text: "No meltdown during the morning routine!",
    time: "5h ago",
    category: "Small Win",
    hearts: 8,
    sprouts: 3,
    thumbs: 1,
  },
  {
    id: 3,
    text: "My son slept through the night :)",
    time: "Yesterday",
    category: "Parenting",
    hearts: 12,
    sprouts: 4,
    thumbs: 2,
  },
  {
    id: 4,
    text: "Tried a new food at dinner without tears.",
    time: "Yesterday",
    category: "Sensory",
    hearts: 6,
    sprouts: 2,
    thumbs: 1,
  },
];

const App = () => {
  const [currentScreen, setCurrentScreen] = useState("login");

  // marketplace filters
  const [requestedTherapists, setRequestedTherapists] = useState([]);
  const [needFilter, setNeedFilter] = useState("All");
  const [locationFilter, setLocationFilter] = useState("All");
  const [costFilter, setCostFilter] = useState("All");

  // wins wall
  const [wins, setWins] = useState(initialWins);
  const [showWinModal, setShowWinModal] = useState(false);

  // request modal
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [selectedTherapistForRequest, setSelectedTherapistForRequest] =
    useState(null);
  const [noteText, setNoteText] = useState("");

  // therapists directory (ONLY for Find tab)
  const therapists = [
    {
      id: 1,
      name: "Dr. Sarah Miller",
      title: "Pediatric Occupational Therapist",
      experience: "8 years experience",
      fee: 120,
      rating: 4.8,
      location: "Online & New Orleans, LA",
      tags: ["Sensory Needs", "Autism", "Fine Motor"],
    },
    {
      id: 2,
      name: "James Carter",
      title: "Child Psychologist",
      experience: "10 years experience",
      fee: 140,
      rating: 4.9,
      location: "Online",
      tags: ["Anxiety", "Behavior", "Parent Coaching"],
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      title: "Speech-Language Pathologist",
      experience: "6 years experience",
      fee: 110,
      rating: 4.7,
      location: "Online & Metairie, LA",
      tags: ["Speech", "Language", "Social Skills"],
    },
  ];

  // therapists who already accepted the connection (for MyTherapists tab ONLY)
  const connectedTherapists = [
    {
      id: 101,
      name: "Chantal Dixon",
      title: "Speech-Language Pathologist",
      experience: "12 years experience",
      fee: 135,
      rating: 4.9,
      location: "Online & New Orleans, LA",
      tags: ["Speech", "Language", "Autism", "Parent Coaching"],
    },
  ];

  // which therapist is selected in MyTherapists
  const [selectedTherapist, setSelectedTherapist] = useState(
    connectedTherapists[0]
  );

  // availability per therapist in MyTherapists (keyed by connected therapist IDs)
  const availabilityByTherapist = {
    101: [
      { id: 1, day: 20, label: "Nov 20 • 4:00 PM" },
      { id: 2, day: 22, label: "Nov 22 • 5:00 PM" },
    ],
  };

  // scheduled sessions that show up on calendar
  const [scheduledSessions, setScheduledSessions] = useState([]);

  // ---------- HELPERS ----------

  const handleAddWin = (text, category) => {
    const newWin = {
      id: wins.length + 1,
      text,
      time: "Just now",
      category,
      hearts: 0,
      sprouts: 0,
      thumbs: 0,
    };
    setWins((prev) => [newWin, ...prev]);
  };

  const openRequestModal = (therapist) => {
    setSelectedTherapistForRequest(therapist);
    setNoteText("");
    setShowRequestModal(true);
  };

  const sendRequest = (withNote) => {
    if (selectedTherapistForRequest) {
      setRequestedTherapists((prev) =>
        prev.includes(selectedTherapistForRequest.id)
          ? prev
          : [...prev, selectedTherapistForRequest.id]
      );
    }

    console.log("Request sent to:", selectedTherapistForRequest?.name, {
      withNote,
      noteText,
    });

    setShowRequestModal(false);
  };

  const handleScheduleSlot = (therapist, slot) => {
    setScheduledSessions((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        therapist: therapist.name,
        child: "Emma", // still stored, just not shown in UI for sessions
        day: slot.day,
        label: slot.label,
      },
    ]);
  };

  const filteredTherapists = therapists.filter((t) => {
    // by need
    if (needFilter === "Sensory" && !t.tags.includes("Sensory Needs")) {
      return false;
    }
    if (
      needFilter === "Speech" &&
      !(
        t.tags.includes("Speech") ||
        t.tags.includes("Language") ||
        t.title.toLowerCase().includes("speech")
      )
    ) {
      return false;
    }
    if (
      needFilter === "Behavior" &&
      !(t.tags.includes("Behavior") || t.tags.includes("Parent Coaching"))
    ) {
      return false;
    }

    // by location
    const loc = t.location.toLowerCase();
    if (locationFilter === "Online" && !loc.includes("online")) return false;
    if (locationFilter === "NewOrleans" && !loc.includes("new orleans"))
      return false;
    if (locationFilter === "Metairie" && !loc.includes("metairie"))
      return false;

    // by cost
    if (costFilter === "Low" && t.fee > 120) return false; // ≤ 120
    if (costFilter === "Mid" && (t.fee <= 120 || t.fee > 130)) return false; // 120–130
    if (costFilter === "High" && t.fee <= 130) return false; // ≥ 130

    return true;
  });

  // ---------- SCREENS ----------

  const LoginScreen = () => (
    <div className="screen login-screen">
      <div className="card login-card">
        <div className="login-logo">
          <div className="logo-circle">
            <Users size={32} color="#ffffff" />
          </div>
          <h1 className="app-title">SensorySync</h1>
          <p className="app-subtitle">Empowering Growth Through Connection</p>
        </div>

        <div className="form-group">
          <label>Email</label>
          <input placeholder="parent@example.com" />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input type="password" placeholder="••••••••" />
        </div>

        <button
          className="btn btn-primary"
          onClick={() => setCurrentScreen("dashboard")}
        >
          Sign in as Parent
        </button>

        <button className="link-button">Forgot password?</button>
      </div>
    </div>
  );

  const DashboardScreen = () => (
    <div className="screen">
      <Header title="Welcome, Sushma" />
      <div className="screen-body">
        {/* Stats grid */}
        <div className="grid-2">
          <div className="card stat-card">
            <div className="stat-icon stat-blue">
              <Calendar size={24} />
            </div>
            <div className="stat-main">
              <div className="stat-number">
                {scheduledSessions.length || 0}
              </div>
              <div className="stat-label">Upcoming Sessions</div>
            </div>
          </div>

          <div className="card stat-card">
            <div className="stat-icon stat-purple">
              <ClipboardList size={24} />
            </div>
            <div className="stat-main">
              <div className="stat-number">3</div>
              <div className="stat-label">Tasks Due</div>
            </div>
          </div>

          <div className="card stat-card">
            <div className="stat-icon stat-green">
              <BarChart3 size={24} />
            </div>
            <div className="stat-main">
              <div className="stat-number">72%</div>
              <div className="stat-label">Goal Progress</div>
            </div>
          </div>

          <div className="card stat-card">
            <div className="stat-icon stat-orange">
              <Search size={24} />
            </div>
            <div className="stat-main">
              <div className="stat-number">Find</div>
              <div className="stat-label">Therapist</div>
            </div>
          </div>
        </div>

        {/* Next session */}
        <div className="card section-card">
          <div className="section-title">Next Session</div>
          {scheduledSessions.length === 0 ? (
            <div className="next-session">
              <div>
                <div className="next-main">No sessions scheduled yet</div>
                <div className="next-sub">
                  Once you book a slot, it will appear here.
                </div>
              </div>
              <button
                className="link-button-primary"
                onClick={() => setCurrentScreen("myTherapists")}
              >
                Book
              </button>
            </div>
          ) : (
            <div className="next-session">
              <div>
                <div className="next-main">
                  Session with {scheduledSessions[0].therapist}
                </div>
                <div className="next-sub">
                  {scheduledSessions[0].label} • Online
                </div>
              </div>
              <button
                className="link-button-primary"
                onClick={() => setCurrentScreen("myTherapists")}
              >
                View
              </button>
            </div>
          )}
        </div>

        {/* Wins Wall: compose + feed */}
        <div className="card section-card">
          <div className="section-title">Wins Wall</div>
          <p className="wins-intro">
            Anonymous wins from families on the same journey as you. Share a
            small win and cheer others on.
          </p>
          <button
            className="btn btn-primary"
            onClick={() => setShowWinModal(true)}
          >
            Post Anonymously
          </button>
        </div>

        <div className="wins-feed">
          {wins.map((win) => (
            <PostCard key={win.id} win={win} />
          ))}
        </div>
      </div>
    </div>
  );

  const MarketplaceScreen = () => (
    <div className="screen">
      <Header title="Find a Therapist" />
      <div className="screen-body">
        <div className="card search-card">
          <div className="search-row">
            <Search size={18} color="#9ca3af" />
            <input
              className="search-input"
              placeholder="Search by name, specialty..."
            />
          </div>

          {/* Need filter */}
          <div className="filter-row">
            <button
              className="chip chip-primary"
              onClick={() => {
                setNeedFilter("All");
                setLocationFilter("All");
                setCostFilter("All");
              }}
            >
              <span className="chip-icon">
                <Search size={14} />
              </span>
              Clear filters
            </button>
            <div className="chip-row">
              <span className="filter-label">Need:</span>
              <button
                className={`chip ${needFilter === "Sensory" ? "chip-active" : ""
                  }`}
                onClick={() => setNeedFilter("Sensory")}
              >
                Sensory
              </button>
              <button
                className={`chip ${needFilter === "Speech" ? "chip-active" : ""
                  }`}
                onClick={() => setNeedFilter("Speech")}
              >
                Speech
              </button>
              <button
                className={`chip ${needFilter === "Behavior" ? "chip-active" : ""
                  }`}
                onClick={() => setNeedFilter("Behavior")}
              >
                Behavior
              </button>
            </div>
          </div>

          {/* Location filter */}
          <div className="filter-row">
            <span className="filter-label">Location:</span>
            <div className="chip-row">
              <button
                className={`chip ${locationFilter === "Online" ? "chip-active" : ""
                  }`}
                onClick={() => setLocationFilter("Online")}
              >
                Online
              </button>
              <button
                className={`chip ${locationFilter === "NewOrleans" ? "chip-active" : ""
                  }`}
                onClick={() => setLocationFilter("NewOrleans")}
              >
                New Orleans
              </button>
              <button
                className={`chip ${locationFilter === "Metairie" ? "chip-active" : ""
                  }`}
                onClick={() => setLocationFilter("Metairie")}
              >
                Metairie
              </button>
            </div>
          </div>

          {/* Cost filter */}
          <div className="filter-row">
            <span className="filter-label">Cost:</span>
            <div className="chip-row">
              <button
                className={`chip ${costFilter === "Low" ? "chip-active" : ""}`}
                onClick={() => setCostFilter("Low")}
              >
                ≤ $120
              </button>
              <button
                className={`chip ${costFilter === "Mid" ? "chip-active" : ""}`}
                onClick={() => setCostFilter("Mid")}
              >
                $120–$130
              </button>
              <button
                className={`chip ${costFilter === "High" ? "chip-active" : ""
                  }`}
                onClick={() => setCostFilter("High")}
              >
                ≥ $130
              </button>
            </div>
          </div>
        </div>

        <div className="list-column">
          {filteredTherapists.map((t) => (
            <div key={t.id} className="card therapist-card">
              <div className="therapist-top">
                <div>
                  <div className="therapist-name">{t.name}</div>
                  <div className="therapist-title">{t.title}</div>
                  <div className="therapist-sub">{t.experience}</div>
                </div>
                <div className="therapist-rating">
                  <div className="rating-row">
                    <Star size={14} color="#fbbf24" fill="#fbbf24" />
                    <span>{t.rating}</span>
                  </div>
                  <div className="fee-text">${t.fee}/session</div>
                </div>
              </div>
              <div className="therapist-location">
                <MapPin size={14} />
                <span>{t.location}</span>
              </div>
              <div className="therapist-tags">
                {t.tags.map((tag) => (
                  <span key={tag} className="chip chip-tag">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="therapist-actions">
                <button className="link-button-primary small">
                  <Video size={16} />
                  <span>Watch intro video</span>
                </button>
                {(() => {
                  const alreadySent = requestedTherapists.includes(t.id);
                  return (
                    <button
                      className={
                        alreadySent
                          ? "btn btn-disabled small"
                          : "btn btn-primary small"
                      }
                      onClick={() => !alreadySent && openRequestModal(t)}
                      disabled={alreadySent}
                    >
                      {alreadySent ? "Request sent" : "Request"}
                    </button>
                  );
                })()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const MyTherapistsScreen = () => (
    <div className="screen">
      <Header title="My Therapists" />
      <div className="screen-body">
        {/* Connected therapists list */}
        <div className="card section-card">
          <div className="section-title">Connected Therapists</div>
          <div className="list-column">
            {connectedTherapists.map((t) => (
              <button
                key={t.id}
                className={`connected-card ${selectedTherapist && selectedTherapist.id === t.id
                    ? "connected-active"
                    : ""
                  }`}
                onClick={() => setSelectedTherapist(t)}
              >
                <div className="connected-name">{t.name}</div>
                <div className="connected-title">{t.title}</div>
                <div className="connected-sub">{t.experience}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Availability slots */}
        <div className="card section-card">
          <div className="section-title">Available slots</div>
          {selectedTherapist &&
            availabilityByTherapist[selectedTherapist.id] ? (
            <div className="availability-row">
              {availabilityByTherapist[selectedTherapist.id].map((slot) => (
                <button
                  key={slot.id}
                  className="slot-chip"
                  onClick={() => handleScheduleSlot(selectedTherapist, slot)}
                >
                  {slot.label}
                </button>
              ))}
            </div>
          ) : (
            <p className="empty-calendar-text">
              Your therapist hasn’t shared availability yet.
            </p>
          )}
        </div>

        {/* Calendar */}
        <div className="card section-card">
          <div className="section-title">Calendar</div>
          {scheduledSessions.length === 0 ? (
            <p className="empty-calendar-text">
              No sessions scheduled. Pick a slot above to add it to your
              calendar.
            </p>
          ) : (
            <div className="calendar">
              <div className="calendar-header">November 2025</div>
              <div className="calendar-grid">
                {Array.from({ length: 30 }).map((_, index) => {
                  const day = index + 1;
                  const hasSession = scheduledSessions.some(
                    (s) => s.day === day
                  );
                  return (
                    <div
                      key={day}
                      className={`calendar-day ${hasSession ? "calendar-day-has" : ""
                        }`}
                    >
                      <span className="calendar-day-number">{day}</span>
                      {hasSession && <span className="calendar-day-dot" />}
                    </div>
                  );
                })}
              </div>
              <div className="calendar-legend">
                {scheduledSessions.map((s) => (
                  <div key={s.id} className="calendar-session-row">
                    <span className="calendar-session-dot" />
                    <span className="calendar-session-text">
                      {s.day} • Session with {s.therapist} — {s.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const tasks = [
    {
      id: 1,
      child: "Emma",
      title: "Sensory play with textured bins",
      due: "Today",
      status: "due",
    },
    {
      id: 2,
      child: "Emma",
      title: "5-minute breathing before bed",
      due: "Tomorrow",
      status: "upcoming",
    },
    {
      id: 3,
      child: "Emma",
      title: "Complete feelings chart after school",
      due: "Completed",
      status: "completed",
    },
  ];

  const progressAreas = [
    { id: 1, label: "Sensory regulation", value: 70 },
    { id: 2, label: "Communication", value: 65 },
    { id: 3, label: "Emotional awareness", value: 75 },
    { id: 4, label: "Daily routines", value: 60 },
  ];

  const TasksScreen = () => (
    <div className="screen">
      <Header title="Tasks from Therapist" />
      <div className="screen-body">
        <div className="card section-card">
          <div className="section-icon">
            <ClipboardList size={24} />
          </div>
          <div className="section-copy">
            Small, doable activities recommended by your therapist. Completing
            these boosts your child’s progress.
          </div>
        </div>

        <div className="card section-card">
          <div className="list-column">
            {tasks.map((task) => (
              <div key={task.id} className="task-item">
                <div>
                  <div className="task-child">For {task.child}</div>
                  <div className="task-title">{task.title}</div>
                  <div className="task-meta">
                    <Clock size={12} />
                    <span>Due: {task.due}</span>
                  </div>
                </div>
                <span className={`task-status task-${task.status}`}>
                  {task.status === "completed"
                    ? "Completed"
                    : task.status === "due"
                      ? "Due today"
                      : "Upcoming"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const ProgressScreen = () => (
    <div className="screen">
      <Header title="Progress Report" />
      <div className="screen-body">
        {/* Hero card with donut + streak info */}
        <div className="card gradient-card progress-hero">
          <div className="progress-hero-left">
            <div className="gradient-label">
              Overall progress (last 6 sessions)
            </div>
            <div className="gradient-main">72%</div>
            <div className="gradient-sub">
              Great job keeping up with sessions and home activities. Your child
              is steadily building new skills.
            </div>

            <div className="progress-pills">
              <span className="pill pill-green">+18% since starting</span>
              <span className="pill pill-blue">4-session streak</span>
            </div>
          </div>

          <div className="progress-ring">
            <div className="progress-ring-inner">
              <span className="progress-ring-number">72%</span>
              <span className="progress-ring-label">Overall</span>
            </div>
          </div>
        </div>

        {/* Skill snapshot chips */}
        <div className="card section-card">
          <div className="section-title">Skill Snapshot</div>
          <div className="progress-chip-row">
            {progressAreas.map((a) => (
              <div key={a.id} className="progress-chip">
                <span className="progress-chip-label">{a.label}</span>
                <span className="progress-chip-value">{a.value}%</span>
                <div className="progress-chip-bar">
                  <div
                    className="progress-chip-fill"
                    style={{ width: `${a.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed bars */}
        <div className="card section-card">
          <div className="section-title">Skill Areas Over Time</div>
          <div className="list-column">
            {progressAreas.map((a) => (
              <div key={a.id} className="progress-row">
                <div className="progress-label-row">
                  <span>{a.label}</span>
                  <span className="progress-percent">{a.value}%</span>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-bar-fill"
                    style={{ width: `${a.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Focus / explanation card */}
        <div className="card section-card progress-focus-card">
          <div className="progress-icon">
            <BarChart3 size={24} />
          </div>
          <div className="section-copy">
            These scores are based on session notes and completed tasks. This
            week’s focus: <strong>Communication</strong> and{" "}
            <strong>Daily routines</strong>. Ask your therapist which 1–2 tiny
            habits at home will support these areas the most.
          </div>
        </div>
      </div>
      <ParentBottomNav current={currentScreen} setCurrent={setCurrentScreen} />
    </div>
  );

  // ---------- SHARED UI ----------

  const Header = ({ title }) => (
    <div className="header">
      <h1 className="header-title">{title}</h1>
    </div>
  );

  const ParentBottomNav = ({ current, setCurrent }) => (
    <div className="bottom-nav">
      <button
        className={`nav-item ${current === "dashboard" ? "nav-active" : ""}`}
        onClick={() => setCurrent("dashboard")}
      >
        <Home size={20} />
        <span>Home</span>
      </button>

      <button
        className={`nav-item ${current === "marketplace" ? "nav-active" : ""}`}
        onClick={() => setCurrent("marketplace")}
      >
        <Search size={20} />
        <span>Find</span>
      </button>

      <button
        className={`nav-item ${current === "myTherapists" ? "nav-active" : ""
          }`}
        onClick={() => setCurrent("myTherapists")}
      >
        <Calendar size={20} />
        <span>MyTherapists</span>
      </button>

      <button
        className={`nav-item ${current === "tasks" ? "nav-active" : ""}`}
        onClick={() => setCurrent("tasks")}
      >
        <ClipboardList size={20} />
        <span>Tasks</span>
      </button>

      <button
        className={`nav-item ${current === "progress" ? "nav-active" : ""}`}
        onClick={() => setCurrent("progress")}
      >
        <BarChart3 size={20} />
        <span>Progress</span>
      </button>
    </div>
  );

  // ---------- ROOT SHELL + MODALS ----------

  return (
    <div className="app-shell">
      {/* main screens */}
      {currentScreen === "login" && <LoginScreen />}
      {currentScreen === "dashboard" && <DashboardScreen />}
      {currentScreen === "marketplace" && <MarketplaceScreen />}
      {currentScreen === "myTherapists" && <MyTherapistsScreen />}
      {currentScreen === "tasks" && <TasksScreen />}
      {currentScreen === "progress" && <ProgressScreen />}

      {/* GLOBAL bottom nav (not on login) */}
      {currentScreen !== "login" && (
        <ParentBottomNav
          current={currentScreen}
          setCurrent={setCurrentScreen}
        />
      )}

      {/* Request modal */}
      {showRequestModal && (
        <div className="modal-backdrop">
          <div className="modal-card">
            <button
              className="modal-close"
              onClick={() => setShowRequestModal(false)}
            >
              ×
            </button>
            <h2 className="modal-title">Send request</h2>
            <p className="modal-text">
              Send a connection request to{" "}
              <strong>{selectedTherapistForRequest?.name}</strong>. You can send
              it as is, or include a short note about your child.
            </p>
            <textarea
              className="modal-textarea"
              placeholder="Add a note (optional)…"
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
            />
            <div className="modal-actions">
              <button
                className="btn btn-secondary"
                onClick={() => sendRequest(false)}
              >
                Send without note
              </button>
              <button
                className="btn btn-primary"
                onClick={() => sendRequest(true)}
              >
                Send with note
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Wins Wall modal */}
      {showWinModal && (
        <AddPostModal
          onClose={() => setShowWinModal(false)}
          onPost={(text, category) => {
            handleAddWin(text, category);
            setShowWinModal(false);
          }}
        />
      )}
    </div>
  );
};

export default App;
