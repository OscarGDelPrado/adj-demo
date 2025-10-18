import TestController from "./modules/test/test.controller"

function App() {

  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">ADJ-Demo</a>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav ">
              <li className="nav-item">
                <a className="nav-link active" href="/">Home</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

    <div className="container mt-5">
      <h2>Inicio</h2>
      <hr />
      <button onClick={() => TestController.callToAPI()} className="btn btn-success" >Llamar a API</button>
    </div>
    </>
  )
}

export default App
