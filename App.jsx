import React, { useState, useEffect, useRef } from 'react';

// --- ICON COMPONENTS (Using inline SVG for standard macOS icons) ---
const Icons = {
  Apple: () => (
    <svg viewBox="0 0 14 18" width="16" height="16" fill="currentColor">
      <path d="M11.6601 5.95015C11.625 8.16913 13.5703 8.91973 13.6055 8.93922C13.582 9.0133 13.2539 10.1525 12.4336 11.3534C11.7227 12.3952 10.9766 13.4331 9.80469 13.4565C8.65625 13.4799 8.28125 12.77 6.96875 12.77C5.65625 12.77 5.23438 13.4331 4.13281 13.4799C3.00781 13.5268 2.14062 12.3484 1.41406 11.2831C-0.0625 9.17646 -1.14062 5.67931 0.453125 3.32837C1.22656 2.18128 2.375 1.45558 3.61719 1.43217C4.74219 1.40876 5.82031 2.20469 6.5 2.20469C7.17969 2.20469 8.44531 1.22923 9.78125 1.39699C10.3438 1.4243 11.9375 1.62719 12.9688 3.14878C12.875 3.1956 11.6836 3.90569 11.6601 5.95015ZM9.3125 0.909281C9.75781 0.366961 10.0625 -0.385265 9.96875 -1.11883C9.33594 -1.09152 8.51562 -0.697453 8.04688 -0.155132C7.625 0.313054 7.27344 1.08556 7.39062 1.79565C8.11719 1.84247 8.86719 1.4523 9.3125 0.909281Z" />
    </svg>
  ),
  Wifi: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"></path><path d="M1.42 9a16 16 0 0 1 21.16 0"></path><path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path><line x1="12" y1="20" x2="12.01" y2="20"></line></svg>,
  Battery: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="6" width="18" height="12" rx="2" ry="2"></rect><line x1="23" y1="13" x2="23" y2="11"></line></svg>,
  Search: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>,
  ControlCenter: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="6" height="6" rx="1"></rect><rect x="14" y="4" width="6" height="6" rx="1"></rect><rect x="4" y="14" width="6" height="6" rx="1"></rect><rect x="14" y="14" width="6" height="6" rx="1"></rect></svg>,
  User: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>,
  Folder: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>,
  Mail: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>,
  X: () => <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>,
  Minus: () => <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line></svg>,
  Maximize: () => <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6"></path><path d="M9 21H3v-6"></path><path d="M21 3l-7 7"></path><path d="M3 21l7-7"></path></svg>,
};


// --- MENU BAR ---
function MenuBar() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="menubar">
      <div className="menubar-left">
        <div className="menubar-item apple-logo"><Icons.Apple /></div>
        <div className="menubar-item" style={{fontWeight: 700}}>Portofolio</div>
        <div className="menubar-item">File</div>
        <div className="menubar-item">Edit</div>
        <div className="menubar-item">View</div>
        <div className="menubar-item">Go</div>
        <div className="menubar-item">Window</div>
        <div className="menubar-item">Help</div>
      </div>
      <div className="menubar-right">
        <div className="menubar-item"><Icons.Battery /></div>
        <div className="menubar-item"><Icons.Wifi /></div>
        <div className="menubar-item"><Icons.Search /></div>
        <div className="menubar-item"><Icons.ControlCenter /></div>
        <div className="menubar-item">{time}</div>
      </div>
    </div>
  );
}


// --- WINDOW COMPONENT ---
function Window({ title, isActive, onClose, onMinimize, onFocus, children, defaultLayout }) {
  const [isMaximized, setIsMaximized] = useState(false);
  const [position, setPosition] = useState(defaultLayout || { x: 100, y: 100 });
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef(null);

  const startDrag = (e) => {
    if (isMaximized) return;
    setIsDragging(true);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      initX: position.x,
      initY: position.y
    };
    onFocus();
  };

  useEffect(() => {
    const onMouseMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      setPosition({
        x: dragRef.current.initX + dx,
        y: Math.max(28, dragRef.current.initY + dy) // prevent going under menubar
      });
    };

    const onMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [isDragging]);

  const style = isMaximized ? {} : {
    transform: `translate(${position.x}px, ${position.y}px)`,
    zIndex: isActive ? 100 : 10,
    top: 0,
    left: 0
  };

  return (
    <div 
      className={`window ${isMaximized ? 'maximized' : ''}`}
      style={style}
      onMouseDown={onFocus}
    >
      <div className="window-header" onMouseDown={startDrag}>
        <div className="window-controls">
          <button className="control-btn btn-close" onClick={onClose}><Icons.X /></button>
          <button className="control-btn btn-minimize" onClick={onMinimize}><Icons.Minus /></button>
          <button className="control-btn btn-maximize" onClick={(e) => { e.stopPropagation(); setIsMaximized(!isMaximized); }}><Icons.Maximize /></button>
        </div>
        <div className="window-title">{title}</div>
      </div>
      <div className="window-content">
        {children}
      </div>
    </div>
  );
}


