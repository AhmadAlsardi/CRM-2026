/* @ds-bundle: {"format":4,"namespace":"SmartMediaDesignSystem_6e8584","components":[{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Badge","sourcePath":"components/feedback/Badge.jsx"},{"name":"ProgressBar","sourcePath":"components/feedback/ProgressBar.jsx"},{"name":"StepIndicator","sourcePath":"components/feedback/StepIndicator.jsx"},{"name":"Button","sourcePath":"components/forms/Button.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"NavItem","sourcePath":"components/navigation/NavItem.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/core/Card.jsx":"a30160288506","components/feedback/Badge.jsx":"86084ad2d390","components/feedback/ProgressBar.jsx":"47c44896af3d","components/feedback/StepIndicator.jsx":"6fe3893da2e9","components/forms/Button.jsx":"c1ff35b6912c","components/forms/Input.jsx":"8d608a0ba958","components/navigation/NavItem.jsx":"0c873a63e120","components/navigation/Tabs.jsx":"59726b92d33b","ui_kits/training-portal/Sidebar.jsx":"72d33119ba35","ui_kits/training-portal/data.js":"0c85588e2c00","ui_kits/training-portal/screens/content.js":"2409f3358dc6","ui_kits/training-portal/screens/shared.jsx":"85662a4b0578"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.SmartMediaDesignSystem_6e8584 = window.SmartMediaDesignSystem_6e8584 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Card.jsx
try { (() => {
const {
  useState
} = React;
function Card({
  title,
  description,
  footer,
  children
}) {
  const [hover, setHover] = useState(false);
  return /*#__PURE__*/React.createElement("div", {
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      background: 'var(--color-white)',
      border: `1px solid ${hover ? 'var(--color-yellow)' : 'var(--color-border)'}`,
      borderRadius: 'var(--radius-card)',
      padding: 24,
      fontFamily: 'var(--font-sans)',
      transition: 'border-color 0.15s ease',
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, children ? children : /*#__PURE__*/React.createElement(React.Fragment, null, title && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-card-title-size)',
      fontWeight: 'var(--text-card-title-weight)',
      color: 'var(--color-text-primary)'
    }
  }, title), description && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      lineHeight: 1.6,
      color: 'var(--color-text-secondary)'
    }
  }, description), footer && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--color-text-secondary)',
      marginTop: 8
    }
  }, footer)));
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Badge.jsx
try { (() => {
const statusStyle = {
  completed: {
    color: 'var(--color-black)',
    dot: 'var(--color-black)'
  },
  progress: {
    color: 'var(--color-text-primary)',
    dot: 'var(--color-yellow)'
  },
  'not-started': {
    color: 'var(--color-text-secondary)',
    dot: 'var(--color-muted)'
  }
};
const labels = {
  completed: 'Completed',
  progress: 'In Progress',
  'not-started': 'Not Started'
};
function Badge({
  status = 'not-started'
}) {
  const s = statusStyle[status] || statusStyle['not-started'];
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      fontFamily: 'var(--font-sans)',
      fontSize: 14,
      fontWeight: 500,
      color: s.color
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: '50%',
      background: s.dot,
      border: status === 'not-started' ? '1px solid var(--color-muted)' : 'none'
    }
  }), labels[status]);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Badge.jsx", error: String((e && e.message) || e) }); }

