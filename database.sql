CREATE DATABASE IF NOT EXISTS escolar;

USE escolar;

CREATE TABLE IF NOT EXISTS actividad (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    materia VARCHAR(50) NOT NULL,
    estado ENUM('Pendiente', 'Proceso', 'Completada') NOT NULL,
    prioridad ENUM('Baja', 'Media', 'Alta') NOT NULL
);

