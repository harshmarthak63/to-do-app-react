import { useState, useRef } from "react";

const ANIMATION_DELAYS = {
  REMOVE_TODO: 350,
  FOCUS_INPUT: 150,
};

const DEFAULT_TODO = { text: "Try the new To-Do app 🚀", done: false };

const AnimatedBackground = () => (
  <div className="absolute inset-0 overflow-hidden">
    <div className="absolute -top-40 -right-40 w-60 h-60 sm:w-80 sm:h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob" />
    <div className="absolute -bottom-40 -left-40 w-60 h-60 sm:w-80 sm:h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000" />
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 sm:w-80 sm:h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000" />
  </div>
);

const IconClipboard = ({ className = "w-6 h-6" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
  </svg>
);

const IconUser = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const IconLock = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  </svg>
);

const IconPlus = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
  </svg>
);

const IconCheck = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
  </svg>
);

const IconX = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const IconLogout = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
  </svg>
);

const IconCheckCircle = ({ className = "w-10 h-10" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const AnimatedTodoApp = () => {
  const [user, setUser] = useState(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [authMode, setAuthMode] = useState("login");
  const [authError, setAuthError] = useState("");

  const [users, setUsers] = useState([]);

  const [todos, setTodos] = useState([DEFAULT_TODO]);
  const [input, setInput] = useState("");
  const inputRef = useRef(null);

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setAuthError("Please enter username and password.");
      return;
    }

    if (authMode === "login") {
      const foundUser = users.find(
        (u) => u.username === username && u.password === password
      );
      if (foundUser) {
        setUser(foundUser.username);
        setTodos(foundUser.todos || []);
        setAuthError("");
      } else {
        setAuthError("Invalid credentials.");
      }
    } else {
      if (users.some((u) => u.username === username)) {
        setAuthError("Username already taken.");
      } else {
        const newUser = { username, password, todos: [] };
        setUsers([...users, newUser]);
        setUser(username);
        setTodos([]);
        setAuthError("");
      }
    }
    setUsername("");
    setPassword("");
  };

  const handleLogout = () => {
    setUsers((prevUsers) =>
      prevUsers.map((u) =>
        u.username === user ? { ...u, todos } : u
      )
    );
    setUser(null);
    setAuthMode("login");
    setAuthError("");
    setTodos([DEFAULT_TODO]);
  };

  const switchAuthMode = (mode) => {
    setAuthMode(mode);
    setAuthError("");
  };

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (input.trim() !== "") {
      setTodos([
        { text: input, done: false, added: true, id: Date.now() },
        ...todos.map((todo) => ({ ...todo, added: false })),
      ]);
      setInput("");
      setTimeout(() => {
        inputRef.current?.focus();
      }, ANIMATION_DELAYS.FOCUS_INPUT);
    }
  };

  const handleToggleTodo = (idx) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo, i) =>
        i === idx ? { ...todo, done: !todo.done } : todo
      )
    );
  };

  const handleRemoveTodo = (idx) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo, i) =>
        i === idx ? { ...todo, removing: true } : todo
      )
    );
    setTimeout(() => {
      setTodos((prevTodos) => prevTodos.filter((_, i) => i !== idx));
    }, ANIMATION_DELAYS.REMOVE_TODO);
  };

  const remainingCount = todos.filter((t) => !t.done).length;
  const completedCount = todos.filter((t) => t.done).length;

  if (!user) {
    return (
      <div className="fixed inset-0 h-full w-full bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 flex flex-col items-center justify-center px-3 sm:px-4 py-4 sm:py-6 overflow-hidden">
        <AnimatedBackground />
        
        <div className="w-full max-w-md p-4 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl shadow-2xl bg-white/10 backdrop-blur-xl border border-white/20 flex flex-col gap-4 sm:gap-6 animate-fadeIn relative z-10 mx-auto">
          <div className="text-center mb-2">
            <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl sm:rounded-2xl mb-3 sm:mb-4 shadow-lg animate-bounceIn">
              <IconClipboard className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-200 to-pink-200 bg-clip-text text-transparent mb-2">
              {authMode === "login" ? "Welcome Back" : "Get Started"}
            </h1>
            <p className="text-purple-200/80 text-xs sm:text-sm mt-1">
              {authMode === "login" ? "Sign in to continue" : "Create your account"}
            </p>
          </div>
          
          <form onSubmit={handleAuthSubmit} className="flex flex-col gap-3 sm:gap-4 animate-fadeInDown">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <IconUser className="h-4 w-4 sm:h-5 sm:w-5 text-purple-300" />
              </div>
              <input
                className="w-full bg-white/20 border border-white/30 rounded-lg sm:rounded-xl px-4 py-2.5 sm:py-3 pl-9 sm:pl-10 text-sm sm:text-base text-white placeholder-purple-200/60 focus:ring-2 focus:ring-purple-400 focus:border-transparent outline-none transition-all duration-300 backdrop-blur-sm"
                placeholder="Username"
                value={username}
                autoFocus
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <IconLock className="h-4 w-4 sm:h-5 sm:w-5 text-purple-300" />
              </div>
              <input
                className="w-full bg-white/20 border border-white/30 rounded-lg sm:rounded-xl px-4 py-2.5 sm:py-3 pl-9 sm:pl-10 text-sm sm:text-base text-white placeholder-purple-200/60 focus:ring-2 focus:ring-purple-400 focus:border-transparent outline-none transition-all duration-300 backdrop-blur-sm"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            
            {authError && (
              <div className="bg-red-500/20 border border-red-400/50 text-red-200 text-xs sm:text-sm text-center py-2 px-3 sm:px-4 rounded-lg animate-fadeInDown backdrop-blur-sm">
                {authError}
              </div>
            )}
            
            <button
              type="submit"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 transition-all duration-300 text-white font-semibold px-6 py-2.5 sm:py-3 rounded-lg sm:rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] animate-fadeInUp transform text-sm sm:text-base min-h-[44px]"
            >
              {authMode === "login" ? "Log In" : "Sign Up"}
            </button>
          </form>
          
          <div className="text-xs sm:text-sm text-purple-200/80 text-center">
            {authMode === "login" ? (
              <>
                Don't have an account?{" "}
                <button
                  className="text-pink-300 hover:text-pink-200 font-semibold underline underline-offset-2 transition-colors min-h-[44px]"
                  onClick={() => switchAuthMode("signup")}
                >
                  Sign Up
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button
                  className="text-pink-300 hover:text-pink-200 font-semibold underline underline-offset-2 transition-colors min-h-[44px]"
                  onClick={() => switchAuthMode("login")}
                >
                  Log In
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 h-full w-full bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 flex flex-col items-center justify-center px-2 sm:px-4 py-2 sm:py-4 overflow-hidden">
      <AnimatedBackground />

      <div className="w-full max-w-2xl h-full max-h-[calc(100vh-1rem)] sm:max-h-[calc(100vh-2rem)] p-3 sm:p-4 md:p-6 rounded-lg sm:rounded-xl md:rounded-2xl shadow-2xl bg-white/10 backdrop-blur-xl border border-white/20 flex flex-col gap-2 sm:gap-3 md:gap-4 animate-fadeIn relative z-10 overflow-hidden mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between flex-shrink-0 gap-2 sm:gap-0">
          <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
            <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded-lg sm:rounded-xl shadow-lg flex-shrink-0">
              <IconClipboard className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <div className="min-w-0 flex-1 sm:flex-none">
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-200 to-pink-200 bg-clip-text text-transparent truncate">
                My Tasks
              </h1>
              <p className="text-purple-200/70 text-xs sm:text-sm truncate">
                Welcome back, <span className="font-semibold text-purple-200">{user}</span>
              </p>
            </div>
          </div>
          <button
            className="flex items-center gap-1.5 sm:gap-2 bg-red-500/20 hover:bg-red-500/30 border border-red-400/50 text-red-200 rounded-lg sm:rounded-xl px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium transition-all duration-300 hover:scale-105 active:scale-95 backdrop-blur-sm min-h-[44px] w-full sm:w-auto justify-center sm:justify-start"
            onClick={handleLogout}
            aria-label="Logout"
          >
            <IconLogout className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>Log Out</span>
          </button>
        </div>

        <form onSubmit={handleAddTodo} className="flex flex-col sm:flex-row gap-2 sm:gap-3 items-stretch sm:items-center animate-fadeInDown flex-shrink-0">
          <div className="flex-1 relative">
            <div className="absolute inset-y-0 left-0 pl-3 sm:pl-4 flex items-center pointer-events-none">
              <IconPlus className="h-4 w-4 sm:h-5 sm:w-5 text-purple-300" />
            </div>
            <input
              ref={inputRef}
              className="w-full bg-white/20 border border-white/30 rounded-lg sm:rounded-xl px-3 sm:px-4 py-2 sm:py-2.5 md:py-3 pl-9 sm:pl-10 md:pl-12 text-sm sm:text-base text-white placeholder-purple-200/60 focus:ring-2 focus:ring-purple-400 focus:border-transparent outline-none transition-all duration-300 backdrop-blur-sm"
              placeholder="What needs to be done?"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              aria-label="New todo"
            />
          </div>
          <button
            type="submit"
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 transition-all duration-300 text-white font-semibold px-4 sm:px-6 py-2 sm:py-2.5 md:py-3 rounded-lg sm:rounded-xl shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 flex items-center justify-center gap-1.5 sm:gap-2 text-sm sm:text-base min-h-[44px]"
          >
            <IconPlus className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>Add</span>
          </button>
        </form>

        <div className="flex flex-col gap-2 sm:gap-3 flex-1 min-h-0 overflow-y-auto pr-1 sm:pr-2 custom-scrollbar">
          {todos.length === 0 && (
            <div className="text-center py-8 sm:py-12 animate-fadeInDown">
              <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-purple-500/20 rounded-full mb-3 sm:mb-4">
                <IconCheckCircle className="w-8 h-8 sm:w-10 sm:h-10 text-purple-300" />
              </div>
              <p className="text-purple-200/80 text-base sm:text-lg font-medium mb-1">You're all done! 🎉</p>
              <p className="text-purple-200/60 text-xs sm:text-sm">Add a new task to get started</p>
            </div>
          )}
          {todos.map((todo, idx) => (
            <div
              key={todo.id || `${todo.text}-${idx}`}
              className={`group flex items-center gap-2 sm:gap-3 px-3 sm:px-4 md:px-5 py-3 sm:py-4 rounded-lg sm:rounded-xl shadow-lg transition-all duration-300 border backdrop-blur-sm ${
                todo.done
                  ? "bg-green-500/20 border-green-400/30 opacity-75"
                  : "bg-white/10 border-white/20 hover:bg-white/15 active:bg-white/15 sm:hover:bg-white/15"
              } ${todo.added ? "animate-bounceIn" : ""} ${
                todo.removing ? "animate-fadeOutLeft" : "animate-fadeInRight"
              }`}
            >
              <button
                className={`flex-shrink-0 transition-all duration-200 focus:outline-none rounded-lg sm:rounded-xl p-1.5 sm:p-2 min-w-[44px] min-h-[44px] flex items-center justify-center ${
                  todo.done
                    ? "bg-gradient-to-br from-green-400 to-emerald-500 text-white shadow-lg scale-110"
                    : "bg-white/20 text-purple-300 hover:bg-white/30 active:bg-white/30 border border-white/30"
                }`}
                aria-label={todo.done ? "Mark as not done" : "Mark as done"}
                onClick={() => handleToggleTodo(idx)}
              >
                {todo.done ? (
                  <IconCheck className="w-4 h-4 sm:w-5 sm:h-5" />
                ) : (
                  <IconPlus className="w-4 h-4 sm:w-5 sm:h-5" />
                )}
              </button>
              <span
                className={`flex-1 transition-all duration-300 select-text text-sm sm:text-base min-w-0 break-words ${
                  todo.done ? "line-through text-green-200/70" : "text-white"
                }`}
              >
                {todo.text}
              </span>
              <button
                className="opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-200 text-red-300 hover:text-white hover:bg-red-500/50 active:bg-red-500/50 rounded-lg p-2 flex-shrink-0 min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="Remove todo"
                onClick={() => handleRemoveTodo(idx)}
              >
                <IconX className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1 sm:gap-0 pt-2 sm:pt-3 border-t border-white/20 flex-shrink-0">
          <div className="flex items-center gap-1.5 sm:gap-2 text-purple-200/80 text-xs sm:text-sm">
            <IconClipboard className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
            <span className="font-semibold">{remainingCount}</span>
            <span>task{remainingCount !== 1 ? "s" : ""} remaining</span>
          </div>
          {completedCount > 0 && (
            <div className="text-purple-200/60 text-xs">
              <span className="text-green-300/80">{completedCount} completed</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AnimatedTodoApp;
