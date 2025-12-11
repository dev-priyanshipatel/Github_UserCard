const Searchbox = ({fetchUserData}) => {
  return (
    <div className="search-bar d-flex justify-content-center p-3">
        <input
        type="text"
        className="form-control search-input me-2 rounded-2"
        placeholder="Search GitHub username..."
        id="input-user"
        />

      <button onClick={fetchUserData} className="btn text-white search-btn bg-color">
        Search
      </button>
    </div>
  )
}

export default Searchbox