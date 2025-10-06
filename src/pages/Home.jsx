
import { FaMapMarkedAlt, FaClock, FaUsers } from "react-icons/fa";
import { MdOutlineDirectionsBus } from "react-icons/md";
import AppLayout from "../layouts/Applayout";

const Home = () => {
  return (

    <AppLayout>


      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-20 bg-gradient-to-r from-cura-500 to-cura-700 text-white">
        <h1 className="text-5xl font-extrabold mb-4">
          Smarter Bus ETA Prediction
        </h1>
        <p className="max-w-2xl text-lg mb-6">
          Leveraging real-time GPS data and historical trends to predict bus
          arrival times with higher accuracy — making city transport reliable,
          fast, and commuter-friendly.
        </p>
        <a
          href="/signup"
          className="bg-cura-500 text-black font-semibold px-6 py-3 rounded-lg shadow-lg hover:bg-cura-400 transition"
        >
          Get Started
        </a>
      </section>

      {/* Features Section */}
      <section className="py-16 px-8 bg-white flex flex-col items-center">
        <h2 className="text-3xl font-bold text-cura-700 mb-12">
          Key Features
        </h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl">
          <div className="bg-cura-100 p-6 rounded-2xl shadow-md hover:shadow-lg transition">
            <FaMapMarkedAlt className="text-cura-600 text-4xl mb-4" />
            <h3 className="text-xl font-semibold text-cura-800 mb-2">
              Real-Time Tracking
            </h3>
            <p className="text-cura-700">
              Get live locations of buses with route visualization on an
              interactive map.
            </p>
          </div>
          <div className="bg-cura-100 p-6 rounded-2xl shadow-md hover:shadow-lg transition">
            <FaClock className="text-cura-600 text-4xl mb-4" />
            <h3 className="text-xl font-semibold text-cura-800 mb-2">
              Accurate ETA Prediction
            </h3>
            <p className="text-cura-700">
              Predict bus arrivals using GPS + historical data with high
              accuracy.
            </p>
          </div>
          <div className="bg-cura-100 p-6 rounded-2xl shadow-md hover:shadow-lg transition">
            <FaUsers className="text-cura-600 text-4xl mb-4" />
            <h3 className="text-xl font-semibold text-cura-800 mb-2">
              Commuter-Friendly
            </h3>
            <p className="text-cura-700">
              Reduce waiting times and improve trust in public transportation.
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-8 bg-cura-50 flex flex-col items-center text-center">
        <h2 className="text-3xl font-bold text-cura-700 mb-6">About Us</h2>
        <p className="max-w-3xl text-cura-800 leading-relaxed mb-8">
          We are a passionate team of developers and innovators, dedicated to
          transforming public transportation systems. Our mission is to empower
          commuters with reliable information, reduce delays, and encourage
          smarter urban mobility through technology-driven solutions.
        </p>

        {/* Developers Card Section */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-5xl">
          {["Developer 1", "Developer 2", "Developer 3"].map((dev, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-xl shadow-md border border-cura-100 hover:shadow-lg transition"
            >
              <MdOutlineDirectionsBus className="text-cura-600 text-5xl mb-4 mx-auto" />
              <h3 className="text-xl font-semibold text-cura-800">{dev}</h3>
              <p className="text-cura-700 text-sm mt-2">
                Full Stack Developer & Data Enthusiast
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}

    </AppLayout>

  );
};

export default Home;
