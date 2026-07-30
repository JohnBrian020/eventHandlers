import "./App.css";

const Clickable = ({ onClick }) => <button onClick={onClick}>Click Me</button>;

function MultiButton() {
  const handleClick = (n) => console.log(`Button ${n} was clicked`);

  return (
    <div>
      <h2>Multiple Buttons</h2>
      {[1, 2, 3].map((n) => (
        <button key={n} onClick={() => handleClick(n)}>
          Btn {n}
        </button>
      ))}
    </div>
  );
}

function ChangeItUp() {
  const handleChange = (e) => console.log(`${e.target.name}: ${e.target.value}`);

  return (
    <div>
      <h2>Search & Filter</h2>
      <input type="text" name="Search" placeholder="Enter search term..." onChange={handleChange} />
      <select name="Filter" onChange={handleChange}>
        <option value="">Select a filter...</option>
        <option value="Completed">Completed</option>
        <option value="Incomplete">Incomplete</option>
      </select>
    </div>
  );
}

function Login() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const { username, password } = e.target;
    console.log(`Username: ${username.value}\nPassword: ${password.value}\n\nForm submitted successfully!`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login Form</h2>
      <input type="text" name="username" placeholder="Enter username..." required />
      <input type="password" name="password" placeholder="Enter password..." required />
      <button type="submit">Login</button>
    </form>
  );
}

function App() {
  return (
    <div className="App">
      <h1>React Event Handlers Demo</h1>
      <Clickable onClick={() => console.log("Button Clicked!")} />
      <hr />
      <MultiButton />
      <hr />
      <ChangeItUp />
      <hr />
      <Login />
    </div>
  );
}

export default App;