import resources from "../data/resources";
import ResourceCard from "../components/ResourceCard";

function Dashboard() {
  return (
    <div className="container">
      <h2>Available Resources</h2>

      <div className="grid">
        {resources.map((res) => (
          <ResourceCard key={res.id} resource={res} />
        ))}
      </div>
    </div>
  );
}

export default Dashboard;