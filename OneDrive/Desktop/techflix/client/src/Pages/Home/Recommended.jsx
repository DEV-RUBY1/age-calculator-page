import MovieCard from "../../components/MovieCard";
import Loading from "../../utils/Loading";

const Recommended = ({data, error, loading, updateUI}) => {
  if (loading) {
    return <Loading message="Fetching Movies..." />;
  }
  if (error) {
    return (
      <p className="text-3xl text-white">{error}: Please try again later</p>
    );
  }
  return (
    <div className="grid grid-cols-4 md:grid-cols-3 sm:grid-cols-2">
      {data.map((movie) =>{ 
          return <MovieCard key={movie._id} movie={movie} updateUI={updateUI}/>;
      })}
    </div>
  );
};
export default Recommended