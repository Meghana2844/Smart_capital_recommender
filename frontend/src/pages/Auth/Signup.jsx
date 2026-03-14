import Navbar from "../../components/Navbar";

const Signup = () => {
  return (
    <>
      <Navbar />
      <div className="container">
        <h2>Signup</h2>
        <form>
          <input type="text" placeholder="Name" required />
          <input placeholder="Email" required />
          <input type="password" placeholder="Password" required />
          <button type="submit">Signup</button>
        </form>
      </div>
    </>
  );
};

export default Signup;