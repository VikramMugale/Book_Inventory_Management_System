import BookTable from "../components/BookTable";

const Home = () => {
  return (
    <div className="page full-width">
      <h1 style={{ 
        color: "#1e40af", 
        marginBottom: "20px",
        fontWeight: "600"
      }}>
        📚 Book Inventory Dashboard
      </h1>
      <BookTable />
    </div>
  );
};

export default Home;
