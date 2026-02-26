import { resources } from "../data";
import ResourceCard from "./ResourceCard";

function ResourceList() {
  return (
    <div>
      <h2>Available Resources</h2>

      {resources.map((resource) => (
        <ResourceCard key={resource.id} resource={resource} />
      ))}
    </div>
  );
}

export default ResourceList;
