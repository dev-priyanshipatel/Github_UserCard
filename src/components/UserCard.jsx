const UserCard = ({
    img,
    name,
    location,
    followers,
    following,
    repo,
    repoUrl
}) => {
  return (
    <div className="usercard-wrapper d-flex flex-column justify-content-center align-items-center p-3 mt-5 rounded-2">
        <img src={img} alt={name} className="img-fluid user-img rounded-2"  />
        <h3 className="text-center text-white my-3">{name}</h3>
        <div className="text-white">
            <i className="ri-map-pin-2-line text-secondary"></i>
            <span className="text-secondary">{location || "NA"}</span>
        </div>
        <div className="d-flex justify-content-between text-center mt-4 text-white w-100 mb-3 px-5">
            <div className="text-center">
                <h4>{followers}</h4>
                <p className="m-0 text-secondary">Followers</p>
            </div>
            <div className="text-center">
                <h4>{following}</h4>
                <p className="m-0 text-secondary">Following</p>
            </div>
            <div className="text-center">
                <h4>{repo}</h4>
                <p className="m-0 text-secondary">Repos</p>
            </div>
        </div>
        <a href={`${repoUrl}?tab=repositories`} target="_blank" className="btn btn-primary mt-3">View Repositories</a>
    </div>
  )
}

export default UserCard