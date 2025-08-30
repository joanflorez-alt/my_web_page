import './App.css';

function App() {
  return (
    <div className="container">
      {/* Encabezado */}
      <header className="header">
        <h1>FASE 1: Análisis de requerimientos para desarrollo web</h1>
        <h2>JOAN MANUEL FLÓREZ VÁSQUEZ</h2>
        <p><strong>Tutor:</strong> AMPARO OLAYA</p>
        <p><strong>FRAMEWORK PARA EL DESARROLLO WEB</strong></p>
        <p><strong>Grupo:</strong> 202047928_11</p>
        <p>
          Universidad Nacional Abierta y a Distancia - UNAD <br />
          Escuela de Ciencias Básicas, Tecnología e Ingeniería <br />
          Tecnología en Desarrollo de Software <br />
          2025
        </p>
      </header>

      {/* Contenido principal */}
      <main>
        {/* Análisis del problema */}
        <section>
          <h2>Análisis del problema formulado (Paso 4)</h2>
          <p>
            Para el análisis del problema propuesto en el curso se identifican requerimientos, actores involucrados (stakeholders) e información a registrar:
          </p>

          <h3>Requerimientos</h3>
          <h4>Funcionales:</h4>
          <ul>
            <li>Historia, trayectoria y reconocimientos.</li>
            <li>Servicios que ofrece la compañía.</li>
            <li>Perfiles de los abogados.</li>
            <li>Ubicación.</li>
            <li>Formulario de contacto.</li>
            <li>Registro de profesionales interesados en trabajar con la compañía.</li>
            <li>Carga de documentos de profesionales registrados.</li>
            <li>Validación, aceptación o rechazo de la hoja de vida.</li>
            <li>Registro de clientes.</li>
            <li>Categorización de procesos legales.</li>
            <li>Asignación de casos de los profesionales.</li>
            <li>Autenticación de usuarios.</li>
            <li>Protección de datos.</li>
          </ul>

          <h4>No funcionales:</h4>
          <ul>
            <li>Alta disponibilidad.</li>
            <li>Escalabilidad.</li>
            <li>Interfaz responsive.</li>
            <li>Encriptación de datos sensibles.</li>
            <li>Uso de buenas prácticas y frameworks reconocidos.</li>
            <li>Posibilidad de migración a otro servidor o cambio de Hosting.</li>
            <li>Compatibilidad con diferentes sistemas operativos.</li>
            <li>Copias de seguridad.</li>
            <li>Minimizar pasos para realizar tareas principales.</li>
            <li>Manual de usuario.</li>
          </ul>

          <h3>Actores involucrados (Stakeholders)</h3>
          <ul>
            <li>Abogados de la firma.</li>
            <li>Administradores de la página web.</li>
            <li>Profesionales postulantes.</li>
            <li>Clientes.</li>
          </ul>

          <h3>Registro de Información</h3>
          <ul>
            <li>Información institucional: Historia, trayectoria de la compañía, servicios, ubicación.</li>
            <li>Datos de profesionales: Nombres, especialidad, experiencia.</li>
            <li>Clientes: Datos de identificación, contacto, tipo de proceso legal.</li>
            <li>Procesos legales: Tipo de caso, abogado asignado, fecha de radicación, avance del proceso.</li>
            <li>Hojas de vida postulantes: datos personales, estudios, experiencia, anexos, Estado del proceso.</li>
          </ul>
        </section>

        {/* Frameworks */}
        <section>
          <h2>Frameworks para el desarrollo web</h2>
          <p>
            Desde la postura de Pérez Martínez, E. (2015), los frameworks y librerías son herramientas fundamentales que facilitan la construcción de proyectos con características modernas como usabilidad, interactividad y diseño responsive (adaptable a distintos dispositivos). A continuación, se presentan algunos de los más relevantes:
          </p>

          <ul>
            <li>
              <strong>Bootstrap:</strong> Uno de los frameworks más usados para diseño responsive. Incluye componentes prediseñados (botones, menús, formularios) y un sistema que facilita la adaptación a pantallas de móviles, tablets y PC. Enfocado en la facilidad de uso y rapidez en el desarrollo.
            </li>
            <li>
              <strong>Tailwind CSS:</strong> Framework CSS moderno basado en clases utilitarias. Permite diseñar interfaces altamente personalizables sin escribir CSS desde cero.
            </li>
            <li>
              <strong>Materialize:</strong> Framework basado en Material Design de Google. Proporciona componentes visuales que siguen principios de usabilidad y accesibilidad.
            </li>
            <li>
              <strong>Bulma:</strong> Framework CSS ligero y simple, sin depender de JavaScript. Su sistema de grid responsivo es muy flexible.
            </li>
            <li>
              <strong>React:</strong> Librería de JavaScript para construir interfaces de usuario.
            </li>
            <li>
              <strong>Angular:</strong> Framework de Google para aplicaciones web. Usa MVC/MVVM y es escalable, con manejo robusto de formularios y validaciones.
            </li>
            <li>
              <strong>Ember.js:</strong> Framework JS para SPA con rutas y componentes reutilizables.
            </li>
            <li>
              <strong>Laravel:</strong> Framework PHP para backend con herramientas de autenticación y enrutamiento.
            </li>
            <li>
              <strong>Spring Framework:</strong> Framework Java robusto para aplicaciones empresariales, soporta Spring MVC para desarrollo web escalable.
            </li>
          </ul>
        </section>
      </main>

      {/* Pie de página */}
      <footer className="footer">
        <p>&copy; 2025 Universidad Nacional Abierta y a Distancia - UNAD. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}

export default App;
