import { createContext, useContext, useState } from "react";

const NotificationContext = createContext();
export const useNotification = () => useContext(NotificationContext);

export const NotificationProvider = ({ children }) => {
  const [messages, setMessages] = useState([]);

  // ✅ Add type support (success / error)
  const addNotification = (msg, type = "success") => {
    const id = Date.now();

    setMessages((prev) => [...prev, { id, msg, type }]);

    setTimeout(() => {
      setMessages((prev) => prev.filter((m) => m.id !== id));
    }, 3000);
  };

  return (
    <NotificationContext.Provider value={{ addNotification }}>
      {children}

      {/* ✅ MODERN NOTIFICATION UI */}
      <div className="notifications">
        {messages.map((m) => (
          <div key={m.id} className={`toast ${m.type}`}>
            {m.msg}
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  );
};