// components/feedback/ProgressBar.jsx
try { (() => {
function ProgressBar({
  value = 0,
  showLabel = true
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 8,
      borderRadius: 999,
      background: '#EEEEEE',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: `${Math.min(100, Math.max(0, value))}%`,
      height: '100%',
      background: 'var(--color-yellow)',
      borderRadius: 999,
      transition: 'width 0.3s ease'
    }
  })), showLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--color-text-primary)',
      minWidth: 36,
      textAlign: 'right'
    }
  }, value, "%"));
}
Object.assign(__ds_scope, { ProgressBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/ProgressBar.jsx", error: String((e && e.message) || e) }); }

// components/feedback/StepIndicator.jsx
try { (() => {
function StepIndicator({
  steps,
  current = 1
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      fontFamily: 'var(--font-sans)'
    }
  }, steps.map((label, i) => {
    const n = i + 1;
    const state = n < current ? 'done' : n === current ? 'active' : 'upcoming';
    return /*#__PURE__*/React.createElement(React.Fragment, {
      key: label
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 32,
        height: 32,
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 14,
        fontWeight: 600,
        background: state === 'done' ? 'var(--color-black)' : state === 'active' ? 'var(--color-yellow)' : 'var(--color-white)',
        color: state === 'upcoming' ? 'var(--color-muted)' : state === 'done' ? 'var(--color-white)' : 'var(--color-black)',
        border: state === 'upcoming' ? '1px solid var(--color-border)' : 'none'
      }
    }, n), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 13,
        color: state === 'upcoming' ? 'var(--color-muted)' : 'var(--color-text-secondary)'
      }
    }, label)), n < steps.length && /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        height: 1,
        background: n < current ? 'var(--color-black)' : 'var(--color-border)',
        margin: '0 12px 24px'
      }
    }));
  }));
}
Object.assign(__ds_scope, { StepIndicator });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/StepIndicator.jsx", error: String((e && e.message) || e) }); }

// components/forms/Button.jsx
try { (() => {
const base = {
  fontFamily: 'var(--font-sans)',
  fontSize: 'var(--text-button-size)',
  fontWeight: 'var(--text-button-weight)',
  borderRadius: 'var(--radius-button)',
  height: 50,
  padding: '0 24px',
  border: '1px solid transparent',
  cursor: 'pointer',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
  transition: 'background 0.15s ease, border-color 0.15s ease, color 0.15s ease'
};
const variants = {
  primary: {
    background: 'var(--color-yellow)',
    color: 'var(--color-black)',
    borderColor: 'var(--color-yellow)'
  },
  secondary: {
    background: 'transparent',
    color: 'var(--color-black)',
    borderColor: 'var(--color-black)'
  },
  dark: {
    background: 'var(--color-black)',
    color: 'var(--color-white)',
    borderColor: 'var(--color-black)'
  }
};
function Button({
  variant = 'primary',
  disabled = false,
  children,
  onClick,
  style
}) {
  const v = variants[variant] || variants.primary;
  return /*#__PURE__*/React.createElement("button", {
    disabled: disabled,
    onClick: onClick,
    style: {
      ...base,
      ...v,
      opacity: disabled ? 0.4 : 1,
      cursor: disabled ? 'not-allowed' : 'pointer',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Button.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
const {
  useState
} = React;
function Input({
  label,
  placeholder,
  disabled = false,
  defaultValue = ''
}) {
  const [focused, setFocused] = useState(false);
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 500,
      color: 'var(--color-text-primary)'
    }
  }, label), /*#__PURE__*/React.createElement("input", {
    placeholder: placeholder,
    disabled: disabled,
    defaultValue: defaultValue,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
      height: 54,
      borderRadius: 'var(--radius-input)',
      border: `1px solid ${focused ? 'var(--color-yellow)' : 'var(--color-border)'}`,
      padding: '0 16px',
      fontSize: 16,
      fontFamily: 'var(--font-sans)',
      background: disabled ? 'var(--color-surface)' : 'var(--color-white)',
      color: 'var(--color-text-primary)',
      outline: 'none',
      boxShadow: focused ? '0 0 0 3px rgba(255,191,0,0.25)' : 'none',
      transition: 'border-color 0.15s ease, box-shadow 0.15s ease'
    }
  }));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavItem.jsx
try { (() => {
function NavItem({
  label,
  active = false,
  moduleNumber,
  onClick
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      width: '100%',
      textAlign: 'left',
      background: active ? 'rgba(255,191,0,0.12)' : 'transparent',
      border: 'none',
      borderLeft: active ? '3px solid var(--color-yellow)' : '3px solid transparent',
      padding: '12px 16px',
      cursor: 'pointer',
      fontFamily: 'var(--font-sans)',
      fontSize: 15,
      fontWeight: active ? 600 : 400,
      color: active ? 'var(--color-white)' : 'rgba(255,255,255,0.65)',
      borderRadius: '0 8px 8px 0',
      transition: 'background 0.15s ease, color 0.15s ease'
    }
  }, moduleNumber && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: active ? 'var(--color-yellow)' : 'rgba(255,255,255,0.4)',
      minWidth: 20
    }
  }, moduleNumber), label);
}
Object.assign(__ds_scope, { NavItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavItem.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
const {
  useState
} = React;
function Tabs({
  items,
  defaultActive = 0
}) {
  const [active, setActive] = useState(defaultActive);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 32,
      borderBottom: '1px solid var(--color-border)',
      fontFamily: 'var(--font-sans)'
    }
  }, items.map((item, i) => /*#__PURE__*/React.createElement("button", {
    key: item,
    onClick: () => setActive(i),
    style: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: '0 0 14px',
      fontSize: 15,
      fontWeight: 600,
      color: active === i ? 'var(--color-black)' : 'var(--color-text-secondary)',
      borderBottom: active === i ? '2px solid var(--color-yellow)' : '2px solid transparent',
      marginBottom: -1
    }
  }, item)));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/training-portal/Sidebar.jsx
