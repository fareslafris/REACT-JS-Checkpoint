// Importation des dépendances principales de React et de Bootstrap
import React from 'react';

// Importation du fichier CSS de Bootstrap pour les styles globaux
import 'bootstrap/dist/css/bootstrap.min.css';

// Importation de composants spécifiques de React-Bootstrap
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import Card from 'react-bootstrap/Card';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Nav from 'react-bootstrap/Nav';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form'; 
// Importation du fichier de styles personnalisés
import './App.css';


// Définition du composant principal App
function App() {
  return (
    <div className="App">
      {/* ------------------ BARRE DE NAVIGATION ------------------ */}
      <div>
        {/* Navbar Bootstrap avec menu déroulant */}
        <Navbar expand="lg" className="bg-body-tertiary">
          <Container>
            {/* Nom / logo de la marque */}
            <Navbar.Brand href="#home">outdoors</Navbar.Brand>

            {/* Bouton hamburger (visible sur mobile) */}
            <Navbar.Toggle aria-controls="basic-navbar-nav" />

            {/* Menu principal (liens + dropdown) */}
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link href="#home">Home</Nav.Link>
                <Nav.Link href="#link">Link</Nav.Link>

                {/* Menu déroulant */}
                <NavDropdown title="Dropdown" id="basic-nav-dropdown">
                  <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
                  <NavDropdown.Item href="#action/3.2">
                    Another action
                  </NavDropdown.Item>
                  <NavDropdown.Item href="#action/3.3">
                    Something
                  </NavDropdown.Item>
                  <NavDropdown.Divider />
                  <NavDropdown.Item href="#action/3.4">
                    Separated link
                  </NavDropdown.Item>
                </NavDropdown>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>
      </div>

      {/* ------------------  EN-TÊTE ------------------ */}
      <header className="text-center my-4">
        <h1>Bienvenue</h1>
        <p>Voici quelques cartes d'exemple :</p>
      </header>

      {/* ------------------ SECTION CARTES ------------------ */}
      {/* Conteneur pour les 3 cartes, stylisé via App.css */}
      <div className="cards-container">
        {/* Carte 1 : Cap Negro */}
        <Card style={{ width: '18rem' }}>
          <Card.Img
            variant="top"
            src="https://plus.unsplash.com/premium_photo-1759749012479-97b2589dcc89?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzOXx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=60&w=600"
          />
          <Card.Body>
            <Card.Title>cap negro</Card.Title>
            <Card.Text>
              est un cap situé au nord-ouest de la Tunisie, près du barrage de
              Sidi El Barrak et à environ 25 kilomètres au nord-est de Tabarka.
            </Card.Text>
            <Button variant="primary">Go somewhere</Button>
          </Card.Body>
        </Card>

        {/* Carte 2 : Bni Mtir */}
        <Card style={{ width: '18rem' }}>
          <Card.Img
            variant="top"
            src="https://plus.unsplash.com/premium_photo-1757260019141-458516170c6c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMXx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=60&w=600"
          />
          <Card.Body>
            <Card.Title>bni mtir</Card.Title>
            <Card.Text>
              est un village du Nord-Ouest de la Tunisie situé dans la région
              montagneuse de Kroumirie à quelques kilomètres d'Aïn Draham.
            </Card.Text>
            <Button variant="primary">Go somewhere</Button>
          </Card.Body>
        </Card>

        {/* Carte 3 : Oued Zen */}
        <Card style={{ width: '18rem' }}>
          <Card.Img
            variant="top"
            src="https://plus.unsplash.com/premium_photo-1671643642897-04c9917dc28b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw5fHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=600"
          />
          <Card.Body>
            <Card.Title>oued ZEN</Card.Title>
            <Card.Text>
              est un parc national tunisien situé dans la délégation d'Aïn
              Draham, à environ 200 kilomètres à l'ouest de Tunis et à une
              cinquantaine de kilomètres à l'ouest de Jendouba.
            </Card.Text>
            <Button variant="primary">Go somewhere</Button>
          </Card.Body>
        </Card>
      </div> 
      
            {/* ------------------ FORMULAIRE ------------------ */}
            
             <Form className='mt-5 mb-5'>
      <Form.Group className="mb-3" controlId="formEmail">
        <Form.Label>Adresse e-mail</Form.Label>
        <Form.Control type="email" placeholder="nom@example.com" required />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formMessage">
        <Form.Label>Votre message</Form.Label>
        <Form.Control as="textarea" rows={3} placeholder="Écrivez votre message ici..." required />
      </Form.Group>

      <div className="text-center">
        <Button variant="primary" type="submit">
          Envoyer
        </Button>
      </div>
    </Form>

      {/* ------------------ PIED DE PAGE ------------------ */}
      <div className="text-center">
        {/* Exemple d'utilisation d'un composant Card pour le footer */}
        <Card.Header>Featured</Card.Header>
        <Card.Body>
          <Card.Title>Special title treatment</Card.Title>
          <Card.Text>
            With supporting text below as a natural lead-in to additional
            content.
          </Card.Text>
          <Button variant="primary">Go somewhere</Button>
        </Card.Body>
        <Card.Footer className="text-muted">2 days ago</Card.Footer>
      </div>
    </div>
  );
}

// Exportation du composant pour qu’il soit utilisé ailleurs dans le projet
export default App;
