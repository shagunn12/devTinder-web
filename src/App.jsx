function App() {
  return (
    <>
      <div className="navbar bg-gray-900 text-white shadow-sm h-10">
        <img
          className="size-14"
          src="https://static.vecteezy.com/system/resources/previews/028/711/707/non_2x/user-exchange-glyph-icon-two-people-or-replacement-person-in-connect-arrow-communication-circle-trade-personnel-change-staff-updating-logo-illustration-design-on-white-background-eps-10-vector.jpg"
        ></img>
        <div className="flex-1">
          <a className="btn btn-ghost text-xl text-white">DevTinder</a>
        </div>
        <div className="flex gap-2 mx-4">
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            >
              <div className="w-10 rounded-full">
                <img
                  alt="Tailwind CSS Navbar component"
                  src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                />
              </div>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <a className="justify-between">
                  Profile
                  <span className="badge">New</span>
                </a>
              </li>
              <li>
                <a>Settings</a>
              </li>
              <li>
                <a>Logout</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <h1 className="text-3xl font-bold underline">Hello World!</h1>
    </>
  );
}

export default App;
