// Sidebar.jsx
import { BarChart2, ShoppingBag, Users, ShoppingCart, Settings, Menu, LogOut } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Sidebar.css";

export default function Sidebar({ quantidadeAgendamentos }) {
  const [isOpen, setIsOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  const SIDEBAR_ITEMS = [
    
    { name: "Agendamentos", icon: ShoppingBag, color: "#8B5CF6", href: "/admin/agendamentos", badge: quantidadeAgendamentos },
    { name: "Clientes", icon: Users, color: "#EC4899", href: "/admin/clientes" },
    { name: "Serviços", icon: ShoppingCart, color: "#F59E0B", href: "/admin/servicos" },
    { name: "Configurações", icon: Settings, color: "#3B82F6", href: "/admin/configuracoes" },
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('isAuthenticated');
    navigate('/login');
  };

  return (
    <motion.div
      className="sidebar-container"
      animate={{ width: isOpen ? 260 : 80 }}
    >
      <div className="sidebar">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(!isOpen)}
          className="sidebar-toggle"
        >
          <Menu size={24} color="#fff" />
        </motion.button>

        <nav className="sidebar-nav">
          {SIDEBAR_ITEMS.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link key={item.href} to={item.href} className="sidebar-link">
                <motion.div
                  className={`sidebar-item ${isActive ? "active" : ""}`}
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.15)" }}
                >
                  <item.icon size={24} style={{ color: item.color }} />
                  <AnimatePresence>
                    {isOpen && (
                      <motion.span
                        className="sidebar-item-text"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.2 }}
                      >
                        {item.name}
                        {item.badge > 0 && (
                          <span className="sidebar-badge">{item.badge}</span>
                        )}
                      </motion.span>
                    )}
                  </AnimatePresence>
                  {isActive && <div className="sidebar-active-indicator"></div>}
                </motion.div>
              </Link>
            );
          })}
          
          {/* Logout Button */}
          <motion.div
            className="sidebar-item logout-item"
            whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.15)" }}
            onClick={handleLogout}
            style={{ cursor: 'pointer', marginTop: 'auto' }}
          >
            <LogOut size={24} style={{ color: "#EF4444" }} />
            <AnimatePresence>
              {isOpen && (
                <motion.span
                  className="sidebar-item-text"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  Sair
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>
        </nav>
      </div>
    </motion.div>
  );
}
