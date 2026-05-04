import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  Package, 
  Users, 
  FileText, 
  LogOut, 
  Wrench, 
  ArrowRightLeft,
  AlertTriangle
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  const { user, logout } = useAuth();

  if (!user) return null;

  const adminLinks = [
    { to: '/admin/dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { to: '/admin/equipment', icon: <Package size={20} />, label: 'Manage Equipment' },
    { to: '/admin/users', icon: <Users size={20} />, label: 'Manage Users' },
    { to: '/admin/damage', icon: <Wrench size={20} />, label: 'Damage Reports' },
    { to: '/admin/logs', icon: <FileText size={20} />, label: 'Activity Logs' },
  ];

  const staffLinks = [
    { to: '/staff/dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { to: '/admin/equipment', icon: <Package size={20} />, label: 'Manage Equipment' },
    { to: '/staff/issue', icon: <ArrowRightLeft size={20} />, label: 'Issue / Return' },
    { to: '/staff/damage', icon: <Wrench size={20} />, label: 'Review Damage' },
    { to: '/staff/report', icon: <AlertTriangle size={20} />, label: 'Report Damage' },
  ];

  const studentLinks = [
    { to: '/student/dashboard', icon: <LayoutDashboard size={20} />, label: 'My Items' },
    { to: '/student/report', icon: <AlertTriangle size={20} />, label: 'Report Damage' },
  ];

  const links = user.role === 'admin' ? adminLinks 
              : user.role === 'staff' ? staffLinks 
              : studentLinks;

  return (
    <div className="sidebar glass-panel">
      <div className="sidebar-header">
        <h2 className="brand-logo">LabSys</h2>
        <div className="user-badge badge badge-info">{user.role}</div>
      </div>
      
      <div className="user-info">
        <p className="user-name">{user.name}</p>
        <p className="user-email">{user.email}</p>
      </div>

      <nav className="sidebar-nav">
        {links.map((link) => (
          <NavLink 
            key={link.to} 
            to={link.to} 
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            {link.icon}
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="btn btn-secondary w-full" onClick={logout}>
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