try { (() => {
const {
  useState
} = React;
const nav = [{
  label: 'Home',
  icon: 'home'
}, {
  label: 'Training',
  icon: 'book-open'
}, {
  label: 'Resources',
  icon: 'folder'
}];
const modules = [{
  n: '01',
  label: 'Getting Started'
}, {
  n: '02',
  label: 'Tasks & Time Tracking'
}, {
  n: '03',
  label: 'Projects & Tasks'
}, {
  n: '04',
  label: 'Company Tools'
}, {
  n: '05',
  label: 'ZenHR'
}, {
  n: '06',
  label: 'Design Workflow'
}];
function Sidebar({
  activeTop = 'Home',
  activeModule = null,
  onNavigate
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 260,
      minWidth: 260,
      background: '#000',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      padding: '28px 0',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 24px 28px',
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-black-bg.png",
    alt: "Smart Media",
    style: {
      height: 26
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      padding: '0 12px'
    }
  }, nav.map(item => /*#__PURE__*/React.createElement("button", {
    key: item.label,
    onClick: () => onNavigate && onNavigate(item.label),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      background: activeTop === item.label ? 'rgba(255,191,0,0.12)' : 'transparent',
      border: 'none',
      borderLeft: activeTop === item.label ? '3px solid #FFBF00' : '3px solid transparent',
      color: activeTop === item.label ? '#fff' : 'rgba(255,255,255,0.6)',
      padding: '12px 16px',
      textAlign: 'left',
      cursor: 'pointer',
      fontSize: 15,
      fontWeight: activeTop === item.label ? 600 : 400,
      borderRadius: '0 8px 8px 0'
    }
  }, item.label))), activeTop === 'Training' && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 24,
      padding: '0 12px',
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'rgba(255,255,255,0.35)',
      padding: '4px 16px 8px',
      letterSpacing: '0.04em',
      textTransform: 'uppercase'
    }
  }, "Modules"), modules.map(m => /*#__PURE__*/React.createElement("button", {
    key: m.n,
    onClick: () => onNavigate && onNavigate('Training', m.label),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      background: activeModule === m.label ? 'rgba(255,191,0,0.12)' : 'transparent',
      border: 'none',
      borderLeft: activeModule === m.label ? '3px solid #FFBF00' : '3px solid transparent',
      color: activeModule === m.label ? '#fff' : 'rgba(255,255,255,0.55)',
      padding: '10px 16px',
      textAlign: 'left',
      cursor: 'pointer',
      fontSize: 14,
      fontWeight: activeModule === m.label ? 600 : 400,
      borderRadius: '0 8px 8px 0'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: activeModule === m.label ? '#FFBF00' : 'rgba(255,255,255,0.35)'
    }
  }, m.n), m.label))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'auto',
      padding: '0 24px 8px',
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 32,
      height: 32,
      borderRadius: '50%',
      background: '#FFBF00',
      color: '#000',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 700,
      fontSize: 13,
      flexShrink: 0
    }
  }, "SM"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: '#fff',
      fontWeight: 500
    }
  }, "Sara Nabulsi"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'rgba(255,255,255,0.4)'
    }
  }, "Design Dept."))));
}
Object.assign(window, {
  Sidebar
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/training-portal/Sidebar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/training-portal/data.js
try { (() => {
window.MODULES = [{
  n: '01',
  label: 'Getting Started',
  desc: 'Learn the tools and workflows your team uses every day.',
  lessons: 4,
  minutes: 20,
  status: 'completed',
  progress: 100
}, {
  n: '02',
  label: 'Tasks & Time Tracking',
  desc: 'Log hours and manage your daily task list.',
  lessons: 3,
  minutes: 15,
  status: 'completed',
  progress: 100
}, {
  n: '03',
  label: 'Projects & Tasks',
  desc: 'Navigate active projects and assign work.',
  lessons: 5,
  minutes: 25,
  status: 'progress',
  progress: 60
}, {
  n: '04',
  label: 'Company Tools',
  desc: 'Set up the software the design department runs on.',
  lessons: 4,
  minutes: 18,
  status: 'not-started',
  progress: 0
}, {
  n: '05',
  label: 'ZenHR',
  desc: 'Submit leave requests and track attendance.',
  lessons: 3,
  minutes: 15,
  status: 'not-started',
  progress: 0
}, {
  n: '06',
  label: 'Design Workflow',
  desc: 'From brief to handoff — how the design team ships work.',
  lessons: 6,
  minutes: 32,
  status: 'not-started',
  progress: 0
}];
window.LESSONS = [{
  title: 'Welcome to Smart Media',
  duration: '4 min',
  done: true
}, {
  title: 'Meet the Design Department',
  duration: '6 min',
  done: true
}, {
  title: 'Where to find your resources',
  duration: '5 min',
  done: false
}, {
  title: 'Quick check: getting started',
  duration: '5 min',
  done: false
}];
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/training-portal/data.js", error: String((e && e.message) || e) }); }

// ui_kits/training-portal/screens/content.js
try { (() => {
window.MODULES = [{
  n: '01',
  label: 'Getting Started',
  desc: 'CRM introduction, login and dashboard walkthrough.',
  sections: 4,
  status: 'completed'
}, {
  n: '02',
  label: 'Tasks & Time Tracking',
  desc: 'Task information, timers, notes and timesheets.',
  sections: 8,
  status: 'progress'
}, {
  n: '03',
  label: 'Projects & Tasks',
  desc: 'Browsing, searching and filtering projects and tasks.',
  sections: 4,
  status: 'not-started'
}, {
  n: '04',
  label: 'Company Tools',
  desc: 'Google Workspace, important links, templates and HR apps.',
  sections: 4,
  status: 'not-started'
}, {
  n: '05',
  label: 'ZenHR',
  desc: 'Company HR system — features and getting started.',
  sections: 4,
  status: 'not-started'
}, {
  n: '06',
  label: 'Design Workflow',
  desc: 'File organization, templates and pending tasks.',
  sections: 6,
  status: 'not-started'
}];
window.RESOURCES = [{
  icon: 'link',
  title: 'Google Workspace Services',
  desc: 'Gmail, Drive, Keep, Calendar, Meet, Chat'
}, {
  icon: 'bar-chart-2',
  title: "KPI's",
  desc: 'Department and individual performance indicators'
}, {
  icon: 'shield',
  title: 'Policies',
  desc: 'Company policies and guidelines'
}, {
  icon: 'globe',
  title: 'Smart Media SA Website',
  desc: 'smartmedia.sa'
}, {
  icon: 'globe',
  title: 'Smart Media JO Website',
  desc: 'smartmediajo.com'
}, {
  icon: 'life-buoy',
  title: 'Open Ticket',
  desc: 'Request IT or admin support'
}];
window.TEMPLATES = [{
  icon: 'layout',
  title: 'Social Media Templates',
  desc: 'Approved post and story formats'
}, {
  icon: 'file-text',
  title: 'Word Templates',
  desc: 'Documents, reports and proposals'
}, {
  icon: 'award',
  title: 'Smart Media Logo & Identity',
  desc: 'Approved logo files and brand identity assets'
}];
window.GOOGLE_TOOLS = [{
  icon: 'mail',
  title: 'Gmail'
}, {
  icon: 'hard-drive',
  title: 'Google Drive'
}, {
  icon: 'sticky-note',
  title: 'Google Keep'
}, {
  icon: 'calendar',
  title: 'Google Calendar'
}, {
  icon: 'video',
  title: 'Google Meet'
}, {
  icon: 'message-circle',
  title: 'Google Chat'
}];
window.ZENHR_FEATURES = ['Company Announcements', 'Employee Directory', 'Leave Balance', 'Leave Requests', 'Financial Requests', 'Reimbursements', 'Overtime', 'Loans', 'Flight Tickets', 'Payslips', 'Daily Attendance', 'Employee Contracts & Documents'];
window.PROJECT_FIELDS = ['Project Name', 'Customer', 'Tags', 'Start Date', 'Deadline', 'Members', 'Status'];
window.PROJECT_FILTERS = ['All', 'My Projects', 'Not Started', 'In Progress', 'On Hold', 'Cancelled', 'Finished'];
window.TASK_STATUS_FILTERS = ['All', 'Not Started', 'In Progress', 'Testing', 'Awaiting Feedback', 'Complete'];
window.TASK_OTHER_FILTERS = ["Today's Tasks", 'Due Date Passed', 'Upcoming Tasks', 'Tasks Assigned to Me', "Tasks I'm Following", 'Not Assigned', 'Recurring', 'By Assigned Member'];
window.TASK_INFO_FIELDS = [{
  label: 'Status',
  desc: 'In Progress, Cancelled, Finished, etc.'
}, {
  label: 'Start Date',
  desc: 'When work on the task begins.'
}, {
  label: 'Due Date',
  desc: 'When the task is expected to be completed.'
}, {
  label: 'Priority',
  desc: 'The task\u2019s relative urgency.'
}, {
  label: 'Your Logged Time',
  desc: 'Time you\u2019ve recorded through your work timers.'
}, {
  label: 'Total Logged Time',
  desc: 'The total time recorded on the task by everyone.'
}, {
  label: 'Assignees',
  desc: 'Employees assigned to perform the work.'
}, {
  label: 'Followers',
  desc: 'Employees following the task\u2019s progress.'
}];
window.PENDING_TASKS = [{
  task: 'Social Media Plan — Q3',
  assignee: 'Design Team',
  due: 'Aug 14'
}, {
  task: 'Rebranding — Sweidan Technical',
  assignee: 'Lina K.',
  due: 'Aug 18'
}, {
  task: 'Logo Update — Client Request',
  assignee: 'Omar F.',
  due: 'Aug 20'
}, {
  task: 'Campaign Content — Ramadan',
  assignee: 'Design Team',
  due: 'Aug 25'
}];
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/training-portal/screens/content.js", error: String((e && e.message) || e) }); }

// ui_kits/training-portal/screens/shared.jsx
try { (() => {
const {
  useEffect,
  useRef
} = React;
function Icon({
  name,
  size = 20,
  color = '#171717',
  style
}) {
  const ref = useRef(null);
  useEffect(() => {
    if (window.lucide) window.lucide.createIcons({
      nodes: [ref.current]
    });
  });
  return /*#__PURE__*/React.createElement("i", {
    ref: ref,
    "data-lucide": name,
    style: {
      width: size,
      height: size,
      color,
      display: 'inline-block',
      ...style
    }
  });
}
const TOP_NAV = [{
  label: 'Home',
  icon: 'home'
}, {
  label: 'Training',
  icon: 'book-open'
}, {
  label: 'Resources',
  icon: 'folder'
}];
function StaticSidebar({
  activeTop = 'Home',
  activeModule = null
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 264,
      minWidth: 264,
      background: '#000',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      padding: '28px 0',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 24px 28px'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../../assets/logo-black-bg.png",
    alt: "Smart Media",
    style: {
      height: 26
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      padding: '0 12px'
    }
  }, TOP_NAV.map(item => /*#__PURE__*/React.createElement("div", {
    key: item.label,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      background: activeTop === item.label ? 'rgba(255,191,0,0.12)' : 'transparent',
      borderLeft: activeTop === item.label ? '3px solid #FFBF00' : '3px solid transparent',
      color: activeTop === item.label ? '#fff' : 'rgba(255,255,255,0.6)',
      padding: '12px 16px',
      fontSize: 15,
      fontWeight: activeTop === item.label ? 600 : 400,
      borderRadius: '0 8px 8px 0'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: item.icon,
    size: 17,
    color: activeTop === item.label ? '#FFBF00' : 'rgba(255,255,255,0.5)'
  }), item.label))), activeTop === 'Training' && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 24,
      padding: '0 12px',
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'rgba(255,255,255,0.35)',
      padding: '4px 16px 8px',
      letterSpacing: '0.04em',
      textTransform: 'uppercase'
    }
  }, "Modules"), window.MODULES.map(m => /*#__PURE__*/React.createElement("div", {
    key: m.n,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      background: activeModule === m.label ? 'rgba(255,191,0,0.12)' : 'transparent',
      borderLeft: activeModule === m.label ? '3px solid #FFBF00' : '3px solid transparent',
      color: activeModule === m.label ? '#fff' : 'rgba(255,255,255,0.55)',
      padding: '10px 16px',
      fontSize: 14,
      fontWeight: activeModule === m.label ? 600 : 400,
      borderRadius: '0 8px 8px 0'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: activeModule === m.label ? '#FFBF00' : 'rgba(255,255,255,0.35)'
    }
  }, m.n), m.label))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'auto',
      padding: '0 24px 8px',
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 32,
      height: 32,
      borderRadius: '50%',
      background: '#FFBF00',
      color: '#000',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 700,
      fontSize: 13,
      flexShrink: 0
    }
  }, "SM"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: '#fff',
      fontWeight: 500
    }
  }, "Sara Nabulsi"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'rgba(255,255,255,0.4)'
    }
  }, "Design Dept."))));
}
function Breadcrumb({
  items
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      fontSize: 13,
      color: '#666',
      fontFamily: 'var(--font-sans)'
    }
  }, items.map((it, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: it
  }, i > 0 && /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#B8B8B8'
    }
  }, "/"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: i === items.length - 1 ? '#171717' : '#666',
      fontWeight: i === items.length - 1 ? 600 : 400
    }
  }, it))));
}
function TopBar({
  crumbs,
  title,
  subtitle
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '28px 48px 24px',
      borderBottom: '1px solid #E5E5E5',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("div", null, crumbs && /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement(Breadcrumb, {
    items: crumbs
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 32,
      fontWeight: 600,
      color: '#171717'
    }
  }, title), subtitle && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      color: '#666',
      marginTop: 8,
      maxWidth: 620
    }
  }, subtitle)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "bell",
    size: 20
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      borderRadius: '50%',
      background: '#FFBF00',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 700,
      fontSize: 13
    }
  }, "SM")));
}
function AppShell({
  activeTop,
  activeModule,
  crumbs,
  title,
  subtitle,
  children,
  mobile
}) {
  if (mobile) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-sans)',
        background: '#fff',
        minHeight: '100%'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '18px 20px',
        borderBottom: '1px solid #E5E5E5'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "menu",
      size: 22
    }), /*#__PURE__*/React.createElement("img", {
      src: "../../../assets/logo-black-bg.png",
      alt: "Smart Media",
      style: {
        height: 20,
        background: '#000',
        padding: '4px 8px',
        borderRadius: 6
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        width: 30,
        height: 30,
        borderRadius: '50%',
        background: '#FFBF00',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 700,
        fontSize: 12
      }
    }, "SM")), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '20px 20px 8px'
      }
    }, crumbs && /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: 10
      }
    }, /*#__PURE__*/React.createElement(Breadcrumb, {
      items: crumbs
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 24,
        fontWeight: 600
      }
    }, title), subtitle && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14,
        color: '#666',
        marginTop: 6
      }
    }, subtitle)), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '12px 20px 40px',
        display: 'flex',
        flexDirection: 'column',
        gap: 20
      }
    }, children));
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      minHeight: '100%',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement(StaticSidebar, {
    activeTop: activeTop,
    activeModule: activeModule
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      background: '#fff'
    }
  }, /*#__PURE__*/React.createElement(TopBar, {
    crumbs: crumbs,
    title: title,
    subtitle: subtitle
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '40px 48px 64px',
      display: 'flex',
      flexDirection: 'column',
      gap: 40
    }
  }, children)));
}
function SectionHeader({
  number,
  title
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 12,
      marginBottom: 20,
      paddingBottom: 12,
      borderBottom: '1px solid #E5E5E5'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: '#FFBF00',
      background: '#171717',
      borderRadius: 6,
      padding: '2px 8px'
    }
  }, number), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 22,
      fontWeight: 600,
      color: '#171717'
    }
  }, title));
}
function ModuleCard({
  m
}) {
  const statusMap = {
    completed: 'completed',
    progress: 'progress',
    'not-started': 'not-started'
  };
  const labels = {
    completed: 'Completed',
    progress: 'In Progress',
    'not-started': 'Not Started'
  };
  const dot = {
    completed: '#171717',
    progress: '#FFBF00',
    'not-started': '#B8B8B8'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      border: '1px solid #E5E5E5',
      borderRadius: 12,
      padding: 24,
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 34,
      fontWeight: 700,
      color: '#171717',
      opacity: 0.15
    }
  }, m.n), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 19,
      fontWeight: 600,
      color: '#171717',
      marginTop: -22
    }
  }, m.label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: '#666',
      lineHeight: 1.6
    }
  }, m.desc), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: '#666'
    }
  }, m.sections, " sections"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      fontSize: 13,
      fontWeight: 500,
      color: '#171717'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: '50%',
      background: dot[m.status]
    }
  }), labels[m.status])));
}
function ProcessSteps({
  steps,
  vertical
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: vertical ? 'column' : 'row',
      flexWrap: 'wrap',
      alignItems: vertical ? 'flex-start' : 'center',
      gap: vertical ? 0 : 0
    }
  }, steps.map((s, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: s
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: vertical ? 'row' : 'column',
      alignItems: 'center',
      gap: vertical ? 16 : 10,
      minWidth: vertical ? '100%' : 130
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      borderRadius: '50%',
      background: '#171717',
      color: '#FFBF00',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 700,
      fontSize: 14,
      flexShrink: 0
    }
  }, i + 1), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 500,
      color: '#171717',
      textAlign: vertical ? 'left' : 'center',
      padding: vertical ? '10px 0' : 0
    }
  }, s)), i < steps.length - 1 && (vertical ? /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1,
      height: 20,
      background: '#E5E5E5',
      marginLeft: 18
    }
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 1,
      background: '#E5E5E5',
      minWidth: 24,
      margin: '0 4px 24px'
    }
  })))));
}
function ScreenshotPlaceholder({
  label,
  ratio = '16/9'
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      border: '1.5px dashed #B8B8B8',
      borderRadius: 12,
      background: '#F7F7F7',
      aspectRatio: ratio,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      color: '#666'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "image",
    size: 28,
    color: "#B8B8B8"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13
    }
  }, label, " \u2014 screenshot placeholder"));
}
function ImportantNotes({
  items,
  title = 'Important Notes'
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#171717',
      borderRadius: 12,
      padding: 24,
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "alert-circle",
    size: 18,
    color: "#FFBF00"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      fontWeight: 600,
      color: '#fff'
    }
  }, title)), /*#__PURE__*/React.createElement("ul", {
    style: {
      margin: 0,
      paddingLeft: 20,
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, items.map(it => /*#__PURE__*/React.createElement("li", {
    key: it,
    style: {
      fontSize: 14,
      color: 'rgba(255,255,255,0.8)',
      lineHeight: 1.6
    }
  }, it))));
}
function FolderTree({
  levels
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      flexWrap: 'wrap'
    }
  }, levels.map((l, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: l
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      border: '1px solid #E5E5E5',
      borderRadius: 8,
      padding: '10px 16px',
      background: i === levels.length - 1 ? '#171717' : '#fff'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: i === levels.length - 1 ? 'file' : 'folder',
    size: 16,
    color: i === levels.length - 1 ? '#FFBF00' : '#171717'
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 500,
      color: i === levels.length - 1 ? '#fff' : '#171717'
    }
  }, l)), i < levels.length - 1 && /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-right",
    size: 16,
    color: "#B8B8B8"
  }))));
}
function ResourceCard({
  icon,
  title,
  desc
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      border: '1px solid #E5E5E5',
      borderRadius: 12,
      padding: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 8,
      background: '#F7F7F7',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 20
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 600,
      color: '#171717'
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: '#666',
      marginTop: 2
    }
  }, desc)), /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-up-right",
    size: 16,
    color: "#B8B8B8",
    style: {
      marginLeft: 'auto',
      flexShrink: 0
    }
  }));
}
function FilterChips({
  items,
  active = 0
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, items.map((it, i) => /*#__PURE__*/React.createElement("div", {
    key: it,
    style: {
      fontSize: 13,
      fontWeight: 500,
      padding: '8px 14px',
      borderRadius: 8,
      background: i === active ? '#171717' : '#F7F7F7',
      color: i === active ? '#fff' : '#666',
      border: i === active ? '1px solid #171717' : '1px solid #E5E5E5'
    }
  }, it)));
}
function PrevNextNav({
  prev,
  next
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      borderTop: '1px solid #E5E5E5',
      paddingTop: 24,
      marginTop: 8
    }
  }, prev ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      cursor: 'default'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-left",
    size: 16
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: '#666'
    }
  }, "Previous"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600
    }
  }, prev))) : /*#__PURE__*/React.createElement("div", null), next ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      textAlign: 'right'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: '#666'
    }
  }, "Next"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600
    }
  }, next)), /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-right",
    size: 16
  })) : /*#__PURE__*/React.createElement("div", null));
}
function VideoBlock({
  title,
  note
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#171717',
      borderRadius: 12,
      aspectRatio: '16/9',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 64,
      height: 64,
      borderRadius: '50%',
      background: '#FFBF00',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "play",
    size: 26,
    color: "#000"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 600
    }
  }, title), note && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: '#666'
    }
  }, note));
}
function AuthShell({
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      minHeight: '100%',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      background: '#000',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: 64,
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      right: 80,
      width: 2,
      background: 'linear-gradient(#FFBF00, transparent)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      right: 120,
      width: 2,
      background: 'linear-gradient(transparent, #FFBF00)'
    }
  }), /*#__PURE__*/React.createElement("img", {
    src: "../../../assets/logo-black-bg.png",
    alt: "Smart Media",
    style: {
      height: 34,
      marginBottom: 40
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 40,
      fontWeight: 700,
      color: '#fff',
      lineHeight: 1.2,
      maxWidth: 420
    }
  }, "Design Department", /*#__PURE__*/React.createElement("br", null), "Training Portal"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      color: 'rgba(255,255,255,0.55)',
      marginTop: 20,
      maxWidth: 380
    }
  }, "Systems, tools and workflows for the Smart Media Design Department.")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      background: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 380
    }
  }, children)));
}
Object.assign(window, {
  Icon,
  StaticSidebar,
  TopBar,
  AppShell,
  Breadcrumb,
  SectionHeader,
  ModuleCard,
  ProcessSteps,
  ScreenshotPlaceholder,
  ImportantNotes,
  FolderTree,
  ResourceCard,
  FilterChips,
  PrevNextNav,
  VideoBlock,
  AuthShell
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/training-portal/screens/shared.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.ProgressBar = __ds_scope.ProgressBar;

__ds_ns.StepIndicator = __ds_scope.StepIndicator;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.NavItem = __ds_scope.NavItem;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