// --- APPS CONTENT ---
function AboutApp() {
  return (
    <div className="about-app">
      <div className="about-header">
        <div className="avatar">P</div>
        <div className="about-title">
          <h1>John Doe</h1>
          <p>Frontend Engineer & UI/UX Enthusiast</p>
        </div>
      </div>
      <div className="about-body">
        <p>
          Halo! Saya adalah seorang pengembang wèb (Web Developer) yang berfokus pada pembuatan antarmuka pengguna yang interaktif dan indah. Saya sangat suka mengikuti pedoman desain yang modern seperti Glassmorphism, Material, dan tata letak minimalis yang intuitif.
        </p>
        <p>
          Portofolio ini sekarang dijalankan menggunakan Node.js dan Vite untuk performa yang lebih baik.
        </p>
        <p>
          <b>Skills:</b> React, Vite, Vanilla CSS, UI/UX Design, JavaScript, Node.js.
        </p>
      </div>
    </div>
  );
}

function ProjectsApp() {
  const projects = [
    { title: "E-Commerce Web", type: "folder" },
    { title: "Dashboard Admin", type: "folder" },
    { title: "Mobile UI Kit", type: "folder" },
    { title: "React Native App", type: "folder" },
    { title: "Weather App", type: "folder" },
  ];

  return (
    <div className="projects-app">
      <div className="sidebar">
        <div className="sidebar-title">Favorites</div>
        <div className="sidebar-item active"><Icons.Folder /> Projects</div>
        <div className="sidebar-item"><Icons.Folder /> Documents</div>
        <div className="sidebar-item"><Icons.Folder /> Downloads</div>
      </div>
      <div className="projects-grid">
        {projects.map((p, i) => (
          <div className="project-folder" key={i}>
            <Icons.Folder />
            <span>{p.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}


// --- DOCK ---
function Dock({ openApp, activeApps }) {
  const dockApps = [
    { id: 'finder', name: 'Finder', icon: <Icons.Folder />, component: <ProjectsApp />, title: 'Projects' },
    { id: 'about', name: 'About', icon: <Icons.User />, component: <AboutApp />, title: 'About Me' },
    { id: 'contact', name: 'Contact', icon: <Icons.Mail />, component: <div style={{padding: 20}}><h2>Contact Me</h2><p>Email: example@email.com</p></div>, title: 'Contact' }
  ];

  return (
    <div className="dock-container">
      <div className="dock">
        {dockApps.map(app => (
          <div 
            key={app.id} 
            className="dock-item" 
            onClick={() => openApp(app)}
            title={app.name}
          >
            {app.icon}
            {/* Show indicator if app is currently open */}
            {activeApps.find(a => a.id === app.id) && <div className="dock-indicator" />}
          </div>
        ))}
      </div>
    </div>
  );
}


// --- MAIN APP COMPONENT ---
export default function App() {
  const [openWindows, setOpenWindows] = useState([]);
  const [activeWindow, setActiveWindow] = useState(null);

  const openApp = (appConfig) => {
    if (!openWindows.find(w => w.id === appConfig.id)) {
      const idx = openWindows.length;
      const newWindow = {
        ...appConfig,
        layout: { x: 150 + (idx * 30), y: 150 + (idx * 30) }
      };
      setOpenWindows([...openWindows, newWindow]);
    }
    setActiveWindow(appConfig.id);
  };

  const closeWindow = (id) => {
    setOpenWindows(openWindows.filter(w => w.id !== id));
    if (activeWindow === id) {
      setActiveWindow(openWindows.length > 1 ? openWindows[0].id : null);
    }
  };

  const minimizeWindow = (id) => {
    // Basic minimize effect: hide for now
    closeWindow(id);
  };

  return (
    <>
      <MenuBar />
      
      {/* Windows Area */}
      {openWindows.map((win) => (
        <Window 
          key={win.id}
          title={win.title}
          isActive={activeWindow === win.id}
          onClose={() => closeWindow(win.id)}
          onMinimize={() => minimizeWindow(win.id)}
          onFocus={() => setActiveWindow(win.id)}
          defaultLayout={win.layout}
        >
          {win.component}
        </Window>
      ))}

      <Dock openApp={openApp} activeApps={openWindows} />
    </>
  );
}
