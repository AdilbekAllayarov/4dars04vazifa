import './App.css';

function App() {
  return (
    <div className="App">
      <div> 
        <nav class="navbar navbar-expand-lg bg-body-tertiary d-flex justify-content-between ">
          <div class="container-fluid">
            <a class="navbar-brand" href="#">Start Bootstrap</a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
              <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
              <ul class="navbar-nav">
                <li class="nav-item">
                  <a class="nav-link active" aria-current="page" href="#">Home</a>
                </li>
                <li class="nav-item">
                  <a class="nav-link disabled" aria-disabled="true">About</a>
                </li>
                <li class="nav-item dropdown">
                <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Shop
                </a>
                <ul class="dropdown-menu">
                  <li><a class="dropdown-item" href="#">All Product</a></li>
                  <li><a class="dropdown-item" href="#">Popular Items</a></li>
                  <li class="dropdown-divider"></li>
                  <li><a class="dropdown-item" href="#">New Arrivals</a></li>
                </ul>
              </li>
              </ul>
            </div>
          </div>
          <button type="button" className="btn btn-outline-dark d-flex gap-1 d-none d-lg-flex">Card <span className='btn-outline-dark bg-dark text-white rounded-5 px-1 ' >0</span></button>
        </nav>
      </div>
      <div className='text-center bg-dark text-white bg-opacity-70 landing'>
        <h1>Shop in style</h1>
        <p className='text-opacity-50 text-white'>With this shop hompeage template</p>
      </div>  

      <div className="row product g-4">
        {Array(8).fill().map((_, index) => (
        <div key={index} className="col-sm-6 col-md-4 col-lg-3">
          <div className="card rounded-1 shadow h-100 p-0">
            <img
              src="https://dummyimage.com/450x300/dee2e6/6c757d.jpg"
              className="card-img-top"
              alt="Product"
            />
            <div className="card-body text-center">
              <h5 className="card-title p-3">Fancy Product</h5>
              <p className="card-text">$40.00 - $80.00</p>
              <div className="d-flex justify-content-center p-3">
                <a href="#" className="btn btn-outline-dark">
                  Add to Cart
                </a>
              </div>
            </div>
          </div>
        </div>
          ))}
        </div>
        <footer className='text-center bg-dark text-white p-5 mt-5'>Copyright © Your Website 2023</footer>
    </div>
  );
}

export default App;
