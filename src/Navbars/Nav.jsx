import { Link } from "react-router-dom";


 const Nav = () => {
  return (
    <div>
         <nav className="navbar navbar-expand-lg bg-body-tertiary data-bs-theme=dark" data-bs-theme="dark" >
  <div className="container-fluid ">
    <a className="navbar-brand" href="#"><span className="badge bg-danger">Shopping</span></a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav">
        <li className="nav-item">
          <Link className="nav-link active"  aria-current="page"  to='/home'>Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link active"  to='/product'>Product</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link active" to='/cart'>Cart</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link active" to='/login'>Login</Link>
        </li>
        
      </ul>
    </div>
  </div>
</nav>
    </div>
  )
}
export default Nav;