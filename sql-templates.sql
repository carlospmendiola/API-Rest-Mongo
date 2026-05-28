-- Tabla de Servicios
CREATE TABLE Servicios (  
  id_ SERIAL PRIMARY KEY,
  nombre VARCHAR(100),
  descripcion VARCHAR(100)
);


-- Insert servicios
INSERT INTO Servicios (nombre,descripcion) VALUES('Servicio 1','Lorem ipsum dolor sit amet, comesque corporis');
INSERT INTO Servicios (nombre,descripcion) VALUES('Servicio 2','Animula. vagula blandula hospes comesque corporis');
INSERT INTO Servicios (nombre,descripcion) VALUES('Servicio 3','Quae nunc abibis in loca pallidula rigida nudulla ');



-- Tabla de usuarios
CREATE TABLE Usuarios (  
  id_ SERIAL PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR (100) NOT NULL
);