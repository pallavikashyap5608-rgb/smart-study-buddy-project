import "./Navbar.css";

function Navbar({ darkMode,toggleDarkMode}){
    return(
        <nav className="navbar">
            <h1> Smart Study Buddy</h1>
            <button onClick={toggleDarkMode}>
                {darkMode ? "🌞 Light" :"🌙Dark"}
            </button>
        </nav>
    );
}

export default Navbar;