**Crear tablas y contenidos.
Conectar en PG. 
**Conectar la base de datos

**poner en marcha Node
Iniciar proyecto node ->npm init -y

Instalar dependencias basicas: PG, dtenv, cors, express

Crear servidor con express

Crear las rutas -endpoints- utilizo la clase de express para crear las rutas router GET, POST, PUT, DELETE que argumento recibe la URL y el controlador
  Crear servicios
    recoger datos desde front formulario
    validar los datos en los middleware
    Acceder a los datos desde la querie -consulta a la base de datos- crear los modelos: la estructura lógica que almacena, organiza la info de la bbdd
      crear archivo de modelo en su carpeta
      Hacer funciones para cada consulta GET, POST, PUT, DELETE
        Acceder a la conexión a través de la función
        Mediante la querie INSERT INTO añado elementos a la BBDD
    comprobar si existe
    Si no existe crear
    Crear la querie de insertar
    utilizar la querie de insertar
    Ya se ha guardado y retornar respuesta
    Gestionar los errores (error de servidor)

  Actualizar servicios por Id


  Mostrar servicios por Id
  Mostrar todos los servicios
  Eliminar servicios por Id



  ** Registro de Usuarios
  REcoger los datos desde el front desde el req.body
  REvisar los datos nombre, apellido, mail y contraseña
  Validar los datos, si no son validos mandamos respuestas y no seguimos
  Devolver mensaje si suario existe respuesta en un punto json
  Si no existe añadimos a la BBDD  Encriptar la contraseña
  Devolver una respuesta en un punto json


