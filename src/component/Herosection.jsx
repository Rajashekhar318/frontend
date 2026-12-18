import { useState } from "react";
import { registerUser } from "../services/api";

const Herosection = ({ onRegister }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [terms, setTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevents page reload
    setError("");

    if (!terms) {
      setError("Please accept the terms and conditions.");
      return;
    }

    setLoading(true);
    try {
      const data = await registerUser({ name, email, password, dob, gender });
      const source =
        data?.user ??
        data?.data ??
        (data && typeof data === "object" && !Array.isArray(data) ? data : {});

      const registeredUser = {
        name,
        email,
        dob,
        gender,
        ...source,
      };
      delete registeredUser.password;
      delete registeredUser.token;
      delete registeredUser.accessToken;

      const token =
        data?.token ?? data?.accessToken ?? source?.token ?? source?.accessToken ?? null;

      onRegister?.(registeredUser, token);
    } catch (err) {
      setError(err.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <form
        onSubmit={handleSubmit}
        className="p-5 rounded-4xl border-2 w-96 m-auto mt-40 space-y-3"
      >
        <div>
          <h2 className="flex justify-center text-green-800 font-bold text-2xl">
            Student Registration
          </h2>
        </div>

        <div className="flex flex-col">
          <label>Name:</label>
          <input
            type="text"
            value={name}
            placeholder="Enter name"
            className="border-2 rounded-2xl p-1"
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="flex flex-col">
          <label>Email:</label>
          <input
            type="email"
            value={email}
            placeholder="Enter email"
            className="border-2 rounded-2xl p-1"
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="flex flex-col">
          <label>Password:</label>
          <input
            type="password"
            value={password}
            placeholder="Enter password"
            className="border-2 rounded-2xl p-1"
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div className="flex flex-col">
          <label>DOB:</label>
          <input
            type="date"
            value={dob}
            className="border-2 rounded-2xl p-1"
            onChange={(e) => setDob(e.target.value)}
            required
          />
        </div>

        <div className="space-x-4">
          <label>
            <input
              type="radio"
              name="gender"
              value="male"
              checked={gender === "male"}
              onChange={(e) => setGender(e.target.value)}
              className="mr-1"
            />
            Male
          </label>

          <label>
            <input
              type="radio"
              name="gender"
              value="female"
              checked={gender === "female"}
              onChange={(e) => setGender(e.target.value)}
              className="mr-1"
            />
            Female
          </label>
        </div>

        <div>
          <input
            type="checkbox"
            id="terms"
            checked={terms}
            onChange={(e) => setTerms(e.target.checked)}
          />
          <label htmlFor="terms" className="ml-1">
            Terms and conditions are applied!
          </label>
        </div>

        {error && (
          <p className="text-red-600 text-sm text-center">{error}</p>
        )}

        <div className="flex justify-center">
          <button
            type="submit"
            disabled={loading}
            className="border-2 p-2 m-5 bg-green-600 text-white text-xl rounded-4xl hover:bg-green-800 disabled:opacity-50"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </div>
      </form>
    </main>
  );
};

export default Herosection;