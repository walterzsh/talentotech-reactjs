import styles from './Footer.module.css';

function Footer() {
  const personas = [
    {
      id: 1,
      nombre: 'Aragorn Elessar',
      cargo: 'Gerente',
      email: 'aragorn@compucraft.com'
    },
    {
      id: 2,
      nombre: 'Bilbo Baggins',
      cargo: 'Vendedor',
      email: 'bilbo@compucraft.com'
    },
    {
      id: 3,
      nombre: 'Gandalf Mithrandir',
      cargo: 'Logística',
      email: 'gandalf@compucraft.com'
    }
  ];

  return (

    <footer className={styles.footer}>
      <div className={styles.empresa}>
        <h3>CompuCraft</h3>
        <p>
          © 2026 - Todos los derechos reservados.
        </p>
      </div>

      <div className={styles.cardsContainer}>
        {personas.map(persona => (

          <div
            key={persona.id}
            className={styles.card}
          >
            <h4>{persona.nombre}</h4>
            <p>{persona.cargo}</p>
            <p>{persona.email}</p>
          </div>

        ))}
      </div>
    </footer>
  );
}

export default Footer;