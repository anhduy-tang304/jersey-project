import { Navigate, useParams } from "react-router-dom";
import CollectionPage from "../components/CollectionPage";
import { COLLECTIONS } from "../config/collections";

function Collection() {
  const { slug } = useParams();
  const collection = COLLECTIONS[slug];

  // Unknown collection slugs redirect home instead of rendering broken UI.
  if (!collection) {
    return <Navigate to="/" replace />;
  }

  return (
    <CollectionPage
      title={collection.title}
      category={collection.slug}
      description={collection.description}
    />
  );
}

export default Collection;
