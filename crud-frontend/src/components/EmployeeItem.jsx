import React from 'react';

const EmployeeItem = ({ employee, onDelete, onEdit }) => {
  return (
    <div className="country-item">
      <div className="country-info">
        <h3>
          {employee.nombre} {employee.apellido_paterno} {employee.apellido_materno || ''}
        </h3>
        <p><strong>Edad:</strong> {employee.edad || 'No especificada'}</p>
        <p><strong>Correo:</strong> {employee.correo_electronico}</p>
        <p><strong>Empresa:</strong> {employee.empresa || 'No especificada'}</p>
      </div>

      <div className="country-actions">
        <button onClick={onEdit} className="edit-btn">Editar</button>
        <button onClick={onDelete} className="delete-btn">Eliminar</button>
      </div>
    </div>
  );
};

export default EmployeeItem;